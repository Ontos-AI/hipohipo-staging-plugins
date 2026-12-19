# Hipohipo for WorkBuddy

Search Hipohipo memory and documents, capture supported local conversations,
and save selected documents under the connection's authorization.

## Install and update

Follow the [installation and update guide](https://staging.hipohipo.ai/install.md)
or its [alternate entry](https://staging.hipohipo.ai/install.zhcn.md).
Use the full plugin for Hooks and MCP. Keep the active WorkBuddy profile,
installation source, authorization and history. For a direct installation,
check `status --host workbuddy` and use `repair --host workbuddy` to fix
missing files. For a Marketplace entry, use WorkBuddy's plugin page.
If permissions are denied, stop and report the error and operation ID.

## Connect

Reuse valid authorization. When sign-in is needed, use the exposed `auth.login`
tool, or the installed CLI with `--host workbuddy` and the same client configuration.
Show the returned consent link or device code and continue the same pending flow.
Do not retry after refusal or cancellation without a new request.

Use `auth.status` to inspect authorization and the responding MCP version.
Successful CLI sign-in alone does not prove that WorkBuddy has loaded MCP.
Follow the guide's loading steps if the connection is unavailable or outdated.
Uploads require write access; keep an existing read-only grant when appropriate.

## Capture and documents

Conversation capture collects locally when WorkBuddy delivers the plugin's Hooks,
including before login. Upload requires valid authorization. It does not scan
unopened historical conversations. Coverage depends on the active client session;
memory extraction is asynchronous and may produce no reusable memory.

The document-capture Skill saves eligible supplied documents and completed
file deliverables when the connection permits background saving. Drafts and
engineering files are excluded unless explicitly requested. If the tool is
unavailable or denied, the Agent continues without saving. Explicit save requests
use the exposed save tool. Local reading can proceed independently of saving.

For rules and memories import, choose the WorkBuddy connection in the Project's
connection manager. Review the source selection and permission before import.
Keep a task with Hipohipo enabled available while local collection is needed;
opening the desktop alone does not establish plugin availability.

## Retained data and removal

Keep one active Hipohipo entry in WorkBuddy. Do not clear credentials or delete
history to install an update. Profiles of the same host share authorization and
local account selection. Each Hipo account retains its own history and upload
queue; switching accounts selects that account's retained data. Other local host
areas retain independent grants. The business login flow can delegate a valid
grant without copying credential files.

Disable Hooks to stop local collection. Logout stops authorized uploads while
local collection continues if Hooks remain enabled. Uninstalling does not delete
data already uploaded to Hipohipo. Preserve existing local data when using the
client's plugin manager; see Privacy before removing it.

[Privacy](PRIVACY.md)
