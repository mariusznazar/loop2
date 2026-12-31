# Author's report — porzadek-po-tuszach

**Status:** done

## Change

Commits on `task/porzadek-po-tuszach`, base `152fb7732df93d658ff86a6d746de1bdba01a69f`:

- `4956e7bd5` refactor: answer what an action makes from its own file (item 1)
- `d2a451885` test: hold that every animal with a carcass brings its meat (item 2)
- `0910a616c` fix: tell a lost loot for want of room by the places of the thing (item 3)
- `24fa1dd89` refactor: follow the fight on the screen in its own file (item 4)

Files, added and removed lines:

| File | + | - |
| --- | --- | --- |
| `guidelines/coding-browser-module.md` | 1 | 0 |
| `guidelines/coding-simulation-module.md` | 1 | 0 |
| `src/browser/sim/action-products.ts` (new) | 19 | 0 |
| `src/browser/sim/camp-landing.ts` | 2 | 1 |
| `src/browser/sim/camp-pick.ts` | 9 | 6 |
| `src/browser/sim/dressing.ts` | 1 | 15 |
| `src/browser/sim/waited-things.ts` (import line only) | 1 | 1 |
| `src/browser/view/camp-lines.ts` | 1 | 1 |
| `src/browser/view/chronicle-entries.ts` | 5 | 4 |
| `src/browser/view/clock.ts` | 7 | 125 |
| `src/browser/view/fight-followed.ts` (new) | 125 | 0 |
| `src/browser/view/scene-memory.ts` | 1 | 1 |
| `src/browser/view/state-store.ts` | 2 | 1 |
| `tests/sim/action-products.test.mjs` (new) | 25 | 0 |
| `tests/sim/carcass-discovery.test.mjs` (new) | 47 | 0 |
| `tests/sim/dressing.test.mjs` | 1 | 1 |
| `tests/view/chronicle-loot.test.mjs` | 12 | 0 |

Of the files in `neighbour-files.txt` only `src/browser/sim/waited-things.ts` is changed, in its import line. The saved game, the game numbers and the data files do not change.

## Checks

