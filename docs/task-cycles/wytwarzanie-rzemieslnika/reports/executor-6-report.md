# Executor report — slice 6

**Status:** done with concerns

**Commit:** `f62c0911` on `task/wytwarzanie-rzemieslnika` (base `22e23049`), one commit for the slice.

## Files changed (lines added + removed, from `git show --stat f62c0911`)

| File | Lines | What |
|---|---|---|
| `src/browser/sim/saved-game.ts` | 2 (1+1) | `SAVED_GAME_VERSION` 26 → 27. Nothing else in the reader changed: `carriedSave` already carries every version from `FIRST_CARRIED_VERSION` up to the current one. |
| `tests/sim/carried-documents.mjs` | 1615 | Header comment now covers 24, 25 and 26. New `DOCUMENT_OF_26`, appended: the full `DOCUMENT` of `saved-game-fixture.mjs` at version 26 copied as text, plus two programs (id 5 "Tłuk i sznur": craft `club` and craft `rope`; id 6 "Naprawa": repair `club`), `nextProgramId` 5 → 7. |
| `tests/sim/carried-versions.test.mjs` | 45 | Imports `DOCUMENT_OF_26`; new test for version 26; version 26 added to the edge-numbers loop. |
| `tests/sim/saved-game-fixture.mjs` | 4 (2+2) | `version: 26` → `27` in `DOCUMENT` and `HEADQUARTERS`. |
| `tests/sim/saved-game-pieces.test.mjs` | 2 (1+1) | Literal `26` → `27` (line 283). |
| `tests/sim/saved-game-spells.test.mjs` | 6 (3+3) | Literal `26` → `27` (lines 233, 624); comment at line 230 "current version 26" → "27". |

## Checks

Build before the tests: `node scripts/build.mjs`, exit 0.

- `npm test -- tests/sim/carried-versions.test.mjs`, exit 0, 9 pass, 0 fail.
- `npm test -- tests/sim/saved-game.test.mjs`, exit 0, 80 pass, 0 fail.
- `npm test -- tests/sim/saved-game-pieces.test.mjs`, exit 0, 25 pass, 0 fail.
- `npm test -- tests/sim/saved-game-spells.test.mjs`, exit 0, 16 pass, 0 fail.
- Extra, outside the slice's *Checks*: `npm test -- tests/sim/carried-fields.test.mjs`, exit 0, 2 pass; `npm test -- tests/sim/carried-save.test.mjs`, exit 0, 39 pass.

Failing run of the invariant test (`save-version`), as the method asks: with `SAVED_GAME_VERSION` set back to 26 and rebuilt, `npm test -- tests/sim/carried-versions.test.mjs` exited 1 with 2 failures: "the document of version 26 keeps its characters, its programs and its skills, and names nothing lost" (the document counted as the current version, `rescued` true) and "the numbers at their edge are carried ..." (same cause). The constant was restored to 27, rebuilt, and the run above exited 0.

Not run: the full `npm test` (the human's binding words: no full gate); `foundation_check.py` and `check_instructions.py` (no foundation file changed, not in the slice's *Checks*).

One run failed to start: a first `npm test` ran while a background subshell of mine was still building, and esbuild reported `Could not resolve "dist/browser/main.js"`. Rebuilt and rerun alone: exit 0. This is not a result of the change.

## Own-work check

Requirement: a version 26 document is carried by the reader with nothing lost, and its characters, programs and skills stay (task point 10, plan slice 6 *Goal*).
Check: `carried(DOCUMENT_OF_26)` in the new test. It showed `rescued: false`, `lost: []`, `emptiedTrees: []`, characters Ala/Ola/Ewa, programs "Program", "Las nocą", "Trzy czasowniki", "Tłuk i sznur", "Naprawa", "Program 2 (z wyprawy)", Ala's toolmaking `practice 5, strongBinding 1`, Ola's toolmaking `practice 0`. The loaded game passes the strict load.

## Concerns and questions for the orchestrator

