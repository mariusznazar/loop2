# Report — executor of slice 9

**Status:** done with concerns

The concern: one test that passed on the base fails now and is not named by any *Goal* as left failing (below, `rule-pick-data`, "the thirty actions …"). The action the *Goal* asks for is the cause.

## Commits and files

`291b92313` — feat: :sparkles: add the feeding of the wanderers and what the first minute among them reveals (base `7fcd024a0`)

| File | Change (lines) | In *Change* |
| --- | --- | --- |
| src/browser/sim/action-price.ts | +1 | yes |
| src/browser/sim/data/action-nouns.ts | +1 | yes |
| src/browser/sim/data/actions.ts | +16 | yes |
| src/browser/sim/fed.ts | +32 -2 | yes |
| src/browser/sim/landing.ts | 22 changed | yes |
| src/browser/sim/program-check.ts | +1 | yes |
| src/browser/sim/program.ts | 4 changed | yes |
| src/browser/sim/revealing-events.ts | 7 changed | yes |
| src/browser/sim/types.ts | +2 | yes |
| tests/sim/feed.test.mjs (new) | +310 | yes |
| src/browser/sim/run.ts | 7 changed | **no** |
| src/browser/sim/cooking.ts | +9 | **no** |
| src/browser/sim/body.ts | 10 changed | **no** |

## Adaptations of the plan

- `run.ts`: the minute wrote the fallen `fed` over whatever the landing left. The landing now gets the fallen `fed`, and those fed are counted again after it, so a portion given at the end counts for that minute (hunger event and `fedStreak`).
- `cooking.ts`: `dishEaten` moved there from `landing.ts`, so the character and those fed share one dish rule; `fed.ts` cannot import `landing.ts`.
- `body.ts`: `eatenBody` takes anything with a satiety, so the cap at 100 is shared and not copied.

## Checks

| Command | Result |
| --- | --- |
| `npm run build` | exit 0 |
| `node --test --test-concurrency=2 tests/sim/feed.test.mjs`, written first (with the type, data row, `case` lines and inert stubs) | exit 1, 13 of 18 failing. One of the 13 ("a mage feeds") stopped on a wrong archetype id in the test (`mage` for `elementalMage`), not on an assertion, so it was not seen failing for its reason. |
| the same, final (19 cases) | exit 0 |
| `node --test --test-concurrency=2` on actions, action-in-progress, dish-effect, camp-programs, fed, fed-condition, import-cycles, body, eating-time, discovery | exit 0, 222 pass |
| `python -B -m unittest tests.invariants.test_new_mechanic_entries` (`PYTHONPATH=tests/invariants`) | exit 0 |
| `python -B -m unittest tests.quality.test_function_and_file_size` (heavy queue) | OK |
| `tsc --noEmit -p tsconfig.sim.json`, prettier `--check` and eslint on `src/browser/sim` and the new test | exit 0 (prettier first flagged cooking.ts and feed.test.mjs; written with `--write`) |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1, 2 errors (`tests/sim/data.test.mjs:186`, `tests/view/map-lines.test.mjs:83`, `D-466`): files this slice does not touch, reported as on the base by slice 8; not re-run on the base here. Two errors of my own quotes in `feed.test.mjs` were fixed. |

Not run: `npm test`, the whole `tests/sim` and `tests/view`, `tests/balance`.

## Failing tests, head against base

Same file set on both (heavy queue): sim data, former-names, program-closed-lists, rule-pick-data, condition-directions, rule-conditions, rule-faults, rule-faults-reference, action-targets, saved-game, saved-game-camp, saved-game-dish, saved-game-moves, furnace-walk, understanding-order, understanding, cooking-run, camp-landing, drop, death, carried-programs, rule-pick, descriptions (those that exist); view action-coverage, action-suggestion, end-window, end-window-lines, icons, program-editor, rule-fault-words, rule-fault, rule-pick-view, rule-picks, doing-movements, scene-picture. Base 917 tests / 75 fail, head 917 / 77. Run before the last added test case, which touches only feed.test.mjs.

The two new names, both passing on the base:

