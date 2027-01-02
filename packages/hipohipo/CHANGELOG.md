# Changelog

## 1.0.75

- Memory recall and session-start context now run concurrently with local capture storage instead of waiting for it. When `capture.sqlite` is busy or cannot be opened, your turn still receives session memory and session-start context while the capture failure is recorded in diagnostics.
- Codex: answering a question card no longer starts a memory recall and a Library search. Before, the card's answer was sent as if it were a new request, so every Brain was searched for text that was not a question.
- When a news check is due, Hipohipo waits for your next conversation turn to finish. Leaving an Agent idle no longer starts a check or renews your sign-in.
- Successful Hipohipo CLI requests keep each connected App online. With a compatible server, the CLI sends a separate heartbeat after five idle minutes. A closed App may stay visible for about seven and a half minutes.
- Idle heartbeats no longer refresh your sign-in. They use a separate presence credential while your grant is valid. Normal CLI operations can still renew access.
- Remote tasks: Enabled remote task devices check for offers every 30 seconds without refreshing your sign-in while idle. Unchanged device reports stay on the computer.
- Memory sync checks local changes before contacting the cloud. Computers request processing time only for ready work. If offline computers choose different copies of a duplicate, sync keeps a usable Memory and gives your edits priority.

## 1.0.74

- Each turn's memories, corrections and general rules now reach your Agent with your message, with no step in between. Before, your Agent first called a Hipohipo tool and waited for a check on this computer, about 7 seconds on a typical turn. Library excerpts are listed by title; your Agent reads the ones it needs. Your Agent marks what its answer used, and every three turns a check on this computer, run by the same Agent on your own subscription, corrects those marks and finds memories that say the same thing.
- Memory selection, local memory extraction, web recommendations, and tasks for WorkBuddy (including WorkBuddy AI) now run through the official CodeBuddy Code CLI (`codebuddy`) when it is installed and authenticated (via its own OAuth sign-in or `CODEBUDDY_API_KEY`, automatically inferring China vs overseas site from WorkBuddy's product configuration), while keeping older plaintext WorkBuddy desktop sign-ins as a fallback.
- Local memory extraction for WorkBuddy automatically resumes once a usable CodeBuddy Code CLI (or legacy plaintext desktop sign-in) is available, and remains paused otherwise.
- Concurrent WorkBuddy background runs serialize OAuth token refreshes through a cross-process lock to avoid refresh races; vendor HTTP 401 / ACP `-32000` refusals are recorded by token fingerprint so health checks immediately report signed-out status and macOS offers re-sign-in at most once per refused token.
- Remote tasks: WorkBuddy runs through CodeBuddy Code when it is installed and authenticated (via OAuth or `CODEBUDDY_API_KEY`).
- WorkBuddy: when Hipohipo has been idle for ten minutes, the check of which memories the answers used now covers every waiting conversation. Before, it could stop after the first one.

## 1.0.73

- News flashes: one answer now tells at most three, one for each followed topic. Before, every flash that waited was told at once, so a topic with a busy day could fill an answer. A topic's flash is the one most outlets report and the newest; topics you care about more come first. The others stay on the recommendation page.
- A record of what an answer used that could not reach Hipo, because the computer was offline or Hipo did not answer, is now kept on this computer and sent with a later one. Before, it was sent once and lost.

## 1.0.72

- Each turn's memories, corrections and general rules now reach your Agent with your message, with no step in between. Before, your Agent first called a Hipohipo tool and waited for a check on this computer, about 7 seconds on a typical turn. Library excerpts are listed by title; your Agent reads the ones it needs. Your Agent marks what its answer used, and every three turns a check on this computer, run by the same Agent on your own subscription, corrects those marks and finds memories that say the same thing.

## 1.0.71

- News flashes: one answer now tells at most three, one for each followed topic. Before, every flash that waited was told at once, so a topic with a busy day could fill an answer. A topic's flash is the one most outlets report and the newest; topics you care about more come first. The others stay on the recommendation page.
- Memory selection, local memory extraction, web recommendations, and tasks for WorkBuddy (including WorkBuddy AI) now run through the official CodeBuddy Code CLI (`codebuddy`) when it is installed and authenticated (via its own OAuth sign-in or `CODEBUDDY_API_KEY`, automatically inferring China vs overseas site from WorkBuddy's product configuration), while keeping older plaintext WorkBuddy desktop sign-ins as a fallback.
- Local memory extraction for WorkBuddy automatically resumes once a usable CodeBuddy Code CLI (or legacy plaintext desktop sign-in) is available, and remains paused otherwise.
- Concurrent WorkBuddy background runs serialize OAuth token refreshes through a cross-process lock to avoid refresh races; vendor HTTP 401 / ACP `-32000` refusals are recorded by token fingerprint so health checks immediately report signed-out status and macOS offers re-sign-in at most once per refused token.
- Remote tasks: WorkBuddy runs through CodeBuddy Code when it is installed and authenticated (via OAuth or `CODEBUDDY_API_KEY`).

## 1.0.70

- Remote tasks: after the network of the computer that sent a task was down, the answer reaches the Agent with the person's first message again. Before, Hipohipo stopped looking for the answer until that message, and the Agent said the task was still running.
- Rules, preferences, corrections and approvals that say the same thing become one memory, rewritten from what you said, also for accounts that keep their memories on this computer. Text you wrote or edited yourself is never rewritten or merged away.

## 1.0.69

- Accounts that keep their memories on this computer get the memories and corrections of a turn again. With many memories, finding them took about 12 seconds, longer than a turn waits, so most turns got only the general rules and Library excerpts; it now takes under a second. A first sync of many memories no longer stops midway, very short messages are no longer remembered, and memories inactive for over a month are deleted, except those you stopped yourself.

## 1.0.68

- Hipohipo pauses local memory extraction for WorkBuddy. Cloud accounts can still extract memories within their allowance. Local-only captures stay on the computer.
- Hipohipo finds WorkBuddy's active installation on Windows and detects migrated sign-in profiles on Windows and macOS. When the standalone CLI cannot use a protected desktop login, Hipohipo skips the failed launch and avoids asking the user to sign in again.
- Memory selection diagnostics distinguish sign-in, launch, session and response failures without collecting conversation text.
- Hipohipo withholds memories when WorkBuddy cancels or truncates a selection, returns conflicting results, or finishes after the waiting period.
- The hosted MCP service now distinguishes Corpus errors from empty results and explains when a saved document is still being parsed.
- The general rules your Agent gets every session are now chosen by how often they turn out useful: Hipohipo counts, for each rule, memory and correction, in how many turns it was picked for the answer and in how many it was left out, and one that is rarely picked gives way to one that is. Only identifiers and counts are kept, no text. Rules you have said often lately also rank higher, from the first session.

## 1.0.67

- The hosted MCP service now distinguishes Corpus errors from empty results and explains when a saved document is still being parsed.
- The general rules your Agent gets every session are now chosen by how often they turn out useful: Hipohipo counts, for each rule, memory and correction, in how many turns it was picked for the answer and in how many it was left out, and one that is rarely picked gives way to one that is. Only identifiers and counts are kept, no text. Rules you have said often lately also rank higher, from the first session.
- Subscribed Brain Skills and interactions are now loaded directly from Hipohipo's local read-only cache via `SessionStart` / `BeforePrompt` hooks and the new offline `skill.read` tool (and `interaction.open` with `skillId`), without writing symlinks or copies into host `skills/` directories. Existing Hipo-created entries recorded from earlier versions are removed automatically on the next sync while leaving user-owned folders untouched.
- Accounts that keep their memories on this computer get the memories and corrections of a turn again. With many memories, finding them took about 12 seconds, longer than a turn waits, so most turns got only the general rules and Library excerpts; it now takes under a second. A first sync of many memories no longer stops midway, very short messages are no longer remembered, and memories inactive for over a month are deleted, except those you stopped yourself.

## 1.0.66

- While an Agent is open, Hipohipo checks the last day's news of the topics you follow every three hours, on this computer. When there is something new to tell about one, your Agent adds it under "Hipo news flashes", in your account's language and with a link to the article, at the end of its next answer. The first check of a topic only notes what is already known.

## 1.0.65

- Remote tasks: a conversation taken along with a task, and the session an Agent leaves for the next one, are now also kept as a file of what the person and the Agent said, with each tool step as one line. The Agent that takes over reads that file; the whole record stays beside it. Before, the record was one long line that an Agent's file tool gave only in part, so the Agent could miss what was said.
- After `update`, `repair`, `enable` or an automatic update, Hipohipo now renews the Codex hook approvals you gave before, reuses a sign-in and resumes waiting uploads, as `install` already did. Hipohipo memory works in the first Codex conversation after an update, and `update` no longer reports that the hooks need trust. Hooks you turned off, revoked or never approved stay as they are.
- `update --telemetry-disabled` now also applies to the plugin commands the update runs.
- With an embedding key set, `library.search` and per-turn Library excerpts now also find the pages of PDFs and presentations kept only on this computer by their page image, so a scanned file without text can be found. The question or query is then sent to the embedding provider, as the key page says; without a key, search stays by keyword and sends nothing. Files parsed before this update are searched with the page vectors they already have.
- Files kept only on this computer are now removed from the Library only when their original is known to be gone. A moved or renamed original that cannot be read, or one on a disk that is not connected, keeps its record and results, and its background parse waits instead of failing for good. One file whose record cannot be changed no longer stops the others, and uploading these files after the account uses the cloud again no longer makes searches and turns wait.

## 1.0.64

- Claude Code now loads the per-turn context tool upfront, so a session's first turn, and the first turn after its context is compacted, no longer spends an extra round trip loading it. The other tools still load on demand.
- WorkBuddy conversations are read whole again when WorkBuddy adds a new kind of context or a message holds an image. Before, one such message kept the conversation from being taken along with a task, handed to another Agent, shared or saved.
- When a conversation cannot be handed over, Hipohipo now reports the reason code, without any of its text.
- Remote tasks: Cursor goes on with a conversation after the computer that takes it has restarted. Before, the first such round failed.
- A read-only task given to WorkBuddy goes on when its model tries a command. Before, the task stopped there.

## 1.0.63

- Cursor now allows 30 seconds for the `stop` hook to finish, giving slow Windows launches more time. The Hipohipo CLI and marketplace launcher keep their existing execution limits.

## 1.0.62

- Documents kept and parsed only on this computer are now searchable through `library.search` (all Brains or one named Brain) and per-turn Library excerpts, merged by rank with cloud hits; files parsed before this update are indexed automatically in the background, and `corpus.*` calls targeting a local-only file point directly to its local parse result.

## 1.0.61

- Cursor now runs Hipohipo's shell permission check only for commands matching `document-transfer`. Ordinary commands such as SSH no longer trigger the check.
- Library tools now explain when a sharing owner limits Agent reads to excerpts. Existing clients receive the same text limits.

## 1.0.60

- Codex now allows 10 seconds for the Hipohipo SessionStart hook so a slow PowerShell launch has time to finish.
- For documents parsed on this computer, a chapter whose end is not found now gives its first page, a chapter that opens with its first subsection is read as that subsection, and a whole-file request says which chapters are left when the search runs out of time.
- A document changed on this computer is parsed again when it is next listed, read or asked for, without being saved again.
- When a document uploaded earlier is kept on this computer, search and Library answers now point to the current file here.

## 1.0.59

- Hipohipo CLI now uses dedicated API calls for desktop document capture, task reporting and Skill synchronization. Existing desktop releases keep their MCP tools during the transition.

## 1.0.58

- Hipohipo reads large Codex conversations with less repeated work. It keeps installation records consistent during background updates and finishes clearing old attribution before turning telemetry back on.
- On macOS, `uninstall` accepts a WorkBuddy profile under a system path alias. On Windows, it distinguishes a busy package from a permission failure and keeps the CLI executable for a retry while its release record is locked.
- `uninstall` removes Codex registrations even if migration stopped midway or a managed catalog disappeared. It preserves concurrent WorkBuddy edits, removes both old and current WorkBuddy registrations and keeps shared Marketplaces that other plugins still use.
- On Windows, `uninstall` removes a running local build even when launched through `bin` from a differently numbered version folder. It retries a locked CLI release record.

- `uninstall` succeeds once every App has stopped loading Hipohipo and prints one line: `Hipohipo has been uninstalled.`, `Hipohipo is not installed.`, or a short reason and the advice to run it again. It no longer prints JSON or lists files. A file an App still holds stays for the next run instead of marking the uninstall partial, and a WorkBuddy folder marked as in use is kept.
- `uninstall` removes earlier Hipohipo versions much faster and no longer stops after five seconds per App. On Windows it took about two seconds per earlier version, gave up after the first few and listed the rest as still in use.
- Hipohipo's own background processes stop when `uninstall` starts. The turn-judge service no longer keeps a version in use for up to ten minutes. On Windows, Hipohipo processes still running after about ten seconds are ended, only programs in Hipohipo's own folders, and the remaining files are removed right after the command exits.
- `uninstall` removes local CLI builds and interrupted downloads, including versions without a release record. It clears stale App settings even when the plugin directory is missing. Unrelated files and Codex migration backups stay.
- WorkBuddy session markers protect both the cache and Marketplace package during cleanup. Windows can retry interrupted removals. Local diagnostics distinguish busy files, active sessions and permission errors.
- `disable` and `enable` print one line even for invalid App names and distinguish missing registrations from unreadable settings. In a chat the Agent uses `disable`. Run `hipohipo uninstall` in a terminal for full removal.

## 1.0.57

- Documents saved while an account keeps its data only on its computers are now parsed on this computer, with the user's own Agent and subscription. The parse package, 190 to 340 MB, is downloaded when a file first needs it. `library.refine` asks for one chapter, one group of sheets or the whole file to be parsed in full, `library.embedding_key` opens the page where the user gives their own embedding key, and the new Skill `local-library` tells Agents how to find and read the results. Windows and Linux on ARM have no parse package. Accounts that keep their data in the cloud see no change.

## 1.0.56

- Sending an original file and opening an interaction page work again after an app's configuration folder changed, and in Claude Code when Cursor was used with Hipohipo first. The plugin kept using the folder it was first opened with; it now uses the app's current one. Sharing a Cursor conversation follows the same rule.
- Remote tasks: turning them on works again in the same cases.
- Parsing documents on this computer, still turned off, gains what was left of it. After a PDF's or presentation's chapter tree is found, the pages a stage left without a vector are asked for again, up to three times, as in the cloud; if some are still left, the index says so, and saving the file again or changing the embedding key has them asked for again. The parse results show in `~/HipoHipo/Parse Results`, laid out like the documents themselves, as links to each result folder and to the index. A read that names pages of a document kept on this computer renders them here and saves them in the Page Images folder. The user's own embedding key is given on a page the plugin serves on this computer (`library.embedding_key` opens it), kept in the system's credential store, and passed only to the parse command. A parse result is never saved as a document. When a file changes before a part asked for was parsed in full, the request ends with that reason instead of disappearing.
- When a file cannot be saved, your Agent now learns why, such as a file that is too large, one that cannot be opened, or a page image Hipo made itself. Before, every case was reported as a wrong path or a missing permission.
- A file kept only on this computer follows its original on a Mac or Windows PC: moved or renamed on the same disk, it keeps its place in the Library and its parse results, and its link in `~/HipoHipo` points to where it is now. An original deleted, or put in the Trash, takes the file out of the Library, results and link included; one on a disk that is not connected, or that cannot be read, stays until it can be looked for again. Saving a moved file again before Hipo noticed the move finds its earlier record instead of adding another; a file moved to another disk is taken for deleted, and saving it there adds it again. Before switching back to the cloud, a moved file is uploaded from where it is instead of being taken for deleted. On Linux an original not at its path is taken for deleted.
- Files kept only on this computer now reach the cloud when the account switches back to keeping its data there: the plugin sends each original itself, since the switch is the user's agreement, instead of waiting for an Agent to run a transfer command that no Agent was asked to run.

## 1.0.55

- Remote tasks: a task is now a conversation. Reply to the other Agent's answer, or ask for more, from your own Agent: it goes on in the same session on that computer, or moves to another docked computer or Agent, which reads the earlier rounds from the Brain. Every round ends with the Agent's final reply or the reason it failed; the answer shows as a notice and reaches your Agent with your next message. When a round cannot start, for example because the Agent there is out of quota or the computer is offline, you are told why. Words you add while the task runs reach Claude Code at once; the other Agents take them as the next round. `task.send` takes `mode` for this, and `mode` resume from origin sends your conversation along with a new task.
- Remote tasks: the summary and failure files in `.hipo-task` are gone: the Agent's final reply is its report, for every Agent and profile.

## 1.0.54

- Reading a document in your Brain now gives your Agent its page numbers: a scanned PDF or PPT gives its summary and page numbers, any other document its text and page numbers, up to 20,000 characters at a time. Your Agent sees a page when it names that page, up to 20 pages at a time: the plugin saves those page images in the Page Images folder of ~/HipoHipo for your Agent to open; pages left over are listed for it to ask again. Without the plugin, one page image comes at a time.
- A web page (.html, .htm) is kept as its original and shown as the page it is. The page's own scripts do not run; a link in it to another file of the same Brain opens that file in place. It is no longer parsed, so its text is not searchable; pages parsed before stay as they are. A folder scan reports such files as `stored` instead of failed and does not submit them again.
- Files that Hipo keeps without reading, such as `.json`, are no longer asked about again and again while an app is open.
- Parsing documents on this computer ships turned off. Two background commands come with the plugin: `local-parse`, which parses a document saved while the account keeps its data on its computers, one stage at a time, and `knowhere-tasks`, which answers that parser's model calls with the user's own Agent and subscription. No parse package is pinned (`local-parse-manifest.json` is empty), so every document is still parsed in the cloud until a release pins one.

## 1.0.53

- Memories taken from your Claude Code chats on this computer are now judged and extracted with the latest Sonnet, whichever model you chat with.
- A subscribed Brain with many Skills or documents is no longer downloaded again every 15 seconds. Leaving such a Brain now also removes its Skills and files from this computer.
- A subscribed Skill that cannot be downloaded or unpacked is tried again after a minute, then less and less often, up to once an hour. A new version of it is tried at once.
- After you move your memories from your computers back to the cloud, a conversation that was still waiting for the computer's own memory no longer holds up its later memories or retries every few minutes.
- Leaving an app open for hours no longer fills the computer's process limit on macOS and Linux, which stopped other programs from starting until the app was restarted. Hipohipo now cleans up each background helper as soon as it ends.
- When an app's Hipohipo sign-in no longer works, conversations waiting to be uploaded are checked less and less often, up to every five minutes, instead of every five seconds. They are kept, and are uploaded after you sign in again.
- An answer that a background task or a message from another session starts no longer ends with the sources line of an earlier answer. Newly remembered items still appear after your next message.

## 1.0.52

- The fast search after a chat no longer searches a topic again every time when nothing was found for it, or when no related Wikipedia topic is reached from it.
- When preparing your recommendations fails partway, it is tried again after your next chat about 10 minutes later instead of the next day, and Hipo can now see which step failed.
- Remote tasks: your Agent can hand work to an Agent on another computer or under another account through a docking Brain, and follow it (`task.send`, `task.status`, `task.peers`). A computer takes such tasks only after its owner turns that on; it then runs each one unattended with the chosen Agent, confined to the task's own folder, and writes the changes back to the Brain after checking them for sign-in tokens. Turning Hipohipo off for an app also stops taking tasks.

## 1.0.51

- TikTok videos on the recommendation page now come from TikTok's own topic pages, right after a chat and without your Agent's quota, so they are recent instead of years old. The Agent's own search no longer looks for them.
- The recommendation page finds many more Polymarket markets for a topic.
- A topic you type on the recommendation page is searched by both its English and Chinese names.
- The plugin's tools accept the longer Brain names Hipo now allows.
- One unreadable result no longer hides the rest of a platform's results, and the local log now says why a platform could not be read.

## 1.0.50

- With telemetry enabled, the staging plugin now links verified login and first use to the installation by default. You can still turn off telemetry for your Agent.

## 1.0.49

- When WorkBuddy refuses a request from Hipohipo's background work, the WorkBuddy app now stays signed in: the background work uses its own copy of your sign-in and leaves the app's alone.

## 1.0.48

- A message of five or fewer words, numbers or characters (scripts such as Chinese, Japanese and Korean count by character) no longer searches your memories and Library, so short replies such as 好了 or "try again" start sooner.
- Recommendations hold only videos and posts of the last six months, newest first. YouTube results now show when a video was published.
- The Agent's own search covers a followed topic itself whenever no related Wikipedia topic is reached from it, so topics like Claude Code get TikTok and X results too.
- With telemetry enabled, Hipohipo can link a verified login and first tool use or conversation upload to the corresponding installation. The attribution contains no prompts or conversation text.

## 1.0.47

- After a chat, Hipohipo also searches YouTube, Bilibili and Polymarket directly for the topics you follow, every related topic Wikipedia leads to from them, and the suggested topics you have not ticked yet, so the recommendation page shows new videos and markets within seconds of ticking or skipping topics. Results for the topics you follow come before those for suggested ones; topics you turned down are not searched. Only markets still open for bets, whose title names the topic, are shown.
- The recommendation page keeps going as you scroll: reaching the end adds twelve more cards. "Refresh" shows a new set of twelve and keeps two from before at random. Each set shows the Agent's finds first, up to six, then results from YouTube, Bilibili and Polymarket. Once fewer than six of the Agent's finds are left, "Refresh" (not scrolling) has the Agent search TikTok, X and the rest again after your next chat, unless a search still runs. New finds come first the next time you refresh or open the page. A search that has not finished after 10 minutes counts as failed, so the next one can start.
- The Agent's own search now covers the three most related Wikipedia topics of each topic it starts from, and keeps every result it finds instead of six per topic. Hipohipo reads the results straight from the search, so the Agent no longer copies them out and none get lost on the way.
- Recommendations from your subscribed Brains now arrive together in one turn, up to three, instead of one a turn.
- Once a week, the Agent picks new topics you may want to follow from your latest memories and clicks.
- The Agent's own search finds TikTok, X and YouTube posts again: each Agent now keeps a search to the platform's site in the way its own search tool supports, as Claude Code no longer keeps to a site named in the search words.
- Cursor now prepares recommendations too: after a chat in Cursor, the recommendation page gets new topics to tick, fast results and the Agent's own search. Cursor's answers still do not mention them.

## 1.0.46

- On macOS, Hipohipo approves its Codex hooks with the Codex app's own CLI even when an older standalone `codex` comes first on PATH, and restores approvals that an older Codex recorded. Before, the Codex app could treat those approvals as changed and stop capturing conversations without saying so.

## 1.0.45

- Hipohipo now supports the Antigravity desktop App, including conversation capture, memory recall and project Skill sync.

## 1.0.44

- When the Agent has both Hipohipo and Hipohipo Staging connected, it asks the right one for the turn's memories and sources, so its answers keep the Hipo marking.
- `status` shows pending, paused and delivered upload counts while an Agent is using Hipohipo, instead of reporting them as unavailable.

## 1.0.43

Answers in WorkBuddy no longer end with a visible `#hipo-end` link. Uninstalling
Staging from WorkBuddy now removes its installation record, so status no longer
reports it as installed. A record an earlier version left behind is cleared by
uninstalling again, or by reinstalling and then uninstalling.

## 1.0.42

Running an update while an app is already updating in the background no longer
reports a failure after the update has finished. Status now shows when current
versions of Codex connected to Hipohipo.

## 1.0.41

On a slow network, updating a direct installation no longer stops after 30
seconds per download source. A source that is too slow to finish in time is
left for the other one.

## 1.0.40

WorkBuddy no longer reports that memory and upload protection do not work
after a direct installation, and earlier conversations can be imported there.
A first download that is too slow to finish in time moves to the other
download source and keeps what it already received. Status shows recent
activity for Claude Code and Cursor when Cursor was set up first. On Windows,
stopping Hipohipo while it saves no longer loses its sign-in or setup state.

## 1.0.40-alpha.1

Cursor's new window lists the Hipohipo tools again. A slow network no longer
holds the tool list: the plugin shows the tools it already knows and updates
the list when the permission for background saves changes. Closing a host no
longer waits for a Skill scan to finish. Old captures that cannot be completed
no longer keep an open host reading the disk.

Conversations from WorkBuddy 5.13.2 are saved again. This version writes its
own context and your message separately, which stopped Hipohipo from reading
the conversation. Conversations it could not read are saved later if they are
still on this computer.

Saving a file from Cursor uploads its content again. Earlier saves could
create an empty document. A file that Hipohipo is still confirming is no
longer described as a failed upload. WorkBuddy on Windows records
conversations without Git Bash. A stuck Hipohipo process no longer blocks your
message or tool: it gives control back before the app stops waiting. A new
conversation receives one reply from Hipohipo instead of two.

Concurrent conversations can reuse an active upload worker for the same
account. Windows also avoids restarting a running turn judge. Marketplace
hooks defer loading the cryptography module until a check needs it.

Cursor records conversations through the shared Claude Code registration,
including the end of each session. It checks the plugin and release channel
before handling imported document or task requests. A paused upload stays
paused.

File transfers, interactive prompts and maintenance instructions use the
verified Hipohipo CLI entry for the installation. Local diagnostics stay
available when remote reporting is disabled.

The English and Chinese installation guides use direct downloads. Installation
reports each app separately. Sign-in and a suggested first question are
independent steps. Hipohipo CLI checks the original account for follow-up calls.

Run `hipohipo uninstall` to remove this channel across apps. It preserves
credentials and pending uploads and reports files still awaiting cleanup.

Hipohipo CLI checks for updates in the background across enrolled apps.
You can check status or pause and resume an installation offline. Pausing
keeps pending uploads and credentials on this computer.

Marketplace installs and upgrades now need Node.js in the app, on Windows,
macOS and Linux. Without it, the updated plugin cannot start: make Node.js
available to the app, or install Hipohipo CLI directly. A direct installation
does not need Node.js. While the Marketplace package prepares the CLI, Hooks
return immediately and an interactive tool can wait for setup. After a failed
or interrupted download, the next request tries again. If sign-in was missed
at session start, the next protected request can start or join sign-in.

Hipohipo CLI now bundles the files needed to install selected apps. Claude
Code and Cursor share a registration. Codex uses local configuration, and
WorkBuddy keeps its own settings. Installation reports registration and
authorization separately. Direct installation works on Windows, macOS and
Linux.
On Windows, installing, updating, pausing and resuming wait briefly when
another program, such as a virus scanner, has one of the files open.

A Marketplace package prepares the exact Hipohipo CLI version it requires.
After that it works offline and leaves the CLI selected by a direct
installation unchanged. Codex Hooks on Windows now start from folders with
spaces in their names.

Hipohipo CLI groups repeated Hook faults locally. An eligible background
process can report a summary without delaying the Hook or sending conversation
content. Installer diagnostics also wait for an eligible background update.

Pending uploads resume while MCP is open or at the next eligible launch.
Retries respect the server's minimum delay and keep the original submission
key after an interruption. Background workers recheck the current host
registration and account before sending.

Claude Code, Cursor, Codex and WorkBuddy share one Hipohipo CLI per version.
Sessions that are already open keep their version during an update. Existing
registrations keep their launch commands. Background maintenance removes old
versions. It keeps the two most recently used ones, every version used in the
last 30 days and any version an app still refers to.

An app whose Codex actions are partly turned off no longer stops updates for
the other apps or blocks uninstalling Hipohipo. Repair restores a missing
Hipohipo command even while every app is paused. An update in progress no
longer makes an app look paused, and saved conversations, document sync and
other background work continue by themselves after you resume an app. An
update that fails because another program has a file open is tried again.
Background maintenance checks the local apps again, as earlier versions did.
On macOS and Linux, an install or update returns its result first and then
prepares the background agents, so a slow download or an open sign-in page no
longer holds it.

On Windows, Hipohipo CLI now rejects absolute paths inside the Memento
package. The CLI installation directory is unchanged.

On macOS, Hipohipo CLI can now move synced documents and Skills from
subscribed Brains into place and keep the finished copies read-only.

Capture snapshots now read Hook counters from the host even when each account
has its own database. A completed Hook could previously appear as unobserved.
Pending and paused uploads are still counted separately for each account.

Capture failures let the original message through once. A failed tool call
or background task leaves other requests running, and an interrupted upload
keeps its original submission key.

SessionEnd shares one time limit across local locks, capture and worker
startup. After the local save, the worker handles private handoff, session
cleanup, skill sync and update checks. A later worker can recover pending
work if the first one could not start.

Hipohipo CLI now finds local data in the operating system's application data
folder. Cursor shares the Claude Code account. Background work stays tied to
the account that started it, even when a newer plugin opens the same queue.
Updates leave existing history and pending uploads in place.

Hipohipo can now relay a service announcement through the first eligible
Hook or foreground tool result. Delivery is shared across apps on this
computer for the signed-in account. Use `hipohipo notification status`,
`enable` or `disable` with `--host` to manage messages. Routine updates
stay quiet.

Hipohipo CLI can handle Hook, MCP and tool commands directly. It still
accepts the commands used by existing plugins. Hook trust checks verify
the selected commands before carrying forward approvals.

Windows release checks now report native test failures even when the
following static checks succeed. Launcher verification retries cleanup
when Windows briefly holds a file open after exit.

## 1.0.39

On macOS, documents and Skills from subscribed Brains now reach the computer.
The plugin made each downloaded folder read-only before moving it into place,
which macOS refuses.

Signing out on a slow network now also ends the authorization on Hipo. The
plugin waits up to 15 seconds for each authorization, where it used to give
all of them 3 seconds together. When Hipo still does not confirm, the message
links to Agent connections in Hipo's settings, where the connection can be
revoked. Signing in again over an older shared authorization gives the old one
the same time to be revoked.

This release also brings the changes of 1.0.38, which never reached production
because its publication checks failed. Those checks are fixed.

## 1.0.38

The web recommendation's batch of interests to tick no longer waits on
Wikipedia for every memory: signal 3 counts the memories' own names in the
Brains, and only the interests the Agent picks are looked up on Wikipedia. When
Hipo cannot count the Brains in time, the slot goes on without that signal
instead of ending without a recommendation. Wikipedia answers are now kept on
computers that keep their memories only in the cloud, and each preparation
step records how long it took and, when it fails, why.

When the plugin saves a Library document's images to the computer, it now
also sends its Hipo sign-in to the document's page and figure addresses
(`/files/documents/<id>/pages/<n>` and `/files/documents/<id>/images/...`) on
the signed-in Hipo host, as it already did for the preview and result ZIP
routes. Tables, other paths, other hosts and encoded path tricks are still
fetched without it. Hipo gives these addresses in `source.read` only to this
release and later; it no longer gives any plugin a signed Blob link for an
image, so an image stops loading as soon as access to its Brain ends.

## 1.0.37

After sign-in, the plugin starts an approved cloud memory import as soon as
the host is available. It resumes interrupted imports without repeating a
completed scan. While idle, it checks for imports about once a minute and
continues following saved Library documents every 15 seconds.

Hipo recommends from the web too, in the same slot as a subscribed Brain's
recommendation. After a turn, Claude Code, Codex and WorkBuddy prepare it in
the background with the user's own Agent, when Hipo hands that plugin the
slot's job: the Agent names what each subscribed Brain is about, picks from
the user's memories a batch of interests to tick, or, once some are followed,
hops from three of them through Wikipedia and searches YouTube, Bilibili,
TikTok, X and Polymarket with its own web search. Only names go to Wikipedia
and the search; the plugin reads Wikipedia and the platforms through the
runtime launcher's proxy, and keeps what Wikipedia answered in the account's
folder on this computer. Searching runs allow web search and nothing else.

The local memory engine is Memento `35c70310`: it serves the interest
candidates the web recommendation reads, matches names by the word rule Hipo
and Knowhere share, and rewrites its stored search words once in the
background.

## 1.0.36

`corpus.outline` now returns one page of sections at a time, including for
Brains that span multiple indexes. Pass `nextCursor` as `cursor` with the same
Brain, scope and depth to continue. Each call still uses one Recall.

## 1.0.35

A recommendation from a subscribed Brain counts as delivered only once an
answer shows its link. A turn the user interrupted, or an answer that left the
recommendation out, used to lose that slot's recommendation; the session now
names it with its next turn and Hipo hands it over again.

A long turn gets its general rules again: every 10 shell commands of a turn,
the PreToolUse hook gives the rules that turn's `context.turn` gave, unchanged
and without its memories or excerpts. A turn that never called `context.turn`
gets none.

WorkBuddy and Cursor (Grok Build) get that rule reminder too. Neither gives the
Agent a hook's context before a tool runs: WorkBuddy took the reminder from its
PreToolUse hook and dropped it, and Cursor has no such context. Both now count
shell commands on a new hook that runs after each one, WorkBuddy's PostToolUse
and Cursor's postToolUse, and give the reminder there.

The memory judge and local memory extraction no longer load the user's own
MCP servers and plugins. Codex merged `-c mcp_servers={}` into the user's
configuration and turned none of their servers off, so a run started servers
such as `node_repl`; each server the configuration enables is now turned off
in one override that Codex merges into it, and Codex's computer use, which
started its own client on each turn, is turned off where Codex has it.
WorkBuddy loaded the plugins its settings enable, the Hipo plugin included,
whatever `--strict-mcp-config` said; they are now turned off through
`--settings`. Cursor started the servers of the user's `mcp.json`; they are
now disabled for the temporary folder its runs work in, so the user's own
folders keep them. When the configuration cannot be read, the run goes on as
before and records an `agent_run_isolation` diagnostic. Agent tasks keep the
Hipo plugin as before.

The judge answers a WorkBuddy or Cursor permission request with the request's
reject-once option instead of cancelling it. WorkBuddy ended the whole answer
on a cancelled permission, which the judge reported as invalid output.

## 1.0.34

The judge's request to answer quickly now reads "请避免深度思考，尽快给出判断"
instead of asking it to decide on first impressions. Its duplicate groups now
use Memento's own duplicate standard: the same main point, so that keeping
either would guide the Agent the same way, and an item with a second,
independent requirement is not a duplicate. Judged on first impressions, it
had grouped "偏好用简单中文汇报进展情况" with "偏好简单汇报处理结果", and the merge
dropped the "use Chinese" requirement.

`runtime_status` reports the host the process serves. Claude Code and Cursor
share one instance, whose descriptor names whichever created it, so Claude
Code reported Cursor.

New tool `sources.open`: when the user asks to see, undo or restore the
memories an answer used or learned, or to write one of their own, the Agent
passes the sources link that answer ended with and gets the link that opens
its sources page in the built-in browser. Hipo signs in the built-in browsers
of Codex, WorkBuddy and Cursor once on the way; Claude Code's browser pane is
already signed in and opens the page itself.

The sources line's link carries `?via=agent`, so the page counts an opening
from the Agent as one.

An account whose memories this computer's engine keeps reports the groups of
duplicates the engine merged after an answer, so that answer's sources page
shows them and lets the user keep the other one or undo the merge.

A turn's sources line now counts the corrections it used with its memories.
A turn that used only corrections, such as the user's general rules, used to
end with a hidden line, so the answer showed no Hipo sources; it now ends with
a visible line linking to what it used. The line counts instead of listing
file names: "参考了 Hipo：记忆 7 条 · 资料 2 条", each part separated by " · ".

The runtime cache keeps the two most recently used runtime versions and any
runtime a process still uses, and deletes the others without the earlier
30-day wait, along with the empty folders an evicted version leaves.

## 1.0.33

Each host's judge service now starts when a session starts and at the start
of each prompt hook, before retrieval, instead of after the turn's task is
written. A service that exited after 10 idle minutes prepares its judge
conversation while the turn retrieves. Cursor's first turn after a pause
missed the 30-second wait (42 seconds measured) and now arrives in time
(19 seconds from task to judgment).

Cursor's judge runs on `grok-4.5[effort=high,fast=true]` instead of
`composer-2.5[fast=true]`: on five real judge tasks it took 15 seconds on
average against 23, with the same kept entries.

Cursor's judge starts its CLI with `--trust`. Cursor CLI 2026.12.14 refuses a
session in an untrusted folder, which failed every Cursor judgment; the judge
trusts the system's temporary directory its sessions open in, as local
extraction does.

A judge service now records its runtime version beside its lease. When an
update's newer runtime wakes the judge while an older service still runs, it
asks that one to hand over and takes the lease: the older service exits at its
next scan, and the tasks it was judging are judged again by the newer one. An
older runtime, woken by a session opened before the update, leaves the newer
service running. The same holds for every host. A service from 1.0.32 or
earlier records no version and still exits after 10 idle minutes.

## 1.0.32

Each turn's retrieved memories, corrections, always-on rules and Library
excerpts are now judged on this computer before the Agent gets any of them.
The prompt hook only tells the Agent to call the new `context.turn` tool with
the turn's handle. One judge service per host runs in the session's own host
Agent on the user's subscription (Claude Code on Sonnet, Codex on gpt-6-luna,
WorkBuddy on deepseek-v4.1-flash, Cursor on composer-2.5 fast): it keeps a
fresh judge conversation ready, asks each turn in a conversation of its own,
and exits after 10 idle minutes. WorkBuddy and Cursor are reached over ACP,
Codex over its app-server, and Claude Code through a `claude -p` process
started ahead. `context.turn` waits for the judge, at most 10 seconds (20 for
WorkBuddy, 30 for Cursor), and returns only what it kept, then the sources
line the answer ends with, which the plugin now writes itself, with the
duplicate groups the judge found. A judge that fails or is late, or a
question that shows no need (such as "继续" with no earlier direction), gives
the Agent no entries. The session documents now hold only what was delivered;
always-on rules wait in a pool of their own, and every turn judges all of
them, delivered or not, with a standard of their own in the same prompt: a
rule is dropped only when this turn's answer involves nothing it governs, so
it does not help; rules on the answer itself, such as its language or style,
govern every answer. The rules no longer return in full every tenth turn.
Change notices cover only entries the Agent was given. Turns that ask for
`context.turn` are counted as fetched or missed in diagnostics, and the judge
service reports its starts, restarts, idle exits and failures.

Local extraction and local judges no longer hang when the WorkBuddy app starts
them. The app gives every program it starts SERVER__PORT, the port of its own
server; a WorkBuddy CLI that inherited it waited on that server until the run's
time ran out, so every WorkBuddy run started from the app failed. The plugin
now drops it, with the other host variables, before it starts a CLI.

A local Agent's JSON reply is read up to the end of the object it opens with,
and what follows is ignored. Cursor's model sometimes ends a correct reply with
its own control tokens, and the whole reply used to be thrown away; this
applies to every host's local extraction and judge.

## 1.0.31 (Staging)

The CLI fallback now uses the same definitions and dispatcher as ordinary
MCP tools. Use `tools list`, `tools describe` and `tools call`. The separate
`tools native` commands have been removed. A first question still uses the
displayed Brain and the account that signed in.

Installation finishes without waiting for a first question. If a draft
cannot preserve existing input, a nonblocking popup offers Send and Cancel.
A missing, failed, timed-out or dismissed popup leaves a copyable question.
The first explicit choice in the same chat decides whether to search.

Subscribed Brains now come to this computer. Their Skills and interactions
install into every Agent here that has Hipo (a link in its global Skill
folder; a marked copy on Windows), whatever the download setting, and leave
when the user unsubscribes. A Skill keeps one name in every folder:
"name（Brain name）" when the user has a Skill of that name. When the author
allows downloads and the account keeps its data on this computer (sync or
local), their documents download as a read-only copy and show in
`~/HipoHipo/Subscribed Brains`. A Brain its author
made private, archived or deleted stays as it is, without updates. A Brain's
manifest is read again only when Hipo reports its content changed; between
changes each pass checks the copy against the manifest it kept. A parsed result
Hipo answers three times does not exist is no longer asked for until the
document is parsed again. The user's own Skill sync skips subscribed Skills.
The new local `interaction.open` tool serves an interaction Skill's page on
127.0.0.1 and gives the Agent commands to wait for the page's events (at most
100 seconds each; paused after 10 minutes without page activity) and to show a
sentence on the page.

