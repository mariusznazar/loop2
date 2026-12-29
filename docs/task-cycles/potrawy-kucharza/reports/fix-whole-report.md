# Fix of the findings of the review of the whole change

**Status:** done

**Commit:** `e10c8c8a4` (on `bb366ff5e`). `main` not merged. No foundation entry changed.

## Findings

| Finding | State | How, and what shows it |
|---|---|---|
| F1 | fixed | `mealSentence` in `src/browser/view/body-row.ts` judges the meal against the clothing alone and no longer takes the dish; its comment is corrected. New case in `tests/view/body-row-dish.test.mjs` (tunic 45, meal, brew): failed before the fix (`node --test tests/view/body-row-dish.test.mjs`, 9 pass, 1 fail), passes after. The reviewer's probe now tells the meal at clothing 45, 50 and 69 with the brew. |
| Minor 1 | fixed | Five cases: three in `tests/sim/camp-cooking.test.mjs` (pot on embers, cooking on a burning fire, eating while the embers glow), two in `tests/sim/cooking-run.test.mjs` (pot on embers, eating while the embers glow). Each of the five faults now fails exactly one of them, see below. |
| Minor 2 | fixed | Both cases in `cooking-run.test.mjs` now start the cooking through `pickActivity` and break it with a real wolf attack through `advanceMinutes`, with the attack asserted as a precondition. |
| Minor 3 | fixed | `DishNeed` and its comment moved above the comment on the numbers of a piece (`src/browser/sim/data/items.ts`). |
| Minor 4 | fixed | `program.ts` now D-376; `cooking.ts` (`cookingPieces`) and `data/actions.ts` now D-1026; `WorkingDish` in `types.ts` now D-1023; also the same pot citation in the header of `tests/sim/cooking-start.test.mjs`, now D-1026. |
| Minor 5 | fixed | `dishLine` uses `dishWords` of `camp-lines.ts` (now exported), so both lines join with no-break spaces from one place. Expected strings in `body-row-dish.test.mjs` changed for this cause; the kitchen-sink sample follows. |
| Minor 6 | fixed | Comment of `CampCharacter` says that the working dish is lost on leaving (D-1005). |
| Minor 7 | fixed | `dishBelow` added to `NUMBERED` and to the "from 0 up" case of `condition-contradictions.test.mjs`. With `dishBelow: null` put in the built `rule-conditions.js` the file fails that case (35 tests, 1 fail). |
| Minor 8 | fixed | The header line `// invariant: program-closed-lists` removed from `cooking-start.test.mjs` and `camp-cooking-pick.test.mjs`. **This changes the citations of an invariant test.** `program-closed-lists.test.mjs` still cites it. |
| Minor 9 | fixed | Comment over `ITEM_ICONS` now names the items in the list's order, the two dishes among them. |
| Minor 10 | not mine | Left to the return step. |

## The five faults of Minor 1

`node .runs/task-cycles/potrawy-kucharza/reports/review-whole-mutants.mjs` (through `heavy.py`), exit 0, final run: baseline exit 0, 296 tests, 0 fail; then each fault exit 1 with 1 fail:

| Fault | Failing case |
|---|---|
| camp: pot on embers leaves the try | a pot started on the embers uses up the try |
| camp: a cooking on a burning fire uses the try | a cooking on a burning campfire of the camp leaves the try on its embers |
| camp: any action with the fire out uses the try | eating while the embers of the camp glow leaves the try on them |
| map: any action with the fire out uses the try | eating while the embers of a campfire glow leaves the try on them |
| map: pot on embers leaves the try | with „Gotowanie na żarze” and the big pot, a pot started on the embers uses them |

The first run of the script (same command) showed the fourth fault surviving (exit 0): `startActivity` calls `campfiresStarted` only for the two cooking kinds, so no real start reaches its guard. The map case now also calls `campfiresStarted` directly with an eating, against the contract its comment states. Through the game that fault changes no behaviour today.

## Checks

| Command | Exit |
|---|---|
| `npm run build` | 0 |
| `npx prettier --check` on the changed files | 0 |
| `npx eslint` on the changed files | 0 |
| `node --test --test-concurrency=2` on the six changed test files | 0, 161 pass |
| The affected set, through `heavy.py`, 2 processes: `tests/sim/{camp-,cooking-,campfire,dish,condition,program,body,former-names,data,attack,saved-game-dish,waited-things,waiting-loop}*`, `tests/view/{body-row,camp-,icons,control,kitchen,rule-,program-,chronicle,knowledge}*`, `tests/balance/dishes-unmeasured` | 0, 1427 pass |
| `node --test tests/sim/cooking-run.test.mjs`, after its last edit (made after the affected set) | 0, 16 pass |
| `python -B -m unittest tests.quality.test_function_and_file_size` | 0, 2 tests |
| `python -B .the-way/elements/common/foundation_check.py`, after the commit | 0, 0 errors |

Not run: `npm test` (forbidden on this computer; CI on the pull request is the gate), the rest of `tests/`, `check_instructions.py` (no instruction file changed), mutation testing, a browser walk. No check took more than 15 minutes.

## Own-work check

Requirement most at risk: F1 against D-450 in both directions, the meal silent only where the clothing alone reaches the cap and the brew silent where clothing and meal reach it. Check: `review-whole-explain.mjs` over clothing 19 to 70 with meal, brew and both. At 70 the meal and the brew are both silent; from 20 to 69 with both, the meal is told and the brew is not; at 19 with both, both are told.

The new dish line was not looked at in a browser, neither on a phone width nor on the kitchen-sink page.

## Choices

- `dishWords` is imported by `body-row.ts` from `camp-lines.ts`, not moved to `body-row.ts`: the smallest diff, no import cycle. Cost if wrong: the body row depends on the camp's line module for one function.
- No-break spaces, not `white-space: nowrap` on `.value-cell-dish`: a line wider than its cell can still wrap through `overflow-wrap: anywhere` and does not overflow.

## Other places that state what changed

Searched over the tracked files (without `.the-way`) for `mealSentence`, `dishWords`, `cooking-start`, `camp-cooking-pick`, "dish alone reach", "three times … D-1023", and for the dish line's strings `zupa {n}` and `value-cell-dish`. Changed: the kitchen-sink sample, the expected strings of `body-row-dish.test.mjs`, the header of `cooking-start.test.mjs`. D-450, D-1027 and D-1028 state the behaviour as it now stands. No repeat was added: the join of the three words stays in `dishWords` alone.

## Defects left uncorrected

- `src/browser/sim/types.ts`, the comment of the `cookPot` action (about line 127), cites D-1024 (the fire of a cooking) for the three portions of the big pot, which D-1026 states. It is not among the places Minor 4 names.

## Reaches beyond the dispatch

- `foundations/decisions.md`, D-450, D-1023, D-1024, D-1026, D-376: to check each citation and the wording F1 rests on.
- `review-whole-report.md`, `review-slice-4-report.md`: the grading and the text of Minor 8.
- `src/browser/sim/activity-start.ts`: why the fourth fault survived.

## Working copies

`.runs/fix-whole/` in the worktree held scripts and logs; removed. The faults were put only in the built `dist/` of the worktree, and `dist/` was rebuilt after them.

## Unread material

- `guidelines/styleguide-browser-view.md`: read in part (the roles, the rule on wrapping of typed names, lines found by search), not whole, though `AGENTS.md` asks for it before a change of a `browser-view` file.
- `guidelines/coding-browser-module.md`: its table of files and first rules only. `coding-simulation-module.md` and `coding-content-data.md` not read; the changes in the simulation are comments only.

## Searches not found or unclear

none
