// Only this package's recorded release is eligible, independent of the managed bin link.
import { execFileSync, spawn } from "node:child_process";
import {
  closeSync,
  constants,
  fstatSync,
  lstatSync,
  mkdirSync,
  openSync,
  readFileSync,
  realpathSync,
  renameSync,
  rmdirSync,
  unlinkSync,
  writeFileSync,
  writeSync,
} from "node:fs";
import { createRequire } from "node:module";
import { cpus, homedir, machine } from "node:os";
import { basename, dirname, isAbsolute, join, relative } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";
import { fileURLToPath, pathToFileURL } from "node:url";

const PACKAGE = {"channel":"staging","pluginID":"hipohipo-staging","directory":".hipohipo-staging","runtimeDirectory":"HipohipoStaging","marketplace":"hipohipo-staging-plugins","repository":"Ontos-AI/hipohipo-staging-plugins","workBuddyPluginID":"hipohipo-staging","workBuddyPackageDirectory":"plugins/hipohipo-workbuddy","stateDirectory":"HipohipoStaging","stateSlug":"hipohipo-staging","serviceOrigin":"https://staging.hipohipo.ai","manifest":{"schemaVersion":1,"runtimeVersion":"1.0.75","artifacts":{"macos-arm64":{"url":"https://zwtuvd9pqclibkom.public.blob.vercel-storage.com/hipohipo/staging/1.0.75/macos-arm64.gz","mirrorUrl":"https://ai-bid-server.oss-cn-beijing.aliyuncs.com/hipohipo/staging/1.0.75/macos-arm64.gz","sha256":"5096608a7979246434cd4ebc9b0a4ea23d2a12b0f9ace0cb4304bc592bab15ae","size":11994689,"executableSha256":"6c876501e9de14c62a737f80e83ca49b40a7c2d3dfe7d93be29a5642ec9599ff","executableSize":30232530},"macos-amd64":{"url":"https://zwtuvd9pqclibkom.public.blob.vercel-storage.com/hipohipo/staging/1.0.75/macos-amd64.gz","mirrorUrl":"https://ai-bid-server.oss-cn-beijing.aliyuncs.com/hipohipo/staging/1.0.75/macos-amd64.gz","sha256":"878aa65726da45f329808d0c8d3ff264d088d7cb85ba3f764453382d53521223","size":12704068,"executableSha256":"1d47caf6b3383421d8af8ca7e8ff104c904f74f8ecd101cbc6d3cb27aaa57c5f","executableSize":32586896},"linux-amd64":{"url":"https://zwtuvd9pqclibkom.public.blob.vercel-storage.com/hipohipo/staging/1.0.75/linux-amd64.gz","mirrorUrl":"https://ai-bid-server.oss-cn-beijing.aliyuncs.com/hipohipo/staging/1.0.75/linux-amd64.gz","sha256":"8249caf539db33b0be77a33461c670af44004e6e6489c853b8fd4aeb0df76306","size":12716753,"executableSha256":"d3fb77f2f34b0d80fd8f6de72ee1a020440c61b332aec88615e7da4cb48733b5","executableSize":32391330},"linux-arm64":{"url":"https://zwtuvd9pqclibkom.public.blob.vercel-storage.com/hipohipo/staging/1.0.75/linux-arm64.gz","mirrorUrl":"https://ai-bid-server.oss-cn-beijing.aliyuncs.com/hipohipo/staging/1.0.75/linux-arm64.gz","sha256":"67dccada9a3800d64afffabedd5809703bf8610cef043b58a06dc111c2d5b99b","size":11741226,"executableSha256":"d8dfd93ff811e3a8b56910f53740cc70cec8ebc034ab3627db28c6da4479f5e4","executableSize":29819042},"windows-amd64":{"url":"https://zwtuvd9pqclibkom.public.blob.vercel-storage.com/hipohipo/staging/1.0.75/windows-amd64.gz","mirrorUrl":"https://ai-bid-server.oss-cn-beijing.aliyuncs.com/hipohipo/staging/1.0.75/windows-amd64.gz","sha256":"cd6809768d7b916e2c56a08300b8dfb7e6697ede7c8d7f36e0a8287ca025fd65","size":12659212,"executableSha256":"d19fdf4bf025dd9cfcf40fbd3d3da1f5deb2a583559aa6885ec0a8a357c09de0","executableSize":32430592},"windows-arm64":{"url":"https://zwtuvd9pqclibkom.public.blob.vercel-storage.com/hipohipo/staging/1.0.75/windows-arm64.gz","mirrorUrl":"https://ai-bid-server.oss-cn-beijing.aliyuncs.com/hipohipo/staging/1.0.75/windows-arm64.gz","sha256":"14124e528802f47ff687ba110e01c46d9a1a88f6a6d6b8f3fad79bd07ccdac77","size":11574436,"executableSha256":"1f7b1803d14fbd5cd00bc2509cc5f8a0b26c703a68efdd80f9328dbc7a4ebfbf","executableSize":29508096}},"runtimeCommand":"runtime"},"hooks":{"document-permission --host claude-code --event PermissionRequest":120,"document-permission --host claude-code --event PreToolUse":5,"document-permission --host codex --event PermissionRequest":120,"document-permission --host codex --event PreToolUse":5,"document-permission --host cursor --event beforeShellExecution":120,"document-permission --host cursor --event preToolUse":120,"hook --host cursor --event afterAgentResponse":5,"hook --host cursor --event beforeSubmitPrompt":30,"hook --host cursor --event postToolUse":5,"hook --host cursor --event sessionEnd":5,"hook --host cursor --event sessionStart":5,"hook --host cursor --event stop":5,"host-hook --host claude-code --event PreCompact":5,"host-hook --host claude-code --event PreToolUse":5,"host-hook --host claude-code --event SessionEnd":5,"host-hook --host claude-code --event SessionStart":5,"host-hook --host claude-code --event Stop":5,"host-hook --host claude-code --event StopFailure":5,"host-hook --host claude-code --event UserPromptSubmit":35,"host-hook --host codex --event Interrupt":3,"host-hook --host codex --event PreCompact":20,"host-hook --host codex --event PreToolUse":5,"host-hook --host codex --event SessionEnd":3,"host-hook --host codex --event SessionStart":10,"host-hook --host codex --event Stop":20,"host-hook --host codex --event UserPromptSubmit":35,"task-dispatch-hook --host cursor --event preToolUse":5}};
const MODULE = fileURLToPath(import.meta.url);
const DIRECTORY = dirname(dirname(MODULE));
const MANIFEST = join(DIRECTORY, "runtime-manifest.json");
const HOSTS = new Set(Object.keys(PACKAGE.hooks).map((action) => action.split(" ")[2]));
const RETRY_SECONDS = [60, 120, 240, 480, 900];
// Long enough to see past a slow start before comparing a source's speed.
const SPEED_SAMPLE_MILLISECONDS = 15000;
const TOKEN = /^[a-f0-9]{64}$/;
const TRANSIENT = new Set([
  "ETIMEDOUT",
  "ECONNRESET",
  "ECONNREFUSED",
  "ENETUNREACH",
  "EHOSTUNREACH",
  "EAI_AGAIN",
  "ENOTFOUND",
  "ERR_STREAM_PREMATURE_CLOSE",
]);