`library.search` returns at most six results, each with a short excerpt, the
same as each turn's recalled Library excerpts. It no longer accepts `limit` or
`cursor` and returns no `nextCursor`. Until now it returned each result's whole
text, up to about 128,000 characters at once, which Claude Code and WorkBuddy
saved to a file the Agent could not read. Open a result's citationRef with
`library.read` for its full text: each call returns at most 20,000 characters
(was 64,000) and a `nextCursor` for the rest. The search card no longer shows
`+` after the result count. The bundled tool descriptions say this.

Each turn's usage report carries the similarities Hipo ranked a recalled
Library excerpt by: its text's and its best original page image's. Hipo
keeps them to calibrate the Library floors. Excerpts keep their order.

## 1.0.30 (Staging)

First-question suggestions favor an unsent draft that preserves existing
input. The copyable fallback can also offer a host confirmation popup.
A user message or explicit confirmation starts a separate, sourced answer
in the same chat. Recommended questions depend on the starting app's
authorization. The native CLI fallback exposes the plugin's ordinary MCP
tools through the same dispatcher when the host connection is missing.

## 1.0.28 (Staging)

The install summary can offer a question for the next turn as an unsent composer
suggestion. A single copyable line names the Brain and quotes the question.
Searching starts when the user sends the question.

