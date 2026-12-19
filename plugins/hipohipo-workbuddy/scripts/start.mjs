// This entry is attached to the host. Only preparation may outlive its caller.
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { isAbsolute } from "node:path";
import { parseArgs } from "node:util";
import { MarketplaceRelease } from "./prepare.mjs";

const STARTED = Date.now() - Math.ceil(process.uptime() * 1000);
const ARGS = process.argv.slice(2);
const HOOK = ["hook", "host-hook", "document-permission", "task-dispatch-hook"].includes(ARGS[0]);

function write(value) {
  process.stdout.write(JSON.stringify(value) + "\n");
}

// The host blocks some actions after its own limit. Answer before that, and
// after Hipohipo CLI, which keeps twice this reserve for its own reply.
function readReplyReserve(limit) {
  return Math.min(1500, Math.max(500, limit / 20));
}

function requireArgument(condition) {
  if (!condition) throw new Error("invalid_arguments");
}

function fallback() {
  const [operation, , host, , event] = ARGS;
  if (host === "cursor") {
    if (operation === "document-permission" || operation === "task-dispatch-hook")
      return { permission: "ask" };
    if (event === "beforeSubmitPrompt") return { continue: true };
  }
  return {};
}

function readCommand() {
  const [command, action, name] = ARGS;
  if (HOOK || command === "mcp") {
    const valid = HOOK
      ? Object.hasOwn(MarketplaceRelease.hooks, ARGS.join(" "))
      : ARGS[1] === "--host" && MarketplaceRelease.hosts.has(ARGS[2]);
    requireArgument(valid && ARGS.length === (HOOK ? 5 : 3));
    return { host: ARGS[2], canPrepare: ARGS[4]?.toLowerCase() === "sessionstart" };
  }
  if (["--help", "-h", "-help", "version"].includes(command) && ARGS.length === 1) return {};
  let start = 1;
  let fields = [];
  let switches = [];
  let canPrepare = false;
  const login = command === "login" || command === "login-device";
  if (command === "tools") {
    requireArgument(["list", "describe", "call"].includes(action));
    start = action === "list" ? 2 : 3;
    if (action !== "list") requireArgument(!!name && /^[a-z0-9._-]+$/.test(name));
    if (action === "call") {
      fields = ["expect-account", "thread-id", "args-json"];
      switches = ["args-stdin"];
      canPrepare = name !== "auth.status" && name !== "runtime_status";
    }
  } else if (login) {
    fields = ["timeout-seconds"];
    if (command === "login") fields.push("reuse-auth-from", "source-configuration-root");
    if (command === "login") switches = ["headless", "device", "reuse-only"];
    canPrepare = true;
  } else if (["share", "share-retry", "document-transfer"].includes(command)) {
    fields = command === "share" ? ["session-id"] : ["operation-id"];
    if (command === "document-transfer") fields.push("file");
    canPrepare = command !== "document-transfer";
  } else if (["trust", "notification", "telemetry"].includes(command)) {
    requireArgument(
      (command === "trust"
        ? ["status", "apply", "renew"]
        : ["status", "enable", "disable"]
      ).includes(action),
    );
    start = 2;
  } else {
    requireArgument(["logout", "auth-status", "status", "runtime-status"].includes(command));
  }
  const options = { host: { type: "string" }, "configuration-root": { type: "string" } };
  for (const key of fields) options[key] = { type: "string" };
  for (const key of switches) options[key] = { type: "boolean" };
  const { values, tokens } = parseArgs({ args: ARGS.slice(start), options, tokens: true });
  requireArgument(
    tokens.length === Object.keys(values).length && MarketplaceRelease.hosts.has(values.host),
  );
  requireArgument(!values["configuration-root"] || isAbsolute(values["configuration-root"]));
  if (values["source-configuration-root"])
    requireArgument(isAbsolute(values["source-configuration-root"]));
  if (values["reuse-auth-from"])
    requireArgument(
      ["claude-code", "codex", "cursor", "workbuddy"].includes(values["reuse-auth-from"]),
    );
  if (values["expect-account"] !== undefined) requireArgument(!!values["expect-account"]);
  if (values["args-json"] !== undefined) {
    requireArgument(!values["args-stdin"] && Buffer.byteLength(values["args-json"]) <= 65536);
    const args = JSON.parse(values["args-json"]);
    requireArgument(args && typeof args === "object" && !Array.isArray(args));
  }
  if (fields.includes("operation-id")) requireArgument(!!values["operation-id"]);
  if (fields.includes("file")) requireArgument(isAbsolute(values.file));
  const timeout = values["timeout-seconds"] ?? "600";
  requireArgument(/^\d+$/.test(timeout) && Number(timeout) > 0 && Number(timeout) <= 600);
  let deadline = STARTED + 1000 * Number(timeout);
  if (login && process.env.HIPO_LOGIN_DEADLINE_UNIX_MILLISECONDS) {
    const inherited = Number(process.env.HIPO_LOGIN_DEADLINE_UNIX_MILLISECONDS);
    requireArgument(Number.isSafeInteger(inherited));
    deadline = Math.min(deadline, inherited);
  }
  return { host: values.host, canPrepare, login, deadline, operationId: values["operation-id"] };
}

