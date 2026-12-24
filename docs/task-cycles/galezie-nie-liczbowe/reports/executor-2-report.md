# Executor of Slice 2: the saved game is version 30, the document of version 29 is kept

**Status:** done with concerns (the concerns: two test files changed outside the slice's *Change*, and the plan's one test command run file by file).

## Commits and files

Base `34f7dc85`. Commit `faa9efc4` `feat: :card_file_box: raise the saved game to version 30 and keep the document of version 29 (D-206)`. Not pushed.

| File | + | - |
|---|---|---|
| `src/browser/sim/saved-game.ts` | 1 | 1 |
| `tests/sim/carried-documents.mjs` | 1651 | 2 |
| `tests/sim/carried-fields.test.mjs` (outside *Change*) | 8 | 2 |
| `tests/sim/carried-versions.test.mjs` | 35 | 5 |
| `tests/sim/saved-game-fixture.mjs` | 2 | 2 |
| `tests/sim/saved-game-pieces.test.mjs` | 2 | 2 |
| `tests/sim/saved-game-spells.test.mjs` | 8 | 3 |
| `tests/sim/saved-game.test.mjs` (outside *Change*) | 11 | 3 |

`DOCUMENT_OF_29` is `DOCUMENT` of the fixture as it stood at `34f7dc85`, written out whole. Written into Ala (team and manual run alike), as the head comment says: ranks in the seven trees, `senseSpell` and `renewSpell` as new skill entries, 900 of practice of `campfireCrafting`; into the Understanding the trees `eating`, `senseSpell`, `renewSpell` and the actions `eat`, `sense`, `renew`. For the later slices: `DOCUMENT_OF_29` now stands in the version loop of `carried-versions.test.mjs`, in its edge-numbers test, in `carried-fields.test.mjs`, and has a test of its own with `SEVEN_TREES`.

## Checks

| Command | Exit | Note |
|---|---|---|
| `node --test --test-concurrency=2 tests/sim/carried-versions.test.mjs`, before the raise, on the `dist/` of the base | 1 | 3 of 20 failed, each on `report.rescued` true where false is expected: the version 29 document is still the current one. |
| `python .runs/heavy/heavy.py -- npm run build` | 0 | 822 s of queue wait. A first attempt I stopped myself after about 28 minutes in the queue, before it started. |
| `node --test --test-concurrency=1` on `tests/sim/carried-versions` | 0 | 20 tests |
| same, `tests/sim/saved-game` | 0 | 84 |
| same, `tests/sim/saved-game-pieces` | 0 | 25 |
| same, `tests/sim/saved-game-spells` | 0 | 16 |
| same, `tests/sim/carried-save` | 0 | 51 |
| same, `tests/sim/carried-fields` | 0 | 6 |
| same, `tests/sim/carried-combat-set` | 0 | 6 |
| same, `tests/sim/saved-game-made-here` | 0 | 8 |
| same, `tests/view/page-carried-save` | 0 | 6 |
| same, `tests/view/page-restore` | 0 | 8 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `eslint` and `prettier --check` on the changed files | 0 | |

The plan's one command over five files was run as single files one after another, which the queue of heavy commands does not require and which uses less memory. Not run: `npm test` and the `tests/quality` checks (handoff: CI is the gate); StrykerJS (the reviewer's). Elapsed for the slice was dominated by the queue.

## Own-work check

Requirement most likely unmet: the frozen document holds only what version 29 allows. A carrying alone does not show it. Probe: `loadSavedGame` of `DOCUMENT_OF_29` with its version set to 30 gave `ok` true and a state deep-equal to its `game`; team and run skills of Ala are equal. The test of the seven trees shows no tree emptied, so every rank is affordable under today's thresholds, which the raise does not change.

## Walk through the running product

The change alters what a player sees: a saved game of version 29 is now carried and announced. Checked on Windows 11, headless Chromium of `playwright-core`, computer layout, the local game started by `tests/browser/local-game.mjs` from the built `dist/`; the server was given `DOCUMENT_OF_29` under version 29 by the ordinary `PUT /api/saved-game`.