// Ready launches check the release receipt and size without hashing.
// Load crypto only for preparation, explicit verification and cold target checks.
function loadCrypto() {
  return createRequire(import.meta.url)("node:crypto");
}

class PreparationFailure extends Error {
  constructor(code, canRetry = false, retryAt = 0) {
    super(code);
    this.code = code;
    this.canRetry = canRetry;
    this.retryAt = retryAt;
  }
}

function requireCondition(condition, code = "preparation_state_invalid") {
  if (!condition) throw new PreparationFailure(code);
}

function now() {
  return Math.floor(Date.now() / 1000);
}

function inspect(path) {
  const info = lstatSync(path, { throwIfNoEntry: false });
  requireCondition(!info || (info.isFile() && info.nlink === 1), "unsafe_file");
  return info;
}

// The home itself may be reached through a link. The Hipohipo CLI uses its
// real path too.
function resolveHome() {
  return realpathSync(homedir());
}

// Check every directory below the user's home. Never create through a symlink.
function checkDirectory(path, create = false) {
  const parent = dirname(path);
  if (parent === resolveHome()) {
    requireCondition(lstatSync(parent).isDirectory(), "unsafe_directory");
  } else {
    requireCondition(parent !== path, "unsafe_directory");
    if (!checkDirectory(parent, create)) return false;
  }
  let info = lstatSync(path, { throwIfNoEntry: false });
  if (!info && create) {
    try {
      mkdirSync(path, { mode: 0o700 });
    } catch (error) {
      if (error.code !== "EEXIST") throw error;
    }
    info = lstatSync(path);
  }
  requireCondition(!info || info.isDirectory(), "unsafe_directory");
  return !!info;
}

function openPartial(path, offset) {
  const existing = inspect(path);
  const mode = constants.O_APPEND | constants.O_WRONLY | (constants.O_NOFOLLOW ?? 0);
  const file = openSync(path, existing ? mode : mode | constants.O_CREAT | constants.O_EXCL, 0o600);
  const actual = fstatSync(file);
  if (
    actual.isFile() &&
    actual.nlink === 1 &&
    actual.size === offset &&
    (!existing || (existing.dev === actual.dev && existing.ino === actual.ino))
  )
    return file;
  closeSync(file);
  throw new PreparationFailure("unsafe_file");
}

function readMetadata(path, pin) {
  const info = inspect(path);
  if (!info) return undefined;
  requireCondition(info.size <= 65536);
  const raw = readFileSync(path, "utf8");
  if (pin) requireCondition(raw === JSON.stringify(pin), "conflicting_pin");
  const metadata = JSON.parse(raw);
  requireCondition(metadata && typeof metadata === "object" && !Array.isArray(metadata));
  return metadata;
}

