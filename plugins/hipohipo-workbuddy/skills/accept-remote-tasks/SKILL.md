---
name: accept-remote-tasks
description: Have this Mac take tasks that other computers send through Hipo and run them unattended with the Agents installed here. Use when the user asks to turn taking remote tasks on or off or to change when it takes them, for example "start accepting remote tasks", "开启接单", "let my other computer send work to this Mac", "only take tasks at night", "stop taking tasks", or asks whether this computer is taking tasks.
---

A computer that takes remote tasks runs them in the background with its owner's Agents (Codex, Claude Code, Cursor, WorkBuddy) and their subscriptions, inside a sandbox, without anyone present. Only a Mac can do this.

## Run the command

Run the Hipohipo CLI from this plugin's installed folder, which is two levels above this Skill's folder: `node scripts/start.mjs remote-task ACTION --host HOST`. `HOST` is the Agent you are: `claude-code`, `codex`, `cursor` or `workbuddy`. The command prints one JSON object.

- `enable`: this Mac starts taking tasks. It reports the Mac and its Agents to Hipo, installs a background service that starts at sign-in, and opens the settings page in the browser. Add the settings the user asked for:
  - `--accept-window 23:00-08:00`: the daily hours tasks are taken in, in this Mac's time zone; `always` removes the limit.
  - `--supply-share 50`: the percent of each Agent's usage limits that remote tasks may use.
  - `--when-usage-unknown wait`: `wait` takes no task while an Agent's limits cannot be read, `accept` takes them anyway.
  Leave out a setting the user did not mention; it keeps its value. Run `enable` again to change a setting later.
- `disable`: stops taking new tasks. Tasks that are running finish. The service stays, so `enable` or the settings page turns it back on.
- `uninstall`: stops taking tasks and removes the background service. A task that is running on this Mac at that moment stops and fails, so tell the user this and ask before you run it.
- `status`: reports the settings and whether the service is installed. It changes no setting.

## Before enabling

Tell the user, in one or two sentences, and go on only when they agree:

- Tasks use their own subscriptions of the Agents on this Mac, up to the share they set.
- While this Mac takes tasks it does not go to sleep on its own.

## After the command

Read the JSON and tell the user what holds now, in their language. When `settings` is missing, this Mac does not take tasks and there was nothing to do.

- `settings.acceptsRemoteTasks`, `settings.acceptWindow` (minutes after midnight; `null` is any time), `settings.supplySharePercent`, `settings.acceptsWhenUsageUnknown`.
- `serviceInstalled`: whether the background service is installed.
- `factsIncomplete`: an Agent's sign-in or limits could not be read; the settings page shows which one.
- `settingsPage`: give this link. When `pageOpened` is not true, ask the user to open it.

Enabling alone lets nobody send tasks. On the settings page the user creates an access grant: which Agents and permissions, the limits, and an invitation link for the person who will send tasks. Only the user can do that there; do not try to do it for them.

If the command fails it prints one line that starts with `Hipohipo plugin:`. Report that line as it is. Do not retry with other arguments, and do not edit files or services by hand.
