# Return step: serwer-i-kopie

Status: done
Head: 1bc82023794b964f7d7c439cf7858406db99ecfb (from f6d51cf582f44769a60b38ef3d0a5152efa3417c)

## Commits

- 1bc82023 `docs: :memo: record the sources the keeping of the game files rests on`: `foundations/environment_facts.md` (+18), `foundations/decisions.md` (D-660, *Based on* only). Not pushed.

## Return step

- Foundation compared with code:
  - Compared: the entries the change writes or changes (D-10, D-105, D-111, D-137, D-157, D-222, D-223, D-228, D-230, D-402, D-660, D-661, the facts `mikrus-tunnel-outbound-tcp` and `local-storage-lasting`); those the task names (also D-05, D-102, D-103, D-109, D-114, D-209, D-252, D-286, D-355, D-425); those found by searching the foundation by the words the code adds (also D-139, D-207, D-211, D-226, D-441, D-544, D-546, the glossary entry `previous save`, the invariants `account-attempt-limits`, `account-attempt-tracking`, `account-message-limits`, `previous-save-slot`); the part map of the touched parts.
  - No binding sentence, comment, guideline or part of the map was found to state something the change made untrue, so none of them was corrected. The one correction of this step is the missing environment facts below.
  - Weighed and left as they are:
    - D-102 "Every refusal by a limit ... reads „Za dużo prób...”" concerns the limits of logins and registrations, as the limits of D-105 already read other sentences.
    - D-209: D-661 `narrows` it and states the narrower area.
    - D-286: its general sentence about what the player has lost covers the new sentence, and D-661 says it stands as D-286 gives.
    - D-441: the new game after an unknown reset has a new moment of making, so the judgings of the old game are removed by the rule for another moment.
    - D-402, *Rationale*, the card open across a reset: still true for another card, which does not hold the memory of the reset.
    - `guidelines/coding-http-application.md`: the fragments with `express.static` without `setHeaders` are examples of the rule of the unknown API route, not statements of the module as it is.
- Decisions written or changed: D-660 (*Based on* now names the three facts below instead of quoting the Cloudflare page inline). No new number used.
- Invariants written or changed: none. The task (point 4) and D-223 set the limit on message requests, but tests hold the sentences of D-223 by `decision:` lines, and such a sentence takes no derived invariant (`.the-way/elements/invariants/skill/decide_entry.md`, WAY-22). `account-attempt-tracking` already covers the full table and still holds with the new history in the address table.
- Environment facts (all `the cycle's`; each named by D-660 *Based on*; the place each went to is `foundations/environment_facts.md`):
  - `send-file-entity-tag`. EN: `send` sets the `ETag` of a file it serves to what the `etag` package makes of the file's stats. PL: `send` daje plikowi, który podaje, `ETag` zrobiony przez pakiet `etag` z danych pliku.
  - `etag-file-entity-tag`. EN: the `etag` package makes the tag of a file from its size and modification time. PL: pakiet `etag` robi odcisk pliku z jego rozmiaru i czasu zmiany.
  - `cloudflare-origin-cache-control`. EN: with Origin Cache Control on, as on every Free, Pro and Business plan, Cloudflare keeps the origin's `private` where a Browser Cache TTL is set. PL: przy włączonym Origin Cache Control, czyli na każdym planie Free, Pro i Business, Cloudflare zachowuje `private` serwera, gdy ustawiony jest Browser Cache TTL.
  - The Cloudflare fact holds a condition the task's quote did not show: the passage is the column of Origin Cache Control *enabled*; with it disabled the same row says `private` is not included. The same page at the same commit says Free, Pro and Business have it enabled and cannot disable it, so D-660 stands. Which plan the zone is on was not checked.
  - Sources read 2026-12-23 at fixed commits: `pillarjs/send` 096a6148 (tag 1.2.1, the installed version), `jshttp/etag` 9b1e3e41 (v1.8.1, the installed version), `cloudflare/cloudflare-docs` a4dce977 (`src/content/docs/cache/concepts/cache-control.mdx`).
- Glossary terms: none.
- Part-map changes: none.
- Projected entries written whole or in part: none.

## Checks

Run on the tree committed as 1bc82023, from the worktree root:

| Command | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 errors, 0 warnings, 136 info |
| `git diff --check` | 0 | clean |
| `git -C .the-way rev-parse HEAD` (compared with `git rev-parse HEAD:.the-way`) | 0 | both 49639a422dcbe4d2b8e4b1ed68c20b922b8250ad |

Not run: any Node or Python test (only two files of the foundation changed; no test reads *Based on* or an environment fact's text), `npm test`, a browser. Nothing run on the server.

## Reaches beyond the dispatch

- `.the-way/elements/invariants/skill/` and `.the-way/elements/environment-facts/` (skill files and templates), to write as the foundation step writes.
- Three public repositories on GitHub (commit lookups and raw files), for the facts' sources.

## Working copies

- `.runs/author/` of the worktree (downloaded sources and the edit script): removed.
- `.runs/task-cycles/serwer-i-kopie/fc.tmp` (output of one check): removed.
