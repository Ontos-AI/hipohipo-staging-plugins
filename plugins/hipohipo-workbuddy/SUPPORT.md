# Support and diagnostics

Report issues in [Ontos-AI/hipohipo-plugins](https://github.com/Ontos-AI/hipohipo-plugins/issues).
Include the plugin version, client and client version, OS/CPU, installation
route, safe `status` output, and a minimal synthetic reproduction. Do not attach
credentials, SQLite files, real transcripts, or screenshots with private content.
Agents use supported CLI/API operations and explain required UI actions to the
user instead of operating the interface.

## Cursor display names

The plugin card uses **Hipo Hipo**. Its installation
identifier remains `hipohipo`. Refresh the marketplace and update through the
original installation route if the card still shows `hipohipo`.

The **Ontos Ai Hipohipo Plugins** section heading is a separate Cursor
marketplace display name. If the user wants to change it, ask them to open
**Manage**, select that marketplace, edit its name to **Hipo Hipo**, and save.
Do not automate the interface. This label does not affect plugin functionality.
Keep the repository URL and identifiers unchanged. Reinstalling the plugin,
renaming its identifier or clearing credentials is unnecessary.

## Archive verification and safe extraction

Before running a downloaded package, verify its complete filename against the
published SHA256 checksum. For WorkBuddy, also verify the size and SHA256 in the
official domestic release index. Extract into a new directory and reject absolute
paths, directory traversal, symbolic or hard links, and special files. Confirm
`release.json` version and `sourceCommit` match the selected official release's
provenance. Do not execute an archive that fails these checks.

## Connection and login

### Installation errors

Use the independent installer's result and `repair` command with the same host
and verified configuration root. A native command can fail after changing some
state; the installer reports actual selection, preserves recovery evidence and
never claims current MCP loading from exit zero alone. Unknown source ownership,
modified backups, busy unknown locks and unsupported native capabilities require
inspection. Avoid editing private registries or using uninstall/reinstall to
repair a partially applied installation.

An absent PATH entry is not proof that the app is uninstalled. Preserve the
selected profile. A timeout stops only this invocation's child process tree.

### Installing several apps at once

`install --hosts codex,workbuddy` installs each named app in turn through the
same install as `--host`, and prints one result whose `hosts` list holds each
app's result in the order named. An app whose own configuration directory does
not exist on this computer is skipped with `status: not_present` and nothing
is written for it. Cursor and Claude Code share one installation, so it runs
once and both report it. One app's failure does not stop the others; the
command fails only when an app failed and none was installed.

### WorkBuddy recovery

Run the installer again for WorkBuddy and keep its error, operation ID and exit
status. The installer registers Hipo in WorkBuddy itself; it does not need
WorkBuddy's bundled CLI.

- `nextAction: enable_in_workbuddy`: Hipo is installed but not enabled. Enable
  HipoHipo on WorkBuddy's plugin page.
- `status: unmanaged` or `nextAction: run_install`: run `install --host workbuddy`.
  It takes over a WorkBuddy marketplace that serves only Hipo.
- Hooks and skills work but no Hipo MCP tools appear: run `install --host workbuddy`
  to correct the plugin's cache folder name, then start a new WorkBuddy
  conversation. WorkBuddy reloads its plugin list when a conversation starts,
  so the tools can first appear in the conversation after that. Restart
  WorkBuddy if they still do not appear.
- `errorCode: lock_busy`: WorkBuddy is saving its settings or plugins. Run the
  same command again.
- WorkBuddy's `settings.json` is not plain JSON: the installer does not edit a
  file with comments or trailing commas. Remove them, or enable HipoHipo on
  WorkBuddy's plugin page.

### Codex host recovery

If the default Codex UI requests sign-in despite `codex login status` confirming
the existing account, check the active profile and redacted native diagnostics
(`codex doctor --json` when available). For a stale background server, use the
supported daemon restart, for example `codex app-server daemon restart` when exposed
by this installation's help, then reopen normally and verify MCP.
Do not replace credentials. A successful daemon-bypass launch does not establish
that the app will connect when opened normally.

### Login and runtime preparation

- Call `auth.status` then `auth.login`. When the MCP login tool is absent,
  use `auth-status` and `login` in the installed package with the same host
  and configuration. Approval and cancellation apply to both interfaces.
- `continue_setup` means run the same command again. With
  `complete_browser_consent`, show the returned public link or device code
  and continue after approval. Only `authorized` confirms sign-in.
- A pending runtime can continue through `login` or `runtime-prepare`.
  Use `runtime-retry` after a terminal preparation failure. Status observes
  the attempt. It does not start or retry it.
- Reuse existing grants, including read-only grants. For another app,
  `login --reuse-only` checks whether it can obtain a grant without browser
  consent. Keep credentials in their original app.
- If CLI and MCP disagree, verify the active profile and use its matching
  `--configuration-root`. Keep diagnostics in tool output unless the user
  requests them or needs them to resolve a failure.
- Authorization needs the same live callback or device consent attempt.
  For `authorizationMode: device`, show `verificationUriComplete` and the
  public `userCode` when available. An explicit `login --device` supports
  another computer. A failed or cancelled attempt needs a new user request.

### Installation diagnostics

Use the installed entry with the verified active client's `HOST` and existing
configuration environment. These status commands do not start login:

```sh
hipohipo-installer status --host HOST
./hipohipo status --host HOST
./hipohipo --help
```

Retain stdout/stderr and the actual exit code before summarizing a failure.

### Confirm the current connection

Use the host's supported reload and retry tool discovery a few times. Compare
native `auth.status` and its `serverVersion` with the installed manifest.
A `runtimeVersion` can name a preparation target. Use `localInstanceId` to
identify the local instance. Installer historical observations do not establish
current-session loading. Reuse authorization and do not reinstall or repeat login
to refresh tools. When CLI and MCP disagree, use the verified profile. Avoid
guessing `--state-dir` or using the default home directory or another profile's installation.

Claude Code supports `/reload-plugins`. An integration that owns the running
Codex app-server can use `config/mcpServer/reload`. In Cursor, quit and reopen
normally. Once WorkBuddy reports MCP ready, try a new conversation. If tools
still fail to load, quit and reopen it normally.

If the host displays a Hook trust prompt, review the commands through its
native UI (Codex CLI: `/hooks`, when available). Do not bypass that review.
Report only each app's outcome and anything the user needs to do.

### CLI fallback

Use this path when the just-installed, enabled MCP server is still missing
after reload. A missing individual tool, disabled service, denied permission,
cancellation or uncertain dispatch ends fallback.

Use the installer-selected `toolCli` executable and its host and configuration
root. `tools list` and `tools describe TOOL` read the ordinary MCP catalog
offline, even before runtime preparation. `tools call TOOL` uses the plugin's
MCP dispatcher. Tool-specific permissions, optional
availability and local handlers still apply. MCP Apps controls need their
host UI. Use `--thread-id` with the verified native thread for tools that
need conversation context.

```sh
./hipohipo tools list --host HOST --configuration-root ROOT
./hipohipo tools describe TOOL --host HOST --configuration-root ROOT
./hipohipo tools call TOOL --host HOST --configuration-root ROOT --expect-account ACCOUNT --args-stdin
```

Pass one UTF-8 JSON object on stdin. Take `ACCOUNT` from the starting app's
`identity.accountId` for account-scoped calls. Windows uses `hipohipo.cmd`.

The CLI preserves the MCP result under `result`. `not_dispatched` and
`unknown` distinguish a rejected operation from an uncertain dispatch.
An uncertain dispatch is terminal for that operation. Only native
`auth.status` confirms this chat's MCP connection.

### First-question handoff

Summarize the selected apps briefly. Only the starting app must be installed
and authorized. Use its `brainNotices` first, then `brain.list` if needed.
Keep the exact Brain and question, including the original text when optional
`afterAuthorization.suggestionFormat` formatting is unavailable or differs.
A shared invitation keeps the exact Brain filter on every page. For a general
invitation, use the first named notice to scope the directory when available.

Finish installation without waiting for a reply. Prefer an unsent draft
that preserves existing input. If that fails or is unavailable, try a
nonblocking popup showing the Brain and question with Send and Cancel.
If it would block, is unavailable, fails, times out or closes without a
choice, show one copyable line in the starting chat. Never poll.

Handle the first explicit decision in this turn or later in the same chat.
Cancel ends the invitation with a “question not sent” reply and no search.
Dismissal or silence leaves the invitation open. Ignore late events once resolved.
Send authorizes one `library.search` in the same Brain and account. For this
invitation always pass the displayed `brainName` and submitted `query`.
Pin CLI calls to the sign-in account with `--expect-account`. Honor
edits and use the original question for the unchanged recommendation line.
Never retry an uncertain dispatch. Cite files and available pages without
repeating the installation summary.

### Preparation and rejected credentials

Retained lock files are not evidence that preparation is still running.
Use the returned status and logs to diagnose it. Directory deletion is not
required to prepare, retry or write diagnostics. Do not
rename/delete locks, disable a host safety shim, manually download a runtime or
invoke internal publication commands to work around an error.

Downloads continue from the stored offset only after a matching HTTP 206 range
response. `download_resume_unsupported` and `download_range_invalid` are terminal;
inspect the download service or intermediary before an explicit retry. Network
failures are counted across calls (at most three); a normal 30-second call expiry
is not a network failure. An attempt's 600-second limit never resets during
continuation. Archive and executable verification must finish before `ready` is
reported. `inspect_error` identifies identity, local storage, permission or
service failures requiring diagnosis; it is not a prompt to retry indefinitely.

WorkBuddy prefers the pinned mainland mirror; other hosts prefer the primary
source. One network fallback preserves the same partial artifact, deadline and
cumulative failure count. The persisted source survives later calls. Range and
integrity failures stop instead of trying another source. A stalled transport
can time out before the call budget, while healthy slow progress can continue.

After timeout or network failure, an explicitly requested `runtime-retry` creates
a new attempt and can resume the retained archive when version, platform, full
digest and size match. The new attempt has its own bounded deadline and network
budget. Integrity/Range failures, unsafe files and unknown or mismatched artifact
identity are not reused. The final digest must still match before use; no
manual downloads, lock cleanup or timeout override is needed.

Explicit login reuses a valid grant and refreshes an expired one. Only
`invalid_grant`/`invalid_client` invalidates the old credential for this instance
and continues once to new authorization. Status remains observational. New
consent denial/cancellation/expiry returns `request_login_retry`; network,
credential-store and service errors return `inspect_error` without replacing a
valid grant. Do not clear another instance's credentials or a retained legacy
shared grant to repair one installation.

Device creation persists continuation and returns immediately without polling.
Later calls poll for at most 30 seconds, limited by the call budget and original
code expiry. They do not open another page or issue another code.
For device login, a successful browser page confirms consent, not local token
redemption. Repeat `login` with the same instance arguments: it continues the
original code in bounded foreground calls after the previous process exits, preserving
expiry and polling backoff. `auth-status` only reads local state; an unchanged
`updatedAt` does not prove the server is still pending. If the code has expired,
wait for a new explicit login request. Private continuation records and tokens
must never be attached to bug reports.

A stopped login from a version that did not save private continuation cannot
recover its original device code. `authorization_interrupted` explains this
case: wait for the code to expire, then explicitly request login again. Discarding
it sooner requires an explicit logout request; do not clear credentials or start
another flow automatically. Service or storage errors preserve recoverable device
state and return `inspect_error`; after resolving the cause, continue `login`
with the same instance arguments.

Explicit CLI browser login owns its callback listener in the current process.
Announce the browser before the call, then wait for that invocation. WorkBuddy
should use `login --timeout-seconds 570` with a 600-second tool timeout. If a host
has a smaller limit, reduce the CLI budget and leave return time; do not change
host defenses. One deadline starts at the outer launcher and covers preparation,
refresh and consent. Preparation has its own 30-second slice; completing it does
not restrict subsequent browser consent to that slice. A joined consent retains
its original deadline. Timeout returns nonzero and `request_login_retry`; it does
not silently switch to device. Successful browser launch followed by page error,
denial or cancellation also does not trigger fallback. If the host kills the
command before its deadline, inspect that interruption rather than claim consent
is still running. MCP login and Hooks keep their existing execution model.

For browser-callback login, persisted pending status alone does not mean consent
is still running. An explicit login call continues an active attempt or replaces
one interrupted attempt. If the replacement also exits, inspect the reported
error before another explicit request; do not loop or launch parallel logins.

### Resolve the CLI instance

Read the installed package's MCP launch definition and the active host's native
installation/profile metadata. These inputs describe different directories:
the plugin directory contains `hipohipo`/`hipohipo.cmd`; the configuration root
identifies the host profile; the state directory contains Hipohipo's local data.
Do not substitute the package/cache directory for either of the latter two.

| Host argument | Configuration-root evidence |
| --- | --- |
| `cursor` | Active Cursor launch metadata, including `--user-data-dir`; when supplied by that launch, `VSCODE_PORTABLE` plus `user-data`, or `VSCODE_APPDATA` plus `Cursor`. |
| `workbuddy` | `WORKBUDDY_CONFIG_DIR` or `CODEBUDDY_CONFIG_DIR` supplied by the active app. If both exist, they must resolve to the same directory. |
| `codex` | The active app's `CODEX_HOME` or verified native profile metadata. |
| `claude-code` | The active app's `CLAUDE_CONFIG_DIR` or verified native profile metadata. |

An existing `plugin-instance.json` is non-secret metadata: its `host`,
`configurationRoot` and `stateDirectory` can confirm an already resolved
installation. Use that exact state directory, not a newly constructed sibling.
For a fresh instance, preserve the verified MCP data argument/environment,
including WorkBuddy's `CODEBUDDY_PLUGIN_DATA` or Claude's `CLAUDE_PLUGIN_DATA`.
Absence of an environment variable is not evidence that a default profile is
active. If metadata is still missing or conflicting, report which binding is
unresolved and pause login only; retain completed installation work.

## Rules and memories import

Use the Project's connection manager to import eligible user-level sources.
Each app/configuration instance has its own connection and short instance label.
Imports require an active independent connection with write permission. If the
selected older installation needs authorization, the manager waits for that
instance to prepare the existing Allow flow; no files are read while waiting.
An expired or cancelled request does not start later in the background.

All connections in a Project share its one active import slot. Wait for the
current task to settle before requesting another. Finished-file counts do not
measure Memory output: a successfully processed file can produce no Memory,
and source coverage can remain incomplete. Check the displayed results and
Evidence for the original source and import task.

An import waiting for WorkBuddy resumes when Hipohipo actually runs in a
WorkBuddy task. Opening the desktop alone does not establish availability.
Already submitted work can continue on Hipo while the plugin is absent.

## Conversation capture

- **No history is collected:** enable plugin Hooks and use a local Agent
  conversation. Start a new conversation after loading the plugin. Cursor may
  not attach newly loaded Hooks to an already-running session. Codex Hook
  settings depend on the client version; enable and trust the packaged Hooks
  through the client before testing capture.
  Claude Code on Windows needs its supported command shell, such as Git Bash.
- **Switching chats did not upload:** chat switching and window closing do not
  reliably signal session completion. Hooks trigger checks for unread messages;
  `sessionEnd` is not required. Later activity retries pending requests.
- **Pending or paused uploads:** use the bundled `auth-status` and `status`
  commands with the same verified `--host` and profile as MCP to diagnose
  authorization, network errors, and write permission.
  Reconnect with Full access when required. Logout does not disable collection
  or erase pending history; disable Hooks to stop collecting.
- **Capture remains pending while uploads succeed:** `pendingParts` and
  `pausedParts` describe actual upload work. `pendingCaptureEvents` counts
  retained Hook receipts, partitioned into `waitingForSourceEvents` (no supplied
  transcript path), `awaitingConfirmationEvents` (Hook correspondence is not
  yet established), and `recoveryEvents` (retained source/freshness evidence).
  These are event counts, not missing-message counts. `recoveryEvents` is the
  retained-Hook source/freshness category; `recoverySources` separately counts
  durable source-recovery tasks, including tasks whose Hooks are reconciled.
  `followUpSources` counts supplied sources retained for possible late writes
  after close, interruption, or error. A handled notification can retain this
  follow-up; it does not itself establish missing messages. Follow-up survives
  restart and tentative-text expiry, and runs on later plugin activity without
  a permanent background process. There is no deadline-based abandonment.
  Recovery continues from previously supplied paths without requiring another
  Hook. Do not add source counts to event counts. `queuedMessageVersions`
  counts versions durably handled by the local queue, including explicit
  truncation outcomes; `pendingMessageVersions` counts verified text that still
  lacks a representable user association. Continuous Codex raw history can
  advance across context compaction; only incomplete, sparse or unaligned
  observations retain the reliable full-history `offset`. A missing path
  requires later host evidence; the plugin does not discover other histories.
- **An older completion remains unconfirmed:** Claude requires an explicit
  native `prompt_id` for older-reply confirmation. Older clients that omit it
  do not gain an inferred association from the newest prompt. Cursor needs a
  previously corroborated `beforeSubmitPrompt` generation/prompt association;
  repeated prompts, reused generation IDs and rewritten anonymous sources
  remain conservative. A text-free Cursor Stop additionally requires its
  observed successful terminal record. Updated status does not imply the
  installed host delivers these fields; verify the affected client version.
- **Upload accepted but no memory:** admission and extraction are separate.
  Extraction is asynchronous and can fail or produce no reusable memory. Use
  the available Memory tools to check actual state instead of assuming success.

## Sharing a conversation

Use the sharing command from the conversation you intend to share. The helper
requires native session and selected-branch evidence; it refuses uncertain
history instead of guessing another session or uploading a file tail.

- **Cursor Desktop immediately after edit/resubmit rewind:** sharing may return
  `share_generation_in_progress`. Do not claim a share was created or substitute
  another conversation's history. Retain the error for support.
- **WorkBuddy command selection:** use fully typed
  `/hipohipo-staging:hipo-share`. Its `@skill` picker can pass unresolved placeholders and return
  `share_binding_missing`; that path is unreliable.
- **WorkBuddy Desktop fork:** local Desktop fork is unsupported. A bundled CLI
  or cloud fork is a separate capability.
- **Interrupted upload:** use the returned retry instruction in the same host
  and account. Retry retains the frozen original snapshot. An account change or
  an unrelated ordinary turn can prevent retry in the old command context.

## Upload limits

- **Change the limits:** create `upload-guard.json` in the plugin's settings
  directory with `maxFiles`, `maxBytes` and `pauseMinutes` (all positive). An
  invalid file turns the limits off and is recorded as an `upload_guard`
  diagnostic; it does not fall back to the defaults.
- **Unattended runs:** set `HIPO_UPLOAD_GUARD=pause`. An instruction over the
  limits then pauses uploads in that conversation instead of waiting for an
  answer.
- **Upload anyway later:** the upload-anyway command still uploads the files
  of the last instruction over the limits after other messages, until you pause
  or send another such instruction. During a pause it uploads nothing; resume
  first.
- **A command reached the model:** the Hipohipo hook did not run. Enable or
  reload it; the command did not take effect.
- **Attached files:** attachments do not count as named paths yet; only paths
  in the instruction's text do. Uploads of attached files count as files the
  Agent found.

## Documents and receipt updates

- **No document confirmation form:** saving is now chosen during connection
  authorization. Proactive saves use `source.parse_background`, which is hidden
  without verified background-save permission and write access. Refresh the tool
  list after authorization. A missing or denied tool means skip proactive
  saving; do not use `source.create` as a substitute. Explicit save requests
  continue to use `source.create`.
- **Source parsing failed:** report the original Source and error. Do not create
  another Source using a different upload mode merely to repeat a terminal parse
  failure. `knowhere_http_409` can mean parsing admission failed even when byte
  upload succeeded.
- **No response after a receipt update:** the plugin forwards updates for
  subscribed MCP receipts, but the client controls subscription, resource
  rereading, and whether another Agent turn runs. A receipt update is not a
  promise of automatic continuation. Hook uploads do not have MCP receipts.

## Platforms, updates, and removal

The packages provide native programs for macOS, Linux and Windows on x64 and
ARM64. Conversation capture requires a local client; Cursor Cloud Agent capture
is not included. Use each host's native declarations and the installer's reported shared entry.

For an ordinary update, keep the same entry, source and scope; do not disable or
uninstall it first. Keep one Hipohipo entry enabled in each client and follow
the [installation and update guide](https://hipohipo.ai/install/README.md) for
that source's update and loading flow. Preserve existing update preferences,
authorization and history.

Use the independent installer for package updates and migration. Preserve a
qualified native marketplace's update authority. Cursor and the default Claude
profile share one compatible installed entry; changing its enabled state or
removing it can affect both. Other profiles and host installations remain separate.
Retained native programs and active runtime leases must remain usable during
updates; deliberately cleaning old data is a separate operation.

Uninstalling does not delete data already uploaded to Hipohipo. To retain local
history when deliberately removing a plugin, use the client's supported keep-data
option when available and preserve existing Hipo data. Native uninstall behavior
depends on the client; do not assume every host-managed data directory is retained.
See [Privacy](PRIVACY.md) before logging out or deleting data.

Official client documentation: [Cursor plugins](https://cursor.com/docs/reference/plugins),
[Claude Code plugins](https://code.claude.com/docs/en/discover-plugins), and
[Codex plugins](https://developers.openai.com/codex/plugins).

## Telemetry controls

Run the bundled launcher with the same host/state directory as the plugin:

```sh
sh scripts/run.cmd telemetry status --host codex
sh scripts/run.cmd telemetry disable --host codex
sh scripts/run.cmd telemetry enable --host codex
```

Use `--host claude-code` for Claude Code or `--host cursor` for Cursor. Preserve
any state-directory override used by your client. On Windows, invoke
`scripts/run.cmd` directly. `HIPO_TELEMETRY_ENABLED=false` overrides enable;
restart existing client/plugin processes after changing their environment.
The saved disable preference is checked by running native processes.

Telemetry failures do not stop MCP calls or capture delivery. Local runtime
JSONL diagnostics remain available when export is disabled or offline. A missing
trace can reflect sampling, queue limits or shutdown; error/warning logs use an
independent pipeline. Never send real conversation or credential files for support.

## Hipo cards

In clients that display MCP Apps, explicit Hipo actions (saving a document,
writing a memory, pushing a Skill, Library, Memory and corpus search, and
reading a hand-off) and `auth.login` can display Hipo cards. The server controls
the enabled tools and sections. Cursor reads the policy through the plugin
because it drops result metadata. Cursor can display the built-in summary and
sign-in view when the policy permits them. A cached Cursor frame can remain
empty after a card is disabled. Business and terminal tool results continue
to work when the card policy is unavailable.

After an explicit logout, Cursor shows the failed tool call without a card.
Ask the Agent to sign in to open the login card through `auth.login`.

## Setup diagnostics

CLI and MCP authentication results can include `journeyId`, `diagnosticId`,
`logPath` and `hasPreservedState`. Include the returned identifiers and safe status
output in a support request. Inspect the indicated local log for the original
failure, omitting private content from reports. `hasPreservedState` means older
state was retained; it does not establish that its history moved into a new
account or grant. Missing remote diagnostics alone do not establish failure.

## Major-update notices

Hipohipo can announce a major update or an upcoming end of support in a tool
result or supported session/prompt Hook. These notices are advisory and do not
interrupt business operations, including after an announced support date.
Finish the current operation before following the installation/update guide.

Use the installed `hipohipo update-notice status --host <client>` with the active
profile to inspect notice response. The supported client values are `cursor`,
`claude-code`, `codex` and `workbuddy`. Notice response is enabled by default;
`update-notice disable` ignores both new and cached notices completely, and
`update-notice enable` enables it again. Add the same `--host` argument to each
command. Windows uses `hipohipo.cmd`. Change this preference only when requested.
It does not change the host's automatic-update setting or installer-owned background
checks; manual updates remain available.

Status rereads the effective installation when a notice is active. Its
`runningVersion` belongs to that CLI invocation, not another running MCP process.
An already-updated package requires verifying the current MCP and, if necessary,
normal host loading rather than another installation. Unknown or conflicting
installed versions require checking the host's supported installation information;
old package/cache directories are not proof of the active version. Preserve the
existing channel, scope, profile, authorization and history. Do not automatically
restart the host or retry a failed notice-driven update.

## Local health reminders

Installer 0.1.15 and later checks Hipo on this computer from its automatic update
check, at most once every 2 hours, and after a manual `install` or `update`. For
each app it enrolled, it reads whether Hipo is on, whether its hooks are trusted
and whether it is signed in. For Claude Code and Cursor it also reads whether the
CLI that runs background tasks is installed and signed in. The check never
installs or changes settings. Since installer 0.1.16, an app found signed out is
first signed in again without a page when another Hipo app on this computer is
signed in; only otherwise is it reported. An explicit logout stays in place. The result is
`health/local-agents.json` in the installer directory (`~/.hipohipo/installer`),
and a manual run lists the problems in `localAgentProblems`.

A Hipo tool result then names each problem and its fix once per app. Commands are
written with their full path, because neither `~/.local/bin` nor the plugin's own
directory is usually on `PATH`. For example, a signed-out Cursor CLI is fixed with
`~/.local/bin/cursor-agent login`; until then, Cursor tasks open in the Cursor
desktop app on macOS. Finish the user's current request first, then explain the
problem. Run a fix only when the user asks. A problem that is fixed and comes back
is named again. Hipo turned off on purpose is named once and then left alone. Since plugin 0.6.160, the app that makes the tool call is judged by its own MCP startup for hook trust, and its own sign-in is not named there: a tool call made signed out starts signing in, or says a sign-in is needed after a logout.

Since plugin 0.6.158, a conversation start in an app whose Hipo has no
credentials also starts signing in, once per sign-out: it refreshes the stored
grant, then reuses another signed-in Hipo app on this computer, and opens the
Hipo sign-in page only when neither works. It does not start after an explicit
logout or a failed sign-in, or in a Hipo task run.

Since plugin 0.6.159, a task dispatched to Claude Code or Cursor whose
background CLI is signed out opens in the desktop app as before, and also opens
that CLI's own sign-in page (`claude auth login --claudeai` or
`cursor-agent login`) with a system notice saying why, once per sign-out. Hipo's
own sign-in always comes first, because a task runs only after Hipo accepted it.
The installer shares the record that the page was offered, so a manual
`install` or `update` and a task open it once between them; either clears the
record when it sees the CLI signed in again. Conversation starts and the
automatic health check never open a vendor page.

What is not checked: apps installed without the installer, and the current app
when Hipo cannot start there at all; another app's Hipo tool result names that
problem. An expired access token is not a problem: the next request refreshes it.

## Independent installer diagnostics and recovery

Use the independent installer returned as `installerEntry` with the verified
active host. The installer takes the profile only from that host's configuration
environment (`CLAUDE_CONFIG_DIR`, `CODEX_HOME`, `WORKBUDDY_CONFIG_DIR` or
`CODEBUDDY_CONFIG_DIR`) or its default directory; it rejects a
`--configuration-root` argument:

```sh
hipohipo-installer status --host HOST
hipohipo-installer update --host HOST
hipohipo-installer repair --host HOST
```

Use `.exe` on Windows. `status` is passive. Manual `update` and `repair` bypass
the automatic interval and return after a bounded attempt and verification.
Retain the returned operation ID, source/scope, update owner, installed version,
runtime state, error code, diagnostic path and actual exit status. A telemetry
queue or exporter failure does not turn successful package activation into a
failed update. The invoking agent decides how to explain the facts and continue.
Run `hipohipo-installer --help` for the supported commands and options.

For a Claude Code Git marketplace installation, `update` delegates to Claude
Code and returns `updateOwner: native`, `nextAction: run_host_update` and
`status: native_updates`, or `not_installed` when only the marketplace is registered. Run each
`hostUpdate.commands` argument vector in order, in the same environment so
`CLAUDE_CONFIG_DIR` still selects this profile, then restart Claude Code.

Explicit `install` or `repair` for Cursor or Claude Code selects the verified
official package for the current channel's user entry. Install enables the
plugin in the shared profile. Repair keeps its existing enablement setting.
The installer can recreate a missing entry in `plugins/installed_plugins.json`.
If the marketplace also serves another installed or enabled plugin, the error
names that plugin. If a file changes during installation, retry after the other
app finishes its changes.

Claude Code and Cursor results for `install`, `update`, `repair` and `uninstall`
include `hostConfigurationState`. `unchanged` means the files that select the
loaded Hipo package (`settings.json`, `plugins/known_marketplaces.json`,
`plugins/installed_plugins.json`, Hipo's receipts and registration journal) match
their state before the command; `changed` means they differ, whoever changed
them meanwhile. Setup locks, the installer's own state and unreferenced package
directories can still be written. Codex and WorkBuddy report `not_observed`.
`selfUpdateState` describes only the
installer's own update check, and `updateDisposition: executed` means the
operation ran, not that it succeeded; read `status` and `errorCode` for the
outcome.

The installer verifies official metadata, size, SHA256, provenance and runtime
pins before selecting an immutable package. Failed preparation preserves the
previous selection. A same-version repair uses a fresh complete path if the
existing package needs replacement. Native CLI failure preserves native authority.
An `update` never silently switches to direct cache writes. Ambiguous scopes
or modified recovery backups require inspection.
Do not delete unknown locks or backups, copy credentials, or enable another
Hipo copy.

Old Cursor Local installations stay usable until the new installer migrates
them. Migration prepares the shared replacement, drains the old writer locks,
retires Local discovery and updater admission, and preserves retained executable
paths, authorization, capture state and disable choices. Manual repair accepts
verified historical component-version disagreement, including a newer outer
manifest with an older MCP/Hook selection. The original bytes remain diagnostic
and rollback evidence; a damaged snapshot is not described as healthy.

Installer-owned checks run on invocation, with one hour between successful
remote checks and bounded retry after failure. Manual checks bypass those
limits. The installer also checks its independent release feed; a failure keeps
the current usable installer. There is no permanent updater daemon. Claude Code
and Codex native schedules remain host-owned. Shared Cursor/Claude native
updates preserve an explicit existing auto-update disable.

An installer entry from 0.1.1 cannot start installers downloaded since 0.1.5.
It prints `active worker unavailable; continuing with current version` and runs
as `installerVersion: "0.1.1"`, so its automatic updates no longer update the
plugin. To recover, download the latest installer as the installation
instructions describe and run `install --host HOST` from the extracted
directory. Since installer 0.1.12, installation on macOS and Linux replaces an
entry that reports an older version, and the entry is replaced by the active
installer after its automatic update checks.

Every failure is recorded locally and offered remotely without INFO sampling.
Normal INFO is sampled, deduplicated and rate limited. The bounded queue retries
on later invocations. Explicit telemetry opt-outs remain effective. A Hook's
installer-launch failure is local immediately and deferred for remote reporting
until a later MCP startup; absence of MCP or unavailable ingestion can prevent
delivery. Remote diagnostic attributes exclude paths, command output, credentials
and conversation content.

Source refresh, installed bytes and this conversation's loaded MCP are separate.
Use the current MCP's `auth.status` after the host's normal loading flow before
claiming the new version or authorization is active. Keep a valid read-only grant.
If the installer reports sign-in required, continue through `auth.login` without
copying tokens or starting parallel login attempts.
