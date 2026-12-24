PASS 94e13f37

Review of Slice 6 alone, range e837992c..94e13f37 (HEAD confirmed 94e13f37). No blocking finding.

One thing for the orchestrator to verify before the whole change goes out: the screen cannot yet write a „Przywołaj” rule (first line of *Declined to judge*). It is outside this slice's *Change*, and I could not see whether a later slice holds it.

## Findings

### Critical
none

### Important
none

### Minor

1. The refusal sentence „nie znasz miejsca, gdzie leży {rzecz}” now stands twice: `src/browser/sim/program.ts:658` (`walkTo`, through `resourceName`) and `src/browser/sim/branch-actions.ts:72` (`summonRefusal`, through `RESOURCES[...].name`). A change of the wording has to be made in both, and nothing fails if only one is changed. `branch-actions.ts` cannot import `program.ts` (cycle), so merging means a third, shared place.

## What was checked against the task and foundation

- D-775 and task point 15: only foods are targets (berry, mushroom); source is the nearest revealed tile holding the thing, own tile included, ties by list order; reach is `senseRadius`; one piece, no draw, gathering generator untouched; stock falls and the key stays, so `world.ts` renews it; 5 minutes; 35 energy paid with the piece; „Tańsze wyczucie” does not apply (`spellEnergy` names `sense` only); one practice of `senseSpell`, none of gathering. The code agrees.
- D-380: place reasons, then „plecak pełny”, then energy, then „gałąź niewykupiona”. Held by a test.
- D-121: the `summon` case in `happened` shares the gathering path, so what entered the backpack reveals as gathered.
- D-772: tier 4, one rank, 3 points, at the end of tier 4 in `BRANCHES`; thresholds gain 500 and 710.
- Trust boundary: `checkFoodResource` runs `checkResource` first (string and on the closed set), then the food targets of the data. Probed with stick, stone, moss, `__proto__`, `toString`, `constructor`, an array, an object with `toString`, a number, null and undefined: all refused; extra fields are dropped from the built action. The saved game reads the current activity through the same `checkAction` (`saved-game.ts:312`) and stored programs through `checkStoredProgram`.
- Tests: expected values are written by hand and cite entries; no code in the product is made for a test input. No existing test is changed.
- Guidelines: no new clock or environment access, inputs are not mutated, no re-export; lint, format and size rules pass.

## Declined to judge

- The view does not treat `summon` as an action with a resource target (`src/browser/view/rule-sentence.ts:47-52`). `program-editor.ts:237-240` then writes `{ kind: "summon" }` with no resource, which the program check refuses, and the pick has no food cells, no „leży na tej mapie” and no „nie znasz jeszcze celu” of point 15. Set aside: view files are outside this slice's *Change*, and the slice's Goal does not ask for them. If no later slice of the plan holds it, it is an unmet requirement of point 15 (Important, within the task). The later slice also needs the food-only targets (`resourceTargets("summon")`) in `rule-picks.ts`, not every known resource.
- `tests/sim/discovery.test.mjs` (two hand-written lists of actions, per the executor's run): announced red of the *Goal*.
- Old thresholds in `tests/sim/skills.test.mjs` and `tests/sim/spells-data.test.mjs`: the same announced red.
- `summon` and `summoning` not added to the register in `tests/sim/former-names.test.mjs`, which `guidelines/coding-content-data.md` asks for „in the same change”: that file is a hand-written list the *Goal* leaves to later slices; the change that must hold it is the whole request.
- The *Verification* of D-380 says no test holds its „Przywołaj” part, while `tests/sim/summon.test.mjs` now does: a foundation text for the return step.
- The full `progression` measurement that the change of thresholds needs: the human gives its start signal later.

## Checks

| Command | Result |
|---|---|
| `npm run build` | exit 0 |
| `node --test --test-concurrency=2 tests/sim/summon.test.mjs tests/sim/sense-renew.test.mjs tests/sim/gather.test.mjs` | 43 of 43 pass |
| `npm run typecheck` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `eslint` and `prettier --check` on the ten files of the range | both exit 0 |
| `heavy.py -- python -B tests/quality/test_function_and_file_size.py` | 2 tests, OK (30 s) |
| Inline `node` probe of `checkAction` with crafted resources | all non-food and crafted values refused (above) |

Not run: the whole gate (forbidden), the wider test batch of the executor's report (its 376 of 392 and the base comparison stay the executor's claim), `tests/view`, `tests/balance`, `tests/browser`, Stryker (the whole-change reviewer's), a walk in the browser (the pick is not wired). No check ran longer than 15 minutes.

The probe, to repeat from the worktree root after a build: import `checkAction` and `allowedResources` from `./dist/browser/sim/program-check.js` and call `checkAction({ kind: "summon", resource }, allowedResources(null))` with each value listed under *Trust boundary*.

## Reaches beyond the dispatch

- `action-targets.ts`, `gathering.ts`, `world.ts`, `run.ts`, `program.ts`, `understanding.ts`, `saved-game.ts`, `carried-programs.ts`: to follow the callers of the new kind, the renewal of the stock and the reading of saves.
- `view/rule-sentence.ts`, `view/program-editor.ts`: to verify the executor's claim about the screen.
- D-121, D-380, D-770, D-772 (by search): the entries the code and tests cite.

## Working copies

none made. `.runs/review-6/` was not created.

## Unread material

- `guidelines/coding.md`, the two kind guidelines, `guidelines/testing.md` and `src/browser/AGENTS.md`: read whole.
- D-775, D-25 and D-380 read whole. D-121 seen only as a truncated preview plus its „Przywołaj” sentences found by search. D-143, D-495 and D-496 not opened: this slice's part of them is in the handoff's task passages (thresholds, tier).
- D-770, D-771, D-773 and D-774: D-770 read, D-771, D-773 and D-774 not opened; D-772 seen only in part. The slice implements D-775 and the „Przywołanie” part of D-772.

## Searches not found or unclear

- Which later slice wires `summon` into the view: not in the handoff.
