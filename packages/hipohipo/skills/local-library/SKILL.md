---
name: local-library
description: Read the documents Hipo keeps and parses on this computer only. Use when a Hipo tool answer says a file is kept on this computer (status kept_on_computer, or onThisComputerOnly in library.list), or names an indexPath or localResultFolder, and the task needs that document's content.
---

An account that keeps its data on its computers does not upload documents. Hipo
parses each saved file on this computer, in the background, with the user's own
Agent. `library.search` and per-turn Library excerpts search parsed local files
alongside cloud files and merge the hits by rank. The parse result is a folder
of files you read directly. `corpus.*`, `library.read` and `source.read` do
not read these documents' text: they answer where the parse result is, and
`corpus.read` shows their pages (below). Do not call `source.get_status` for
them: Hipo does not hold them.

## Find the document

The index lists every local document. Its path is the `indexPath` of a save
answer or of `library.refine`; a document's own folder is also the
`localResultFolder` of its `library.list` entry. The user sees the same result
folders in `~/HipoHipo/Parse Results`, laid out like their documents. Each
entry of the index has:

- `sourceRef`, `name`, `brainId`, `folderId`, `originalPath`;
- `resultFolder`: where the parse result is. Absent until the first parse is
  done;
- `levels`: how far the parse has come (below);
- `stage`: `baseline` is `pending`, `done` or `failed`; `failure` says why a
  stage failed; `requested` are the parts waiting to be parsed in full;
  `ended` are the parts that could not be, each with the reason; `running` is
  what is being parsed now.

When `resultFolder` is absent, read the original file at `originalPath`. After
the file is changed it is parsed again, and `resultFolder` is absent until then.

A document Hipo holds can carry `newerOnThisComputer`: it was uploaded before,
and the file on this computer is the current one. Use the one here; Hipo's
stays as last uploaded until the account uploads again.

## Read a result

1. `progress.json`: the chapter tree (`directory`) and the parts (`scopes`).
2. `doc_nav.json`: the summary, the chapters and their paths. Read it before
   any text.
3. `chunks.json`: the text. Pick chunks by `path` or by page instead of
   reading the whole file; it can be several MB. For a page, take every chunk
   whose `metadata.page_nums` has it, whatever its `path`: a page two chapters
   share is in the earlier chapter's chunks once that one is refined.
4. `images/` and `tables/`: the figures and tables the chunks name.

The index's `reference`, when present, is the full description of these files.
Do not read or change the other folders of a result, and never save a file of
a result to Hipo: it is what Hipo made of a document it already has.

## Look at a page

A result keeps no page images. To see pages of a PDF or presentation as they
are, call `corpus.read` with `refs: [{ "sourceRef": ..., "pages": [...] }]`.
Hipo renders each page on this computer and answers `pageImageFiles`: the
image file of each page, or why it is not there. Name only the pages the task
needs: each one takes a few seconds.

## How complete a part is

A PDF or presentation is parsed in steps, so parts of one document differ:

- `text`: the words of each page, as they were extracted. Always there once
  `resultFolder` is. Tables, figures and scanned pages may be missing or rough.
- `coarse`: the chapter tree is known and a chapter has its pages
  (`page_start`, `page_end` in `directory`). With `page_start` only, where the
  chapter ends is not known: only that first page is known to be its own. A
  title without either has not been located yet, or, with `searched_out`, was
  searched for and not found.
- `refined`: the part was parsed in full: layout, tables, figures and a
  summary. A scope in `scopes` says so in `state`.

Markdown, text and Word files have no chapters to ask for: they are refined
as a whole file. A spreadsheet is refined by groups of sheets, the `scopes` of
its `progress.json`. `levels.complete` is true once nothing is left to refine.

## Ask for a part in full

Call `library.refine` when the page text is not enough for the task: a table,
a figure, a scanned page, or an exact reading of a chapter. Give `sourceRef`,
and `section` (the `path` of a `directory` entry) for one chapter, or `scope`
(a `scope_id`) for a group of sheets; give neither for the whole file. A
chapter whose first subsection starts on its first page is that subsection:
the answer names it in `readAsSection`, and the later subsections are asked for
by their own `path`. Ask only for the part the task needs: the work uses the
user's Agent quota and a whole file can take long.

It answers at once with `state`:

- `refined`: read the part now.
- `queued` or `running`: carry on with the page text, or the original file,
  and read the index again later. The part leaves `stage.requested` when it is
  done; if it is then under `stage.ended`, tell the user the reason given
  there. A chapter whose pages cannot be found ends with `not_located`: search
  the page text for its title. One whose start alone was found ends with
  `end_not_located`: read that page, and tell the user the chapter may go on
  after it. A whole file ends with `not_located` when the time to look for its
  chapters ran out: the rest is parsed, and asking again goes on. A part ends
  with `file_changed` when the file was changed before the part was done: Hipo
  parses the file again, and the part may have moved or be gone. Look it up in
  the new result and ask again if the task still needs it.
- `waiting_for_baseline`: the file as it is now has no first parse yet and the
  request was not recorded. Read the original file and ask again later.

## When a document failed

`stage.failure` carries a code and a message for the user. `libreoffice_missing`:
the user needs to install LibreOffice. `agent_unavailable`: no Agent on this
computer could answer, for example signed out or out of quota. `file_missing`:
the original could not be found where it was, for example on a disk that is not
connected. Saving the file again asks Hipo to try once more. Meanwhile read the
original file when it is there. `vectors_missing`: some pages got no vector
after several tries. The document reads and is refined as usual; the message
says how the user can have it tried again.

## The embedding key

With the user's own embedding key, each page of a PDF or presentation also
gets a vector, which helps find where chapters start. `library.search` and
per-turn Library excerpts then also find these pages by their image, such as a
scanned page without text, and the question or query is sent to the embedding
provider to be compared with them. Parsing and search by keyword work without
a key. When the user asks to set, change or remove the key, call
`library.embedding_key`: it opens a page on this computer where they do it.
Never ask for the key in chat.
