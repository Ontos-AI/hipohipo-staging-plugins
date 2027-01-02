# Hipohipo

Search Hipohipo memory and documents from Cursor, Claude Code, Codex or WorkBuddy.
The plugin can capture conversations for memory extraction and save documents
under the connection's authorization.

## Install and update

Use the [installation guide](https://staging.hipohipo.ai/install.md) or the
[Chinese guide](https://staging.hipohipo.ai/install.zhcn.md). Choose the requested
apps in one install. The Hipohipo CLI manages direct installations. Use
the host's Marketplace to update a Marketplace installation. Preserve the
existing source, profile and authorization during updates.

Direct installation requires no separate language runtime. Marketplace
launches require Node.js in the host, including when the CLI is cached.
Claude Code and Cursor share one registration and sign-in.

## Connect

Sign in once in the starting app after a successful, enabled installation.
Use the returned CLI path and the same host and profile if this chat has
no MCP connection. Installation itself does not open a browser.
Confirm the account, destination Project and permissions during consent.
Uploads require write access; do not replace a valid read-only grant merely to
finish installation.

Use the current MCP's `auth.status` to observe authorization and the responding
plugin version. A CLI status result does not prove that the host has loaded MCP.
If login is pending, continue the same flow. Do not start parallel logins or
retry after refusal or cancellation without a new request.

## Conversation capture

Conversation capture is enabled by default, including local collection before
login. Authorized uploads require the relevant permission. Collection depends
on a supported local client session with the plugin's Hooks enabled; it does
not scan unopened historical conversations. Memory extraction is asynchronous
and may produce no reusable memory.

Disable Hooks to stop local collection. Logout stops authorized uploads while
local collection continues if Hooks remain enabled. Pending uploads use the
currently authorized destination, so confirm the account and Project before
reconnecting. See [Privacy](PRIVACY.md) for collection and retention details.

## Documents

The document-capture Skill saves eligible supplied documents and completed
file deliverables when the connection permits background saving. Drafts,
intermediate edits, installation guides, Agent instructions, source code and
configuration are excluded unless the user explicitly asks to save them.

If the background-save tool is unavailable or denied, the Agent continues the
original task without saving. Explicit save requests use the exposed save tool.
Uploading another version of an already-saved file may require confirmation.
Report the actual upload/parse result; an asynchronous receipt does not promise
that processing has finished. Local reading can proceed independently of saving.

## Share a conversation

Use the sharing command in the supported local conversation you want to share:

| Client | Command |
| --- | --- |
| Cursor Desktop or CLI | `/hipohipo-staging:hipo-share` |
| Claude Code | `/hipohipo-staging:share` |
| Codex CLI | `$hipohipo-staging:hipo-share` |
| WorkBuddy Desktop | Type `/hipohipo-staging:hipo-share` in full |

Sharing creates a fixed snapshot of the selected conversation branch. Anyone
holding its link can read it; the link can be revoked in Hipo. Attachments and
an executable native session are not transferred. Availability and recovery
vary by client. Check the result before retrying a pending share.

## Large uploads

When an instruction names files or folders holding more than 10 uploadable
files or more than 10 MiB, including an instruction to save them to Hipo, the
Agent does the task but uploads nothing in that turn, and ends its reply with
the commands below. Files the Agent finds on its
own are counted per turn against the same limits; past them they are not
uploaded, and the Agent says so.

| Client | Upload anyway | Pause uploads (2 hours) | Resume |
| --- | --- | --- | --- |
| Cursor | `/hipohipo-staging:hipo-upload-allow` | `/hipohipo-staging:hipo-upload-pause` | `/hipohipo-staging:hipo-upload-resume` |
| Claude Code | `/hipohipo-staging:upload-allow` | `/hipohipo-staging:upload-pause` | `/hipohipo-staging:upload-resume` |
| Codex | `$hipohipo-staging:hipo-upload-allow` | `$hipohipo-staging:hipo-upload-pause` | `$hipohipo-staging:hipo-upload-resume` |
| WorkBuddy | `/hipohipo-staging:hipo-upload-allow` | `/hipohipo-staging:hipo-upload-pause` | `/hipohipo-staging:hipo-upload-resume` |

Send a command on its own. Upload anyway still works after other messages, until
you pause or send another instruction over the limits. A pause applies to the
current conversation only.
The plugin settings file `upload-guard.json` accepts positive `maxFiles`,
`maxBytes` and `pauseMinutes` values.

## Rules and memories import

In the Project's connection manager, choose the connected app and start an
import. The default selection is the current app; other supported apps can be
selected during confirmation. Import uses the authorized Project and requires
the displayed approval before reading sources.

Import covers eligible user-level rules and locally cached memories. Coverage
varies by client. Project-level stores, unopened historical conversations,
generated Cursor memories and team rules are excluded. One import selects up
to 200 files; later source edits do not synchronize automatically. The manager
reports progress, empty results and coverage gaps.

For WorkBuddy, keep a task with Hipohipo enabled available while local collection
is needed. Opening the app alone does not establish plugin availability. Stop
prevents new import work; already submitted content may still finish.

## Platforms

| System | Architecture |
| --- | --- |
| macOS | Apple Silicon / ARM64 or Intel / x64 |
| Linux or WSL | x64 or ARM64 |
| Windows | x64 or ARM64 |

Claude Code on Windows additionally needs its supported command shell, such as
Git Bash. Conversation capture requires a local client session that runs the
plugin's Hooks; Cursor Cloud Agents are not supported. Native executables are
unsigned, so macOS or Windows may ask you to approve them.

## Diagnostics and privacy controls

Use the installed CLI or exposed status tools only when diagnostics are needed;
keep the same client configuration as MCP. Check `status` for registration
and `auth-status` for sign-in. Run `repair` only for a CLI-managed entry.

Never paste credentials into chat or diagnostic reports.

Operational telemetry is enabled by default. It sends sampled timing traces and
warning/error diagnostics through Hipo to Logfire, excluding conversation text,
MCP arguments/results, credentials, URLs and local paths. Use the installed CLI's
`telemetry disable` command with the same client context to opt out, or set
`HIPO_TELEMETRY_ENABLED=false`.

## Hipo cards

Clients that support MCP Apps can display Hipo cards for explicit actions and
sign-in. Hipo's server controls which tools show cards and what each card
contains.

## Retained data and removal

Run `hipohipo uninstall` in a terminal to remove this channel for the current
user across all apps. It prints one line: success, or a short reason and the
advice to run it again. It stops Hipohipo's own background processes and
removes the remaining files on a later run if an app still holds them. The
command preserves account data, pending uploads and credentials.

Inside an app's chat, an Agent asked to remove Hipohipo runs
`hipohipo disable --host <app>` instead. New conversations then stop loading
it. Pausing either Claude Code or Cursor affects both.

Logout removes local credentials and stops authorized uploads; remote revocation
is best effort. Disable Hooks to stop collection. Uninstalling does not delete
data already uploaded to Hipohipo. See [Privacy](PRIVACY.md) before removing any
local data, and preserve existing history when using the client's plugin manager.

[Privacy](PRIVACY.md) · [Changelog](CHANGELOG.md)
