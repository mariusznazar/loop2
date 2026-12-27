PASS 2d1ef4c1865f509c02b4a04edda7f130e34a501e

# Review of slice 8, range a15d4fec..2d1ef4c1

Blocking: 0. Minor: 2. Out of scope: 0.

## Findings

### Critical

None.

### Important

None.

### Minor

**M1. A comment became false with this slice.**

- Place: `src/browser/view/rule-sentence.ts:39-40`.
- What is wrong: it says „Wyczuj” „takes a resource as „Zbierz” does (D-289)”. Since this slice „Zbierz” takes no material of extraction and „Wyczuj” takes every resource.
- Why it matters: a reader of this comment would give both the same targets. The slice rewrote the same statement in `src/browser/sim/data/actions.ts` and in `program-check.ts` and left this copy.
- Evidence: the probe: `sense ore` accepted, `gather ore` refused. The executor's search for „as „Zbierz”” did not list it.
- The file is in the Change of slice 19, so the fix can go there.

**M2. No planned slice names a test of the program check for the new targets, at a trust boundary.**

- Place: `src/browser/sim/program-check.ts:415-425`; `plan.md`, sections of slices 9 and 11.
- What is wrong: the section of slice 8 says „slices 9 and 11 test it”. The Goal and Change of slices 9 and 11 name no test of `checkAction` or of a saved program that refuses „Zbierz — ruda” or „Obchód — ruda”, or that accepts „Odłup” and „Rozłup” with ore and refuses them with another resource. The test of slice 19 named in the plan is about the pick's targets, which shares `resourceTargets` and not the case list of `checkAction`.
- Why it matters: moving `gather` and `patrol` back to `checkResource` would let a saved program name „Zbierz — ruda” with every planned test still passing, as far as the plan's text shows.
- Evidence: a search of `plan.md` for the program check finds only slice 8. The code is right today (probe below).
- Recommended: one case in slice 11, with ore laid on a map by `tests/sim/laid-map.mjs`.

## What was checked and holds

- The targets: with ore laid on the first map in memory, `gather`, `patrol` refuse `ore` and accept `stick`; `chip`, `split` accept `ore` and refuse `stick`; `walkTo`, `sense` accept both; `summon` takes only the foods.
- Crafted input at `checkAction`: a missing resource, `__proto__`, `constructor`, an array as resource or kind, `item` in place of `resource` and the kind `__proto__` are refused; extra keys are dropped, so `saved-game.ts` refuses them by `matches`. Before ore lies on a map (the data as committed), `chip ore` is refused.
- The minutes (read, not run): `run.ts` takes them from `ITEMS[resource].extraction.minutes` and passes them through `actionMinutes`, as the section asks. No program reaches it until slice 11.
- D-290: `chip` and `split` stand right after `patrol`, in the group `gather`.
- `content-identifiers`: no id or name of a resource or item outside `sim/data/`, its test passes.
- `SAVED_GAME_VERSION` is 33 here and 32 on `main`, so the two new keys of `minutesByAction` come within an unreleased version.
- The changed tests only add the two actions to written-out lists and weaken nothing. No invariant test changed.
- No reserved choice, no screenshot file, no code made for a test's input.
- The executor's walk: its judgment that only the credits line changes for a user agrees with the diff; its unchecked cases give reasons.

## Declined to judge

- `tests/sim/discovery.test.mjs:687` fails: the revealed list holds `pickaxe` beyond the expected row. This diff touches no item data or revelation; the plan's Change at `plan.md:165` holds the file for a later slice. I did not run it on the base.
- The interim `revealedBy` of „Rozłup” (`tileHolds` ore): the orchestrator accepted it and slice 9 (`plan.md:134-135`) replaces it.
- The failures the section or the orchestrator gave to later slices (data, former-names, program-closed-lists, the view tests): expected.
- `rule-sentence.ts` not naming `chip` and `split` as kinds with a resource, and the same kinds missing in `understanding.ts` and `revealing-events.ts`: slices 19, 11 and 12.

## Checks

| Check | Result |
| --- | --- |
| `npm run build` | exit 0 |
| `npm test -- tests/sim/actions.test.mjs` | 35 pass |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors, one "listed" note at `foundations/invariants.md:1027` (`trip-plan-progress`) |
| `npm test -- tests/sim/<name>.test.mjs` for action-targets, program, saved-game, saved-game-pieces, carried-fields, content-identifiers, item-sources, rule-pick-data | all pass |
| same for discovery | 1 fail of 75 (above) |
| same for data | 5 fail of 78: each shows `chip`/`split` in a written-out list or row, or „drop right after patrol” (`data.test.mjs:1595`) |
| same for former-names, program-closed-lists | 1 fail each, announced |
| `node .runs/review-slice-8/probe.mjs` | exit 0, results above |

Not run: the full suite, the view tests, `tests/balance` (`tests/balance/cli.test.mjs` and `balance/engine.mjs` read `Object.keys(ACTIONS)`; the two cases read do not seem affected, unverified), a browser walk, the mutation run. No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `foundations/decisions.md`, D-953 whole: row 1 of the foundation entries names it.
- `plan.md`, the sections of slices 9, 10-11 and lines found by search (slices 12, 19, 21): to see who owns the interim line, the failing tests and the tests of the program check.
- `rule-sentence.ts`, `sim/skills.ts`, `saved-game.ts`, `program-editor.ts`, `balance/engine.mjs`: callers of the changed functions and places that list action kinds.

## Working copies

- `.runs/review-slice-8/` (the probe only): removed. A copy of the probe is at `reports/review-slice-8-probe.mjs`; its imports resolve from `.runs/review-slice-8/`, so run it from there.
- No worktree or clone made. `npm run build` wrote the ignored `dist/` of the task's worktree. `git status` is clean, HEAD unchanged.

## Unread material

None.

## Searches not found or unclear

- A test in the plan of the program check's refusal of „Zbierz — ruda”: not found (M2).