- Item 3, test written first: `node scripts/build.mjs` (0), `node --test --test-concurrency=2 tests/view/chronicle-loot.test.mjs tests/sim/carcass-discovery.test.mjs` before the code: 12 pass, 1 fail, the new case with actual „przepada, bo plecak pełny: skóra wilka”. After the code it passes (runs below).
- Item 2, test seen failing once: the bear taken out of `BEATEN_ANIMAL` in `item-rows-meat.ts` for a moment, `node --test tests/sim/carcass-discovery.test.mjs` exit 1, "bear does not bring meat"; the file restored before the commit, passing in the run below. The test is no invariant's test.
- `node --test --test-concurrency=2` on 45 test files of the changed code (through `heavy.py`): exit 0, 585 pass, 0 fail, 0 skipped. The files: `tests/view/{clock,fight-clock,state-store,uncaught-failure,standing-still,camp-lines,camp-saving,catching-up,scene-host-fight}`, `scene-memory*`, `scene-timeline*`, `chronicle*`; `tests/sim/{camp-*,dressing*,waited-things,carcass-runs,import-cycles,content-identifiers,rules,action-products,carcass-discovery,simulation-randomness}`.
- `eslint src tests`: 0. `prettier --check src tests`: clean. One lint error on the way (`BALANCE` left unused in `clock.ts`), fixed before the commit.
- `python -B .the-way/elements/common/foundation_check.py`: first run exit 1 (`tests/sim/action-products.test.mjs:8: the quotation does not begin a sentence of D-1026`); quotation corrected, second run exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 (0 error, 0 warn).
- `npm test -- tests/quality/test_function_and_file_size.py` (through `heavy.py`): 0, 2 tests.
- Not run: the full gate and every other test (handoff: CI on the request runs it); no browser; no mutation tool (the reviewer's).

## Proof of unchanged play

`sweep` of all 74 reference programs on seeds 1-500, before (a worktree of the base) and after (commit `24fa1dd89`), with the flags of the section "A rebuild of the simulation" of the balance skill: **76 files compared with `cmp`, 0 differing** (74 results and 2 overlay files), `failed=0` on both sides. The driver is kept as `reports/author-sweep.mjs` (`node author-sweep.mjs <root of a built checkout>`); it reads each program's map, archetype, branches, gear and „Zabierz” from `tests/sim/reference-programs.mjs`. `sweep` has no flag for enchantments, so the programs that wear enchanted gear go unenchanted on both sides; enchanting code is not touched. Times: base 13.5 min (with `npm ci` and build), after 14 min, side by side, one process each.

## Own-work check

The requirement most likely to be met only on the surface: the camp's refusal takes the number from the new file and counts none itself. Check: `madeBy` broken to return `count + 100`, then `node --test --test-concurrency=2 tests/sim/camp-pick.test.mjs tests/sim/camp-cooking-pick.test.mjs`: cooking refusal cases fail (among them „the chest needs room for the portions counted after the pieces left”); file restored and rebuilt. `camp-pick.ts` no longer reads `portions` or writes a count of its own.

## Walk

The change alters no behaviour a user sees in the running product: the only changed rule (item 3) answers differently only for a lost thing of several places that is no carcass, and the game's data hold none.

## Other places that state what changed

Searched with `git ls-files -z -- ':!.the-way' | xargs -0 rg -n -U` and `git grep`: `madeBy`, `dressing.ts`, `dressing.js`, `clock.ts`, `clock.js`, `FightFollowed`, `followFight`, `fightLeftMs`, `fightLooks`, `FightBox`, `heldBackMs`, `lossReason`, `isCarcass`, `za\s+mało\s+miejsca`, `carcass\s+is\s+lost`, `fight\s+under\s+way`, `fight\s+followed`, `portions`.

Changed: every import of the moved functions; the two rows in the guideline tables; the comments of `lossReason` and of `lootEntry` in `chronicle-entries.ts`.

Named, not changed:

- `guidelines/styleguide-browser-view.md`, section "The screen of a map run", the line beginning „Plik:” lists files of that screen (the fight's `scene-fight*.ts`, `scene-turn-looks.ts`, `fight-time.ts`). It did not name `clock.ts` and does not name `fight-followed.ts`; it states nothing that became false.
- `src/browser/run-screen.css` (comment on `TICK_MS` in `clock.ts`), `guidelines/coding-browser-module.md` (`dispose()` of `clock.ts`), `tests/view/uncaught-failure.test.mjs` (stack holds `view/clock.js`): still true; the test passes.
- D-1314 in `foundations/decisions.md` speaks of a carcass alone. It stays true today (task: no decision changes). See the observation below.

Code taken over: the moves of items 1 and 4 left no copy behind. `dressing.ts` (`dressingLanded`) reads `ITEMS[carcass].dressing` directly to add the meat, and `camp-landing.ts` counts the pieces really made from the difference of the backpack (extra pieces by chance included); neither repeats `madeBy`'s code, and neither was changed. `camp-lines.ts` and `waited-things.ts` already asked `madeBy`.

## Choices

- New files `src/browser/sim/action-products.ts` and `src/browser/view/fight-followed.ts`; the function keeps the name `madeBy`. No re-export anywhere.
- Rejected for item 1: leaving `madeBy` reachable from `dressing.ts` (the guideline forbids re-export; the one neighbour file needs only its import line).
- Item 4: the range the task gives holds `GameStore`, which is the clock's access to the game state and no part of following a fight; it stays in `clock.ts`. `usualMs` moved with `fightLeftMs` and is exported for the clock; `heldBackMs` exported likewise. Cost if wrong: one more move.
- Item 3: the rule is `placesOf(item) > 1` on any lost thing, as the task words it.
- Item 2: the test reads the animals from `CREATURES[..].loot` with a `dressing` item, and feeds `discover` a beaten encounter (`combatEnded` with `creatureDefeated` and `lastCombat.creatureId`) in place of fighting one out, since a fight the character wins against every future animal cannot be set up from data. It holds the `decision:` line of D-121.
- A new test file `tests/sim/action-products.test.mjs` for what `madeBy` gives for a making and a cooking; the „Opraw” assertions stay in `dressing.test.mjs`, with the import changed.

## Observation

For a lost thing of several places that is no carcass the chronicle now says „za mało miejsca w plecaku”, while D-1314 gives that reason for a carcass only and D-340 gives „plecak pełny” for the rest. No such thing exists in the data, so no player sees a difference. The first task that adds one may want D-1314 worded by places.

## Reaches beyond the dispatch

- `.claude/skills/loop2-balance/SKILL.md`, the short check's end and "A rebuild of the simulation"; `balance/cli.mjs` (flags of `sweep`), `tests/sim/reference-programs.mjs`, `balance/engine.mjs` (`buildGear`): to run the proof.
- `src/browser/sim/action-kinds.ts`, `cooking.ts` (`cooksDish`, `cookingPieces`), `places.ts` (`placesOf`), `loot.ts` (`isCarcass`): what items 1 and 3 call.
- `revealing-events.ts` (`happened`), `completed-understanding.ts`, `understanding.ts` (`discover`), `data/creatures.ts`: for the test of item 2.
- D-121 and D-1026 in `foundations/decisions.md`, by search: sources of the test quotations.
- `.runs/heavy/heavy.py of the main checkout`; the rules files `scripts.md` and `git.md`, given by a hook of this computer.

## Working copies

- `.runs/author/` (the base worktree `.runs/author/base`, the sweep driver, logs, backups): the worktree removed with `git worktree remove --force` and pruned, then the directory removed.
- `.runs/sweep/` of the task's worktree, the results of the after side, outside my directory: removed.

## Unread material

none

## Searches not found or unclear

none