// After an explicit removal, a cache alone cannot authorize another download.
// Only a new, enabled registration of this exact official package can do so.
// The verified CLI checks the registration again before reinstating the channel.
function hasMarketplaceRegistration(host) {
  const plugin = host === "workbuddy" ? PACKAGE.workBuddyPluginID : PACKAGE.pluginID;
  const key = plugin + "@" + PACKAGE.marketplace;
  const profile = dirname(dirname(dirname(dirname(dirname(DIRECTORY)))));
  if (
    relative(
      join(
        profile,
        "plugins",
        "cache",
        PACKAGE.marketplace,
        plugin,
        PACKAGE.manifest.runtimeVersion,
      ),
      DIRECTORY,
    )
  )
    return false;
  const repository = "https://github.com/" + PACKAGE.repository;
  const manifest = readMetadata(
    join(
      DIRECTORY,
      host === "codex"
        ? ".codex-plugin"
        : host === "workbuddy"
          ? ".workbuddy-plugin"
          : ".claude-plugin",
      "plugin.json",
    ),
  );
  if (
    manifest?.name !== plugin ||
    manifest.repository !== repository ||
    manifest.version !== PACKAGE.manifest.runtimeVersion
  )
    return false;
  if (host === "codex") {
    const path = join(profile, "config.toml");
    if (!(inspect(path)?.size <= 1 << 20)) return false;
    // Accept only the ordinary Git Marketplace tables. The native TOML
    // decoder and policy checks remain authoritative at publication.
    const sections = new Map();
    let section;
    for (const line of readFileSync(path, "utf8").split(/\r?\n/)) {
      const text = line.trim();
      if (text.startsWith("[")) {
        const header = text.match(
          /^\[(plugins|marketplaces)\.(?:"([^"]+)"|'([^']+)'|([\w-]+))\]\s*(?:#.*)?$/,
        );
        section = undefined;
        if (!header) continue;
        const name = header[1] + "." + (header[2] ?? header[3] ?? header[4]);
        if (sections.has(name)) return false;
        section = new Map();
        sections.set(name, section);
      } else if (section && text && !text.startsWith("#")) {
        const field = text.match(
          /^(enabled|source|source_type)\s*=\s*(?:"([^"]*)"|'([^']*)'|(true|false))\s*(?:#.*)?$/,
        );
        if (!field) continue;
        if (section.has(field[1])) return false;
        section.set(field[1], field[2] ?? field[3] ?? field[4] === "true");
      }
    }
    const source = sections.get("marketplaces." + PACKAGE.marketplace);
    return (
      sections.get("plugins." + key)?.get("enabled") === true &&
      source?.get("source_type") === "git" &&
      [
        repository,
        repository + ".git",
        "git@github.com:" + PACKAGE.repository + ".git",
        "ssh://git@github.com/" + PACKAGE.repository + ".git",
      ].includes(source.get("source"))
    );
  }
  const registration = join(profile, "plugins", "installed_plugins.json");
  const settings = join(profile, "settings.json");
  if (!(inspect(registration)?.size <= 8 << 20) || !(inspect(settings)?.size <= 1 << 20))
    return false;
  const records = JSON.parse(readFileSync(registration, "utf8")).plugins?.[key];
  if (
    records?.length !== 1 ||
    records[0].scope !== "user" ||
    records[0].version !== PACKAGE.manifest.runtimeVersion ||
    !isAbsolute(records[0].installPath) ||
    relative(records[0].installPath, DIRECTORY)
  )
    return false;
  let preferences = readFileSync(settings, "utf8");
  if (host === "workbuddy") {
    // WorkBuddy settings permit comments and trailing commas. Keep quoted
    // strings intact, including URLs and strings containing comment markers.
    preferences = preferences
      .replace(/"(?:\\.|[^"\\])*"|\/\/[^\r\n]*|\/\*[\s\S]*?\*\//g, (match) =>
        match.startsWith('"') ? match : " ",
      )
      .replace(/"(?:\\.|[^"\\])*"|,(?=\s*[}\]])/g, (match) => (match === "," ? "" : match));
  }
  const configuration = JSON.parse(preferences);
  if (configuration.enabledPlugins?.[key] !== true) return false;
  const path = join(profile, "plugins", "known_marketplaces.json");
  const info = inspect(path);
  if (info && info.size > 8 << 20) return false;
  const known = info && JSON.parse(readFileSync(path, "utf8"));
  const registrationSource = known?.[PACKAGE.marketplace];
  const override = configuration.extraKnownMarketplaces?.[PACKAGE.marketplace];
  if (host === "workbuddy" && registrationSource?.source?.source === "directory") {
    return override === undefined && hasWorkBuddyMarketplace(profile, registrationSource);
  }
  const sources = [registrationSource, override].filter((entry) => entry !== undefined);
  return (
    sources.length > 0 &&
    sources.every((entry) => {
      const source = entry?.source;
      return (
        (source?.source === "github" &&
          source.repo?.toLowerCase() === PACKAGE.repository.toLowerCase()) ||
        (source?.source === "git" && [repository, repository + ".git"].includes(source.url))
      );
    })
  );
}

function hasWorkBuddyMarketplace(profile, registration) {
  const market = registration.source.path;
  if (!isAbsolute(market) || market !== registration.installLocation) return false;
  for (const suffix of ["-installer.json", "-setup.json"]) {
    const receipt = readMetadata(join(profile, "plugins", PACKAGE.pluginID + suffix));
    if (receipt && Object.keys(receipt).length) return false;
  }
  const catalog = readMetadata(join(market, ".codebuddy-plugin", "marketplace.json"));
  const entry = catalog?.plugins?.[0];
  if (
    catalog?.name !== PACKAGE.marketplace ||
    !Array.isArray(catalog.plugins) ||
    catalog.plugins.length !== 1 ||
    entry?.name !== PACKAGE.workBuddyPluginID ||
    entry.version !== PACKAGE.manifest.runtimeVersion ||
    entry.source !== "./" + PACKAGE.workBuddyPackageDirectory
  )
    return false;
  return [".workbuddy-plugin/plugin.json", "runtime-manifest.json"].every((name) => {
    const source = join(market, PACKAGE.workBuddyPackageDirectory, name);
    const installed = join(DIRECTORY, name);
    return (
      inspect(source)?.size <= 65536 &&
      inspect(installed)?.size <= 65536 &&
      readFileSync(source).equals(readFileSync(installed))
    );
  });
}

// Windows denies a rename while another process reads either path.
function isHeldByReader(error) {
  return process.platform === "win32" && ["EPERM", "EBUSY", "EACCES"].includes(error.code);
}

function writeMetadata(path, value) {
  const temporary = path + "." + loadCrypto().randomBytes(16).toString("hex");
  writeFileSync(temporary, JSON.stringify(value), { flag: "wx", mode: 0o600 });
  for (let i = 0; ; i++) {
    try {
      return renameSync(temporary, path);
    } catch (error) {
      if (!isHeldByReader(error) || i === 5) {
        unlinkSync(temporary);
        throw error;
      }
      // Callers replace several records in order, so wait without yielding.
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 5 * 2 ** i);
    }
  }
}

function isAppleSilicon(options) {
  try {
    return execFileSync("/usr/sbin/sysctl", ["-n", "hw.optional.arm64"], options).trim() === "1";
  } catch (error) {
    // An Intel Mac does not know this key, and sysctl then exits with 1.
    if (error.status !== 1) throw error;
    return false;
  }
}