| Case | By what | Verdict |
|---|---|---|
| The server holds a version 29 save before the game is opened | `GET /api/saved-game` | passed: version 29 |
| The game opens it, keeps the programs, shows the usual notice of a new version with no sentence of its own | screen Programy, text and screenshot | passed: the four programs stand; the notice says the version is new, the outings ended, the programs with parts that do not work (the three the older documents name too) and the program kept from the outing; nothing named as lost, no tree emptied |
| The mage opens and the carried game is saved back | screen Postać; `GET /api/saved-game` | passed: Ala opens; the server holds version 30 |
| Bought ranks and practice stay, 900 of „Wytwarzanie ogniska” included | the saved game on the server | passed: all seven trees as written |
| Side observation | the same run | the first-visit tutorial card covers part of Postać, as for any game that has not seen it |

Not checked: the phone layout (no screen changes); the list of skills on the screen itself (read from the saved data, not from the screen). Left to later slices: the new points at the new thresholds and the five actions and the condition entering the Understanding, since neither exists yet.

## Mismatches with the plan

- `tests/sim/saved-game.test.mjs` is not in *Change*, but holds literals of the current version that the *Goal* says follow. I added the refusal of version 29 (the list, `DOCUMENT_OF_VERSION[29]`, the loop to 29, where 28 had been missing) and corrected two comments.
- `tests/sim/carried-fields.test.mjs` is not in *Change*; `guidelines/coding-saved-game.md` has the fields of every carried version checked there, so `DOCUMENT_OF_29` joined its list and its head comment.

## Other places that state what changed

Searched: the current version 29 and the carried range "24 to 28" / "27 and 28" outside `.the-way` and `carried-documents.mjs` (pattern over `version`/`wersj…` followed by 29, `SAVED_GAME_VERSION` near 29, the ranges). Changed: the head comments and literals in the files above, the head comment of `carried-documents.mjs`. Only named: `tests/sim/carried-combat-set.test.mjs:1-6` runs its cases on the documents of 27 and 28, a choice of that test about the spells and the basic set of combat, not a statement of the version; I left it.

Repeats: `DOCUMENT_OF_29` repeats the fixture's `DOCUMENT` on purpose, as `coding-saved-game.md` requires the outgoing version's document kept whole.

## Choices

- Ranks written into Ala, the mage on the manual run, and not into Ola: her team skills are what the carried game shows. Rejected: a fourth character, which would change the character lists of the shared loop test. Cost if wrong: low, test data.
- Practice and ranks of the other six trees are small values chosen to afford the ranks (the head of `SEVEN_TREES` lists them).

## Reach beyond the dispatch

- `.the-way/task-cycle/change/slice.md` and `walkthrough.md`, `.claude/skills/loop2-play/SKILL.md` (opening part only): for the walk.
- `src/browser/sim/data/skills.ts`, `carried-trees.ts`: the branches, tiers, prices and thresholds the written ranks must fit.
- `tests/browser/local-game.mjs`, `screens.mjs`: to run the walk.
- `foundations/decisions.md` D-425: whether the file limit covers tests (it does not).

## Working copies

No worktree or clone. Scripts, logs and screenshots stood in `.runs/executor-2/`; removed. The empty `.runs/local-start/` is made by the product's local start.

## Unread material

`tests/sim/carried-documents.mjs` (head comment and the head of the newest document only, then changed by script); `src/browser/sim/saved-game.ts` (the passages around the constant and the load); `tests/sim/saved-game.test.mjs`, `saved-game-pieces.test.mjs`, `saved-game-spells.test.mjs` (the passages that name versions). `guidelines/testing.md:155-283` outside the range given.

## Searches not found or unclear

- The queue of heavy commands gives no position and no holder, so a long wait cannot be told from a stuck lock; the rule to stop a run after 30 minutes does not say whether queue wait counts.

## Problems observed

- Waits in the queue of heavy commands of over 25 minutes (first attempt) and 14 minutes (second), with "heavy: waiting for another session" throughout.
