# Report: executor-19 (Slice 19, the tests of the saved game know version 47 and the new record)

**Status:** done

## Files and commit

Commit `6fa3146a4` on `task/walka-z-zapowiedzia`.

| File (`tests/sim/`) | Added | Removed |
|---|---|---|
| `saved-game-functions.test.mjs` | 47 | 8 |
| `saved-game-pieces.test.mjs` | 2 | 2 |
| `saved-game-spells-cast.test.mjs` | 31 | 72 |
| `saved-game-spells.test.mjs` | 69 | 195 |
| `saved-game-suppression.test.mjs` | 22 | 17 |
| `saved-game-tiers.test.mjs` | 14 | 15 |
| `saved-game.test.mjs` | 39 | 18 |

`saved-game-dish.test.mjs` needed no change: Slice 18 already writes 47 there.

## What was done

- Version 47 is current everywhere in these files. The refused versions gain 46 (server save, list of other versions, `DOCUMENT_OF_VERSION`, the pieces list) and 44, 45, 46 in the spells file.
- `saved-game-functions`: the two places that used the document of 43 now use a map run of a game that never had a function, made by the game's functions. The composed-number case first asserts that the same document loads with a plain number, so it cannot pass for another refusal.
- Turns written by hand have the new form (`announced`, `defends`, `strengths`, `missed`, `reaction`).
- „Odskocz” in the tiers tests is read as the character's defence in the creature's turn.
- Slowing cases became cases of turns lost to „Szron”.

## Checks

| Command | Exit | Result |
|---|---|---|
| `python .runs/heavy/heavy.py -- npm run build` | 0 | |
| Before the change: `heavy.py -- node --test --test-concurrency=2` on the seven files of *Checks* and `saved-game-dish.test.mjs` | not captured | 204 tests, 181 pass, 23 fail; no failure in the dish file |
| After the change: the same on the seven files of *Checks* | 1 | 188 tests, 187 pass, 1 fail (below) |
| After the fix: the same on `saved-game.test.mjs` and `saved-game-suppression.test.mjs` | 0 | 111 pass, 0 fail |
| `python -B .the-way/elements/common/foundation_check.py`, before | 1 | 1 error: `saved-game-spells.test.mjs:932` quoted D-140 words that no longer stand |
| the same, after | 0 | 0 errors |
| `npx prettier --check tests/sim/saved-game*.test.mjs`, `npx eslint` on the same | 0 | |

The one failure after the change was my own: to get a death in combat I had changed `REAL_MS` of `saved-game.test.mjs`, which broke the precondition „a walk to a resource” of the same test (`'explore' !== 'walkTo'`). The death run now has its own constant, and `REAL_MS` is as before. The other five files passed in that run and were not changed afterwards.

No walk: the slice changes tests only and alters no behaviour a user sees.

## Own-work check

Requirement most likely missed: an older version left out of a list of refused ones. Searched the eight files for `version: 4x`, lists of versions and „46 is the current”; every list now reaches 46. The single versions left in `saved-game-spells` (14, 15, 17 to 43) continue with 44, 45, 46 in a loop.

## Choices

- **Two tests of the order of the sides with „Rozbłysk” removed** (the loads of a result with the mage first, and the crafted orders). The order is gone from the record, and `saved-game-fight.test.mjs` of Slice 18 refuses `characterFirst` and covers the turns with no part of the creature. Rejected: rewriting them, which would repeat those cases. The sweep of hostile values over a turn with no part of the creature stays. Cost if wrong: the particular cases „a mage with no „Rozbłysk”” are no longer written out; the load reads no skills there.
- **Cases removed from the badly built burning turns:** the keys of slowing, the character acting first, and the character's action after the fire (now a normal order). Cost if wrong: small; `saved-game-fight` refuses `slow` as an old form.
- **Seeds changed because the new fight changes the runs:** `COMPLETING` of Martwa strefa from 8 to 12 (`saved-game-suppression`), and `DEEP_MS = 1760000000002` for the death in combat (with the old time the mage dies of cold). Rejected: changing the programs. Cost if wrong: none beyond a new seed at the next balance change.
- **Expected values taken from the fixture Slice 18 rewrote** (`saved-game.test.mjs`): nature energy 0.5, the health 100 after „Ucisk”, the second strike not breaking its stick, the six turns of Ola's fight. I read them from a printout of the fixture itself, which is test input written by hand, not a result of the code under test.
- **The flight case of the suppression tests** now builds a last turn that a flight can end, since a flight beside a beaten creature disagrees.

## Other places that state what changed

Searched with `git grep` in `tests`, `src` and `guidelines` for `characterFirst`, „46 is the current”, „version 46 is” and `SAVED_GAME_VERSION, 46`.

Only named, outside my *Change*: `characterFirst` still stands in the hand-written fight records of `tests/view/scene-fight-end.test.mjs:44`, `scene-fight-frame.test.mjs:316`, `scene-fight-plan-changes.test.mjs:466`, `scene-memory-fight.test.mjs:37`, `scene-timeline-fight.test.mjs:54` and `scene-timeline-view.test.mjs:40`. These tests were not run here, so I do not know whether the extra field affects them. The other hits are meant: the old form in `saved-game-fight.test.mjs:529` and the carried document `saved-game-version-24.json`.

No repeat of code taken over.

## Working copies

`.runs/executor-19/` (logs, a probe of the fixture, a probe of death causes, two copies of test helpers used to find seeds, the edit script): removed. No worktree or clone was made.

## Reaches beyond the dispatch

- `tests/sim/saved-game-fight.test.mjs`, whole: to see which cases of the new fields Slice 18 already holds.
- `src/browser/sim/saved-game.ts:1425-1580` and `types.ts:370-520`: the agreement of turns with the end of a fight.
- `tests/sim/function-fixture.mjs`, `carried-document-43.mjs` (start and searched lines): for a document without functions.
- D-140 in `foundations/decisions.md` and a search for „Rozbłysk” there: the quote the foundation check refused.

## Unread material

`guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-simulation-module.md` and the files of `.the-way` named for reading: `coding.md`, `testing.md` and `slice.md` were shown cut in the output and I read only their start. `guidelines/coding-saved-game.md`, `src/browser/AGENTS.md` and `change/SKILL.md` were read whole. Of the large test files of my *Change* (`saved-game.test.mjs`, `saved-game-pieces`, `saved-game-functions`, `saved-game-suppression`, `saved-game-dish`) I read the passages found by search, as the plan says for the first.

## Searches not found or unclear

none

## Added on the orchestrator's message: the six view tests

The orchestrator said that no later slice changes these files and asked for the field to be dropped here. This replaces the line under „Other places that state what changed” that only named them: they are changed, outside my *Change*, on the orchestrator's order.

Commit `2fabade20`: the line `characterFirst` removed (0 added, 1 removed in each) from the hand-written fight records of `tests/view/scene-fight-end.test.mjs`, `scene-fight-frame.test.mjs`, `scene-fight-plan-changes.test.mjs`, `scene-memory-fight.test.mjs`, `scene-timeline-fight.test.mjs` and `scene-timeline-view.test.mjs`.

| Command | Exit | Result |
|---|---|---|
| `heavy.py -- node --test --test-concurrency=2` on those six files, `dist/` built | 0 | 126 pass, 0 fail |
| `npx prettier --check` and `npx eslint` on the same | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |

The log of this run stood in the session's scratch directory, not under `.runs/` as the rule on working copies asks; it is removed. No `characterFirst` is left in these six files. Their records still have the older form in other fields; I changed only the field named.