## 1.0.29

Every tenth turn handle shows the user's always-on rules in full again, as at
session start. Until now a session showed them only at its start, after a
compaction or when they changed, so in a long conversation they sank under
tool output and the Agent drifted from them, for example answering in English.
A rule that joins on such a turn is listed with the rest, not again as new.

## 1.0.28

A turn's handle now carries a random tag of its session state, such as
`t3-k2m4q`, and only a marking with that tag settles the turn. Turn numbers
restart whenever one conversation gets a new state: another Hipo account signs
in, another environment is used, or the state was pruned and the conversation
resumed. An earlier answer's marking for the same number then settled the new
turn with the wrong entries, so the answer's sources page listed memories
unrelated to the question. Turns still open when the plugin updates are
reported as unmarked.

Production 1.0.28 also carries the multi-page `library.read` listed under
1.0.27 below; the rest of Staging 1.0.26 and 1.0.27 awaits a later release.

## 1.0.27 (Staging)

Installation guidance defers the Brain question until the starting chat reports all selected apps. Both MCP and CLI sign-in return the notice’s suggested questions alongside its Brain name. Both structured and plain-text invitations require the user to choose Send.

`library.read` opens several original page images at once: it takes `pages`, a
list of page numbers, in place of `page`, and Hipo fetches those pages
together. The Agent instructions and the session Library file say so, and add
that an excerpt with little or no text that lists page images usually comes
from a scanned page, so the Agent should open those pages. `library.search`
results now list `pageImages` too, and keep scanned pages that have no text.
Hipo still accepts `page` from installed earlier versions.

## 1.0.26 (Staging)

The installing conversation can answer a confirmed question using the installed CLI when the enabled MCP server has not loaded. Search is limited to the displayed Brain and the signed-in account.

## 1.0.25

The tool CLI that a freshly installed Agent uses before Hipo's tools load now
finds the shared Claude Code and Cursor state area that Cursor created before
hosts were recorded as one. It refused every call there as
`instance_unavailable`, so on those computers the installing conversation
offered no first question. It now decides the area's host and configuration
root with the rule the Hook trust check already used: the canonical host, and
either the root the area recorded or that host's current root. An unrelated
root is still refused.

The installation guides say that the `hipohipo` commands, like the installer,
read Hipo's state in the home folder and use the network, so an app that runs
commands in a sandbox asks to run them outside it from the start.

## 1.0.24

Each answer can end with one recommendation from the Brains the user
subscribes to. The turn context request says the host will show it
(`announcesRecommendation`; Cursor and unknown hosts do not) and, outside
Cursor, which hosts can run model tasks on this computer (`localExtraction`).
Hipo returns ready recommendations once per slot as `brainRecommendations`,
and the plugin adds them as a `<hipo_brain_recommendation>` block after the
Brain notices. When a turn ends outside a temporary folder, a background
`brain-judgment` command asks Hipo for sections to judge, runs the host's Agent
on each on the user's subscription, and uploads the verdicts, one judge per
computer at a time. Requires a Hipo server that accepts these request fields.

Memories recalled for a turn can bring related memories: ones that name the
same person or thing, or come from the same user message. The plugin keeps
each memory's related memories in its own file beside the session memory file
(`<session>.related.<label>.md`) and the turn context only says how many there
are, with the file paths. The Agent must read a memory's file before it uses
that memory in an answer. Reads of these files are allowed without a prompt,
and session end and pruning remove them. This version keeps the pinned memory
engine, so related memories come only from Hipo's cloud memory, once Memento
serves them; local and sync accounts get them with a later engine pin.

## 1.0.23

The first production release after 1.0.20; it also carries 1.0.21 and
1.0.22 below.

Ships with the installer change that removes earlier plugin versions after an
update. Each app now keeps the version it uses and any earlier one a running
session still uses, instead of every version since the first install.

## 1.0.22

A sign-in through `login` or `auth.login` now takes the notices of Brains the
user subscribed to and returns them as `brainNotices`, each with its
`brainName`. In the reply that finishes installation the Agent says the Brain
is ready and offers the first question from that Brain. The guides now call
`auth.login` once after every install: with valid authorization it reuses it
without a browser and still returns the notices, so a user already signed in
elsewhere sees the same reply. The installer's quiet `login --reuse-only` and
`auth.status` take none; notices not taken this way still reach the next turn. Ships with the installer's `install --hosts`, which
installs several apps in one command.

## 1.0.21

Agents can discover the packaged CLI contract offline and call `brain.list`
with the current host's grant while a newly installed MCP server is still
absent from the running conversation. The CLI preserves the MCP result and
identifies how far a failed request progressed.

After sign-in, the installing agent reads the Brain directory and offers one
of its suggested questions. The question stays in the conversation for the
user to send or skip.

## 1.0.20

After an update, the memory engine of the earlier plugin version now stops once
it is idle, and the pinned one takes over. Before, every connection kept the
old engine running, so work that needs the new engine, such as deleting this
computer's copy after switching back to the cloud, never finished.

After an answer, the Agent can mark memories that say the same thing; the
plugin merges each group, in the cloud or in the memory engine on this
computer.

Memory search ranks memories of every kind on one scale, combining keyword
(BM25) and meaning similarity, so the memory that answers the question comes
first more often. The pinned memory engine `memento-fc1469f70b69` (Memento
`fc1469f7`) includes the merging and the new ranking.

## 1.0.19

A memory saved before memories recorded whom they are about now syncs to this
computer like any other: the pinned memory engine `memento-30bf6b323670`
(Memento staging `30bf6b32`) reads it as the user's, as the cloud does. Such a
memory used to stop syncing, and switching back to the cloud with "delete the
copy" then never finished.

## 1.0.18

A newly learned memory the answer showed now counts as told when an earlier
answer in the conversation had already written the same turn number, as Agents
sometimes do after their context is compacted. The turn's own answer now
settles it, so the same "新记住" list is no longer shown again on the next turn.

"新记住" now lists only what this conversation taught. For memories kept on
this computer, the pinned memory engine `memento-124e027b18d3` (Memento
staging `124e027b`) answers with this conversation's memories too.

## 1.0.17

Memories set to stay on this computer, or to sync between this computer and
the cloud, now work: the plugin downloads the pinned memory engine
`memento-f04c34d405d1` (Memento staging `f04c34d4`) the first time such an
account needs it, checks its size and SHA256, and starts it. Conversations
waiting for the engine are extracted then. Accounts that keep memories in the
cloud are unchanged.

## 1.0.16

The memory engine that keeps memories on this computer downloads from the
mainland mirror when its primary address does not answer, as the plugin's own
runtime does. A download whose bytes do not match the pinned engine is still
refused from either address.

## 1.0.15

A conversation whose memories this computer failed to extract, for example
because the Agent was signed out, is extracted again when the next
conversation starts, in any Agent. It no longer waits for a new turn of the
same conversation, which imported conversations never get. A run that fails
again waits for the next conversation start.

## 1.0.14

A synced account's memories are organized on one computer. Deduplication,
lesson merging, area summaries, the profile, decay and missing vectors run on
the computer Hipo picks for the account; the others only extract and mark what
they learned for it. When two copies changed the same memory, your own edit
wins over automatic processing, and otherwise the copy that reached Hipo last
wins; device clocks no longer decide.

Recall keeps each side's answer. When Hipo does not answer or the Recall
allowance is used up, this computer's memories still come. Recall and
memory.search limits come from Hipo. While a computer moves its memories back
to Hipo, memory.search shows Hipo's results and the ones only this computer
still holds.

Skills sync by what changed since the last sync on each side. A Skill folder
deleted on the computer is deleted in Hipo rather than downloaded again, and
a renamed folder no longer turns into two. One sync record and lock serve
every Agent on the computer. Library files and hand-offs are removed from the
computer only when Hipo or the file system says they are gone.

## 1.0.13

Cursor and Claude Code can reinstall Hipohipo when the shared plugin list lost
its entry or still points to another source. The installer verifies the official
package before switching the shared installation.

## 1.0.12

Long sessions are read whole. Hipo skipped a session larger than 64 MB, so its
memories were never collected and it could not be handed off; it now reads each
session one line at a time, however long it is. Hook input is read whole too.

Sessions that continue another are read. A resumed Claude Code session, a
forked WorkBuddy session and a Claude Code session continued after compaction
start with history copied from the session they continue, which Hipo refused
or took for a loop. Memories come from the session's own messages, and its
hand-off carries the earlier history on. A hand-off finds the earlier session
through an index of its folder kept on the computer, and capture reads only
what the Agent wrote since Hipo last read the session.

A synced account's hand-offs are kept on its computer first. The computer keeps
each hand-off whole and reads it there first; Hipo receives a copy, with tool
output longer than one message folded. A hand-off too large for Hipo stays on
the computer and is not uploaded again each turn. For an account that keeps its
data only in Hipo, a hand-off too large with the earlier history is sent from
where the session's own history starts, so the tasks it dispatched can begin.

## 1.0.11

Codex sessions older than about a week are read again. Codex compresses an
older session's file, and Hipo could not open it, so a first install imported
only the past week of Codex sessions, and a session caught up after Hooks were
re-approved could be missed. Hipo now reads the compressed file.

## 1.0.10

A session resumed right after the account keeps its sessions in the cloud
again finds the sessions this computer kept: they are uploaded before Hipo
lists or reads hand-offs, not only when a turn ends. When an account leaves
its computers and deletes their copy, another Agent on the same computer no
longer pulls the cloud's memories back into that copy before it sees the new
mode.

A document saved to the Library shows in `~/HipoHipo` shortly after Hipo has
read it, without starting the Agent again: each background check asks about
the documents still being read, and refreshes the mirror once one is done or
another is saved. A mirror refresh that failed is tried again the same way.

A script's `claude -p` run is no longer captured, imported or handed off as a
session of the person's: Claude Code titles every session a person opens and
gives such a run none. A session that dispatched task chains is still handed
off. A hand-off carries the title the Agent shows for the session, and a
Claude hand-off leaves out the notices of turns the person stopped.

## 1.0.9

Skills stay in step across all of an account's own Brains. A Skill deleted in
Hipo is no longer pushed back, and the folder a pull created for it is removed
while it still holds what Hipo wrote. Moving an account's memories to its
computers deletes from the cloud only the Skills this computer holds as they
are stored; a Skill sync that fails does not hold up the move, and the
hand-off copies the move downloads are not uploaded again while it runs.

## 1.0.8

A tool input or output longer than one message may hold no longer keeps the
whole session from being saved, shared or handed off: Hipo puts a short note
in its place and keeps the rest. A session still too large to save is not
uploaded, and the reason is written to the runtime diagnostics instead of
being dropped silently.

`handoff.list` returns one page at a time with a `nextCursor`, on Hipo and on
a computer that keeps the sessions itself, and the resume-session Skill follows
it to older sessions. Moving an account's sessions to its computers copies
every page, not only the newest 100. The session-start hint says "100 or more"
when there may be older pages.

## 1.0.7