function nativePlatform(verifyMachine, receipt) {
  const system = process.platform === "win32" ? "windows" : process.platform;
  // An ARM64 Node proves an ARM64 system. Node 22 cannot name that machine on
  // Windows and reports "unknown".
  let architecture = process.arch === "arm64" ? "arm64" : machine().toLowerCase();
  // Under translation, machine() can report the architecture of Node. Use
  // native CPU evidence when available. A generic VM model is valid too.
  if (system !== "linux" && ["x86_64", "amd64"].includes(architecture)) {
    const model = cpus()[0]?.model ?? "";
    const nativeArm =
      system === "darwin"
        ? /^Apple\s|^VirtualApple/i.test(model)
        : /\b(ARM64|ARMv[89]|Snapdragon|Microsoft SQ\d)\b/i.test(model);
    if (nativeArm) architecture = "arm64";
  }
  // An explicit preparation or a conflict between the native receipt and
  // reported machine may need an OS probe. The normal ready path never does.
  const shouldProbe = verifyMachine || receipt?.platform === system + "-arm64";
  const options = {
    shell: false,
    windowsHide: true,
    encoding: "utf8",
    timeout: 1500,
    maxBuffer: 4096,
    stdio: ["ignore", "pipe", "ignore"],
  };
  if (shouldProbe && system === "windows" && architecture !== "arm64") {
    requireCondition(isAbsolute(process.env.SystemRoot ?? ""), "platform_unsupported");
    const key = "HKLM\\SYSTEM\\CurrentControlSet\\Control\\Session Manager\\Environment";
    const output = execFileSync(
      join(process.env.SystemRoot, "System32", "reg.exe"),
      ["query", key, "/v", "PROCESSOR_ARCHITECTURE"],
      options,
    );
    architecture = output
      .match(/PROCESSOR_ARCHITECTURE\s+REG_SZ\s+(AMD64|ARM64)\s*$/im)?.[1]
      .toLowerCase();
  } else if (shouldProbe && system === "darwin" && architecture === "x86_64") {
    if (isAppleSilicon(options)) architecture = "arm64";
  }
  if (architecture === "x86_64") architecture = "amd64";
  if (architecture === "aarch64") architecture = "arm64";
  requireCondition(["amd64", "arm64"].includes(architecture), "platform_unsupported");
  return system + "-" + architecture;
}

function validatePin(platform) {
  const artifact = PACKAGE.manifest.artifacts[platform.replace(/^darwin-/, "macos-")];
  requireCondition(artifact, "platform_unsupported");
  return artifact;
}

function readLimit(key, maximum) {
  const raw = process.env[key] || String(maximum);
  requireCondition(
    /^\d+$/.test(raw) && Number(raw) > 0 && Number(raw) <= maximum,
    "configuration_invalid",
  );
  return Number(raw);
}

function claim(directory) {
  const active = join(directory, "claim");
  if (checkDirectory(active)) {
    let previous;
    try {
      previous = readMetadata(join(active, "owner.json"));
    } catch (error) {
      if (error.code === "ENOENT") return;
      throw error;
    }
    if (!previous) return;
    requireCondition(
      Number.isSafeInteger(previous.pid) && previous.pid > 0 && TOKEN.test(previous.token),
    );
    try {
      process.kill(previous.pid, 0);
      return;
    } catch (error) {
      if (error.code !== "ESRCH") return;
    }
    // A nonempty tombstone prevents a late contender from renaming the next owner.
    try {
      renameSync(active, join(directory, "retired-" + previous.token));
    } catch (error) {
      if (["ENOENT", "EEXIST", "ENOTEMPTY", "EPERM", "EACCES"].includes(error.code)) return;
      throw error;
    }
  }
  const token = loadCrypto().randomBytes(32).toString("hex");
  const temporary = join(directory, ".claim-" + token);
  mkdirSync(temporary, { mode: 0o700 });
  writeFileSync(join(temporary, "owner.json"), JSON.stringify({ pid: process.pid, token }), {
    flag: "wx",
    mode: 0o600,
  });
  try {
    renameSync(temporary, active);
  } catch (error) {
    unlinkSync(join(temporary, "owner.json"));
    rmdirSync(temporary);
    if (["EEXIST", "ENOTEMPTY", "EPERM", "EACCES"].includes(error.code) && checkDirectory(active))
      return;
    throw error;
  }
  return {
    token,
    async release() {
      // Windows can deny a directory rename while a contender reads owner.json.
      // Keep the claim intact between attempts and never unlink the shared path.
      for (let i = 0; ; i++) {
        requireCondition(readMetadata(join(active, "owner.json"))?.token === token);
        try {
          renameSync(active, temporary);
          break;
        } catch (error) {
          if (!isHeldByReader(error) || i === 5) throw error;
          await sleep(5 * 2 ** i);
        }
      }
      unlinkSync(join(temporary, "owner.json"));
      rmdirSync(temporary);
    },
  };
}

function verify(bytes, size, digest) {
  requireCondition(bytes.length === size, "size_mismatch");
  requireCondition(
    loadCrypto().createHash("sha256").update(bytes).digest("hex") === digest,
    "digest_mismatch",
  );
}

function retryAfter(value) {
  if (!value) return 0;
  const seconds = /^\d+$/.test(value) ? now() + Number(value) : Math.ceil(Date.parse(value) / 1000);
  return Number.isSafeInteger(seconds) && seconds > now() ? seconds : 0;
}