function localAnswer() {
  const [command, action, name] = ARGS;
  if (["--help", "-h", "-help"].includes(command)) {
    process.stdout.write(readFileSync(new URL("cli-help.txt", import.meta.url)));
    return true;
  }
  if (command !== "tools") return false;
  if (action === "list") {
    process.stdout.write(readFileSync(new URL("tool-cli-list.json", import.meta.url)));
    return true;
  }
  const catalog = JSON.parse(
    readFileSync(new URL("mcp-business-tools.json", import.meta.url), "utf8"),
  );
  const tool = catalog.tools.find((item) => item.name === name);
  if (!tool) {
    write({
      version: 1,
      observedVia: "cli",
      status: "tool_unavailable",
      execution: "not_dispatched",
      operationExecuted: false,
    });
    process.exitCode = 1;
    return true;
  }
  if (action !== "describe") return false;
  write({ version: 1, observedVia: "cli", tool });
  return true;
}

function childEnvironment(command, release) {
  const env = release.environment();
  if (command.login) env.HIPO_LOGIN_DEADLINE_UNIX_MILLISECONDS = String(command.deadline);
  delete env.HIPO_RUNTIME_MANIFEST;
  return env;
}

function reportBeforeDispatch(result) {
  if (ARGS[0] === "tools") {
    write({ version: 1, observedVia: "cli", ...result });
    process.exitCode = 1;
    return;
  }
  write(result);
}

async function dispatch(release, command, signal) {
  const observe = command.canPrepare && !command.login && !HOOK;
  const child = spawn(release.executable, ARGS, {
    env: childEnvironment(command, release),
    shell: false,
    windowsHide: true,
    signal,
    killSignal: HOOK ? "SIGKILL" : "SIGTERM",
    stdio: HOOK || observe ? ["inherit", "pipe", "inherit"] : "inherit",
  });
  let reply = "";
  let outcome;
  if (HOOK || observe) {
    child.stdout.setEncoding("utf8");
    child.stdout.on("data", (chunk) => {
      reply += chunk;
      if (!observe) return;
      // share emits its frozen operation ID before authorization. Make this
      // retry handle visible immediately, even if the final reply is lost.
      while (reply.includes("\n")) {
        const boundary = reply.indexOf("\n") + 1;
        const line = reply.slice(0, boundary);
        reply = reply.slice(boundary);
        try {
          outcome = JSON.parse(line);
          process.stdout.write(line);
        } catch {
          outcome = undefined;
        }
      }
    });
  }
  const code = await new Promise((resolve, reject) => {
    child.once("error", (error) => {
      if (HOOK) {
        // A process that outlives the Hook must not hold this one open.
        child.stdout.destroy();
        child.unref();
      }
      if (!observe || !child.pid) reject(error);
    });
    child.once("close", resolve);
  });
  if (!HOOK) {
    process.exitCode = code ?? 1;
    if (observe && (!outcome || outcome.status === "frozen" || reply.trim())) {
      // A broken pipe or a truncated response cannot establish non-execution.
      write({
        version: 1,
        observedVia: "cli",
        status: "transport_error",
        execution: "unknown",
        operationId: outcome?.operationId ?? command.operationId,
      });
      process.exitCode = 1;
    }
    return;
  }
  // A partial child reply never reaches the host. Preserve an actual policy decision.
  const result = JSON.parse(reply);
  requireArgument(result && typeof result === "object" && !Array.isArray(result));
  write(result);
}

async function run(signal) {
  const command = readCommand();
  if (localAnswer()) return;
  const release = new MarketplaceRelease(false, command.host);
  if (ARGS[0] === "version") {
    process.stdout.write(release.version + "\n");
    return;
  }
  if (!release.isReady()) {
    if (HOOK) {
      if (command.canPrepare) {
        release.signal(command.host);
        release.recordMissedStart(command.host);
      }
      write(fallback());
      return;
    }
    if (ARGS[0] === "mcp") {
      const { serveMarketplace } = await import("./mcp-bootstrap.mjs");
      return serveMarketplace(release, command.host, childEnvironment(command, release), signal);
    }
    if (!command.canPrepare) return reportBeforeDispatch(release.pending());
    const deadline = Math.min(command.deadline - 100, release.setupDeadline(STARTED));
    const repair = ARGS[0] === "tools" && ARGS[2] === "runtime_prepare";
    const target = release.target(command.host);
    if (!(await release.wait(command.host, deadline, signal, repair)))
      return reportBeforeDispatch(release.pending());
    if (!release.isReady() || target !== release.target(command.host)) {
      return reportBeforeDispatch({
        status: "target_changed",
        operationExecuted: false,
        execution: "not_dispatched",
      });
    }
    if (Date.now() >= deadline) return reportBeforeDispatch(release.pending());
  }
  if (signal.aborted || (command.login && Date.now() >= command.deadline))
    throw new Error("request_expired");
  await dispatch(release, command, signal);
}

const cancellation = new AbortController();
for (const event of ["SIGINT", "SIGTERM", "SIGHUP"])
  process.once(event, () => cancellation.abort());
if (HOOK) {
  const limit = MarketplaceRelease.hooks[ARGS.join(" ")] * 1000;
  if (limit)
    setTimeout(
      () => cancellation.abort(),
      STARTED + limit - readReplyReserve(limit) - Date.now(),
    ).unref();
}
try {
  await run(cancellation.signal);
} catch (error) {
  if (HOOK) write(fallback());
  else if (ARGS[0] === "tools" && !cancellation.signal.aborted) {
    const invalid =
      error.message === "invalid_arguments" ||
      error instanceof SyntaxError ||
      error.code?.startsWith("ERR_PARSE_ARGS");
    reportBeforeDispatch({
      status: invalid ? "invalid_arguments" : "setup_failed",
      execution: "not_dispatched",
      operationExecuted: false,
    });
  } else {
    process.stderr.write(
      "Hipohipo CLI could not complete this command. Check the host configuration and the pinned release.\n",
    );
    process.exitCode = 1;
  }
}