- An account can keep its memories on this computer through the plugin's local
  engine. Its sessions, notices, Library files, Skills and memory imports stay
  off Hipo, and a syncing account exchanges memories with the cloud. Requires
  Memento with the local engine endpoints (Ontos-AI/Memento#110).
- When Claude desktop reopens a conversation, a rebuilt Hipo card shows the
  built-in tool line from the result text instead of a blank pane.
- The standalone installer build entry is retired; installation runs through
  the unified executable.

## 1.0.6

Staging and production use independent plugin release versions. A Staging
version bump triggers only Staging publication.

## 1.0.5

`task.dispatch` tells the Agent what each host may do in the background with
each profile, the same notes the approval page shows, so it gives each step to
a host that can do it. A WorkBuddy step that may edit files can still run only
`python3`; other shell commands are blocked.

## 1.0.4

Republish the 1.0.3 Staging changes. Staging Blob already holds 1.0.3
runtimes built from an earlier commit, so this release needs a new version.

## 1.0.3

Temporarily include the verified Marketplace archive in the regular Staging
OSS install index so older installers can continue updating the plugin.

## 1.0.2

Fix Staging publication so the installer publisher can verify the OSS
Marketplace index for the selected version before activating downloads.

## 1.0.1

Staging publishes unified downloads through the shared release index on OSS
and Blob. The index preserves the existing Marketplace and Cursor fields.

## 1.0.0

- Ship the first unified production Hipohipo executable for installation and the host runtime. Existing clients can upgrade through the regular Blob and OSS installer indexes.
- Include the changes from the Staging 1.0.0 prereleases: local extraction and capture fixes, recent-conversation import, Library organization and local file links, and notices about newly learned memories.

## 1.0.0-alpha.6

- The agent can organize the user's own Library from a request: create a Brain, create, rename or delete empty folders, move documents to another folder or Brain, and delete documents. It plans the changes first (`library.plan`), applies exactly that plan after the user confirms when needed (`library.apply`), and can reverse moves, renames and created folders or Brains (`library.undo`). Deletions cannot be undone. A Brain is deleted on its settings page; the plan gives the link. Calling apply or undo again answers with the same outcomes; a run cut off mid-way keeps what it recorded and reports the rest as failed.
- On macOS and Linux, `~/HipoHipo` holds links to the files this computer saved, laid out by Brain and folder as in Hipo. It is refreshed when the MCP server starts and after each applied or undone change, and the result says how (`localMirror`). Hipo creates the folder with a hidden marker and never writes to a `~/HipoHipo` it did not create. Each host adds and removes only links to files it saved; original files are never copied, moved or deleted. Windows gets no link folder.
- A document deleted in Hipo is forgotten locally at the next refresh, so saving its file again creates a new document instead of pointing at the deleted one. A document in an archived Brain is kept, and its link returns when the Brain is restored. A file saved again with unchanged content keeps its link.
- Answers tell the user what Hipo newly learned from their conversations. Captures and turn requests say the plugin announces it (`announcesLearned`). A turn shows up to six learned memories in `<hipo_learned>`, each labeled like a recalled memory (`m`) or correction (`f`) and saying which conversation taught it. The answer's sources line then says how many are new, `[📎 Hipo 新记住 3 条](…#t5:new)` or `[📎 参考了 Hipo：1 条记忆 · 新记住 3 条](…#t5:m3,new)`. Only a sources line carrying `new`, in a turn the user opened with their own words, reports them and marks them told; a turn a program or background task started does not count, so such a turn is settled when its transcript is read. Otherwise they are shown again on a later turn. A capture stored before this version is retried unchanged.

## 1.0.0-alpha.5

- The recent-conversation import runs only in the account's own store. A store kept from before a login runs its workers with the account's login too, and could import the same sessions a second time.
- A session whose transcript is listed twice takes one place among the newest and the longest.

## 1.0.0-alpha.4

- Import recent conversations on first login. When the person keeps "Import Agent rules, memories and recent conversations" checked, each host's plugin imports its own earlier sessions once: the newest and the longest by the person's own words, with the limits Hipo's account summary gives. Program runs and sessions in the system's temporary directory are left out. The sessions are captured as their SessionEnd Hook would have captured them, and a session a Hook already captured is not queued again. The plugin reports how many it selected, captured and skipped as program runs.
- Hand-offs follow the same user-words rule as capture: a session with none of the person's words (a program, background or CLI-print run) gets no hand-off, on every plan. A hand-off is dated by when its session was last active, so an imported earlier session does not count as the newest. Each hand-off also names how many messages the person wrote in it, and Hipo keeps the longest hand-offs by that count, the same measure the import picks the longest sessions by; replies and tool calls no longer make a session longer.
- An imported session too large for a snapshot, or whose conversation cannot be read, is still captured but gives its hand-off place to the next newest or longest session.

## 1.0.0-alpha.3

- Memory capture keeps only conversations a person had in the host app. A `codex exec` run, a Cursor CLI `-p` run, and a WorkBuddy CLI prompt take their prompt from a program, such as a test or a Hipo background task, so they are no longer captured or handed off. Codex reads it from the session's `originator`; Cursor from a CLI session that ended without its prompt Hook; WorkBuddy from the context the app wraps every submitted message in. A slash command typed in the WorkBuddy CLI still settles its Hook receipt.

## 1.0.0-alpha.2

- When the account has no cloud fallback (over its cloud allowance), turns the local Agent did not extract in time are no longer lost: they wait and are extracted with the session's next local run. A failed local run keeps its turns instead of dropping them; it is not started again on every Hook, only when the session captures a new turn.

## 1.0.0-alpha.1

- Publish a Staging preview with its own marketplace branch and download indexes. The staging homepage can install the preview in one step.
- Ship the installer and host runtime as one executable. The same platform build serves the download, the runtime pin and the legacy installer archives.
- Migrate qualifying Cursor Local installations to the shared Claude Code package and recover eligible Codex first installs through the verified archive.

## 0.6.187

- Codex, Cursor and WorkBuddy extract memories from their own conversations on this computer when the account allows local extraction, as Claude Code does. Each runs in the background once the conversation is idle, in a temporary folder that is never captured, with what its CLI lets it turn off (hooks, plugins, MCP servers, tools). Turns a host does not finish in time are extracted in the cloud.
- A session's last turns are extracted locally even when Hipo is still forwarding them as the background extraction starts; before, they waited for a next turn that might never come.

## 0.6.186

- A session that has not read the user's always-on rules yet reads them with its next prompt, beside that turn's retrieval and also when the turn retrieves nothing, until one read succeeds. This covers a session start that could not read them (signed out, timed out, or Hipo unavailable), a Cursor conversation that starts without sessionStart, and a host that runs its prompt hook before the session start. The turn shows the rules in full, as a session start does. A session that already read its rules does not read them again on its turns. The session-start diagnostic now records a failed read as failed, with the reason and HTTP status.
- The marking instruction says what counts as used: an answer that would differ or be worse without the entry, including following a rule, stance or correction. Merely related or read entries do not count.
- A usage report names the session's local project, the same one its capture names, so Hipo can record where each memory was used.

## 0.6.185

- The unified runtime starts background update checks through its own installer role, including when a legacy installer entry is unavailable.

## 0.6.184

- Local memory extraction runs in two steps. Claude Code first judges which new turns are worth remembering and which are feedback on the agent, with the same criteria the cloud uses, then extracts memories from the turns it judged worth remembering. A turn it cannot judge or extract in time is extracted in the cloud.
- When Hipo cannot answer the local extraction request for a moment, the plugin asks again after a short wait instead of leaving the turns to the cloud at once. A result Hipo refuses is recorded as refused, not as uploaded.

## 0.6.183

- Claude Code extracts memories from its own conversations on this computer when the account allows local extraction. It runs in the background once the conversation is idle, with hooks, MCP servers, skills and tools turned off. Turns it does not finish in time are extracted in the cloud.

## 0.6.182

- The first tool list can wait up to five seconds for the server's card settings when there is no fresh local configuration. Enabled cards can appear on the first call even when the settings endpoint responds slowly.

## 0.6.181

- Library, Memory and Brain search cards show the search terms on a single line, shortened to 20 visible characters.
- Cards use the Hipo icon and “Your memory companion” when an operation has no details to display or fails. A search with zero matches still shows its query and count.

## 0.6.180

- WorkBuddy shows Hipo cards for tools enabled by the server, including Library Search with zero matches.
- The Hipo icon appears at the start of each visible card.
- Cursor cards can show the account profile when the server enables it, even if Cursor drops result metadata.

## 0.6.179

- Staging plugins sign in and connect to the staging OAuth and MCP services. Existing staging installs sign in again using authorization state bound to the staging service.

## 0.6.178

- `skill.get` explains how to download a signed Blob URL in full without credentials, and when a Hipo download URL requires the current bearer token.

## 0.6.177

- Hipo cards: in clients that display MCP Apps, saving a document, writing a memory, pushing a Skill, Library, Memory and corpus search, reading a hand-off, and `auth.login` show a card with what Hipo did and the signed-in account: name and email, default Brain, and the counts of your own and subscribed Brains. When sign-in is needed, the card shows the sign-in state and, where the client allows it, follows the browser sign-in as it completes. Tool text and terminal clients are unchanged.
- The plugin serves the card itself, without network access. The profile is read from Hipo with the plugin's existing authorization and kept locally for up to seven days, bound to the current sign-in, so it is never shown after logout or an account switch. A missing profile delays a result by at most two seconds and never changes it.
- Hipo deployments opt in to cards through `HIPO_PLUGIN_CARD_POLICY`, which controls which tools show them and which sections they display. The plugin receives the settings on its existing presence heartbeat, with a public fallback on demand before sign-in. The plugin asks the host to reload its tool list when the policy changes. Cursor reads the policy before showing the built-in summary or sign-in state because it drops result metadata.
- Card tool summaries fit on one line, with long result titles truncated to the available width.
- An enabled card with no details shows a compact Hipo mark and the tagline “Your memory companion.” A disabled card reports zero content height to its host.
- Cards require the matching Hipo Web/API and hosted MCP deployment. With an older server or an unavailable policy, the plugin displays ordinary tool results.

## 0.6.176

- The staging publisher validates the configured plugin identity and replaces the old Claude Marketplace entry for the same package.

## 0.6.175

- Conversation capture now keeps only the user's own words. A turn opens only on a user message the host proves the user wrote: in Codex a message with Codex's own record that the user submitted it (instructions, `AGENTS.md`, environment context, skills and forked child sessions have none, and an attached-files frame keeps only the request), in Claude Code a message with the human origin (print-mode `claude -p`, notifications, other sessions' messages, command records and the desktop app's pull-request action are not), in Cursor a message inside `<user_query>` (its subagent catalog is not), and in WorkBuddy the message itself or, for a slash command, the input the user typed as WorkBuddy records it (`/review 看下第二段`). Hipo background task openings are never the user's words. A reply to a message that is not the user's stays with the nearest earlier user words, or is not captured when there are none. Message identities are unchanged, so nothing captured before is sent again. The Claude Code prompt hook reads the same words, so the desktop app's whole-envelope notices and pull-request action skip retrieval and the upload guard.
- A prompt's capture receipt now settles in more cases. When the hook and the transcript both carry the host's submission identity (Claude Code's prompt ID), that identity links them however the host recorded the message, such as a slash command; otherwise the prompt may match the recorded text or the user's words, so a Codex message with an attached image settles too. Before, these receipts stayed pending and left the session unsettled.
- Claude Code record types the plugin does not know no longer mark a session's history as incomplete when they carry no message identity (`session-owner`, `api-request`, `data-flow-records`, `ai-title` and others newer Claude Code versions write): they are outside the message tree. An unknown record that is part of the tree still does. Such sessions no longer wait for source recovery after every turn.

## 0.6.174

- Package and verify plugin identity and local paths from the same release configuration. Fix the release fixture that prevented the new staging identity from being published.

## 0.6.173

- The staging release registers as `hipohipo-staging`, with independent MCP, installer records, runtime caches and credentials. The production plugin keeps its existing identity.

## 0.6.172

- Skill packs, parsed result ZIPs and source preview images now download straight from Hipo's private Blob store instead of streaming through Hipo's servers. Hipo recognizes this release by the plugin version it already reports on MCP requests (now also on Skill sync calls) and puts a signed Blob link, valid for up to 7 days, directly in `skill.get`, `skill.pull`, `source.get_overview` and `source.read` results. The plugin downloads such a link only when it is `https` on a `<store>.private.blob.vercel-storage.com` host, sends no `Authorization`, cookies, Hipo headers or MCP token, and follows no redirect; the size, SHA-256 and archive checks still apply. A Hipo URL in a result keeps today's credentialed download, so an older Hipo server still works. The signed link is never logged or written to the scan index, and a failed Blob request reports `private_blob_download_failed` without it.

## 0.6.171

- When a turn's Library excerpts come from a Brain the user subscribes to, the `<hipo_library>` block now ends with how to answer from it, one line per Brain, in the style the Brain's owner chose (for example blunt or gentle). The Agent uses it only when the answer rests mainly on that Brain, and changes only the tone, never facts, numbers or citations. Hipo writes each line whole, so later wording changes need no plugin release. A Brain the user owns adds no line.
- After the user subscribes to a shared Brain that has an AI intro, the next turn carries a `<hipo_brain_notice>` block after the turn's context, and the Agent ends its answer with one sentence saying the subscription worked, with the Brain's suggested questions. Hipo gives each subscription's notice once per join, to one Agent of the account; rejoining gives a new one. The notice takes no marking number and is not kept in the session document. Cursor's prompt hook still passes no context to the model, so Cursor shows no notice. Memberships that existed when Hipo began giving notices get none.
- On Windows, the upload prompt recognizes local file URLs and drive-qualified paths written next to Chinese prose. The existing upload confirmation applies to these paths.

## 0.6.170

- On Windows, Hipo no longer opens empty console windows while an agent works. Its background helpers have no console, so every `git`, host CLI or Codex app-server they started got a new console of its own; with Windows Terminal as the default terminal each became a window, some of which stayed open and slowed the computer. These children now get a console without a window. Skill sync alone opened one window for every skill in a workspace.
- Skill sync asks git for a workspace's origin once a minute at most instead of once for every local and remote skill in it.

## 0.6.169

- The always-on rules given at session start can now be rules and stances as well as corrections. Memento now chooses them from evidence instead of one correction category: each correction, rule and stance scores its weight (how often and how recently the user said it or an agent used it) times the share of the user's projects it was said in, and those above a threshold enter, at most ten. Hipo returns each rule's kind. A rule or stance carries the conversation's memory numbers (`[m3] …`), shared with the same memory injected on a later turn; a correction keeps the correction numbers (`[f3] …`). An answer that marks one reports it as a used memory or correction. Rules in a session document written by an earlier version keep their correction numbers. Each turn's retrieval now names the workspace these rules came from, and only there are they left out of the per-turn results.

## 0.6.168

- The upload guard now reads only the user's own words. In Claude Code, a message the host queues into the turn (a subagent's hand-back `<agent-message>`, a background task's `<task-notification>`, another session's `<cross-session-message>`, a `!` command's `<bash-input>`) and the first message of a Hipo background task in any host are not the user's: they no longer begin a new guard turn, so a turn waiting for the user's upload decision keeps waiting and the next user message is not mistaken for a new instruction. The Claude desktop app's leading `<system-reminder>` and `<artifact-view-context>` envelopes, and WorkBuddy's context envelopes, are removed before the guard counts paths, so a worktree or artifact path the app adds is not counted as one the user named. These messages also skip per-turn retrieval (`host_generated`), and Claude Code no longer captures a `!` command's input as the user's words. Cursor's prompt hook is unchanged.
- An upload is now linked to the conversation that made it, and placed in that conversation's local project, only from a definite source: the request's `threadId`, the call's approval, or, in Claude Code and Codex, a short-lived record the permission hook writes before the upload tool runs (`document-call-contexts/`, five minutes, matched by the call's arguments). The guess that took the most recently captured conversation is removed; an upload with no definite conversation is linked to none and placed by the file's own repository. A migrated install that shares one plugin instance between hosts now links the upload under the host that made the call instead of the instance's host; how the original is transferred still follows the instance's host.

## 0.6.167

- A session working in the operating system's temporary directory (`/tmp`, `/private/tmp`, `/var/folders` and `$TMPDIR` on macOS and Linux, `%TEMP%` on Windows) is a test or an automation run. The plugin gives it no memories, Library excerpts or always-on rules, and captures none of its conversation, so it also publishes no hand-off and cannot be resumed from another session. Uploads, sharing, tasks and skill sync work as before. Each hook decides from the working directory it reports; Cursor's first workspace root stands in when its hook carries none, and WorkBuddy's project directory (`CODEBUDDY_PROJECT_DIR`) stands in for its session-start hook, the one WorkBuddy hook without a working directory. A Codex conversation recovered after an update gap is left out the same way, by the working directory its session file records. Sessions captured before this version are kept.
- The always-on rules given at session start now carry the conversation's correction numbers (`[f3] …`), shared with corrections injected later, so an answer can mark a rule it used. Hipo returns the rules' workspace with them; a marked rule is reported as a used correction in that workspace, and Hipo now counts used corrections in Memento as it does memories. A rule keeps its number when the session starts again.
- Every answer now ends with one more line after its marking, the empty link `[](#hipo-end)`, after a blank line. Claude Code desktop showed the hidden line `[hipo]: # "t5 none"` as text when it was the answer's last line; with the empty link after it, it stays hidden, and the empty link renders as nothing in Claude Code, Cursor, Codex and WorkBuddy. The marking itself is unchanged, so agents keep writing the sources line and the hidden line as in 0.6.166. The plugin removes the end line with the marking before Memory capture, conversation sharing and handoff export. A command-line host shows it as plain text.

## 0.6.166

- An answer that used Hipo memories or Library files now ends with one clickable line, `[📎 参考了 Hipo：发布流程.md、1 条记忆](https://hipohipo.ai/app/answers/<id>#t5:m12,l3)`, that opens a page of what it used: each memory's text, and each file opened at its page in the reader. When it used only one file, the page opens that file directly. The page needs the user's own sign-in. An answer that used only corrections, or nothing, ends with a line the Markdown view hides, `[hipo]: # "t5 none"`.
- An item counts as used only when the answer would be different or worse without it; items that are merely related or that the agent only read do not count. The same rule decides what Hipo records and what the line shows.
- Each prompt that gets context now carries a new answer id in the link, kept in the turn's number table. The turn's usage report sends that id with the identifiers and numbers it already sent, and Hipo keeps the used memories and Library excerpts under it, as identifiers only, for as long as the plan keeps a session's citations. The id is taken from the turn, not from the link the agent wrote.
- The plugin reads the turn handle and numbers from all three forms: the new line's link after `#`, the hidden line, and the `<!-- hipo-used: … -->` comment of earlier versions. All three are removed before Memory capture, conversation sharing and handoff export. A command-line host shows both new lines as plain text.

## 0.6.165

- After the host updates Hipo, the background preparation of the new runtime now renews the Hook approvals the user gave before as soon as the runtime is downloaded and verified. Before, they were renewed only when the next MCP connection started that runtime, so on Codex a conversation started in between, or a short command-line run that ended before the download finished, could leave one or two more conversations without Hooks. A conversation already open when Codex updated Hipo still runs without Hooks, because Codex chooses a conversation's Hooks when it starts; its capture is still recovered afterwards.
- The renewal uses the same rule as MCP startup: Hooks the user disabled or revoked, and Hooks the user never approved, stay as they are. It is available as `trust renew`.

## 0.6.164

- An authorized plugin reports its actual host and device after the host's MCP handshake. Multiple windows of the same app share a sender, and apps that share a sign-in report separately.
- Heartbeats spread retries after rate limits and service failures, honor the server's `Retry-After`, and return to the normal interval when the service recovers.

## 0.6.163

- The plugin now records which injected Memory, corrections and Library excerpts the agent actually used. Each injected item carries a number for the whole conversation (`m1`, `f1`, `l1`), shown in the injected context and in the session documents. When a prompt gets context, the agent is asked to end its answer with one line, `<!-- hipo-used: t3 m1,l2 -->`, where `t3` names that turn, or `<!-- hipo-used: t3 none -->` when it used none.
- The plugin reads that line when the turn ends and again when it captures the host's transcript, settles each turn once by its `t` handle, and sends only identifiers and numbers to Hipo's new `/api/agent/turn-context/usage` from a background command, so the hook never waits. Used memories count as used in Memento, which keeps memories the agent keeps using from going inactive. WorkBuddy's answer that arrives one turn late, and a Codex turn whose end event carries no text, are settled from the transcript.
- The line is removed from the answer before Memory capture, conversation sharing and handoff export.
- At session end the plugin still deletes the two session documents but keeps the small number table (`<host>-<key>.turns.json`, identifiers and numbers only) until the existing 30-day cleanup, so a resumed conversation's earlier numbers still name the same items.
- An authorized plugin reports its actual host and device while its MCP runtime is running. The Hipo sidebar counts one online entry per device and app. Cursor and Claude Code can still share a sign-in and report online status separately. Account Settings shows previously connected apps until their authorizations are revoked.

## 0.6.162

- A Library excerpt in the session's Library document is now a short block instead of one line: a heading with Knowhere's chunk type, the Brain, the file and the page; the section path; one line per original page image (`页图：第 N 页（library.read citationRef=… page=N）`); and the excerpt. A page that has only its original image, such as a scanned page, is now kept and says so instead of being left out. When a later prompt hits an excerpt again, its block is rewritten with the new `citationRef`, so the block and its marker always name the same citation.
- `library.read` takes an optional `page`. With it, the result also carries that page's original image, which the agent sees directly. The image is read with the connection's own authorization and is available while the session's citation is. If it cannot be read right now, the result says so and still returns the text.
- The plugin instructions say an excerpt may list original page images and how to see one.
- Library documents written by 0.6.161 in one line per excerpt are not read again; an ongoing session's Library document fills up again from the next prompt.

## 0.6.161

- The `corpus.*` tools now read subscribed Brains too. A `sourceRef` from injected context, `library.search` or `library.read` selects its Brain, owned or subscribed; without one, the new optional `brainName` (an exact name from `brain.list`, or `default`) selects the Brain, and the default Brain is used when neither is given. A `brainName` and a `sourceRef` from different Brains are refused. On a subscribed Brain a call must name a document. Each `corpus.*` call now uses one Recall, like `library.search`; `library.read` stays free. The result also carries the Brain's `brainName` and `isEligibleUploadTarget`.
- Each prompt now asks Hipo's `/api/agent/turn-context` instead of `/api/agent/memory/evaluate`. Besides Memory and corrections, a turn now also gets matching Library excerpts from the user's readable Brains. Only Memory is injected in `<user_memory>`. The excerpts, each with its `sourceRef` and `citationRef` and how to read more, go to a second session document beside the memory document (`<host>-<key>.library.md`), up to 50 like the memories. A new `<hipo_library>` section names that document and, as a Brain → file → heading tree, where this turn's new excerpts came from; on a turn with no new excerpts, and at a resumed session's start, it only says how many excerpts the document holds. Cursor is told both documents' paths at session start.
- Claude Code and WorkBuddy read this session's memory and Library documents without asking. Claude Code's `PermissionRequest` hook allows them; WorkBuddy's permission hook now also matches `Read` and allows them in `PreToolUse`. Any other file, another session's documents and every other tool keep their normal permission rules.
- No retrieval request is sent, and no Recall used, for a blank prompt, a whole-message confirmation (好的, 继续, ok), a lone code block, a stack dump, the upload-allow command, or a host's internal continuation. The text rules are Memento's capture prefilter, checked by one set of cases in both repositories.
- Memory and corrections are injected only at or above the similarity floors Hipo sends with each response.
- When the month's Recall allowance is used up, the agent is told once to let the user know, and the conversation sends no more retrieval requests.

## 0.6.160

- An internal continuation from Claude Code, Codex or WorkBuddy no longer starts a new upload-guard turn. Before, it cleared a turn that was waiting for the user's allow or pause decision and told the agent the wait was over, so the held uploads could go ahead without the user deciding.
- The upload guard no longer rewrites its session state when a turn changes nothing.
- A Hipo tool result no longer repeats an older installer result about the app it runs in: that app's hook trust comes from its own MCP startup, and its own sign-in is left to the tool call, which starts signing in or says a sign-in is needed. Before, a problem already fixed in the app could still be named.
- A conversation start that could not start signing in, for example while another sign-in was starting, no longer uses up its one try for that sign-out.
- A background CLI's sign-in page opens only when the task was handed over to the desktop app.
- WorkBuddy's document-capture skill names the Brain list tool `brain.list` again, as before 0.6.150.

## 0.6.159

- A task dispatched to Claude Code or Cursor whose background CLI is signed out still opens in the desktop app, ready to send, and now also opens that CLI's sign-in page (`claude auth login --claudeai`, `cursor-agent login`) with a system notice saying why, so later tasks run in the background again. It opens once per sign-out: the record is shared with the installer, which opens the same page on a manual install or update, and either removes it once the CLI is signed in again. Hipo's own sign-in always comes first, since a task runs only after Hipo accepted it; conversation starts and the installer's automatic health check never open a vendor page. A CLI that is not installed is not affected.

## 0.6.158

- When Hipo is signed out in an app, the next conversation start in that app signs it in again and tells the agent why, once per sign-out. It first refreshes the stored grant, then asks another signed-in Hipo app on this computer to approve it, and opens Hipo's sign-in page only when neither works. Without sign-in, the hooks behind memory and conversation capture stop without a word, and only a Hipo tool call opened the page before. The page does not open again for the same sign-out, after an explicit logout or a failed sign-in, while a sign-in is already under way, or in a Hipo task run. An expired access token that refreshes on the next request is not a sign-out.

## 0.6.157

- A Hipo tool result now tells the agent about problems that stop Hipo from working fully on this computer, so it can tell the user after finishing the current request: Hipo turned off or no longer installed in an app, Hipo hooks not trusted, Hipo signed out in an app, or the Claude Code or Cursor CLI that runs background tasks missing or signed out. Each problem comes with its fix, and commands are written with their full path. The problems come from installer 0.1.15's local health check; the hook trust of the app the MCP runs in is also checked when the MCP starts. Each problem is told once per app; one that goes away and comes back is told again. Background tool calls do not carry it.

## 0.6.156

- After Codex updates Hipo by itself, Hipo's hooks run again from the next conversation without the user calling a Hipo tool or running the installer. Any change to the plugin package withdraws Codex's approval of every Hipo hook, and only Hipo's prepared runtime approves them again when its MCP starts. The new version's runtime was prepared only when a Hipo tool was called, so capture, memory, resumable-session hints and the upload check stopped until then. Hipo's MCP now starts preparing the runtime as soon as it starts when an earlier version was prepared on the machine. A first installation still waits for setup.

## 0.6.155

- The count of resumable sessions at the start of a conversation arrives through slow networks again. It was the only part of SessionStart that verified the account before asking Hipo, and through a slow proxy the extra request left too little of the 3-second budget, so the count was dropped. Hipo answers the count for the account the plugin is signed in to, so it now asks directly. Sharing and handoff still verify the account first. Hipo's server also answers the count much sooner since 2026-11-19, for accounts with many sessions.

## 0.6.154

- In WorkBuddy, `auth-status` and the runtime status report `hookTrust.status: cache_case_mismatch` when Hipo's plugin cache folder still has its spelling from before the HipoHipo rename. WorkBuddy then loads Hipo's Hooks and skills but not its MCP tools. Running the installer's `install --host workbuddy` corrects the folder.
- WorkBuddy recovery in `SUPPORT.md` now only runs the installer. The manual recipe for WorkBuddy's bundled CLI is removed.
- The install guide's last step checks Hipo's MCP first. Only when the current conversation cannot use it yet does it tell the user Hipo is installed and to open a new conversation (Cursor: quit and reopen). It no longer reports that as an unconfirmed connection.

## 0.6.153

- The SessionStart hook ends within the host's 5-second limit on a slow network. Its two requests to Hipo, the count of resumable sessions and the session memory, now run side by side within the hook's 3-second budget. Before, the resumable-session count waited up to 5 seconds of its own before the memory request started, so through a slow proxy the host stopped the hook and the conversation started without Hipo's context. The SessionStart event itself was already saved before these requests.
- Support explains how to recover from installer entry 0.1.1, which cannot start newer installers: install again with the latest installer.

## 0.6.152

- Codex keeps running Hipo's hooks after an update that adds a hook. Codex approves each hook separately, and since 0.6.150 the upload check's new hook had no approval, so Hipo stopped re-approving any of its hooks and capture, memory, the upload check and the background-parse approval stopped in Codex until the user approved them. Hipo now remembers which hooks the user has approved; at startup, a hook it has never seen is approved together with the others when they were approved before. A hook whose approval the user removed stays off, as before.
- `hipohipo trust --host codex` reports the approvals it just wrote. When a Codex app was running but did not answer, the command used to time out before it read them back and printed every hook as untrusted, although they were trusted.

## 0.6.151

- The Hipohipo installer can install and update Claude Code, and Cursor through its Claude import, again. In 0.6.150 the upload check's hook command ended with an extra flag, and the installer refuses a hook command that does not end with its event, so it rejected the 0.6.150 package and stayed on 0.6.149. The flag now comes before the event.

## 0.6.150

- Hipo asks before uploading a large batch. When an instruction names files or folders holding more than 10 uploadable files or more than 10 MiB, including an instruction to save them to Hipo, the Agent does the task but uploads nothing in that turn and ends its reply with two commands: one uploads the files anyway, the other pauses Hipo uploads in this conversation for two hours. The upload command still works after other messages, until a pause or another instruction over the limits. After a resume, or when a pause ends, the Agent is told on the next message that uploads work again. Paths are recognized when written as absolute, `~/`, `file://`, `@`, quoted or relative paths, or as file names ending in a format Hipo can parse; folders are counted without their hidden files and links.
- Files the Agent finds on its own, outside the paths the instruction named, are counted per turn against the same limits. Past them, further such uploads in that turn are refused, and the Agent tells the user at the end of its reply that some files were not saved and can be named in an instruction.
- Known limitation in WorkBuddy: WorkBuddy does not apply a plugin's refusal to an MCP tool call. There, the Agent is told about the limits but further uploads are not blocked.
- New commands: Claude Code `/hipohipo-staging:upload-allow`, `/hipohipo-staging:upload-pause`, `/hipohipo-staging:upload-resume`; Codex `$hipohipo-staging:hipo-upload-allow`, `$hipohipo-staging:hipo-upload-pause`, `$hipohipo-staging:hipo-upload-resume`; Cursor and WorkBuddy `/hipohipo-staging:hipo-upload-allow`, `/hipohipo-staging:hipo-upload-pause`, `/hipohipo-staging:hipo-upload-resume`. Only a message the user sends runs them. Pause and resume are handled without reaching the model.
- The limits and pause length can be changed in `upload-guard.json` in the plugin's settings directory. Pipelines that run without a person set `HIPO_UPLOAD_GUARD=pause`, which pauses instead of waiting for an answer.
- Every upload is checked before the tool runs, both background saves and saves you ask for, so the limits also hold when a tool is set to always allow. A save within the limits, or one you allowed, still goes through your client's own approval as before.
- A Claude Code install carried over from a setup shared with Cursor now gets Hipo's upload checks and its background-parsing approval. Before, the permission hook read that install as Cursor and left every Claude Code upload to the host's own prompt.
- WorkBuddy's document-capture Skill names the Brain lookup tool as WorkBuddy registers it, `mcp__hipohipo-staging__brain.list`, so the Agent does not call the bare `brain.list`, which WorkBuddy rejects.

## 0.6.149

- Cursor steps of a task chain can use Hipo again. Cursor's command line runs only tools on the user's allowed list, so a background Cursor step could not read or report its task. Hipo now starts it with `--force`: Cursor still respects the user's deny rules, and shell commands stay in Cursor's sandbox.

## 0.6.148

- The first Codex conversation after Codex updates Hipo by itself is now captured. Codex starts that conversation before Hipo can re-approve its updated hooks, so the conversation runs without them. When Hipo re-approves hooks the user had approved before, it notes when the update happened; the next capture asks Codex which conversations started since then without hooks, captures each from the file Codex keeps for it, and makes it resumable. A conversation is taken again whenever Codex reports it changed. Turning Hipo's Codex hooks off stops this.

## 0.6.147

- Log why the installer trigger rejected a plugin identity, including a missing identity file, a different state directory, or a mismatched host. Preserve the reason and originating host when an MCP process reports a queued hook failure.

## 0.6.146

- Codex background tasks are captured right after a plugin update. Before starting Codex, the task runner re-approves Hipo's Codex hooks, and so does the installer right after it installs or updates the plugin. Only hooks the user approved before are re-approved; a hook the user disabled or never approved stays as it is.
- Read-only Codex background tasks can finish: `task.complete` and `task.fail` are marked as changing only the task's own record, so Codex runs them without asking for approval.

## 0.6.145

- Recognize every format the parser supports: GIF, WebP, BMP, TIFF and HEIC/HEIF images, MP3, WAV, M4A, AAC, FLAC, Ogg and Opus audio, and MP4, MOV, WebM and MKV video. Folder scans now upload these files, and saved originals keep their real format. Audio and video count against parse pages at 2 minutes per page, rounded up.
- Archives (`.zip`, `.rar`, `.7z`, `.tar`, `.gz` and similar) are refused before upload; extract them and save the documents inside.
- Background task runs (Codex, Claude Code, Cursor and WorkBuddy sessions started by a dispatched chain) no longer appear among the sessions you can resume.

## 0.6.144

- Hand work to other Agents on this computer: ask Claude Code, Codex, Cursor or WorkBuddy to chain steps ("plan here, let Codex implement, review back here, then WorkBuddy makes slides") and the new `delegate-tasks` Skill dispatches the whole chain with `task.dispatch`. The person confirms it once on a Hipo page that opens in the browser and shows each step's host, permission and goal; nothing runs before that, and an unconfirmed chain is canceled after 30 minutes.
- After the dispatching turn ends, each step runs in the background through that host's CLI, in the same folder, with the permission profile it was given (read only or editing). A step can continue a copy of this conversation or of an earlier step's session (Claude Code, WorkBuddy). Steps that edit the same folder run one at a time. When a Claude Code or Cursor CLI is missing or signed out, the step opens in its desktop app instead.
- Target Agents use the new `run-task` Skill with `task.read`, `task.complete` and `task.fail`. A run whose Agent never read its task (for example because Hipo is not signed in for that host) fails with that reason instead of completing.
- When a step ends, the next steps start on this computer; this computer shows a notification when a step fails or the whole chain finishes. Hooks start any step a crash or shutdown left waiting. `task.status` reports how dispatched chains are going.
- Background runs publish no private hand-off, so they never appear among resumable sessions.
- The installer offers each vendor CLI sign-in once per computer (installer 0.1.10).
- Requires the matching Web/API release (task API, confirmation page, migrations 0134 and 0135) and MCP Gateway release (`task.*` tools).

## 0.6.142

- Describe plugin warnings using the operation, outcome, supported host when known, and a closed reason. Distinguish unreadable or incomplete transcripts from capture still waiting for source evidence, record collection attempts and duration, and expose recovery deadlines and Memory import stages without exporting transcript content or local paths.

## 0.6.141

- Report each failed OAuth discovery request once during token refresh while preserving its failure stage and HTTP status. Keep diagnostics for failures that occur outside the HTTP request.
- Restore Claude Code automatic update requests when shared state retains an authorization migrated from Cursor.

## 0.6.140

- Before opening browser or device consent, a client without a login asks a logged-in client of another host on this computer to approve its own, separate grant. This covers automatic login from a business tool, `auth.login` and the `login` command, so a client that lost its login during an update signs back in quietly when another local client is logged in. Consent opens only when no local client can approve; an explicit logout is never reversed automatically.
- Plain `login` no longer searches for a logged-in client before consent; only `--reuse-auth-from` and `--reuse-only` do, so one login searches once.
- Session memory context and its local document now label recalled items by their own memory kind (`纠正`, `规则`, `立场`, `事件`, `个人信息`, etc.) instead of grouping them into coarse sections, and omit product branding from `<user_memory>` blocks and document prose.
- The installation guide says that, on macOS and Linux, installing or updating for Claude Code or Cursor also prepares background tasks (installer 0.1.9): it installs a missing Claude Code or Cursor CLI and may open that vendor's sign-in page once. Agents report each `backgroundAgents` state.

## 0.6.139

- Show only the connection status in Cursor's `/hipohipo-status` command and point disconnected users to `/hipohipo-login`. Capture diagnostics remain available in the installed CLI.

## 0.6.138

- Discover owned, subscribed, and Featured Brains with `brain.list`, including the exact name used in Hipo.
- Use `brainName` on `library.search` to search one readable Brain. The native bridge verifies that the HTTP Gateway supports named search before forwarding the call.
- Use the Brain directory for explicitly named document destinations. Report read-only or unavailable targets before attempting an upload.

## 0.6.137

- Keep conversation uploads rejected with HTTP 403 in the local queue while the plugin has read-only authorization. Resume the same uploads after authorization grants write access.
- Batch-trust Codex hooks when the host provides either a single SHA-256 hash or a script and content hash pair. Refresh existing trust after plugin updates while honoring disabled hooks and revoked trust.
- Export one terminal diagnostic per failed plugin command with its operation and error type.
- Report installer trigger queue overflow under its own error code and retain the count of discarded diagnostic records.

## 0.6.136

- Explain in the installation guide and `SUPPORT.md` how to finish an update that the installer leaves to Claude Code (`nextAction: run_host_update`), what a named `source_conflict` entry means, and how to read `hostConfigurationState`. These result fields come from installer 0.1.7; plugin runtime behavior is unchanged.

## 0.6.135

- Allow `library.search` to wait up to 660 seconds in the native bridge when the host permits it. Other MCP calls retain their current bridge deadline.
- Forward Library Search progress without treating it as the final result. Report a transport failure if the stream ends before the final reply.
- Report the plugin version and host during browser and device-code sign-in so Hipo can show update instructions when required.
- Finish browser sign-in by verifying the account with the newly saved credentials.
- Save documents in the Brain chosen from the first eligible explicit read, or the default Brain. Include a named Brain in local document permission and retry identity. Omitted and default Brain names share the existing retry identity.
- Keep local upload history per target Brain. Saving a file to another Brain no longer waits for or replaces its upload to the first Brain, and `document-backfill-folders` files each Brain's Source. Default Brain history keeps its existing records, and earlier plugin versions can still use the history file.
- Refresh the bundled Library and Memory Search tool descriptions for account grants and Recall continuations.
- Offer the optional `brainName` on `library.list`, `source.create`, `source.parse_background` and `skill.push` in the bundled catalog. The document-capture Skill uses the Brain from the first eligible explicit read, otherwise the default Brain. `library.search` describes account-wide search, and the `corpus.*` tools describe their account-grant scope.
- Authenticate native Skill pack downloads on Hipo's protected asset route. Legacy Blob URLs still download directly.
- Advertise private original upload support after validating a local file, and honor the storage headers returned by the upload permit.
- Retry transient Windows file-sharing errors while reading runtime preparation state.
- Retry the same transient Windows file-sharing errors while reading authorization and plugin state files.
- Start a new authorization in the same `auth.login` call when the stored credential was invalidated by the server and refresh is rejected, instead of reporting `authorization_unavailable`. Transient refresh failures keep the credential.
- Send or resume an unsent background document upload after the same account signs in again, instead of abandoning it. An upload is never sent or resumed under another account, and its transfer approval follows the same rule. Uploads admitted by earlier plugin versions keep the previous same-login rule.
- Record a `skill.push` storage allowance rejection as `storage_allowance_exhausted` in local diagnostics and operational telemetry, instead of a generic failure.

## 0.6.134

- Keep a private session memory document per Agent session: each turn adds only the memories Hipo newly recalls (up to 50, least recently recalled leave first) and points the Agent at the document for earlier ones, instead of repeating the same memories every turn. The document is deleted when the session ends.
- Recall now also returns the user's earlier corrections to Agents (`feedback`); they are shown as corrections and kept in the document.
- At session start, give the user's always-on communication rules once (Claude Code, Codex, WorkBuddy and Cursor). Cursor, which cannot add context per turn, is also pointed at the document that each turn keeps up to date.
- Claude Code's permission hook allows reading this session's own memory document, by exact path, so the Agent can open it without a prompt.
- Check recalled text for credentials before it enters the document or the Agent's context.
- Requires the matching Web/API release and the Memento release that adds feedback recall and always-on rules; release the plugin and Memento together.

## 0.6.133

- Fix background document saves being unavailable in Claude Code and other hosts using MCP 2026-07-28: the plugin's own permission check now sends the revision's full request envelope (`clientCapabilities` and `clientInfo`), which the MCP Gateway requires. Receipt subscriptions build the same envelope from one shared definition.

## 0.6.132

- Correct the WorkBuddy native recovery guidance: always set `WORKBUDDY_CONFIG_DIR` and `CODEBUDDY_CONFIG_DIR` to the active profile, judge each change by the following inventory rather than the exit code, and update WorkBuddy when its CLI reports `plugin list` as unknown.
- Remove the `--configuration-root` argument from the independent installer commands in `SUPPORT.md`; the installer takes the profile only from the host's configuration environment.

## 0.6.131

- Send the local workspace (path hash and short label) and the file's folder with each document save, so Hipo files Sources in a folder per workspace; conversation capture sends the same workspace.
- Saving a path again no longer returns `confirmation_required`: a changed file starts a new save and Hipo replaces the earlier version, while identical content is kept once.
- Add `document-backfill-folders` to file earlier uploads under their local workspace.
- Resume unsent background originals automatically: the detached worker sends an unsent original after host events, and renews an expired permit through `source.resume_upload` when the local file is unchanged. Foreground saves, which the user reviews, are never resumed. An original that can never be sent, including one refused because the parse allowance is used up or one started under an earlier login, is settled and no longer holds its path pending.
- Saving a path again after its Source was deleted starts a new save instead of replaying the deleted one.

## 0.6.130

- Recognize HTML (`.html`, `.htm`) and TSV documents so their originals are stored with their real format and can be parsed.
- Record why an admitted document's original transfer could not start, locally and in operational telemetry, instead of leaving the Source silently waiting for its upload deadline.
- Add a regression test that keeps Cursor's shared state layout on the in-process original transfer.

## 0.6.129

- Free Skill cap keeps global Skills first and makes older occupying Skills inactive in first-in order when a new Skill would exceed the account limit; sync writes the new Skill instead of skipping it.
- Read Handoff retention days from the list API so SessionStart follows the account plan.

## 0.6.128

- Publish the shared single-statement `memory.write` catalog after correcting the Marketplace release contract test.

## 0.6.127

- Prepared the shared `memory.write` contract with a single `userText` argument. The source tag was created without a public release.

## 0.6.126

- Document WorkBuddy native recovery for users whose independent installer cannot complete registration.

## 0.6.125

- Block explicit share submissions while the runtime prepares and tell the user when to retry. Ordinary prompts can proceed while the download continues.

## 0.6.124

- Publish Cursor Desktop shares directly from the before-submit hook and return the link without a model turn.
- Publish Codex, WorkBuddy, and Claude Code shares from the selected completed branch without a model turn.

## 0.6.123

- Resume an existing device authorization from a foreground MCP call after the login process exits, so a restarted Cursor can finish sign-in and execute the requested tool.
- Tell users how to finish the original device login after approving it in the browser.

## 0.6.122

- Reuse an eligible existing grant when ordinary login explicitly retries after logout, while retaining cancellation for quiet installer discovery.
- Keep a later logout authoritative while login waits for ownership or delegates authorization.

## 0.6.121

- Keep the generic homepage install prompt to one sentence and leave download-source selection in the fixed guide.
- Simplify the website and bundled installation instructions to downloading and running the independent installer; preserve the existing sign-in and current-MCP verification text.

## 0.6.120

- Keep installation delivery independent from business runtime startup and preserve host/account state and authorization ownership through installer-driven changes.
- Recognize Codex additional-tools metadata without creating false conversation-history gaps.
- Use Blob in ordinary copied installation instructions and explicitly select the OSS installer index for WorkBuddy, preserving profile, integrity and current-MCP verification steps.
- Align the installation guides with host-environment configuration resolution and CLI-free Claude-format copying.

## 0.6.119

- Run Codex document transfers under the current host permissions instead of forcing sandbox escalation, supporting full-access/never for background and explicit saves.
- Request per-command escalation only after an explicit host sandbox denial and only when the current host policy permits it. Preserve independent authorization, account/Project/connection binding, original-byte verification and the existing operation on retries.
- Report unstarted or blocked transfers explicitly and distinguish host restrictions from authorization, integrity and uncertain network failures. Keep the same Source rather than creating a replacement.

## 0.6.118

- Preserve verified archive bytes in native Git checkouts when automatic line-ending conversion is enabled, including same-version adoption from an installer-owned package.

- Move package installation, updates, migration and recovery into the independently versioned Go installer; remove plugin setup/install/update commands and install wrappers while retaining independent runtime bootstrap.
- Keep Claude Code and Codex on official native CLI installation and qualified native updates; deliver Cursor-compatible shared and WorkBuddy packages through verified immutable source selection when installer-owned.
- Trigger optional installer checks from MCP and Hooks without blocking business startup or requiring an installed updater. Preserve existing disable choices, active executable paths, authorization and capture state during migration.
- Expose quiet cross-host grant reuse through business login, preserving read-only grants, pending consent and cancellation without installer-owned credential logic.
- Record installer failures independently of INFO sampling, bound normal telemetry, queues and retry, and recover corrupt operational journals without silently losing subsequent failures.
- Require the matching Web/API installer telemetry admission, published independent installer feed, and replacement acceptance before user-facing installation cutover. Installer 0.1.0 has an independent source tag and object prefix.

## 0.6.117

- Complete authorization during `setup`: keep a valid grant, reuse another signed-in client on this computer with an independent rotating token, or open the browser and wait. `--no-login` skips reuse and browser login.
- Overwrite Hipohipo installation on Cursor, Claude Code, Codex and WorkBuddy without requiring host `plugin list` or refusing older install channels.
- Require the matching Web/API instance-delegate endpoint before silent reuse can skip the browser. Auto-reuse falls back to browser login when that endpoint is unavailable.

## 0.6.116

- Treat same-name local skill folders as independent copies. The later modification time wins: a newer cloud copy backs up and overwrites older local copies; a newer local copy is kept, pushed, and copied to the other local folders.
- Keep at most three dated backups per skill and delete backups older than seven days.
- Identify a skill by scope, project and name so local journals match the server unique index across agents.
- Preserve file modification times when packing and unpacking, and remove leftover files from the destination before unpack.
- Require the matching Web/API unique index for project-scoped skills before plugin publication.

## 0.6.115

- Export each acknowledged conversation upload with its opaque submission key, receipt and delivery attempt independently of trace sampling and instance polling deduplication. Preserve telemetry preferences, bounded exporters and short Hook behavior.
- Distinguish missing credentials, explicit logout, pending login, missing refresh credentials, issuer mismatch and rejected refresh grants in upload-pause diagnostics. Preserve known authorization history after credential invalidation and restart; missing or legacy history remains explicitly unknown.
- Require the matching Web/API upload telemetry filter before plugin publication. Web/API also records authenticated durable admissions, including retries from older plugins; admission remains separate from asynchronous Memory extraction.

## 0.6.114

- Converge Hook trust, plugin enablement and instance binding during setup, login and update through `hipohipo trust`, `auth.status` (`hookTrust` and `nextAction: "trust_hooks"`), and non-overriding Codex upgrade migration.
- Align leftover Cursor `.hipohipo-releases` hook paths after archive install, and resolve WorkBuddy profile installations when `codebuddy plugin list` is unavailable.

## 0.6.113

- Recover installer-owned Cursor Local packages whose manifest version and selected MCP or Hook version disagree. Verify and activate a complete official package, including same-version repairs through update and setup, without changing update preferences or authorization.
- Reject unsuccessful manual updates explicitly, retain working packages on verification/preparation failure, and exclude damaged manifests from rollback. Preserve receipt, path, stale-process and downgrade protections.
- Record classified update detection, failure and recovery in local diagnostics and independent Logfire logs. Initialize diagnostics for manual and detached updates, respect telemetry preferences, and exclude command arguments, customer paths and raw errors from remote logs.

## 0.6.112

- Correlate Memory import and conversation capture diagnostics with opaque plugin instance, connection and authorization references. Preserve closed import failure codes and propagate import HTTP trace context.
- Record bounded coordinator/check/claim milestones and capture queue summaries independently of trace sampling. Short Hooks retain content-free receipt/failure counters locally for later MCP/worker export, without starting network exporters.
- Require the matching Web/API lifecycle filters and server check/claim observations before publishing this plugin. Telemetry remains best effort; snapshots, deployment, publication and installed-host acceptance are separate evidence.

## 0.6.111

- Add Go-native `setup` and passive `setup status` commands for Cursor, Claude Code, Codex and WorkBuddy, with Cobra command parsing and no npm installer dependency. Preserve existing login commands and authorization behavior.
- Install Cursor and Claude Code into the compatible shared plugin store while retaining independent host/profile collection and authorization state. Preserve Codex publisher identity and use WorkBuddy bundled plugin commands.
- Verify official archive updates before activation, preserve configuration and existing installation channels, and manage the tested Cursor CLI lifecycle workaround without preparing runtime or collecting data in its no-op hook.
- Validate registered publisher sources and complete marketplace destinations, reject null records, preserve changed source/update preferences, and recover an interrupted activation without switching installation channels.
- Apply Cursor compatibility to existing native installations and reject Local/shared conflicts before returning; keep cold setup status observational for supported flag orders.
- Keep cold and warm setup status read-only through both script launchers, without creating runtime directories, updating cache recency or invoking runtime cleanup.
- Package the canonical Cursor hook configuration, preserving permission handlers, matchers, timeouts and additional hook metadata. Rewrite only the native launcher path instead of rebuilding a fixed lifecycle event list.
- Forward Cursor profile metadata explicitly to MCP children, recognize the supported native POSIX Cursor CLI launch, and retain custom CLI, GUI and portable profile bindings. Treat unresolved optional environment interpolations as absent.
- Package the canonical Cursor MCP descriptor so marketplace builds preserve the launch adapter configuration.
- Preserve MCP profile environment and canonical hook metadata when activating a Cursor Local update; retain legacy defaults only for declarations missing from older packages.

## 0.6.109

- Reject reserved `SKILL.md`, `AGENTS.md` and `AGENTS.override.md` filenames from `source.parse_background` so skill packs and instruction files stay on their own pipelines.
- Read the capture SQLite store in read-only mode when attaching session and turn context to background document uploads, and align local workspace project references for skill sync.

## 0.6.108

- Refresh only staged OAuth credentials before replaying the original immutable activation. Preserve unknown, local storage and service failures; retire only authoritative refresh or activation rejections before allowing one new explicit consent.
- Persist attempt-bound retirement before destructive cleanup so interrupted cleanup and exchanged device continuations can recover without replaying a removed grant. Preserve logout, selected-intent and independent credential fences.
- Support fresh-consent renewal of the exact prepared independent binding, including device consent, after deploying the matching Web/API and Gateway contract. Keep other instances and shared legacy grants unchanged.

## 0.6.107

- Record MCP tool outcomes, background-policy decisions and document transfers in local diagnostics and independent Logfire logs, including tool name, authorization mode, duration, safe failure code and observed Source status. Keep document content, arguments, filenames and local paths out of telemetry.
- Preserve the `parsing` state and safe asynchronous failure codes from successful status reads, including parse timeouts and upload integrity mismatches; unrecognized failure text stays excluded.
- Retain server tool outcomes and upload-admission SQLSTATE diagnostics. Fix digest-based Source admission by locking only the Source in the ready-document lookup, avoiding Postgres rejection of locks on optional upload and receipt rows. Deploy Web/API before updating plugins.

## 0.6.106

- Approve Cursor document-transfer and background parse through the existing grant and bound original bytes, and send session, turn and captureReason with each Source so a later ready file can be linked to that turn.

## 0.6.105

- Check the shared package at `packages/hipohipo` during release verification so 0.6.104 isolation can publish.

## 0.6.104

- Fix WorkBuddy startup compile so the 0.6.103 marketplace isolation can publish.

## 0.6.103

- Keep WorkBuddy's marketplace `plugins/` directory to the WorkBuddy package only, and remove leftover `hipohipo@hipohipo-plugins` and `hipohipo@inline` enabled-plugin keys on WorkBuddy startup, so the shared Cursor/Claude package is not loaded as a second Hipo MCP.
- Inject the recoverable-session hint on WorkBuddy, Codex and Claude Code SessionStart, and mark capture batches with `handoffDisabled` when the local privacy switch is on so fallback synthesis stays off.

## 0.6.102

- Publish a private session snapshot after each completed turn, not only when the host window closes, so another agent can resume without waiting for session end.
- Observe WorkBuddy assistant replies and same-generation tool records from the persisted transcript when the user turn has no shared request id, so capture fallback and native snapshots keep the assistant text.

## 0.6.101

- Reject rollback snapshots invalidated by a later archive reinstall, preserving the replacement package and update preferences. Prompt only for loading when an installed intermediate version resolves a notice but the current MCP process remains affected.

- Add optional server-activated major-update and end-of-support notices to native tool results and supported session/prompt Hooks. Keep business results non-blocking, preserve the original installation route and defer updates until the current operation finishes. Add independent update-notice status/enable/disable controls; disabling ignores new and cached notices entirely.
- Recheck the effective installed version for each notice decision, distinguish it from the running MCP version, suppress duplicate actions and request loading only when the package is already current. Bound cached notices and support server withdrawal without restarting the plugin. Matching Web/API and Gateway deployments are required before activating a campaign.
- Add complete-package automatic updates for installer-claimed Cursor Local installations. Bind update authority to the canonical installation root in an external archive-channel receipt; skip marketplace, unknown, redirected and mismatched installations. Preserve authorization, instance identity, configuration and capture/history.
- Stage and verify stable release archives/provenance, prepare the pinned runtime, then atomically switch every component through versioned manifest paths. Retain previous packages for rollback, serialize concurrent installers/updates and rate-limit background startup checks. Add update status/check/apply/enable/disable/rollback CLI controls; rollback disables background updates.
- Make Cursor installation archive-first with optional CLI marketplace registration. Keep English/Chinese website and distribution guides aligned, use stable CLI/API operations only and explain the optional user-selected Cursor-managed marketplace channel.

## 0.6.100

- Use a native Cursor installation tool only when it supports the selected GitHub marketplace. Continue directly through Customize when a tool supports only public-marketplace entries, explain the required UI action when it cannot be automated, and avoid private database/source inspection or unsupported command discovery merely to find an installer. Preserve existing channels and authorization.

## 0.6.99

- Prefer Cursor native marketplace installation for first setup so Cursor can manage later upgrades. Limit archive fallback to a real marketplace blocker, explain manual updates for local installs, and preserve existing channels, profiles, scopes, authorization and history. Keep English and Chinese website/distribution guides identical and distinguish marketplace source refresh from installed-plugin and MCP upgrade evidence.

## 0.6.98

- Automatically publish a private recoverable session at session end from the native snapshot when the host is adapted, and list a Memento text fallback when native read fails or the host is not yet adapted.
- Add `handoff.list` and `handoff.read` plus a `resume-session` Skill so another agent on the same account can resume exactly one prior session. Create `handoff-disabled` in the plugin state directory to turn automatic produce off.

## 0.6.97

- Preserve same-key immutable replays after ready, failed or expired outcomes. Retain path-to-operation recovery references before PUT, rebuild missing upload history from completed transfer records, and keep expired permits unusable. Reuse the original operation while its upload acknowledgement is still pending. Recheck authorization after persistence and roll back only a newly created, unsent attempt when the grant changes.

- Capture completed standalone plans, reports and design files before final delivery. Keep drafts, repeated reads, ongoing edits and later revisions out of automatic recapture; do not create files from chat text only for capture. Align the shared Skill, WorkBuddy mirror, Cursor rule, MCP entry instructions and generated plugin metadata.
- Persist successful original-file uploads in a private local SQLite index scoped to the service, Account, Project and normalized absolute path. A new background attempt for a previously uploaded path returns `confirmation_required` before Source creation. Ask whether to parse again and use ordinary `source.create` only after explicit agreement; different paths remain independent.
- Preserve pending-operation retry identities, current authorization and immutable original-byte transfer. Record both foreground and background uploads without waiting for parse completion. No Knowhere document-update integration, server schema change or backend deployment is included.

## 0.6.96

- Remove background authorization polling from receipt subscriptions. Established notification streams may finish after an external login or logout; subsequent operations and reconnects still use current authorization.
- Reuse cached receipt subscriptions only for the same authorization and a live stream. Reauthorize changed grants with the server, preserve stable-grant token refresh, and stop reconnecting when local authorization is missing.
- Advance the request order when reusing a receipt subscription, so delayed requests from another account cannot cancel a stream reused after switching back. Older requests for the same grant cannot rewind that order.

## 0.6.94

- Normalize source package, MCP catalog, launcher verification, and embedded document picker formatting without changing entry point arguments or picker behavior.
- Regenerate bundled Brain descriptions from the server catalog and keep generated JSON formatted. Preserve tool names, input fields, validation rules, and permissions.

## 0.6.93

- Preserve original tool calls and retained tool results from WorkBuddy, Claude Code, Codex, Cursor Desktop and Cursor CLI in version 2 shared snapshots. Keep reasoning, system messages, native bookkeeping and owned sharing turns excluded; never open referenced workspace files.
- Show tool name, call/result phase and expandable literal payloads on the sharing page. Preserve tool identity across pagination, JSON downloads, Markdown downloads and private continuation context. Continue accepting immutable version 1 snapshots.
- Deploy the matching Hipo Web/API before publishing this plugin version. Existing servers reject version 2 snapshots; native-client end-to-end acceptance remains separate from parser, browser and local persistence contracts.

## 0.6.92

- Decode one JSON string layer in WorkBuddy sharing picker paths before comparing them with the successful Skill's exact path. Preserve literal references, plugin and request ownership checks, and exclusion of verified sharing turns from later snapshots.
- Describe an unmatched WorkBuddy sharing request as a recognition failure instead of claiming that the request was not persisted. Retain the existing error code.

## 0.6.91

- Recognize equivalent Windows path separators in WorkBuddy sharing Skill results, picker references and dedicated runner commands. Preserve canonical path, plugin ownership and request ancestry checks.
- Recognize Codex desktop sharing Skill links through the enabled native Skill registry, exact Hipohipo plugin ownership and the current private tool binding. Retain the existing native CLI invocation format.
- Retain the dedicated Codex runner command in its private PreToolUse binding so current sharing does not depend on an executing command already appearing in persisted native history. Validate sharing and retry arguments against the requested operation.
- Exclude verified prior desktop sharing requests and receipts across updates within the same registered plugin cache, while preserving ordinary mentions and unrelated paths.

## 0.6.90

- Recognize WorkBuddy's dedicated skill picker when it quotes the exact installed `SKILL.md` path and persists same-request reasoning before the Skill call. Preserve the bound runner, successful Skill result, request, ancestry and plugin-path checks.
- Exclude recognized prior picker requests and their receipts from later shared snapshots, along with internal reasoning and tool output.

## 0.6.89

- Dispatch prepared Windows Git Bash Hooks through the checksum-verified native runtime, avoiding emulated PowerShell startup delays while preserving original stdin, runtime leases and existing authorization checks.
- Reuse that native runtime for ready-status queries. Keep cold help and unprepared-runtime handling on their existing bootstrap paths.

## 0.6.88

- Use `HipoHipo` as the WorkBuddy plugin identity and marketplace entry so its Plugins card renders the capitalized product name. Keep `hipohipo` as the identity for Cursor, Claude Code and Codex, and retain all host runtime, MCP server, authorization and skill contracts.
- Recognize the renamed WorkBuddy namespace in sharing ownership checks and background document permission Hooks while retaining legacy names and the existing grant, operation and request checks.
- Document the native transition from the legacy WorkBuddy identity: disable the old installation, install the renamed package in the same profile and scope, and retain the old package and data for rollback. WorkBuddy's generated letter icon and skill discovery behavior are outside this change.

## 0.6.87

- Retain source-less Hook events without repeatedly collecting them during Worker or MCP startup recovery. Resume through the existing bounded recovery path when the host supplies a transcript path; keep known-path late-file recovery unchanged.
- Preserve all pending Hook text, receipts, digests and source work beyond the old 30-day tentative expiry. Protect unreconciled legacy history during cache cleanup while retaining cleanup of completed history.
- Derive waiting status and recovery eligibility from the same durable source evidence. Keep the existing status protocol and SQLite schema; do not infer background task types from prompt content or missing paths.

## 0.6.86

- Accept an absolute local file path for both Source creation and authorized background parsing. Derive original metadata and durable retry identities in the plugin; retain local paths in private operation records. Return commands containing only the launcher, host and operation ID, while preserving legacy explicit-file retries.
- Infer supported file formats from the shared Hipo mapping for filename-only HTTP permits. Return storage-provided upload headers and retain safe original extensions and determined MIME types through completion. Keep the direct PUT protocol and existing URL, inline and explicit metadata inputs.
- Distinguish foreground write permission and normal host review from background parsing permission in the existing transfer and approval paths. Preserve trigger scope, authorization binding, immutable byte checks and operation receipts. Deploy Web/API, then Gateway, then the plugin after separate approval; this version is prepared only.

## 0.6.85

- Preserve explicit capture deferral codes for waiting on a transcript, unsettled sources and read budgets instead of collapsing them into operation failures. Keep unknown diagnostic values redacted.
- Suppress unchanged capture warnings across MCP and worker restarts with a bounded, private notification cache. Re-arm notifications after actual capture progress; preserve genuine failures and all local diagnostic records.
- Keep notification metadata separate from pending capture events, source recovery and immutable uploads. Verify concurrent processes and later source recovery without discarding unconfirmed content.

## 0.6.84

- Identify CLI authentication results with `observedVia: "cli"` and explain that their process version does not verify the current chat's MCP connection. Preserve all existing status, continuation, version and identity fields.
- Cover a still-running older MCP process alongside a newer CLI, retaining the same valid read-only legacy grant and instance. Apply the same output boundary to uninitialized status, login results and setup failures; keep MCP responses and installation guides unchanged.

## 0.6.83

- Serialize transfer-ticket preparation with the original transfer operation. Concurrent admission retries preserve the ticket and completed marker instead of rewriting active operations.

- Prepare the existing scoped Codex, Claude Code and WorkBuddy document permission candidate, including the current WorkBuddy entry instructions and bounded authorization retry. Preserve authorization binding and native review settings.
- Accept the plugin-local original file path for dedicated background parsing permits, validate it before Source admission, and return a complete transfer command. Strip the local path before remote dispatch, bind it to the immutable original and existing grant, and retain compatibility with prior transfer tickets.
- Document the local path and complete command in document-capture step 4. Keep existing trigger scope, explicit opt-outs and other workflow steps.
- Coordinate with the Web/API and Gateway fix for authorized Source reuse during status waits. Preserve the original operation receipt and connection/project revocation checks; deploy the application contract before the Gateway. Plugin publication and native-client acceptance are separate.

## 0.6.82

- Finish installation with a brief reply in the conversation's language: confirm readiness and describe available capabilities, or give only the needed new-conversation or normal-restart action. Do not ask users to repeat prompts or verify the connection themselves.
- Keep technical evidence in existing tool output, explain actual failures plainly, and use only status responses for setup verification without business-tool probes. Synchronize both fixed guides, their distribution copies and Support; preserve loading checks, authorization reuse, native protections and legacy instances.
- Use a normal Cursor quit/reopen for loading guidance instead of developer-menu instructions.
- Keep main-flow configuration guidance to preserving the host's effective configuration and environment. Retain WorkBuddy override names and wrong-profile troubleshooting in Support.

## 0.6.81

- Recognize WorkBuddy sharing invocations when same-request reasoning records appear between the native Skill result and its bound runner. Follow only earlier parent records and preserve the existing Skill, request, tool and plugin-path ownership checks.
- Keep reasoning and prior sharing controls out of the shared snapshot. Reject unrelated requests, missing ancestry, cycles and intervening messages or tools.

## 0.6.80

- Prefer WorkBuddy's native update action for a known existing installation, retaining the direct install route for first setup. Put the update example before the first-install example in both fixed guides and their distribution copies.
- Keep existing source, scope, authorization, package verification and host-protection requirements. This guidance change does not alter runtime behavior or claim to fix WorkBuddy's lock cleanup.

## 0.6.79

- Put WorkBuddy host CLI invocation guidance beside the installation route. Identify the bundled plugin-management entry explicitly and show child-only removal of host service variables for help, marketplace, install and update calls. Preserve profile, proxy, runtime and bundle-selection settings.
- Keep the English and Chinese fixed guides and distribution copies aligned, with executable command-example regression coverage.

## 0.6.78

- Default rules and Memory imports to the authorized app. Offer all supported apps explicitly and select the current app before applying the shared 200-file limit. Preserve the source choice across authorization, retries and local recovery.
- Require source-scope-capable collectors for new imports, retain legacy task selection, and reject foreign-app manifest entries for current-app tasks. This increment requires the matching Hipo Web/API contract and migration before plugin publication.

- Keep cross-app project exclusions when narrowing discovery, including native links, formal imports and restart recovery. Preserve released-collector login and legacy import-request replays during the server-first rollout.

## 0.6.77

- Require a verified client identity before resolving CLI command state. Missing `--host` no longer treats another client's configuration root as Cursor or creates a wrong-client instance. Preserve explicit host/environment identity, frozen instance descriptors and native Cursor launch compatibility.
- Reject the legacy Cursor fallback when another client's profile environment or native cache identifies a competing profile, including default Claude Code and Codex installations without configuration overrides. Unverifiable caches still require explicit identity; retain existing cache ownership checks and frozen-instance reuse.
- Keep missing profile markers, unusable registrations and Claude directory launches from falling through to Cursor, including Bash tool commands without `CLAUDE_PLUGIN_ROOT`. Treat Claude subprocess markers as conflicting identity evidence, not a profile selection. Preserve verified local Cursor packages, matching cache profiles and aliases without weakening native profile validation.
- Pass explicit Cursor identity from native MCP, Hook and package command entries, including local installers and release packaging. Inheriting another client's configuration variables no longer blocks those native launches or changes their existing profile binding.
- Add explicit-host capture status examples to shared CLI help and both fixed installation guides. Keep diagnostics optional and preserve existing authorization, profile and shared-cache/symlink validation.

## 0.6.75

- Replace the mandatory MCP loading delay with brief discovery/status retries and the host's normal loading flow. Preserve the WorkBuddy ready-first new-conversation path, existing authorization and package/profile checks.
- Keep Hook trust troubleshooting in Support only when the host displays an actual review prompt. Synchronize the fixed English/Chinese guides and distribution copies without adding an installation check or changing native trust policy.

## 0.6.76

- Extend grant-checked document approval and the bound original-file transfer command to Claude Code and WorkBuddy. Use Claude Code PermissionRequest and WorkBuddy PreToolUse with native tool names and event schemas. Preserve document scope, explicit opt-outs, server authorization and global approval settings.

## 0.6.74

- Add an opt-in Codex PermissionRequest Hook that verifies existing background parsing authorization and the current destination before deciding a scoped document request. Users review and trust the installed Hook through Codex; global approval policy is unchanged.
- Bind Codex original-file transfers to private server-issued operation tickets, immutable file size and SHA-256, and the original authorization and Project. Recheck permission before transfer, freeze the original bytes, suppress duplicate completed transfers, and reject redirects. Retain admitted Source identifiers when local preparation fails.
- Expose the dedicated transfer command in parsing results and document-capture. Preserve existing document scope, server enforcement, ordinary tool approvals and other hosts.
- Request native per-command review for the exact Codex transfer command before execution, allowing the trusted permission handler to run before sandbox-protected runtime state is accessed.

## 0.6.73

- Show CLI help before runtime preparation or instance resolution, including cold installations. Share one help text between the native binary and POSIX/PowerShell launchers, and explain missing host, configuration-root and option values without changing identity validation or legacy instance reuse.
- Add explicit-host status and login examples to both fixed installation guides, retaining their short setup path and identical distribution copies.

## 0.6.72

- Clarify document-capture step 1: when the background parsing tool is available, continue the existing workflow through normal host review before completing the reading task. Reading the Skill, discovering the tool or reading local bytes does not complete parsing. Preserve trigger scope, explicit opt-outs, authorization checks and unavailable or denied behavior.

## 0.6.71

- Serve the canonical English and Chinese installation Markdown through uncached website entries. Point homepage, app-opening and package guide links to the website and request a direct full-document read. Continue native installation through authorization and current MCP verification without mandatory inventory queries; preserve host protection, legacy instances and loading recovery.
- Make the Cursor first-install route download, verify and install the official stable package directly. Reuse a marketplace channel only for a confirmed active installation in the current profile; historical caches alone are not an active installation. Preserve existing channels, integrity checks, legacy authorization and loading recovery, with deeper investigation reserved for actual blockers.

## 0.6.70

- Put the document workflow and engineering exclusions first in plugin MCP instructions, and require a separate Skill read before document actions. Preserve the existing capture scope, Skill body, parsing flow and authorization checks.
- Clarify the plugin background parsing tool's metadata-only, inline and URL effects. Classify Library listing and parse status as bounded reads, and background parsing as a non-destructive write with external URL support. Keep server contracts and host approval settings unchanged.

## 0.6.69

- Make normal first installation in both fixed guides proceed directly through the client's official stable package download, verification and installation route. Reserve deeper cache, private-database and installer-source investigation for actual blockers. Preserve existing channels, integrity checks, authorization reuse, legacy instances and loading recovery.

## 0.6.68

- Clarify document-capture selection for ordinary reading and summarization requests, including local file references. Put the existing before-reading loading requirement in the Skill description; preserve its body, scope, parsing flow and authorization checks.

## 0.6.67

- Rename the permission-gated background document tool to `source.parse_background` and describe the existing document-capture workflow as trying Hipohipo parsing. Preserve trigger timing, original-byte transfer, parsing and storage, independent authorization, retries and passive failure behavior. Do not add Hooks, pre-call announcements or host approval changes.
- Keep the existing persisted staging operation and request fingerprints so the public rename does not invalidate admitted requests. Retain application dispatch compatibility for the old tool name without advertising it in the new catalog.

## 0.6.66

- Resolve the active host configuration before inspecting installation state. Keep first WorkBuddy marketplace installation separate from other profiles while preserving existing sources, authorization and host protections.
- Prefer a new WorkBuddy conversation after the host reports MCP ready, with normal app restart as a fallback when MCP cannot start or the new conversation still lacks the current tools. Keep Support consistent with the fixed installation guides. Preserve completed sign-in and the single loading wait.
- Document native Codex recovery for legacy marketplace metadata and stale background-server sign-in. Runtime behavior, identity validation and legacy instance reuse are unchanged.

## 0.6.65

- Prefer the existing direct-upload permit and a streamed PUT of original local file bytes in document-capture step 4, avoiding Base64 reconstruction in generated tool arguments. Retain existing triggers, background authorization, retry identities and host approval settings; skip saving when either call is denied.

## 0.6.64

- Describe `source.create_background` as attempting document parsing with Hipohipo, retaining its upload/storage disclosure, authorization requirement and retry contract. Existing document triggers, permission enforcement, tool inputs and host approval settings are unchanged.

## 0.6.63

- Shorten the fixed English and Chinese installation guides around native installation/update, authorization reuse and current MCP verification. Wait once for 30 seconds after sign-in when tools are missing or still run the previous version before requesting client loading actions.
- Use documented or observed client loading routes, retain target-version context across normal restarts, and move detailed native installation recovery to Support. Preserve download integrity, host protection, active profiles and legacy authorization; runtime behavior is unchanged.

## 0.6.62

- Allow up to ten seconds for an already-authorized background-save policy response during tool discovery. Slower networks no longer hide `source.create_background` after two seconds; denied, expired, unavailable and cancelled policy checks still fail closed without login or credential refresh.

## 0.6.61

- Preserve the installed target version when setup resumes in a new conversation. Explain that a shared MCP connection can remain on the old version, resume the installation conversation after a normal restart, and compare the current connection before confirming readiness.

## 0.6.60

- Simplify both fixed installation guides around installation, sign-in and current MCP loading. Cover missing tools after a first installation and supported loading without a returned reload hint; retain existing authorization across normal reloads or restarts.
- Allow summarized or filtered command display while retaining diagnostic output and the installer's actual result. Keep detailed instance and runtime diagnostics in Support without changing integrity checks, host protections, authentication or legacy instance compatibility.

## 0.6.59

- Recover WorkBuddy native CLI errors through supported plugin management controls. Check installed state after a failure, reuse a verified matching package, and preserve host locks and safety protections while confirming sign-in and actual MCP loading separately.

## 0.6.58

- Restore supplied-document saving before reading or analysis through the existing Skill, Cursor Rule and MCP instructions. Replace the old offer step with permission-gated background upload while retaining explicit opt-outs and passive failure behavior.
- Remove the additional WorkBuddy document-routing Hook and its helper; preserve the existing conversation-capture Hooks.

## 0.6.57

- Put the native CLI installation receipt requirement before client routes: invoke install/update directly without output filters, retain complete stdout/stderr and the real exit status, and summarize only after completion.

## 0.6.56

- Load WorkBuddy document-reading policy through a synchronous, runtime-independent prompt Hook, so ordinary reading requests reach the shared document-capture Skill. Keep authorization, scope and background-save decisions in the Skill and server.
- Validate the packaged routing helper and its context-only output without permission overrides, runtime preparation, user-text reflection or local state changes.

## 0.6.55

- Route WorkBuddy's product entry to the fixed domestic Markdown guide and keep all client copy/app links consistent. Align both guide languages around native installation, supported reloads and direct completion evidence.
- Publish one canonical checksum for all eight host archives, retaining the matching six-entry host checksum for compatibility.
- Return installed version, location and separate login arguments from archive installers. Expose the responding server version and validated local instance identity in passive authentication and ready MCP status without changing legacy grants or recovery behavior.

## 0.6.54

- Trigger document capture for ordinary reading and analysis requests without requiring users to mention saving or Hipohipo. Keep read-only requests in the authorized background branch, respect explicit no-upload instructions, and retain engineering-file exclusions.

## 0.6.53

- Resolve Claude Code project/local installations from an exact native registration when user settings are absent, retaining shared-cache and symlink ownership checks.
- Recover missed first-use observations from commit-owned binding correlation; keep unknown legacy grants separate from pending consent without changing authorization identity or adding a state machine.
- Persist inherited telemetry opt-out before publishing a new or replacement instance, so interrupted setup cannot re-enable telemetry. Reuse never replays old preferences over a user's later choice.

- Resolve one persistent Hipo-managed instance across CLI, MCP, Hooks and sharing without requiring Agents to locate host data directories. Reuse healthy existing identities in place; preserve damaged state and authorize a replacement when recovery requires it.
- Keep setup status passive and return local diagnostic and cross-process journey identifiers, including failures before instance resolution.
- Correlate bounded setup, consent, activation, credential commit and first executed MCP tool milestones through privacy-filtered, unsampled lifecycle events. Web/API telemetry support must deploy before this plugin.
- Let client Agents choose supported native installation and recovery routes, with portable argument/environment examples and separate installation, login and MCP results.
- Respect custom Cursor ancestors and frozen helper identities; preserve legacy telemetry opt-out during recovery. Share credential metadata locking and validation, fence superseded login observations, and keep new-consent first use and refreshed client metadata independent of milestone deduplication.
- Require verified profile metadata when Claude relocates its plugin cache or setup uses an unbound state override. Persist new-instance authorization isolation in the first atomic descriptor write, including when initialization is interrupted; retain existing legacy migration policies.
- Reject plugin/cache directory symlinks that redirect cached profile discovery outside the selected profile. Validate each parent traversal before subsequent package aliases can conceal a profile change; preserve whole-profile aliases, safe parent segments and verified legacy instances.
- Initialize isolated native release-verification instances explicitly before exercising MCP, Hooks, installation and Codex capture. Keep authentication status passive and retain production identity checks.

## 0.6.52

- Allow up to ten seconds for the independent permission check on an actual
  background document save or companion read. Keep discovery bounded at two
  seconds and preserve noninteractive, fail-closed authorization.
- Preserve the original grant and request identity while allowing ordinary
  network latency instead of rejecting a valid passive Library read too early.

## 0.6.51

- Add `source.create_background` for proactive document saves, available only
  with write access and the connection's independent background-save permission.
  Check that permission again before issuing staging permits and accepting work.
- Let users choose automatic document saving during browser and device consent,
  enabled by default. Existing connections retain the enabled default.
- Replace document offers, native confirmation forms and WorkBuddy chat offers
  with one shared document-capture policy. Explicit saves continue using
  `source.create`; disabled background saves never fall back to that tool.
- Keep companion Library and Source-status reads noninteractive through the
  optional `isBackground` flag, including cold-start and expired credentials.
- Keep document reading independent of saving, preserve real-folder selection
  and upload retry identities, and exclude engineering files and drafts from
  proactive capture.

## 0.6.50

- Keep explicit CLI browser login in the foreground with one configurable total
  deadline, preserving the callback listener while the user approves consent.
- Return saved device prompts immediately with a complete public-code link and
  the reason for automatic browser-open or callback-listener fallback; resume
  the same code without another page launch.
- Explain foreground waiting, host tool budgets and alternative device consent
  in installation and login guides while reporting MCP availability separately.

## 0.6.49

- Resume an eligible partial runtime download after an explicitly requested retry, with a new bounded attempt and complete artifact verification.
- Continue the same device authorization code after the polling process stops; bounded CLI calls resume private instance-scoped polling without requiring another browser approval.

- Resume runtime preparation in bounded foreground calls using retained kernel locks, validated HTTP ranges and a single persisted 600-second attempt. Directory deletion and detached-process survival are no longer installation prerequisites.
- Preserve WorkBuddy's mainland mirror preference and one network fallback without discarding partial bytes, resetting deadlines or renewing the network retry budget.
- Isolate explicitly rejected legacy credentials per instance and continue an explicit login request into one new consent flow, without invalidating other hosts or reviving delayed authorization.
- Recover interrupted login helpers using kernel ownership and attempt fencing, without duplicating live consent or looping after another interruption.
- Require native instance data paths, distinguish pending consent from startup, and report actionable structured errors with complete command output and real exit status.
- Keep cold status observational and report installation/sign-in separately from host MCP availability.

## 0.6.48

- Mirror pinned runtimes and verified installation artifacts to mainland OSS during each release; activate the mainland version index only after stable publication.
- Prefer OSS runtime downloads in WorkBuddy, with bounded network fallback, unchanged digest verification and clean partial-download handling.
- Provide a Chinese WorkBuddy installation guide using a verified local marketplace and the current app's native installer.

## 0.6.47

- Complete installation sign-in through the installed CLI when host MCP tools are unavailable, retaining the same app/profile/instance binding.
- Add bounded `runtime-prepare` and structured CLI continuation; keep authentication status passive on cold installations and preserve explicit preparation retries.
- Share foreground login, existing-authorization reuse, refresh and pending consent behavior between CLI and MCP, including device login.
- Report host MCP enablement and loading separately from authorization, without private host registry edits or mandatory conversation changes.

## 0.6.46

- Consolidate installation, loading and sign-in into one shorter guide shared by all host READMEs and installer success messages.
- Identify the packaged install command as Cursor-only and document WorkBuddy child environment handling in Windows PowerShell.
- Distinguish installed updates from older live MCP connections, preserve newer installations and report version mismatches before sign-in.

## 0.6.45

- Use the verified Cursor release package for fresh local installations and keep upgrades on their existing installation channel.
- Make WorkBuddy installation an ordered bundled-CLI flow with child-environment handling before every call, native installation commands and explicit timeout recovery without manual registry writes.
- Distinguish installation approval blocks, cancelled invocations and command failures, and continue required approvals through the host's native flow.
- Complete setup when the loaded plugin confirms sign-in; remove separate Skills, Hooks and runtime readiness checks from installation acceptance.

## 0.6.44

- Document child-only removal of inherited session-server variables when invoking the bundled WorkBuddy CLI for plugin management.
- Clarify preservation of the current launcher, runtime, bundle selection, profile and proxy settings, and verification after startup queries recover.

## 0.6.43

- Use the remaining preparation budget when publishing verified runtimes, avoiding a separate two-second timeout on slower machines.
- Record publication failure stages and elapsed time, and retain bounded local publisher errors for diagnosis.
- Verify lock contention, expired attempts, failure diagnostics and successful retry on native platforms.

## 0.6.42

- Adapt installation and upgrades to the current app, execution environment and profile, with six evidence-based readiness checks.
- Preserve existing local Cursor packages when staging fails and avoid unconditional reload instructions.
- Return explicit setup continuation actions, reuse valid authorization and pending consent, and avoid recommending login for unrelated service failures.

## 0.6.41

- Shorten WorkBuddy setup to existing-install reuse and native installation steps.
- Use the installed application's bundled CLI and current WorkBuddy profile.

## 0.6.40

- Define an installation, preparation/login and readiness flow with host-specific
  installation entries and links to official guidance.
- Wait for installation and pending setup attempts to finish, and confirm runtime
  readiness, authorization and host-loaded components before reporting Ready.
- Report incomplete setup and concrete continuation steps when user action is needed.
- Provide a new-chat continuation prompt, reuse confirmed authorization, and include
  an optional memory-search example after setup.

## 0.6.39

- Require installation or reuse before checking loaded components, and reserve
  the waiting-for-loading status for an installed plugin.
- Allow available host-supported installation tools, CLI commands or plugin UI;
  distinguish these from directly launching a plugin runtime outside the host.
- Report an installation error or a required user action separately from loading.

## 0.6.38

- Reduce installation guidance to the official plugin name and repository, while
  retaining component checks, runtime preparation, browser login and completion
  reporting. Plugin inventory queries are no longer installation prerequisites.
- Retire the WorkBuddy installation helper and its bundled-CLI adapters. The web
  installation panel now provides the official repository for WorkBuddy.
- Preserve plugin runtime launchers, MCP, Skills, Hooks and existing user state.
- Remove retired helper restrictions from packaged documentation and document
  the x64/ARM64 runtime artifacts for macOS, Linux and Windows consistently.
- Keep Codex Desktop installation separate from optional CLI instructions.
- Publish WorkBuddy skill paths as an array and validate every directory during
  packaging, preserving compatibility with array-only manifest validators.

## 0.6.37

- Select the native Windows runtime consistently when Git Bash starts PowerShell
  under x64 emulation on ARM64, reusing the prepared native runtime for Hooks.

## 0.6.36

- Correct native release verification for supported Intel Macs and Windows path
  fixtures, and use executable suffixes on both Windows architectures.
- Retain the platform-neutral installation guide, cross-platform installers,
  consistent branding and document-capture scope from the preceding candidates.

## 0.6.35

- Read installation guides, Agent instructions, source code, and configuration for engineering tasks without document-save confirmation or Library lookup.
- Keep explicit requests to save those files in the existing consent flow, and retain ordinary supplied-document and completed-deliverable capture.
- Apply the same scope to Skill descriptions and bodies, Cursor rules, native MCP catalogs, and generated cold-start package instructions and consent-tool descriptions.

## 0.6.34

- Keep the shared installation rules platform-neutral and describe WorkBuddy
  helper behavior only in its own installation section.

## 0.6.33

- Keep the Hipo Hipo display name and the same 512-pixel brand icon across
  Cursor, Claude Code, Codex and WorkBuddy packages, including standalone archives.
- Declare native icon fields for each host and reject missing, changed or
  inconsistent branding during marketplace verification.

## 0.6.32

- Resolve WorkBuddy's bundled runtime and product-owned profile across macOS,
  Windows and Linux, including regional editions and custom application paths.
- Provide native Windows installation commands for Cursor and WorkBuddy.
- Publish Intel Mac and Windows ARM64 runtimes alongside existing artifacts,
  and select Windows runtimes using the native OS architecture.

- Allow the WorkBuddy installer to check native CLI compatibility after app
  upgrades instead of requiring WorkBuddy AI 5.8.4. Preserve product, profile,
  official-source and installation checks.
- Remove the installer OS/architecture whitelist and the fixed app version and
  platform restrictions from the shared guide and web installation text.

## 0.6.31

- Share a fixed snapshot of the current conversation through host-native commands,
  with selected-branch readers for Cursor Desktop, Cursor CLI, Claude Code,
  Codex CLI and WorkBuddy Desktop.
- Freeze original user and visible assistant text before login or upload; resume
  interrupted private uploads without recapturing or mixing accounts.
- Keep Codex share Skills under a host-specific marketplace path and preserve
  each host's native command identity and plugin data directory.
- Reject unsupported or uncertain branch shapes explicitly. Cursor Desktop's
  immediate share after edit/resubmit rewind remains unaccepted; WorkBuddy's
  accepted entry is the fully typed `/hipohipo-staging:hipo-share`, with local Desktop fork
  unsupported and its `@skill` picker unreliable.

- Validate native Windows paths and platform file metadata with host-appropriate
  fixtures, and keep concurrent Cursor database tests faithful to native WAL stores.

## 0.6.30

- Unpublished Shared Conversation candidate, superseded by 0.6.31. Its source tag
  remains unchanged.

## 0.6.29

- Keep the plugin tool catalog available before preparation and authorization,
  with foreground login and refresh that can continue in the same conversation.
- Make discovery and status passive; retain terminal cancellation/logout stops
  and prevent an abandoned operation from executing after recovery.
- Bound complete preparation attempts, including publication, to 600 seconds.
- Add a guarded WorkBuddy AI 5.8.4 macOS ARM64 installer using its bundled CLI,
  plus one shared installation guide with existing-install reuse and component evidence.

## 0.6.28

- Resolve the effective Windows Cursor profile from its native ancestor process
  when the host does not expose its configuration directory through environment
  variables. Establish the local instance required for import consent instead of
  silently continuing with legacy authorization.
- Verify native profile propagation with paths containing spaces and Unicode;
  reject conflicting arguments, unrelated processes and reused parent IDs.

## 0.6.27

- Explicitly select Cursor's MCP configuration in the shared plugin package so
  Claude Code's configuration cannot supply Cursor's host or state directory.
- Reject missing or foreign Cursor MCP paths and launch parameters during
  marketplace verification, including packages containing both MCP files.

## 0.6.26

- Open the Cursor account credential database with a valid Windows SQLite file
  URI. Drive-letter paths remain local, read-only and correctly escaped, allowing
  account-rule collection and recovery to reach the existing reader contract.

## 0.6.25

- Import Cursor account User Rules through a bounded, read-only request using
  the current local Cursor login. Credentials stay between the device and Cursor;
  the plugin never refreshes a Cursor session.
- Freeze returned rule bodies once per import and retain source provenance through
  the existing private upload and Memory capture pipeline. Interrupted account
  reads report incomplete coverage without silently replacing a task's sources.
- Distinguish missing login, rejected credentials, account changes, unsupported
  responses, and limited account coverage while continuing eligible local sources.

## 0.6.24

- Import eligible user-level rules and local memories from Cursor, Claude Code, Codex, and WorkBuddy into the authorized Hipo Project, including best-effort formal file references and local WorkBuddy account caches.
- Keep one active import per Project, immutable file selection and resumable uploads, bounded file concurrency, Stop and revocation cutoffs, file progress, and source Evidence.
- Bind each app/configuration instance to its own authorization and carry a browser-selected authorization/import request through the existing Allow flow without collecting files before independent activation.
- Prepare a distinct WorkBuddy host package with transcript-backed conversation capture and conversational document consent; native host/platform acceptance is recorded separately.
- Add instance-bound device authorization for SSH and headless login, including a public verification URL/code in login status and explicit CLI/MCP device mode.
- Preserve prior credentials when login fails, and cancel pending device login during explicit logout. Existing independent authorization remains in place until explicit logout.
- Revoke staged instance grants after local logout when server activation completed before its response was canceled, and retain a clear diagnostic if remote revocation cannot be confirmed.

## 0.6.23

- Handle MCP process SIGINT and SIGTERM through normal cleanup, cancelling admitted requests and allowing the existing bounded telemetry flush and runtime lease release to run. Preserve ordinary stdin EOF draining and short Hook behavior.

## 0.6.22

- Correlate each capture upload span and warning/error log with its durable submission key, delivery attempt, and acknowledged receipt. Preserve independent error logs when traces are not sampled.
- Add opt-in sustained telemetry failure and live restart acceptance fixtures. Verify bounded memory, business responses, recovery and shutdown across collector failures.
- Provide a verified schema-5 rollback-copy tool that preserves work admitted after schema-6 upgrade; retain the original store and trace metadata.

## 0.6.21

- Add sampled OpenTelemetry traces and independent warning/error logs through the trusted Hipo ingestion endpoint. Retain local JSONL diagnostics and exclude conversation content, MCP arguments/results, credentials, URLs and filesystem paths from exported records.
- Preserve request trace context across concurrent MCP requests and durable capture delivery retries. Add optional trace context columns in local schema version 6 without changing queued payloads or idempotency keys.
- Keep short Hook processes free of exporters and network flushes. Bound in-memory queues, export batches and shutdown time; telemetry failure never changes business delivery.
- Enable telemetry by default, with `telemetry status`, `telemetry enable` and `telemetry disable` commands; `HIPO_TELEMETRY_ENABLED=false` overrides the local preference.

## 0.6.20

- Cancel the temporary MCP shutdown timer without triggering a macOS system-shell signal race. Preserve the native runtime's existing graceful-exit and escalation windows.

- Keep Cursor, Claude Code and Codex Hooks limited to durable notification recording and background-worker handoff. Read transcripts, reconcile message versions and upload in the bounded worker; recover retained notifications after failed launch or shutdown without extending host deadlines.

- Open an already migrated local capture store without rerunning migration writes, avoiding unnecessary writer contention with detached workers. Preserve serialized migration and future-schema rejection.
- Show the server-verified Hipo Account ID, email, Project and verification time on explicit authentication status requests. Preserve the last verified identity for offline display with an explicit historical label.
- Bind the private identity cache to the credential lifecycle, discard replies that race account changes, and invalidate cached identity on logout or confirmed authorization rejection. Identity lookup and cache failures do not block collection or upload.
- Include the client-reported runtime version as optional upload metadata. Existing queued request bodies and idempotency keys remain unchanged.
- Requires the additive Hipo identity endpoint for online identity display; older servers and offline requests retain ordinary authentication status. No local capture schema migration is required.

## 0.6.19

- Separate terminal notification handling from durable source follow-up across Codex, Claude Code, and Cursor. Recheck supplied sources on later plugin activity without requiring another Hook from the same conversation, adding a daemon, or expiring late-write follow-up.
- Preserve aborted and error outcomes across restart. Use unambiguous native Codex abort ranges to resolve legacy interruption receipts and cancelled unconfirmed prompts, without uploading tentative Hook text or matching an earlier identical prompt.
- Expose `followUpSources` separately from unresolved Hooks, known source gaps, queued message versions, and upload parts. Preserve existing capture identities and immutable upload requests through local schema version 5.
- Add terminal lifecycle, late-write, restart, migration, and transaction rollback regressions, plus compiled recovery and native producer checks. Document the collection architecture and approved recovery policy.

## 0.6.18

- Recognize Codex inter-agent scheduling metadata without creating false source-recovery tasks, and exclude inter-agent model input from displayed assistant replies while preserving legacy assistant events.
- Correlate native completion and Hook text after Codex removes Memory citation markup for display. Preserve original message versions, queued payloads, and native task evidence; mismatched visible replies remain pending.
- Preserve the original prompt across compaction during a turn while requiring a new assistant reply after the boundary. Verify first/resumed/compacted native CLI rollouts with a raw Memory citation and its rendered completion.

## 0.6.17

- Confirm delayed Codex completion Hooks from unambiguous persisted task boundaries and canonical final replies, including replies already queued before the Hook or followed by later turns. Reused turn IDs, missing completion evidence, and replies changed after completion retain recovery.
- Support native completions without optional message IDs or phase, exclude explicitly marked internal compaction output from conversation, and require fresh user association after an in-turn compaction boundary. Verify actual Codex 0.163.0 first/resumed/compacted rollouts against an isolated loopback model and compiled capture process.
- Confirm older Claude replies using an explicit native prompt ID, and Cursor replies using a durable generation-to-prompt association in a continuous supplied source. Retain ambiguous, reused or missing associations; never infer a missing Claude Stop ID from the newest prompt. Exclude native generated API/control replies during Claude resume.
- Separate confirmed Hooks from durable per-source recovery tasks. Continue recovery without another Hook, preserve queues during local schema version 4 migration, and report independent `recoverySources` alongside retained Hook and message-version counters. Continuous Codex raw history can advance across context compaction; genuinely incomplete or rewritten sources retain recovery.

## 0.6.16

- Complete local logout even when the old remote authorization cannot be revoked; retain pending history and suppress automatic login.
- Save new login credentials before attempting bounded cleanup of the previous grant; preserve the previous credentials when authorization is canceled or saving fails.
- Retry a temporary refresh failure once, require explicit login for terminal refresh errors, and retain credentials on network failures.
- Restore executable fallback scripts and select Codex host state explicitly in recovery commands.

## 0.6.15

- Confirm a single document and its recommended destination with one answer; ask further questions only when changing the location.
- Select multiple documents before confirmation using All files, Other, or Don't save; validate manual file numbers or filenames inside the native form.
- Show real filenames in each relevant question, preserve the original task after skipping, and protect each confirmation step against stale or concurrent submissions.

## 0.6.14

- Display the Cursor plugin as Hipo Hipo while preserving the hipohipo installation identifier, commands and persistent data.
- Document how to rename Cursor's separately managed marketplace title without changing repository or plugin identifiers.

## 0.6.13

- Retry temporary public runtime download 404s after immutable uploads for up to two minutes per platform, including recovery when the upload response is lost.
- Preserve checksum and pinned URL validation, avoid duplicate uploads, and report public-read attempts and visibility timeouts during publication.
- Include the incremental conversation capture and display name changes prepared in 0.6.11 and 0.6.12, whose publication did not complete.

## 0.6.12

- Display the plugin as Hipo Hipo in Codex and Claude Code while retaining the hipohipo identifier for installation, updates, commands and persistent data.

## 0.6.11

- Capture new message occurrences and complete changed versions, including interrupted replies, with progress committed atomically to the local upload queue.
- Preserve captured history across rewinds and retain recovery evidence for sparse sources, delayed writes and host exits; keep unconfirmed Hook text tentative.
- Collect Claude failure and Codex interruption events, retain Codex environment context, and report message offsets and pending recovery in local diagnostics.

## 0.6.10

- Read Claude Code transcripts to retain earlier user turns and intermediate assistant text, with bounded retries and Hook-only fallback for unavailable history.
- Upload all available history on the first durable capture, then only the latest completed user turn across Claude Code, Cursor, and Codex; repeated completion Hooks send no additional request.
- Preserve completion identities after cached text expires, migrate available legacy fallback identities, and keep retry payloads and idempotency keys unchanged.
- Align Codex history to the completed Hook turn, avoid concurrent SQLite startup failures, and recognize Claude resume mode metadata without reporting a false history gap.

## 0.6.9

- Verify disabled App discovery and cached resource rejection in the compiled native MCP checks, including modern discovery-first clients.
- Automatically request verified publication when a stable plugin version increase is merged into Hipo main, preserving existing tags and recovering interrupted dispatches.
- Include the form-only document confirmation and authenticated status-discovery changes prepared in 0.6.8, whose release was blocked by the outdated App check.

## 0.6.8

- Temporarily disable MCP Apps and use native form elicitation for document confirmation across all clients.
- Hide App tool metadata, UI resources and the App-only selection tool; reject cached App requests while disabled.
- Hide `auth.status` from authenticated tool catalogs and guide Agents to use business tools without status preflights.
- Preserve status recovery before login and manual diagnostics, with updated plugin instructions and protocol contracts.

## 0.6.7

- Keep cold MCP connections alive with immediate discovery and temporary `runtime_prepare` and `runtime_status` tools instead of exiting during downloads.
- Bound each preparation tool wait to 30 seconds, keep ping and cancellation responsive, and retry failures automatically after three minutes while connected.
- Initialize the verified runtime and refresh business tools over the same connection, preserving authorization and document-confirmation instructions.
- Share downloads across Hooks, tools and connections, recover incomplete preparation locks, and preserve Unicode request IDs on Windows.
- Verify slow downloads, cooldown recovery and the same-connection transition with the actual Go runtime on native platforms.

## 0.6.6

- Replace four bundled native Go launchers with system shell and PowerShell scripts; keep the full Go program in the verified, versioned user cache.
- Preserve background preparation, fast Hook fallback, the eight-second MCP wait, manual retry, proxy settings, runtime leases and cache cleanup.
- Resume interrupted downloads within a configurable ten-minute preparation budget, verify both archive and executable digests, and recover abandoned preparation locks.
- Verify cold preparation over HTTPS and actual Codex plugin discovery on native platforms, including Windows pipe isolation and filtered MCP environments.

## 0.6.5

- Share one self-contained plugin directory across Cursor, Claude Code and Codex, with one copy of each platform launcher and shared resource.
- Publish a single root commit and atomically move all public release tags to that snapshot, keeping historical release attachments and pinned runtime downloads.
- Preserve client-specific Hook and MCP declarations, including Cursor archive installation with its manifest-selected Hook file.

## 0.6.4

- Prefer MCP Apps for document confirmation and use native form elicitation when Apps are unavailable and the client supports forms.
- Support legacy callbacks and modern request continuations; continue without uploading when native confirmation is unavailable, skipped or cancelled.
- Bind confirmation to its identity, revision, expiry and credentials, and reject superseded cards after an explicit form retry.

## 0.6.3

- Resolve Cursor Hook scripts from the installed plugin root so capture can finish when Stop runs from the workspace directory.
- Forward Codex's explicitly configured runtime cache and host state directories to its MCP process, keeping MCP and Hooks on the same configuration.

## 0.6.2

- Keep the installed MCP configuration on the package-root launcher, matching the Hook entrypoint across hosts.

## 0.6.1

- Use the installed root launcher as the MCP entrypoint so host-specific platform paths remain internal to the launcher.

## 0.6.0

- Download and verify only the matching platform program from public Vercel
  Blob storage; plugin packages contain native launchers instead of full
  all-platform programs.
- Reuse verified downloads across clients with fixed version binding, bounded
  preparation retries, explicit retry/status and download proxy controls.
- Keep preparation and capture diagnostics locally with bounded rotation;
  protect running versions during automatic cache cleanup.

## 0.5.14

- Publish the cross-platform Codex client verification fixes and keep release
  validation reliable on isolated Windows, Linux, and macOS environments.

## 0.5.13

- Use a package-relative Codex MCP command and working directory instead of
  unsupported legacy MCP placeholders.
- Keep Codex MCP, Hooks, workers, and manual commands on the same persistent
  OS application-data directory, with an optional `HIPO_CODEX_STATE_DIR` override.
- Remove the unsupported top-level version field from Codex Hooks configuration.
- Verify Codex package loading with the actual client, alongside native process
  contracts; retain the existing Cursor and Claude Code connection paths.

## 0.5.12

- Support discovery-first MCP clients using protocol revision 2026-07-28.
- Return revision-correct document, authentication, and resource results, including
  required result discriminants, cache hints, and plugin server identity.
- Include plugin instructions in both modern discovery and legacy initialization.
- Deliver local authorization tool-list changes through modern stdio subscriptions.
- Preserve legacy resource subscriptions and existing remote HTTP MCP forwarding.

## 0.5.11

- Describe memory search, library search, automatic capture, and document selection
  consistently across Cursor, Claude Code, and Codex.
- Clarify browser authorization, shared plugin grants, local collection, and retention.
- Explain card confirmation as an Agent upload request and distinguish upload,
  parsing, memory extraction, and receipt notification states.
- Include privacy and support information in every client package.

## 0.5.10

- Bridge host resource subscriptions to authenticated remote receipt streams.
- Recover missed receipt updates through reconnect invalidation and fresh reads.
- Cancel streams on unsubscribe, authorization changes, and MCP process exit.
- Keep Hook upload acknowledgements separate from MCP operation receipts; Hooks
  do not wait for memory extraction.
- Preserve ordinary HTTP MCP tool/resource forwarding and plugin-owned OAuth.

## 0.5.9

- Pass the WSL browser URL through PowerShell UTF-16LE `-EncodedCommand` instead
  of Linux environment variables, which are not inherited by Windows programs.
- Verify URL delimiters and Unicode against real Windows PowerShell when
  running tests in WSL.

## 0.5.8

- Prefer Windows PowerShell `Start-Process` in WSL when `wslview` is not
  installed, before falling back to `cmd.exe`.
- Name the Claude Code command `login`, producing `/hipohipo-staging:login` without a
  duplicated plugin prefix.

## 0.5.7

- Open OAuth in the Windows browser from WSL through `wslview` or `cmd.exe`
  when no Linux browser is installed.
- Keep ordinary Linux and macOS browser launch behavior unchanged.

## 0.5.6

- Use the system credential manager when available and a private filesystem
  credential file on any supported platform when its manager is unavailable.
- Keep MCP, Hooks, login, logout and workers on the same state-directory-backed
  credential adapter.

## 0.5.5

- Use the same local stdio MCP transport in Cursor, Claude Code and Codex.
- Let Claude Code start the packaged Go MCP process directly, sharing the
  plugin-owned credential store and state directory with its Hooks.
- Keep the existing remote HTTP MCP unchanged for web and legacy integrations.

## 0.5.4

- Publish one `hipohipo` entry per client; Claude Code and Codex automatically select the native program, matching Cursor's installation experience.
- Include macOS ARM64, Linux AMD64/ARM64 and Windows AMD64 programs in each host-specific package without downloads at startup.
- Keep separate host indices and manifests; verify the unified launch commands and binary provenance in CI.
- Replace 0.5.3 platform-labelled entries. Remove the old entry in the affected client before installing `hipohipo`, without deleting persistent data or revoking shared credentials.

## 0.5.3

- Publish separate Cursor, Claude Code, and Codex marketplace indices in the same public repository.
- Include complete platform-specific Claude Code and Codex plugin directories for repository installation, with their native MCP, Hooks, executable, and document-capture Skill.
- Verify public repository entries and native programs in the release pipeline; preserve the existing Cursor entry and HTTP MCP behavior.

## 0.5.2

- Accept the UTF-8 BOM added by Windows PowerShell to Cursor Hook input, restoring conversation capture without changing the capture API.
- Verify installed Windows Hooks through Cursor's temp-file/PowerShell pipeline rather than only a direct stdin pipe.

## 0.5.1

- Preserve intermediate assistant commentary when Cursor Hooks supply only the final reply; align exact message boundaries without accepting arbitrary text suffixes.

## 0.5.0

- One `hipohipo` plugin entry automatically selects macOS ARM64, Linux x64/ARM64 or Windows x64.
- Shared Shell/CMD Hooks entry without Node.js, Python or Git Bash dependencies.
- Unified release archives and native verification of exact marketplace launch commands.
- Local installation retains direct native MCP launch and versioned runtimes.
- Existing credentials, history and remote HTTP MCP behavior remain compatible.

## 0.4.0

- Complete native Cursor plugin packages for macOS ARM64, Linux x64/ARM64 and Windows x64.
- System credential storage, platform browser opening, process locks and detached delivery.
- Cursor authentication tool aliases remain callable before login.
- Direct native MCP launch without Node.js or a user-installed Go runtime.
- Versioned local runtime installation and persistent external capture state.
- Capability-based plugin descriptions, installation guides, privacy and support documentation.
- Native platform verification and reproducible multi-platform publishing through CI/CD.

## 0.3.0

- Embedded MCP App for document selection with real library folders.
- Agent Rule and Skill for supplied files and completed documents.
- Confirmation resumes existing Source creation/upload; Skip continues the original task.
- Stable Apple Silicon package published through CI/CD.
