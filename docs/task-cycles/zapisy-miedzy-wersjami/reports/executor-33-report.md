# Executor report — slice 33 (the styleguide, the play skill and the last mentions of the old control)

**Status:** done with concerns

## Commits

- `e281c7c6` — docs: name the start-anew control in the styleguide, the play skill and the accounts screen (branch `task/zapisy-miedzy-wersjami`, not pushed)

## Files changed

| File | Added | Removed |
|---|---|---|
| `guidelines/styleguide-browser-view.md` | 11 | 4 |
| `.claude/skills/loop2-play/SKILL.md` | 4 | 1 |
| `src/browser/view/accounts-screen.tsx` | 2 | 2 (comments only) |
| `src/browser/accounts-screen.css` | 1 | 1 (comment only) |

Total: 4 files, 18 insertions, 8 deletions (`git show --numstat e281c7c6`).

## Checks

- `npm test -- tests/view/accounts-screen.test.mjs` — exit 0, 26 of 26 pass, 0 fail. (Focused run; the whole gate was not run.) The test name at `tests/view/accounts-screen.test.mjs:349` still says „Zacznij od zera” — that file is outside this slice's *Change*, so I left it (see concerns).
- `npx prettier --check` on `src/browser/view/accounts-screen.tsx`, `src/browser/accounts-screen.css`, `guidelines/styleguide-browser-view.md` — passes.
- `npx prettier --check` on `.claude/skills/loop2-play/SKILL.md` — warns. The warning was already there at HEAD (the HEAD version also differs from Prettier output, in hunks around lines 266, 279, 447–455, 561, 586). None of the hunks touch my lines (457–462). I did not reformat the pre-existing lines, to keep the diff to this slice.
- `npx eslint src/browser/view/accounts-screen.tsx` — no output (clean).
- `python -B .the-way/elements/common/foundation_check.py` — exit 1, 12 errors. None names a file of this slice's *Change* (`styleguide-browser-view.md`, `accounts-screen.tsx`, `accounts-screen.css`, `loop2-play/SKILL.md`). The errors are in files of other slices: `tests/sim/carried-trees.test.mjs:69`, `tests/view/gone-part-editing.test.mjs:115`, `tests/view/gone-part-trip.test.mjs:68,97,98,132,154,198`, `tests/view/restore-control.test.mjs:102,174,194,231`, and `foundations/invariants.md:987,1187` (trip-run-end, understanding-order). The check is not a pass overall; those 12 are other slices' business.

Not run: the whole gate (`npm test` with no file), as the handoff forbids; no `progression` measurement.

## What changed, per the Goal

- Styleguide, *States of shared controls* (about lines 356–357, 398, 403): the old name „Zacznij od zera” is now „Zacznij od nowa” in the list of destructive buttons (with a note that its confirmation in the window is destructive too, D-507) and in the loading rule. „Przywróć poprzedni zapis” already stood there as waiting and disabled with its name (D-544); unchanged.
- Styleguide, *The screen Programy* (about line 1664ff): this section had no rule text, only a decision list. I added rules: the two saved-game controls sit under the list's actions, each with its own sentence of a failed action; the window „Zacznij od nowa” has the five scope fields and „Wszystko” as shared checkboxes (D-44), „Odkrycia” locks „Postacie”, and its confirm is destructive and locked while nothing is ticked, with a plain „Wróć”; the question of „Przywróć poprzedni zapis” has a main confirm (D-274) and a plain „Wróć”, no destructive button, because a second restore takes the first back (D-544).
- Styleguide, *Program editor and the editing of a rule* (about line 1529): one new rule for a gone element (D-547), describing how the code of slices 7, 9 and 10 draws it: a rule line and a group header show „nie działa w tej wersji: {nazwa}” in `warning` (`rule-gone`), no icon, no time, and no repeated reason; a condition field row shows the words alone as a plain shared button, with no number or icon; the trip plan shows them in `warning` (`trip-gone`) with count, arrows and remove button (`program-panel.css`, commits `0061e82a`, `2087d7d4`, `29172095`, `db5c613b`).
- Styleguide, *The list of accounts* (about line 1750): „Zacznij od zera” → „Zacznij od nowa”.
- `accounts-screen.tsx` lines 7 and 34, and `accounts-screen.css` line 94: comments name „Zacznij od nowa”. No code changed; no user-visible change.
- `loop2-play/SKILL.md` (about lines 457–462): the refused-document sentence now says: a current-version document is read for what it holds and shows „Zapis był uszkodzony. Gra wczytała z niego to, co się dało.” (D-213); a document the reader discards whole (D-206) shows „Zapis był uszkodzony i nie dał się wczytać. Zaczynasz od nowa.” (or the „innej wersji” sentence), and a new game starts. Wording taken from `foundations/decisions.md` line 3140–3142 and `src/browser/view/opened-save.ts:19–21`.

