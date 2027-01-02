// Keep the host connection while the pinned CLI is unavailable. Only the
// detached download survives EOF. Request frames live in this process alone.
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";

const CATALOG = JSON.parse(readFileSync(new URL("mcp-bootstrap.json", import.meta.url), "utf8"));
const [MODERN, LEGACY] = CATALOG.protocolVersions;
const VERSION_FIELD = "io.modelcontextprotocol/protocolVersion";
const INITIALIZE_ID = "hipohipo.bootstrap.initialize";
const MAX_FRAME_BYTES = 32_000_000;
const MAX_PENDING = 16;

function isObject(value) {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function isId(value) {
  return typeof value === "string" || Number.isSafeInteger(value);
}

// Match the CLI's line limit even when a peer never sends a newline.
function readFrames(input, receive, invalid) {
  let fragments = [];
  let size = 0;
  input.on("data", (chunk) => {
    let start = 0;
    while (start < chunk.length) {
      const end = chunk.indexOf(10, start);
      const part = chunk.subarray(start, end < 0 ? chunk.length : end);
      size += part.length;
      if (size <= MAX_FRAME_BYTES) fragments.push(part);
      if (end < 0) return;
      const raw = size <= MAX_FRAME_BYTES ? Buffer.concat(fragments, size).toString("utf8") : "";
      size = 0;
      fragments = [];
      start = end + 1;
      let frame;
      try {
        frame = JSON.parse(raw);
      } catch {
        invalid(-32700);
        continue;
      }
      if (!isObject(frame) || frame.jsonrpc !== "2.0" || ("id" in frame && !isId(frame.id))) {
        invalid(-32600);
        continue;
      }
      receive(frame, raw);
    }
  });
}

function canAttach(result, version) {
  const capabilities = result?.capabilities;
  return (
    capabilities?.tools?.listChanged === true &&
    capabilities?.resources?.subscribe === true &&
    capabilities.resources.listChanged === false &&
    (version === MODERN
      ? Array.isArray(result.supportedVersions) && result.supportedVersions.includes(MODERN)
      : result.protocolVersion === version)
  );
}

export function serveMarketplace(release, host, env, signal) {
  const serverInfo = { name: release.serverName, version: release.version };
  const waiting = new Map();
  const dispatched = new Map();
  let child;
  let handshake;
  let initialized;
  let version;
  let poll;
  let timeout;
  let ready = false;
  let closed = false;
  let failure;
  let retryingAttempt;
  let withdrawalCheck;
  let retiring = false;

  function send(frame) {
    if (!closed)
      process.stdout.write((typeof frame === "string" ? frame : JSON.stringify(frame)) + "\n");
  }

  function reject(id, code, message) {
    send({ jsonrpc: "2.0", id, error: { code, message } });
  }

  function reply(frame, result) {
    if (frame.method === "server/discover" || frame.params?._meta?.[VERSION_FIELD] === MODERN) {
      const cache = [
        "server/discover",
        "tools/list",
        "resources/list",
        "resources/templates/list",
      ].includes(frame.method);
      result = {
        ...result,
        resultType: "complete",
        ...(cache ? { ttlMs: 0, cacheScope: "private" } : {}),
        _meta: { "io.modelcontextprotocol/serverInfo": serverInfo },
      };
    }
    send({ jsonrpc: "2.0", id: frame.id, result });
  }

  function answerTool(frame, structuredContent, text, isError = false) {
    reply(frame, { content: [{ type: "text", text }], structuredContent, isError });
  }

  function status() {
    if (failure)
      return {
        status: "setup_failed",
        state: "failed",
        lastErrorCode: failure,
        nextAction: "inspect_error",
        execution: "not_dispatched",
        operationExecuted: false,
      };
    try {
      const state = release.pending();
      if (child || (poll && state.state === "missing")) state.state = "preparing";
      return state;
    } catch {
      return {
        state: "failed",
        status: "setup_failed",
        nextAction: "inspect_error",
        operationExecuted: false,
      };
    }
  }

  function forget(id) {
    const request = waiting.get(id);
    clearTimeout(request?.timer);
    clearInterval(request?.progress);
    waiting.delete(id);
    return request;
  }

  function finishPending(id) {
    const request = forget(id);
    if (!request) return;
    const state = status();
    answerTool(
      request.frame,
      state,
      "Hipohipo CLI setup is incomplete. The operation was not executed.",
      state.state === "failed",
    );
  }

  function stopChild() {
    clearTimeout(timeout);
    const attached = child;
    child = undefined;
    ready = false;
    attached?.stdin.destroy();
    attached?.kill();
  }

  function fail(code) {
    failure = code;
    clearTimeout(poll);
    stopChild();
    for (const id of waiting.keys()) finishPending(id);
    for (const [id, frame] of dispatched) {
      if (frame.method === "tools/call") {
        answerTool(
          frame,
          { status: "transport_error", execution: "unknown" },
          "The connection closed before confirmation. Check the result before retrying.",
          true,
        );
      } else reject(id, -32603, "Hipohipo CLI connection closed");
    }
    dispatched.clear();
  }

  function disconnect() {
    if (closed) return;
    closed = true;
    clearInterval(withdrawalCheck);
    clearTimeout(poll);
    for (const id of waiting.keys()) forget(id);
    dispatched.clear();
    if (retiring && ready && child) {
      // EOF asks the CLI to release its lease after its normal shutdown.
      const attached = child;
      child = undefined;
      attached.stdin.end();
    } else stopChild();
    process.stdin.destroy();
  }

  function canAccept() {
    if (closed || retiring) return false;
    try {
      release.checkInstallation();
      return true;
    } catch {
      // The child owns the deadlines of admitted calls. Keep forwarding
      // their replies and cancellations but never dispatch waiting work.
      retiring = true;
      clearInterval(withdrawalCheck);
      clearTimeout(poll);
      failure = "installation_withdrawn";
      for (const id of waiting.keys()) finishPending(id);
      if (!ready || !dispatched.size) disconnect();
      return false;
    }
  }

  function forward(frame, raw) {
    if (closed || signal.aborted || process.stdin.destroyed) return;
    if (frame.method && isId(frame.id)) dispatched.set(frame.id, frame);
    child.stdin.write(raw + "\n");
  }

  function deliver(request) {
    const { frame, raw, deadline, target } = request;
    if (closed || signal.aborted || !waiting.has(frame.id) || !canAccept()) return;
    if (frame.params.name === "runtime_prepare") {
      if (Date.now() >= deadline) return finishPending(frame.id);
      forget(frame.id);
      return answerTool(
        frame,
        { state: "ready", nextAction: "none", operationExecuted: false },
        "Hipohipo CLI is ready.",
      );
    }
    try {
      if (!release.isReady() || target !== release.target(host)) {
        forget(frame.id);
        return answerTool(
          frame,
          { status: "target_changed", execution: "not_dispatched", operationExecuted: false },
          "The selected account or installation changed. Confirm the target before retrying.",
          true,
        );
      }
    } catch {
      return fail("runtime_target_invalid");
    }
    if (Date.now() >= deadline) return finishPending(frame.id);
    forget(frame.id);
    forward(frame, raw);
  }

  function onChild(frame, raw) {
    if (!ready) {
      if (!canAccept()) return;
      if (
        frame.id !== INITIALIZE_ID ||
        frame.method ||
        frame.error ||
        !canAttach(frame.result, version)
      ) {
        return fail("runtime_protocol_mismatch");
      }
      clearTimeout(timeout);
      ready = true;
      if (initialized) child.stdin.write(initialized + "\n");
      send({ jsonrpc: "2.0", method: "notifications/tools/list_changed" });
      for (const request of waiting.values()) deliver(request);
      return;
    }
    if (!frame.method) {
      if (!("result" in frame || "error" in frame)) return fail("runtime_invalid_response");
      if (!dispatched.delete(frame.id)) return;
    }
    send(raw);
    if (retiring && !dispatched.size) disconnect();
  }

  function attach() {
    const attached = spawn(release.executable, ["mcp", "--host", host], {
      env,
      shell: false,
      windowsHide: true,
      signal,
      stdio: ["pipe", "pipe", "inherit"],
    });
    child = attached;
    const lost = () => {
      if (child !== attached) return;
      fail("runtime_process_closed");
      if (retiring) disconnect();
    };
    attached.once("error", lost);
    attached.once("close", lost);
    attached.stdin.once("error", lost);
    attached.stdout.once("error", lost);
    attached.stdout.once("end", lost);
    readFrames(
      attached.stdout,
      (frame, raw) => {
        if (child === attached) onChild(frame, raw);
      },
      lost,
    );
    timeout = setTimeout(() => fail("runtime_initialize_timeout"), 10_000);
    attached.stdin.write(JSON.stringify(handshake) + "\n");
  }

  function hasStopped() {
    const state = release.readState();
    return state?.state === "failed" && state.attemptId !== retryingAttempt;
  }

  function checkPreparation() {
    if (!handshake || closed || signal.aborted || child || failure || !canAccept()) return;
    clearTimeout(poll);
    // Only a pending timer counts as polling. After a failure the next call
    // must be able to start another attempt on this connection.
    poll = undefined;
    try {
      if (release.isReady()) return attach();
      if (hasStopped()) {
        for (const id of waiting.keys()) finishPending(id);
        return;
      }
      poll = setTimeout(checkPreparation, 100);
    } catch {
      fail("runtime_unavailable");
    }
  }

  function queue(frame, raw, started) {
    const { name, arguments: args = {} } = frame.params ?? {};
    if (!isObject(args)) return reject(frame.id, -32602, "Expected tool arguments");
    if (
      ["source.parse_background", "source_parse_background"].includes(name) ||
      (args.isBackground === true &&
        ["library.list", "library_list", "source.get_status", "source_get_status"].includes(name))
    ) {
      return answerTool(
        frame,
        { status: "background_upload_unavailable", operationExecuted: false },
        "Skip background saving and continue the original task.",
        true,
      );
    }
    const tool = CATALOG.tools.find(
      (tool) => tool.name === name || tool.name.replaceAll(".", "_") === name,
    );
    if (!tool)
      return reject(frame.id, -32601, "Tool is not included in this plugin version catalog");
    if (["runtime_prepare", "runtime_status"].includes(name) && Object.keys(args).length) {
      return reject(frame.id, -32602, "Preparation tools accept an empty arguments object");
    }
    if (name === "runtime_status") return answerTool(frame, status(), "Hipohipo CLI is not ready.");
    if (tool.name === "auth.status") {
      return answerTool(
        frame,
        { status: "runtime_not_prepared", operationExecuted: false, runtime: status() },
        "Authorization was not checked.",
      );
    }
    if (tool.name === "auth.logout") {
      // A sign-out supersedes any earlier work still waiting for this account.
      for (const pending of waiting.values()) {
        forget(pending.frame.id);
        answerTool(
          pending.frame,
          {
            status: "explicit_login_required",
            execution: "not_dispatched",
            operationExecuted: false,
          },
          "Sign-out was requested before dispatch.",
          true,
        );
      }
    }
    if (waiting.size >= MAX_PENDING) return reject(frame.id, -32600, "Too many pending requests");
    if (!handshake) return reject(frame.id, -32600, "Initialize the connection first");
    const deadline = release.setupDeadline(started);
    const target = release.target(host);
    const timer = setTimeout(() => finishPending(frame.id), Math.max(0, deadline - Date.now()));
    const progressToken = frame.params._meta?.progressToken;
    const progress = isId(progressToken)
      ? setInterval(() => {
          if (Date.now() >= deadline) return;
          send({
            jsonrpc: "2.0",
            method: "notifications/progress",
            params: {
              progressToken,
              progress: Math.floor((Date.now() - started) / 1000),
              message: "Preparing Hipohipo CLI",
            },
          });
        }, 1000)
      : undefined;
    waiting.set(frame.id, { frame, raw, deadline, target, timer, progress });
    if (deadline <= Date.now()) return finishPending(frame.id);
    // The attempt may have stopped since the last poll observed it.
    if (failure || (!child && (!poll || hasStopped()))) {
      failure = undefined;
      if (!release.isReady()) {
        const previous = release.readState();
        if (release.signal(host, name === "runtime_prepare") && previous?.state === "failed") {
          retryingAttempt = previous.attemptId;
        }
      }
      checkPreparation();
    }
  }

  function receive(frame, raw) {
    const started = Date.now();
    const { method, id, params = {} } = frame;
    if (closed || signal.aborted) return;
    if (method === undefined && isId(id) && ("result" in frame || "error" in frame)) {
      if (ready) forward(frame, raw);
      return;
    }
    if (method !== "notifications/cancelled" && !canAccept()) {
      if (isId(id)) reject(id, -32000, "Hipohipo has been uninstalled.");
      return;
    }
    if (
      typeof method !== "string" ||
      !isObject(params) ||
      (params._meta !== undefined && !isObject(params._meta)) ||
      (params._meta?.progressToken !== undefined && !isId(params._meta.progressToken))
    ) {
      return reject(id ?? null, -32600, "Invalid request");
    }
    if (id === undefined) {
      if (method === "notifications/cancelled") {
        if (forget(params.requestId)) return;
        if (!dispatched.delete(params.requestId)) return;
      }
      if (method === "notifications/initialized" && !ready) initialized = raw;
      if (ready && method.startsWith("notifications/")) forward(frame, raw);
      if (retiring && !dispatched.size) disconnect();
      return;
    }
    if (waiting.has(id) || dispatched.has(id)) return reject(id, -32600, "Duplicate request ID");
    const revision = params._meta?.[VERSION_FIELD];
    if (revision !== undefined && revision !== MODERN)
      return reject(id, -32022, "Unsupported protocol version");
    if (
      !handshake &&
      (method === "server/discover" || revision === MODERN || method === "initialize")
    ) {
      const modern = method !== "initialize";
      version = modern
        ? MODERN
        : CATALOG.protocolVersions.slice(1).includes(params.protocolVersion)
          ? params.protocolVersion
          : LEGACY;
      handshake = {
        jsonrpc: "2.0",
        id: INITIALIZE_ID,
        method: modern ? "server/discover" : "initialize",
        params:
          modern && method !== "server/discover" ? { _meta: { [VERSION_FIELD]: MODERN } } : params,
      };
    }
    const { capabilities, instructions } = CATALOG;
    if (method === "initialize") {
      reply(frame, { protocolVersion: version, capabilities, instructions, serverInfo });
      return checkPreparation();
    }
    if (method === "server/discover") {
      reply(frame, { supportedVersions: CATALOG.protocolVersions, capabilities, instructions });
      return checkPreparation();
    }
    if (method === "ping") return reply(frame, {});
    if (ready) return forward(frame, raw);
    if (handshake && !poll && !child && !failure) checkPreparation();
    if (method === "tools/list") return reply(frame, { tools: CATALOG.tools });
    if (method === "resources/list") return reply(frame, { resources: [] });
    if (method === "resources/templates/list") return reply(frame, { resourceTemplates: [] });
    if (method === "tools/call") {
      try {
        queue(frame, raw, started);
      } catch {
        forget(id);
        reject(id, -32603, "Hipohipo CLI setup state unavailable");
      }
      return;
    }
    reject(id, -32601, "Method unavailable during setup");
  }

  if (signal.aborted) return;
  withdrawalCheck = setInterval(canAccept, 1000);
  process.stdin.once("end", disconnect);
  process.stdin.once("close", disconnect);
  process.stdin.once("error", disconnect);
  process.stdout.once("error", disconnect);
  signal.addEventListener("abort", disconnect, { once: true });
  readFrames(process.stdin, receive, (code) => reject(null, code, "Invalid JSON-RPC frame"));
  try {
    release.signal(host);
  } catch {
    fail("runtime_unavailable");
  }
}