function resolveProxy(address) {
  const environment = process.env;
  const parent =
    process.platform === "win32"
      ? environment.APPDATA
      : process.platform === "darwin"
        ? join(homedir(), "Library", "Application Support")
        : environment.XDG_CONFIG_HOME || join(homedir(), ".config");
  const directory =
    environment.HIPO_RUNTIME_CONFIG_DIR ||
    join(parent, PACKAGE.runtimeDirectory, "runtime-launcher");
  requireCondition(isAbsolute(directory), "proxy_configuration_invalid");
  const plain = join(directory, "proxy-url");
  const saved = join(directory, "proxy.json");
  let value;
  if (inspect(plain)) {
    requireCondition(inspect(plain).size <= 65536, "proxy_configuration_invalid");
    value = readFileSync(plain, "utf8").trim();
  } else if (inspect(saved)) {
    value = readMetadata(saved).url;
  } else {
    value =
      environment.https_proxy ||
      environment.HTTPS_PROXY ||
      environment.all_proxy ||
      environment.ALL_PROXY;
    const exclude = (environment.no_proxy || environment.NO_PROXY || "")
      .toLowerCase()
      .split(/[\s,]+/);
    for (const item of exclude) {
      const [name, port] = item.split(":");
      if (!name || (port && port !== (address.port || "443"))) continue;
      const domain = name.replace(/^\*?\./, "");
      if (name === "*" || address.hostname === domain || address.hostname.endsWith("." + domain))
        return;
    }
    if (!value) return;
  }
  requireCondition(
    typeof value === "string" && !/[\s\\?#]/.test(value),
    "proxy_configuration_invalid",
  );
  let proxy;
  try {
    proxy = new URL(value);
  } catch {
    throw new PreparationFailure("proxy_configuration_invalid");
  }
  requireCondition(
    proxy.hostname &&
      ["http:", "https:", "socks5:", "socks5h:"].includes(proxy.protocol) &&
      (!proxy.pathname || proxy.pathname === "/"),
    "proxy_configuration_invalid",
  );
  return proxy;
}

async function connectProxy(proxy, address, signal) {
  const host = proxy.hostname.replace(/^\[|\]$/g, "");
  const username = decodeURIComponent(proxy.username);
  const password = decodeURIComponent(proxy.password);
  if (proxy.protocol.startsWith("socks")) {
    const { connect } = await import("node:net");
    const socket = connect({ host, port: Number(proxy.port || 1080), signal });
    socket.setTimeout(10000, () =>
      socket.destroy(new PreparationFailure("download_network_error", true)),
    );
    // RFC 1928 and RFC 1929. Keep each reply bounded, even when fragmented.
    const reader = socket.iterator({ destroyOnReturn: false });
    let pending = Buffer.alloc(0);
    const read = async (length) => {
      while (pending.length < length) {
        const chunk = await reader.next();
        requireCondition(!chunk.done && chunk.value.length <= 1024, "proxy_response_invalid");
        pending = Buffer.concat([pending, chunk.value]);
      }
      const response = pending.subarray(0, length);
      pending = pending.subarray(length);
      return response;
    };
    try {
      const method = username ? 2 : 0;
      socket.write(Buffer.from([5, 1, method]));
      requireCondition(
        (await read(2)).equals(Buffer.from([5, method])),
        "proxy_authorization_failed",
      );
      if (username) {
        const account = Buffer.from(username);
        const secret = Buffer.from(password);
        requireCondition(
          account.length <= 255 && secret.length <= 255,
          "proxy_configuration_invalid",
        );
        socket.write(Buffer.from([1, account.length, ...account, secret.length, ...secret]));
        requireCondition((await read(2)).equals(Buffer.from([1, 0])), "proxy_authorization_failed");
      }
      const destination = Buffer.from(address.hostname);
      requireCondition(destination.length <= 255, "proxy_configuration_invalid");
      const port = Number(address.port || 443);
      socket.write(
        Buffer.from([5, 1, 0, 3, destination.length, ...destination, port >> 8, port & 255]),
      );
      const [version, result, reserved, type] = await read(4);
      requireCondition(
        version === 5 && reserved === 0 && [1, 3, 4].includes(type),
        "proxy_response_invalid",
      );
      if (result)
        throw new PreparationFailure("proxy_connection_failed", [3, 4, 5, 6].includes(result));
      const length = type === 3 ? (await read(1))[0] : type === 1 ? 4 : 16;
      await read(length + 2);
      requireCondition(!pending.length, "proxy_response_invalid");
      await reader.return();
      return socket;
    } catch (error) {
      socket.destroy();
      throw error;
    }
  }

  // Support the launcher on Node versions predating Agent.proxyEnv.
  const { request } =
    proxy.protocol === "https:" ? await import("node:https") : await import("node:http");
  const target = address.hostname + ":" + (address.port || "443");
  const headers = { Host: target };
  if (username)
    headers["Proxy-Authorization"] =
      "Basic " + Buffer.from(username + ":" + password).toString("base64");
  return new Promise((resolve, reject) => {
    const connection = request({
      method: "CONNECT",
      host,
      port: proxy.port || (proxy.protocol === "https:" ? 443 : 80),
      path: target,
      headers,
      agent: false,
      signal,
    });
    connection.setTimeout(10000, () =>
      connection.destroy(new PreparationFailure("download_network_error", true)),
    );
    connection.once("error", reject);
    connection.once("connect", (response, socket, head) => {
      if (response.statusCode === 200 && !head.length) return resolve(socket);
      socket.destroy();
      reject(
        new PreparationFailure(
          "proxy_connection_failed",
          [408, 429, 500, 502, 503, 504].includes(response.statusCode),
          retryAfter(response.headers["retry-after"]),
        ),
      );
    });
    connection.end();
  });
}

async function createAgent(address, signal) {
  const { Agent } = await import("node:https");
  const agent = new Agent({ keepAlive: false });
  const proxy = resolveProxy(address);
  if (proxy) {
    const { connect } = await import("node:tls");
    agent.createConnection = (_, complete) => {
      connectProxy(proxy, address, signal)
        .then((socket) => connect({ socket, servername: address.hostname, signal }))
        .then((connection) => complete(null, connection), complete);
    };
  }
  return agent;
}

// A source can stay connected and still be too slow to finish in time. Leave at
// least half of the remaining time for the other source.
function isTooSlow(state, size, receivedBytes, elapsed) {
  if (elapsed < SPEED_SAMPLE_MILLISECONDS) return false;
  const remaining = state.deadlineAtUnixSeconds * 1000 - Date.now();
  return ((size - state.downloadedBytes) / receivedBytes) * elapsed > remaining / 2;
}

async function download(release, state) {
  const { get } = await import("node:https");
  const offset = inspect(release.partial)?.size ?? 0;
  const { size, url, mirrorUrl } = release.artifact;
  requireCondition(offset <= size, "size_mismatch");
  state.downloadedBytes = offset;
  if (offset === size) return;
  const headers = { "Accept-Encoding": "identity" };
  if (offset) headers.Range = "bytes=" + offset + "-";
  let agent;
  const withdrawal = new AbortController();
  const signal = AbortSignal.any([
    withdrawal.signal,
    AbortSignal.timeout(Math.max(1, state.deadlineAtUnixSeconds * 1000 - Date.now())),
  ]);
  let address = new URL(state.downloadOrigin === "mirror" ? mirrorUrl : url);
  const timer = setInterval(() => {
    try {
      release.checkInstallation();
    } catch (error) {
      withdrawal.abort(error);
    }
  }, 1000);
  try {
    for (let i = 0; i < 5; i++) {
      requireCondition(
        address.protocol === "https:" && !address.username && !address.password,
        "download_response_invalid",
      );
      agent?.destroy();
      agent = await createAgent(address, signal);
      release.checkInstallation();
      const response = await new Promise((resolve, reject) => {
        const request = get(address, { agent, signal, headers }, resolve);
        request.on("error", reject);
        request.setTimeout(10000, () =>
          request.destroy(new PreparationFailure("download_network_error", true)),
        );
      });
      try {
        const status = response.statusCode;
        if ([301, 302, 303, 307, 308].includes(status) && response.headers.location) {
          address = new URL(response.headers.location, address);
          continue;
        }
        if (status >= 400) {
          const transient = [408, 429, 500, 502, 503, 504].includes(status);
          throw new PreparationFailure(
            "download_http_" + status,
            transient,
            retryAfter(response.headers["retry-after"]),
          );
        }
        requireCondition(status === (offset ? 206 : 200), "download_response_invalid");
        if (offset)
          requireCondition(
            response.headers["content-range"] === "bytes " + offset + "-" + (size - 1) + "/" + size,
            "download_range_invalid",
          );
        requireCondition(
          Number(response.headers["content-length"] ?? 0) <= size - offset,
          "size_mismatch",
        );
        release.checkInstallation();
        const file = openPartial(release.partial, offset);
        const transferStarted = performance.now();
        try {
          for await (const chunk of response) {
            requireCondition(state.downloadedBytes + chunk.length <= size, "size_mismatch");
            requireCondition(writeSync(file, chunk) === chunk.length, "partial_write_failed");
            state.downloadedBytes += chunk.length;
            if (
              mirrorUrl &&
              !state.hasLeftSlowOrigin &&
              isTooSlow(
                state,
                size,
                state.downloadedBytes - offset,
                performance.now() - transferStarted,
              )
            )
              throw new PreparationFailure("download_too_slow", true);
          }
        } finally {
          closeSync(file);
        }
        if (state.downloadedBytes < size)
          throw new PreparationFailure("download_interrupted", true);
        return;
      } finally {
        response.destroy();
      }
    }
    throw new PreparationFailure("download_response_invalid");
  } catch (error) {
    if (withdrawal.signal.aborted) throw withdrawal.signal.reason;
    if (signal.aborted) throw new PreparationFailure("preparation_timeout", true);
    if (TRANSIENT.has(error.code)) throw new PreparationFailure("download_network_error", true);
    throw error;
  } finally {
    clearInterval(timer);
    agent?.destroy();
  }
}

async function publish(release, state, token, repair) {
  const { gunzipSync } = await import("node:zlib");
  const { size, sha256, executableSize, executableSha256 } = release.artifact;
  requireCondition(inspect(release.partial)?.size === size, "size_mismatch");
  const archive = readFileSync(release.partial);
  verify(archive, size, sha256);
  let bytes;
  try {
    bytes = gunzipSync(archive, { maxOutputLength: executableSize });
  } catch {
    throw new PreparationFailure("gzip_invalid");
  }
  verify(bytes, executableSize, executableSha256);
  const directory = join(release.directory, ".publish-" + token);
  const executable = join(directory, basename(release.executable));
  mkdirSync(directory, { mode: 0o700 });
  try {
    writeFileSync(executable, bytes, { mode: 0o700, flag: "wx" });
    verify(readFileSync(executable), executableSize, executableSha256);
    requireCondition(readMetadata(join(release.directory, "claim", "owner.json"))?.token === token);
    release.checkInstallation();
    state.phase = "publish";
    writeMetadata(release.journal, state);
    const remaining = state.deadlineAtUnixSeconds * 1000 - Date.now();
    if (remaining <= 0) throw new PreparationFailure("preparation_timeout", true);
    const args = ["__publish-marketplace", MANIFEST, token];
    if (repair) args.push("--repair");
    // Only the freshly verified CLI can enter native publication and use guards.
    const code = await new Promise((resolve, reject) => {
      const child = spawn(executable, args, {
        env: release.environment(),
        shell: false,
        windowsHide: true,
        stdio: "ignore",
        timeout: remaining,
      });
      child.once("error", reject);
      child.once("close", resolve);
    });
    requireCondition(code === 0 && release.isReady(true), "publication_failed");
  } finally {
    if (inspect(executable)) unlinkSync(executable);
    rmdirSync(directory);
  }
}

function newAttempt(release, previous, host) {
  const started = now();
  const attemptId = loadCrypto().randomBytes(32).toString("hex");
  return {
    attemptId,
    artifactAttemptId: attemptId,
    startedAtUnixSeconds: started,
    deadlineAtUnixSeconds: started + readLimit("HIPO_RUNTIME_DOWNLOAD_TIMEOUT_SECONDS", 600),
    state: "preparing",
    phase: "download",
    artifactIdentity: release.identity,
    downloadOrigin: host === "workbuddy" && release.artifact.mirrorUrl ? "mirror" : "primary",
    originFallbacks: 0,
    hasLeftSlowOrigin: false,
    networkFailures: 0,
    downloadedBytes: 0,
    lastErrorCode: "",
    nextAttemptAt: 0,
    retryCount: previous?.retryCount ?? 0,
  };
}

function recordFailure(state, error) {
  state.state = "failed";
  state.lastErrorCode = error instanceof PreparationFailure ? error.code : "preparation_failed";
  state.nextAttemptAt = 0;
  if (error.canRetry) {
    const delay = RETRY_SECONDS[Math.min(state.retryCount, RETRY_SECONDS.length - 1)];
    state.nextAttemptAt = Math.max(now() + delay, error.retryAt);
    state.retryCount++;
  }
}

async function advance(release, state, token, repair) {
  const budget = readLimit("HIPO_RUNTIME_DOWNLOAD_ATTEMPTS", 3);
  while (true) {
    release.checkInstallation();
    if (now() >= state.deadlineAtUnixSeconds)
      throw new PreparationFailure("preparation_timeout", true);
    if (state.networkFailures >= budget)
      throw new PreparationFailure("download_network_error", true);
    state.phase = "download";
    writeMetadata(release.journal, state);
    try {
      await download(release, state);
      break;
    } catch (error) {
      // Slowness is not a failure: it spends neither a retry nor the one
      // fallback, so a source that fails next can still return to the first.
      if (error.code === "download_too_slow") {
        state.hasLeftSlowOrigin = true;
        state.downloadOrigin = state.downloadOrigin === "primary" ? "mirror" : "primary";
        continue;
      }
      const unavailable = error.code === "download_http_403" || error.code === "download_http_404";
      if (!error.canRetry && !unavailable) throw error;
      const canSwitch = state.originFallbacks === 0 && release.artifact.mirrorUrl;
      if (canSwitch) {
        state.downloadOrigin = state.downloadOrigin === "primary" ? "mirror" : "primary";
        state.originFallbacks = 1;
      } else if (unavailable) {
        throw error;
      }
      state.networkFailures++;
      if (state.networkFailures >= budget || error.retryAt > now()) throw error;
    }
  }
  release.checkInstallation();
  state.phase = "verify";
  writeMetadata(release.journal, state);
  await publish(release, state, token, repair);
}

export class MarketplaceRelease {
  static hooks = PACKAGE.hooks;
  static hosts = HOSTS;
  static root = DIRECTORY;

  constructor(verifyMachine = false, host) {
    const home = resolveHome();
    requireCondition(isAbsolute(home), "unsafe_directory");
    this.version = PACKAGE.manifest.runtimeVersion;
    this.serverName = PACKAGE.pluginID + "-plugin";
    this.root = join(home, PACKAGE.directory);
    this.host = host;
    this.installation = process.env.HIPO_CLI_INSTALLATION_ID;
    this.checkInstallation();
    const records = join(this.root, "state", "releases");
    const receipt = checkDirectory(records) && readMetadata(join(records, this.version + ".json"));
    this.platform = nativePlatform(verifyMachine, receipt);
    this.artifact = validatePin(this.platform);
    this.directory = join(this.root, "state", "preparations", this.version, this.platform);
    this.journal = join(this.directory, "state.json");
    this.partial = join(this.directory, "runtime.gz");
    this.identity = [this.version, this.platform, this.artifact.sha256, this.artifact.size].join(
      "/",
    );
    this.executable = join(
      this.root,
      "versions",
      this.version,
      process.platform === "win32" ? "hipohipo.exe" : "hipohipo",
    );
  }

  checkInstallation() {
    const state = join(this.root, "state");
    const history = checkDirectory(state)
      ? readMetadata(join(state, "selection-history.json"))
      : undefined;
    const withdrawal = history?.withdrawalId;
    requireCondition(
      withdrawal === undefined ||
        (typeof withdrawal === "string" && withdrawal && history.withdrawalComplete === true),
      "installation_withdrawn",
    );
    const id = withdrawal ?? history?.installationId ?? "";
    requireCondition(
      typeof id === "string" && id.length <= 256 && !id.includes("\0"),
      "installation_invalid",
    );
    const token = "v1:" + id;
    requireCondition(
      this.installation === undefined || this.installation === token,
      "installation_changed",
    );
    if (id) {
      const hosts = this.host ? [this.host] : HOSTS;
      const selected = [...hosts].find(hasMarketplaceRegistration);
      requireCondition(selected, "installation_withdrawn");
      this.host = selected;
    }
    this.installation = token;
  }

  environment() {
    this.checkInstallation();
    return {
      ...process.env,
      HIPO_CLI_INSTALLATION_ID: this.installation,
      HIPO_PLUGIN_INSTALLATION_ROOT: DIRECTORY,
      HIPO_CAPTURE_HOST: this.host ?? "",
    };
  }

  // Pin only the non-secret local selection across preparation. The Go entry
  // still verifies credentials, conversation access and permissions at dispatch.
  target(host) {
    const canonical = ["cursor", "cursor-plugin"].includes(host) ? "claude-code" : host;
    const data = process.env.XDG_DATA_HOME;
    const root =
      process.platform === "darwin"
        ? join(homedir(), "Library", "Application Support", PACKAGE.stateDirectory)
        : process.platform === "win32"
          ? join(process.env.APPDATA, PACKAGE.stateDirectory)
          : join(
              data && isAbsolute(data) ? data : join(homedir(), ".local", "share"),
              PACKAGE.stateSlug,
            );
    const origin = loadCrypto().createHash("sha256").update(PACKAGE.serviceOrigin).digest("hex");
    const directory = join(root, "host-state-v1", PACKAGE.channel, canonical, origin);
    const selection = readMetadata(join(directory, "host.json"));
    const cancellation = inspect(join(directory, "login-cancelled"));
    // A first launch creates an anonymous user before any account is bound.
    const user = selection?.currentAccountId ? selection.currentUserId : undefined;
    return JSON.stringify([
      selection?.currentAccountId,
      user,
      cancellation?.mtimeMs,
      cancellation?.ino,
    ]);
  }

  setupDeadline(started) {
    const seconds = Number(process.env.HIPO_SETUP_WAIT_TIMEOUT_SECONDS || 30);
    const inherited = Number(
      process.env.HIPO_SETUP_DEADLINE_UNIX_SECONDS || Number.MAX_SAFE_INTEGER,
    );
    requireCondition(
      Number.isInteger(seconds) && seconds > 0 && seconds <= 30 && Number.isSafeInteger(inherited),
    );
    // Include time spent launching or handshaking and leave room for a reply.
    return Math.min(started + seconds * 1000, inherited * 1000) - 100;
  }

  pending() {
    const state = this.readState();
    const stopped = state?.state === "failed" && !state.nextAttemptAt;
    return {
      status: stopped ? "setup_failed" : "setup_pending",
      state: state?.state === "ready" ? "missing" : (state?.state ?? "missing"),
      attemptId: state?.attemptId,
      phase: state?.phase,
      downloadedBytes: state?.downloadedBytes,
      nextAction: stopped ? "inspect_error" : "continue_setup",
      lastErrorCode: state?.lastErrorCode,
      nextAttemptAt: state?.nextAttemptAt,
      operationExecuted: false,
      execution: "not_dispatched",
    };
  }

  isReady(checkBytes = false) {
    this.checkInstallation();
    const records = join(this.root, "state", "releases");
    // Match the canonical Build record accepted by the native release reader.
    const receipt =
      checkDirectory(records) &&
      readMetadata(join(records, this.version + ".json"), {
        channel: PACKAGE.channel,
        version: this.version,
        platform: this.platform,
        executableSha256: this.artifact.executableSha256,
        executableSize: this.artifact.executableSize,
      });
    if (!checkDirectory(dirname(this.executable))) return false;
    const info = inspect(this.executable);
    if (!info) return false;
    // Native publication installs the file before its canonical receipt, so an
    // interrupted owner leaves one without the other. Never launch unrecorded
    // bytes. The next preparation lets the native publisher verify and record them.
    if (!receipt) return false;
    if (info.size !== this.artifact.executableSize) {
      if (checkBytes) return false;
      throw new PreparationFailure("size_mismatch");
    }
    return (
      !checkBytes ||
      loadCrypto().createHash("sha256").update(readFileSync(this.executable)).digest("hex") ===
        receipt.executableSha256
    );
  }

  readState() {
    if (!checkDirectory(this.directory)) return;
    const state = readMetadata(this.journal);
    if (!state) return;
    state.retryCount ??= 0;
    state.nextAttemptAt ??= 0;
    state.hasLeftSlowOrigin ??= false;
    requireCondition(
      state.artifactIdentity === this.identity &&
        typeof state.attemptId === "string" &&
        /^[a-zA-Z0-9][a-zA-Z0-9._-]{0,159}$/.test(state.attemptId) &&
        ["preparing", "failed", "ready"].includes(state.state) &&
        ["download", "verify", "publish", "ready"].includes(state.phase) &&
        (state.downloadOrigin === "primary" ||
          (state.downloadOrigin === "mirror" && this.artifact.mirrorUrl)) &&
        [0, 1].includes(state.originFallbacks) &&
        typeof state.hasLeftSlowOrigin === "boolean" &&
        [0, 1, 2, 3].includes(state.networkFailures) &&
        [
          state.retryCount,
          state.nextAttemptAt,
          state.startedAtUnixSeconds,
          state.deadlineAtUnixSeconds,
          state.downloadedBytes,
        ].every((value) => Number.isSafeInteger(value) && value >= 0) &&
        state.startedAtUnixSeconds > 0 &&
        state.deadlineAtUnixSeconds > state.startedAtUnixSeconds &&
        state.deadlineAtUnixSeconds - state.startedAtUnixSeconds <= 600 &&
        state.downloadedBytes <= this.artifact.size,
    );
    return state;
  }

  recordMissedStart(host) {
    this.checkInstallation();
    // Retain one local observation per host. No session, transcript or account data.
    checkDirectory(this.directory, true);
    writeMetadata(join(this.directory, host + "-missed-start.json"), { host, observedAt: now() });
  }

  signal(host, repair = false) {
    const state = this.readState();
    if (
      state?.state === "failed" &&
      ((!state.nextAttemptAt && !repair) || state.nextAttemptAt > now())
    )
      return false;
    const worker = spawn(process.execPath, repair ? [MODULE] : [MODULE, "--background", host], {
      env: this.environment(),
      detached: true,
      windowsHide: true,
      shell: false,
      stdio: "ignore",
    });
    worker.once("error", () => process.stderr.write("Hipohipo CLI preparation could not start.\n"));
    worker.unref();
    return true;
  }

  async wait(host, deadline, signal, repair = false) {
    if (signal.aborted || Date.now() >= deadline) return false;
    if (this.isReady()) return true;
    const previous = this.readState();
    if (!this.signal(host, repair)) return false;
    while (Date.now() < deadline && !signal.aborted) {
      if (this.isReady()) return true;
      const state = this.readState();
      if (
        state?.state === "failed" &&
        (previous?.state !== "failed" || state.attemptId !== previous.attemptId)
      )
        return false;
      await sleep(Math.min(100, deadline - Date.now()), undefined, { signal });
    }
    return false;
  }

  async prepare(host, repair) {
    requireCondition(
      JSON.stringify(readMetadata(MANIFEST)) === JSON.stringify(PACKAGE.manifest),
      "manifest_mismatch",
    );
    if (this.isReady(repair)) return "verified";
    checkDirectory(this.directory, true);
    const until = now() + 600;
    let owner;
    while (!(owner = claim(this.directory))) {
      if (!repair) return "preparing";
      if (now() >= until) throw new PreparationFailure("preparation_timeout");
      await sleep(150);
      this.checkInstallation();
      // Avoid a second claim when the owner has already verified and published.
      if (!checkDirectory(join(this.directory, "claim")) && this.isReady(true)) return "verified";
    }
    try {
      if (this.isReady(repair)) return "verified";
      const previous = this.readState();
      if (previous?.state === "failed") {
        if (previous.nextAttemptAt > now()) return "pending";
        if (!previous.nextAttemptAt && !repair) throw new PreparationFailure("retry_stopped");
        // Publication may have been blocked by a running process. Reverify the
        // retained archive instead of requiring another download to retry it.
        if (
          !previous.nextAttemptAt &&
          previous.lastErrorCode !== "publication_failed" &&
          inspect(this.partial)
        )
          unlinkSync(this.partial);
      }
      const state = previous?.state === "preparing" ? previous : newAttempt(this, previous, host);
      try {
        await advance(this, state, owner.token, repair);
      } catch (error) {
        this.checkInstallation();
        recordFailure(state, error);
        writeMetadata(this.journal, state);
        throw error;
      }
      this.checkInstallation();
      Object.assign(state, {
        state: "ready",
        phase: "ready",
        lastErrorCode: "",
        nextAttemptAt: 0,
        retryCount: 0,
      });
      writeMetadata(this.journal, state);
      unlinkSync(this.partial);
      return "published";
    } finally {
      await owner.release();
    }
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  try {
    const repair = args.length === 0;
    requireCondition(
      repair || (args.length === 2 && args[0] === "--background" && HOSTS.has(args[1])),
      "invalid_arguments",
    );
    const host = repair && HOSTS.size === 1 ? [...HOSTS][0] : args[1];
    const status = await new MarketplaceRelease(true, host).prepare(host, repair);
    if (repair) process.stdout.write(JSON.stringify({ status }) + "\n");
  } catch (error) {
    const reason =
      error instanceof PreparationFailure
        ? error.code
        : ["EPERM", "EACCES", "ENOENT", "EEXIST", "ETIMEDOUT", "EBUSY"].includes(error.code)
          ? error.code
          : "preparation_failed";
    process.stderr.write("Hipohipo CLI preparation: " + reason + "\n");
    process.exitCode = 1;
  }
}