## Concerns for the orchestrator

1. **The Goal is not fully met by this slice.** „Nothing the repository keeps for its readers speaks of … „Zacznij od zera”” still holds outside this slice's *Change*. Remaining places (I changed none of them):
   - `src/browser/kitchen-sink/control-samples.tsx:58` (comment: „Zacznij od zera” does while its reset waits)
   - `src/browser/view/app.ts:400`, `src/browser/view/game-view.ts:73`, `src/browser/view/page-swap-acts.ts:218` (comments with „Zacznij od zera” (D-402))
   - `tests/view/accounts-screen.test.mjs:349` (test name)
   - `guidelines/testing.md` near line 174 is task item 12 — not in this slice's *Change*; I did not read or change it.
   The orchestrator should decide whether those belong to slice 36 or to a sent-back fix.
2. **D-401 citation not found.** The handoff says `guidelines/styleguide-browser-view.md` (about lines 316 and 1665) cites D-401. It does not: `git grep` for `D-401` outside `.the-way` and `.runs` finds only `foundations/decisions.md:15071`, the withdrawal row itself. Nothing to replace in the guidelines. Lines 316 and 1665 in the handoff do not match the file (the Programy decision list at 1664 cites D-544 and D-402, not D-401).
3. **The notice after carrying** (handoff: „described where the page's sentences are, if a rule names them”): no rule in `styleguide-browser-view.md` names those sentences; nothing changed there.
4. **Deploy skill** (`.claude/skills/loop2-deploy/SKILL.md`, the previous-save privilege): not in my *Change*; not changed, not read in full.

## Unread material

The handoff's *Read* list named these; I did not read them whole, so the slice may miss rules in them:
- `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md` — not read.
- `.the-way/product-guidelines/styleguide/SKILL.md` — not read.
- `.claude/skills/loop2-deploy/SKILL.md:571-640` — not read.
- `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md` 344–345 — read 330–357 (the Guidelines list and the Left-to-the-maker list).
- Foundation entries: read D-400, D-402, D-544, D-547, D-44, D-507, D-514 and D-173 at the handoff's ranges (D-173 partly, the part about the question), D-206 and the lines 3140–3142 of `foundations/decisions.md`. Rows 2, 18, 19, 26, 27, 29, 32 of the plan are in those entries; I did not read the plan itself.

## Reaches beyond the dispatch

- Read `foundations/decisions.md` at the ranges listed above, plus D-206 (`grep ^### D-206`) and D-213's text at line 3140 — to get the discard and the carry sentences right (the skill fix).
- Read `src/browser/view/saved-game-controls.tsx`, `start-anew-lines.ts`, `start-anew-window.tsx` and the header of `program-list.tsx` — for the facts the Programy rules state (placement, field names, buttons and their kinds).
- Read the code of slices 7, 9 and 10 via `git show --stat` and the CSS and class names — for the gone-element rule.
- Used `git grep` for `D-401` and `Zacznij od zera` across the repo.

## Working copies

None left. I wrote three scratch files under `.runs/` (a test log, a foundation-check log, and a temporary copy of the HEAD `SKILL.md`) and removed all three. The worktree is clean apart from ignored `.runs/`.

## Walkthrough and screen check

No user-visible behaviour changed: the edits are guideline text, the play skill's text and comments in `accounts-screen.tsx` and its CSS. No `walkthrough.md` walk and no `ui_check.md` check was needed.

## Other places that state what changed

- The old control name: searched with `git grep` for `Zacznij od zera` outside `.the-way` and `.runs`. Changed: the styleguide's three places and the two comments of `accounts-screen.tsx` plus the CSS comment. Named, not changed: the places listed in concern 1.
- The refused-document sentence: searched `Zapis był uszkodzony` and `nie dał się wczytać` in guidelines and the skills. `guidelines/coding-browser-module.md:379` and `guidelines/coding-saved-game.md:194` state the current-version notice, which is already correct; not changed (outside *Change*). `.claude/skills/loop2-deploy/references/backup_and_restore.md:283,510` states the „innej wersji” sentence, which is still correct; not changed (outside *Change*).

## Searches not found or unclear

- `D-401` in the styleguide: not found (concern 2).
- A sentence naming the notice after carrying in the styleguide: not found.