1. **`programsWithGone` is not empty for version 26.** The version 26 fixture holds gone parts (D-547): `{ gone: "Wytwórz — tłuk" }` and `{ gone: "tłuk", count … }` in "Las nocą", "Trzy czasowniki" and "Program 2 (z wyprawy)". The carrying reports these three programs in `programsWithGone` and nothing in `lost`. The new test asserts exactly that list. Question: is `programsWithGone` "named as lost" in the plan's sense? My answer: no, it names programs that hold a gone part, not a loss. Alternative: replace those gone parts with today's identifiers, which would change the fixture text and not match "as it stands at version 26". I recommend keeping as done.
2. **Flint shortening 0 (task point 10, "Ścisłe wczytanie bieżącej wersji") is not in this slice.** `PIECE_NUMBER_BOUNDS.shortening` still starts at 1 in `saved-game.ts`. The slice's *Goal* does not name it and it is a shape change that the flint slice needs. I did not change it. Question: confirm it goes with the flint slice. I recommend yes.
3. **`tests/sim/carried-fields.test.mjs` does not cover version 26.** `guidelines/coding-saved-game.md` says every version from 24 has its document in `carried-versions.test.mjs` and its fields checked in `carried-fields.test.mjs`. The first half is now true. The second is not: that file does not import `DOCUMENT_OF_26` (it passes, but checks nothing of 26). It is not in my *Change* list, so I did not touch it. Question: add the version 26 field check here, or in a later slice? I recommend adding it here as a short test, since the guideline asks for it.

## Searches

- Searched the repository (`git grep`, excluding `.the-way`) for `SAVED_GAME_VERSION`, `version: 26`, `SAVED_GAME_VERSION, 26`, `version 26`. Changed: the five places listed above. Found and left alone: `src/browser/sim/carried-save.ts` (uses the constant generically), `src/browser/view/app.ts`, `src/browser/view/opened-save.ts` (generic), `.claude/skills/loop2-deploy/references/backup_and_restore.md` and `.agents/skills/loop2-deploy/references/backup_and_restore.md` (name the constant, no number), `guidelines/coding-saved-game.md` (names the constant, no number), `foundations/invariants.md` `save-version` and `saved-game-reader` (no number).
- Searched for the 26 in `.../tests/view/` that might assume the old version: `page-setup.mjs` and the view tests use the constant, so none needed changing.

## Reaches beyond the dispatch

- Read `src/browser/sim/carried-save.ts` lines 740–815 (`carriedSave`, the version branch and `rescued`).
- Read `src/browser/sim/program-check.ts` lines 380–420 (the action shapes for `craft`, `repair`).
- Read `src/browser/sim/data/items.ts` around `club` (the item named "tłuk"), and grepped `skills.ts` for `strongBinding`.
- Read `guidelines/coding-saved-game.md` whole (255 lines), `guidelines/testing.md` lines 84–140 and 368–386, `foundations/invariants.md` lines 1047–1055 and 1387–1395, `src/browser/sim/saved-game.ts` lines 84–130, 280–300 and 715–750.

## Unread material

- `guidelines/coding.md`: only lines 1–40 read; the rest not read.
- `guidelines/testing.md`: lines 1–84, 140–154, 282–300 and 386–562 not read.
- `guidelines/coding-simulation-module.md`, `src/browser/AGENTS.md`: not read.
- `foundations/decisions.md` D-206 (3998–4066) and D-213 (682–771): not read.
- `task.md` lines 105–119: taken from the handoff's copy only, not opened.
- `plan.md`: not opened, per the handoff.
- `tests/sim/saved-game-pieces.test.mjs` 270–295 and `tests/sim/saved-game-spells.test.mjs` 230–233 and 624: only the edited lines read.
- `tests/sim/carried-documents.mjs` lines 1–60 and 1525–1580: read.

## Searches not found or unclear

- Whether a stored rule may name a removed element by a gone part (D-547) where today's element exists (`Wytwórz — tłuk`, `tłuk`): the fixture does so, and the test accepts it. I did not settle whether a version 26 save should hold those as gone or as today's `craft club`. See concern 1.

## Choices made

- `DOCUMENT_OF_26` is the fixture's document copied as text, not built at run time, with two programs added with today's identifiers (`craft club`, `craft rope`, `repair club`) rather than gone names. Rejected: copying the fixture with no addition (no program with the craft and repair rules the task asks for); gone names for the crafts (would make the carried result name them as gone, which the plan says must not happen for the crafting programs). Cost if wrong: the two new programs change in later slices where the test expectation changes anyway.
- `DOCUMENT_OF_26` carries the fixture's gone parts unchanged (concern 1). Cost if the orchestrator wants none: the three programs and the expectation change.
- The version 26 test expects `programsWithGone` to list those three programs, and the report otherwise to be empty of loss.

## Working copies

- `.runs/executor-6/` — scratch directory (no git worktree was made): the appended text of the document, the two program fragments, a probe script and its output, build and test logs. Removed after this report was written, by its full path. No copy was left and no screenshot made.
