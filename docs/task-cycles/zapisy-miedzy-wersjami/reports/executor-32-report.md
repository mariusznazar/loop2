# Executor report — slice 32

**Status:** done with concerns

Concerns: the check `git ls-files -- guidelines | xargs rg 'previous-programs|…|Wciągnij\s+programy'` needed `guidelines/styleguide-browser-view.md`, which is not in the handoff's *Change*; I changed it (see Reaches). The foundation check still exits 1 with 16 errors, none naming a file of this slice's *Change*; those errors stay on the branch and are not this slice's.

## Commit

- `089367dd` docs: :memo: say in the guidelines what the saved-game reader carries and how an author changes the save's shape

## Files changed (added / removed lines)

- `guidelines/coding.md`: 21 / 21
- `guidelines/coding-saved-game.md`: 46 / 15
- `guidelines/coding-simulation-module.md`: 63 / 48 (table of files rebuilt, 13 rows added)
- `guidelines/testing.md`: 111 / 100
- `guidelines/coding-browser-module.md`: 16 / 8
- `guidelines/styleguide-browser-view.md`: 46 / 47 (outside the handoff's *Change*, see Reaches)

## Checks

- `git ls-files -z -- guidelines | xargs -0 rg -U 'previous-programs|previous-save-programs-reader|Wciągnij\s+programy'`: printed nothing (exit 1 from rg, no match). Pass.
- `git ls-files -z -- guidelines | xargs -0 rg -U 'stare\s+→\s+nowe|former-names'`: prints the rule in `coding-saved-game.md` (lines of the "Wersja podnoszona razem z kształtem" section), `coding-content-data.md` (4 hits, unchanged), `coding-simulation-module.md` (the new row of `former-names-lookup.ts`), and `testing.md`. Pass.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 16 errors. Those that name a file of *Change* (D-401 "is withdrawn" in the Decision lists and the trust-table row of `testing.md`, and in `styleguide-browser-view.md`) were fixed in this slice; none stands now. The remaining errors name `tests/view/restore-control.test.mjs`, `tests/view/gone-part-*.test.mjs`, `tests/sim/carried-trees.test.mjs` (quotations not beginning a sentence of D-544, D-547, D-181, D-545, D-514) and `foundations/invariants.md:987,1187` (a changed sentence with no citing file changed). They are not in *Change*. Left as they are.
- `npx prettier --check` on the six guideline files: pass after `prettier --write` on the four that the edits had broken (`coding.md`, `coding-saved-game.md`, `testing.md`, `styleguide-browser-view.md`). The base copies of all six passed before.
- `npx eslint`: not run; the changed files are Markdown, none is in the ESLint scope.
- No Node test was run; the slice changes prose only.
- Working copies: `.runs/executor-32/` (base copies and scratch tables) was made and removed. No worktree or clone was made.

## What changed, against the handoff

- `coding-saved-game.md`: the reader files added to *Files of this kind* (carried-save, carried-team, carried-programs, carried-outings, carried-trees, carried-numbers, closed-outings, completed-understanding, kept-copy) with their decisions; D-403 removed from line 72 and replaced by D-213 at line 98; the paragraph on a current-version document naming a gone identifier now says it goes to the reader (D-206), which carries what it understands and names the loss (console-free sentence "Zapis był uszkodzony. Gra wczytała z niego to, co się dało."), and that the former-names entry (D-549) rescues a renamed or removed identifier; "Wersja podnoszona razem z kształtem" states the five points of the task's *Context* as "Co robi autor zmiany kształtu zapisu", names `tests/sim/saved-game.test.mjs`, `tests/sim/carried-fields.test.mjs`, `tests/sim/carried-versions.test.mjs`, `src/browser/sim/data/former-names.ts` and the register in `tests/sim/former-names.test.mjs`, and states that versions from 24 on are carried and older ones refused.
- `coding.md`: *Logging scope* line for `saved-game-reset` says it is the reset of the whole game, not of a part and not a restore, and that a part reset and a restore write no event (the server sees only a marked save); the checking-a-document rule names `carried-programs.ts` (skips or names the item) and the reader generally, not `previous-programs.ts`; no other "previous-programs" remains.
- `coding-simulation-module.md`: *Files of this kind* gained 13 rows for the new modules of `src/browser/sim/` (carried-numbers, carried-outings, carried-programs, carried-save, carried-team, carried-trees, closed-outings, completed-understanding, element-words, former-names-lookup, gone-parts, kept-copy, reset-scope), all status `copy`, decision `—`; *When to read* names the reader's files as governed by `coding-saved-game.md`.
- `testing.md`: the invariant list names `saved-game-reader` in place of `previous-save-programs-reader`; the paragraph on versions names version 24 as the first carried, older versions refused as `version`, the tests `carried-versions.test.mjs`, `carried-fields.test.mjs` and the register; the paragraph on a refused save says the game starts anew only for a document the reader does not carry; the trust table lost the `previous-programs.ts` row and gained rows for carried-save, carried-team, carried-programs, carried-outings, carried-trees, carried-numbers, closed-outings, completed-understanding, each `saved-game-reader`; the `GET /api/previous-saved-game` row and the Decision list name D-544 where D-401 stood.
- `coding-browser-module.md`: the "Gra na stronie" paragraph says a refused save goes to the reader, with the two sentences of `carried-notice.ts`, and a document the reader does not carry gives a new game with the refusal sentence; the `PageSentence` sentence names the sentences of loss, which stay until closed; `createGameView` lists `saveAndStandStill` and `goOn` among its saving methods (from `game-view.ts` lines 354-355); the reset and the restore are said to be in `page-swap-acts.ts`, not `page-game-acts.ts`, which keeps logout, the holding of outcomes and the place of the game.

## Reaches beyond the dispatch

- `guidelines/styleguide-browser-view.md` (not in *Change*): the Checks grep matched "Wciągnij programy" at its lines 354-357, so the check cannot pass without it. Changed: the sentence on the button of the restore now names „Przywróć poprzedni zapis” (D-544), with the busy label stated as "jest wyłączony i zachowuje napis", since no busy label „Wciąganie…” exists in `src/browser/view` (grep found none); the reset button is named „Zacznij od nowa” (the label in `programs-reset.ts`, where the file said „Zacznij od zera”); D-401 replaced by D-544 in two Decision lists (lines 316 and 1664), since the foundation check flagged them as withdrawn.
- `coding-content-data.md`: the spec names it, but the handoff does not list it in *Change*; a grep found no reader or previous-programs mention there, so it was not changed.
- Server rows of the trust table in `testing.md` (lines about `POST /api/saved-game-reset` and the previous save) stand as they are: the privilege stays on the server in this branch, so they state what holds today.

## Unread material

- `.the-way/product-guidelines/coding/SKILL.md`, `.the-way/product-guidelines/testing/SKILL.md`, `.the-way/product-guidelines/template.md` and `guidelines/coding-content-data.md`: not read in full; I used grep hits in the last only.
- `foundations/decisions.md` D-206, D-213, D-402, D-544, D-549 and `foundations/invariants.md` saved-game-reader, former-identifiers, save-version, previous-save-slot: read whole, in the ranges the handoff gives.
- The spec and task passages the handoff names: read as copied in the handoff.
- `.runs/task-cycles/zapisy-miedzy-wersjami/task.md` and `spec.md` were not opened beyond the copied passages (as the handoff asks).

## Searches not found or unclear

- A busy label „Wciąganie…” or „Przywracanie…” for the restore button: not found in `src/browser/view`; I wrote the restore button sentence without a label.
- The spec says `carried-versions.test.mjs` holds the document of version 24 taken from `0b7b33d4`; I did not verify that test's contents and did not put the commit reference into the guideline (a story of the change, not a state).
- `guidelines/coding-saved-game.md` "Co robi autor" list: point 5 refers to "czytnik sprawdza przy najbliższej zmianie wersji"; I did not verify the reader does this check; it is taken from the task's *Context* as the handoff gives.

## Choices

- Kept `reset-scope.ts` and `kept-copy.ts` apart from the simulation's reader rule in `coding-simulation-module.md`, because `reset-scope.ts` builds a game and does not read a document; `kept-copy.ts` is listed in the reader table of `coding-saved-game.md` as the handoff asks, with decision D-546.
- Decision numbers in the new table rows: `carried-outings.ts` D-546, `carried-trees.ts` D-545, `closed-outings.ts` D-546, `kept-copy.ts` D-546, the rest D-206, from the headers of the files. Rejected: marking every reader file D-206, which would hide the D-545 and D-546 origins.