1. `tests/sim/rule-pick-data.test.mjs:80`, "the thirty actions that take a target hold the question of step 2 …": the list lacks `feed: "Czym nakarmić?"`, and the name says thirty where there are now thirty-one. The file is one slice 8 names as failing until slice 10, but this case was not failing. Left unchanged (outside *Change*); the orchestrator decides which slice repairs it.
2. `tests/view/scene-picture.test.mjs:466`, "the badge shows the icon of the action …": `TypeError … reading 'name'` in `badgeWords`. My slice's *Goal* announces this file as failing until slice 18.

## Own-work check

Requirement judged most likely missed: a game saved in the middle of a feeding (trust boundary, `program-check.ts` and the current activity) loads with it. Added the case "a game saved in the middle of a feeding loads with it": passes.

## Walk

The change alters no behaviour a user sees in the running product: no map of the data holds those fed (slice 9 adds none), so „Nakarm” is never revealed, offered or carried out for a player. The walk of the feeding and of the three discoveries is left to the slice that adds the map.

## Left to later slices / not done here

- Task item 4, "each portion grows „Jedzenie” by 1": `src/browser/sim/data/skills.ts:77` (`eating.grownBy`) lacks `feed`. `run.ts` already calls `practiced` with the kind, so the data row is all it needs. Not in this slice's *Goal* or *Change*; please check that a slice holds it (likely 10).
- No chronicle event says who ate (`FED_PEOPLE.*.ate` has no user yet). Not in this *Goal*.

## Other places that state what changed

Searched over git-tracked files: `cookPot|"eat"` in `src/browser/view`, `balance`, `scripts`, `src/browser/sim/data`; `thirty|trzydzie|feedCampfire` in `src/browser/view`, `balance`, `.claude`, `guidelines`, tests (without `carried*`).

Changed: the doc of `landUse` in `landing.ts`, the header of `fed.ts`, the doc of `happened` in `revealing-events.ts`.

Named only, outside *Change*:
- `src/browser/view/rule-picks.ts:115-124` `TAKE_FROM_BACKPACK` lacks `feed` (no „{n} w plecaku” note at its targets).
- `src/browser/view/scene-gathering.ts:57-90` `USES_BACKPACK` lacks `feed`.
- `src/browser/view/scene-actions.ts:60-70` no place of the figure for `feed`; `src/browser/sim/data/movements-doings.ts:824` movement (slice 18).
- `src/browser/sim/data/skills.ts:77` (above).
- `tests/sim/rule-pick-data.test.mjs:80` (above).
- icon `feed` does not exist yet (slice 14, per the *Goal*).

Repeats of code: none added; the two shared rules are merged as under *Adaptations*.

## Choices

- Question „Czym nakarmić?”; rejected „Co podać?”. Cost if wrong: one string and one test line.
- Description „Podaje porcję jedzenia temu z wędrowców, kto ma najniższą sytość.”, written by me since the task gives none.
- The end of the action checks that the map has those fed and the backpack holds the portion, not the tile again, since the character cannot move during the action.
- A portion on a satiety above 100 (a loaded state, D-386) sets it to 100, as eating does for a character.

## Reaches beyond the dispatch

`run.ts` (the minute), `body.ts`, `cooking.ts`, `camp-landing.ts` (`campLanding`, `endRefusal`), `action-targets.ts`, `action-kinds.ts`, `data/fed-people.ts`, the dish rows and `data/items.ts` (berry), `data/balance.ts`, `character.ts` (`shortOfOne`), tests `fed`, `fed-condition`, `dish-effect`, `action-in-progress`, the fixtures, `executor-8-report.md` (what slice 8 left).

## Working copies

`.runs/executor-9/` held the edit scripts, outputs and the worktree `.runs/executor-9/base` of `7fcd024a0`. The worktree was removed with `git worktree remove --force` and pruned, the directory removed.

## Unread material

- `docs/task-cycles/pierwsza-mapa-kucharza/task.md` passages: read as copied in the handoff only.
- Changed files read only in the passages changed: `types.ts`, `run.ts`, `body.ts`, `cooking.ts`.

## Searches not found or unclear

none
