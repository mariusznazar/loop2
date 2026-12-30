PASS 7fcd024a02c37fcc1a64b15c67b7629a35f2c511

# Review of slice 8 — range 6215d0a32..7fcd024a0

Blocking: 0. Minor: 2. Out of scope: 1 (Declined to judge, needs an owner).

## Findings

### Critical and Important

None.

### Minor

1. `tests/sim/fed-condition.test.mjs:73` — the line `decision: D-1095` quotes the whole sentence, "... from 0 to 100 % in steps of 1 with 50 at first", but no assertion reads the first number or the unit. The test never reads `CONDITIONS.fedSatietyBelow`: it holds the range (0, 100, -1, 101) and the step (50.5) only. A `defaultValue` of 40 in `src/browser/sim/data/conditions.ts` leaves this file green, and no other file under `tests/` names `fedSatietyBelow`. The code is right today (the probe prints `50 % 1`). The goal of the slice asks for "starts at 50, with the step and the unit of „Sytość”". An assertion of `defaultValue` and `unit` closes it.

2. `foundations/decisions.md`, D-1095 and D-1090, field *Verification* — both say "No invariant and no test checks any part of this decision", while this slice adds lines `decision:` that hold sentences of both (`tests/sim/fed-condition.test.mjs:56,66,73,107`; `tests/sim/fed.test.mjs:72` of slice 7 does the same for D-1090). A reader would take the tested parts for unchecked. The template of the-way (`.the-way/elements/decisions/template.md`, "Verification") has the field name only the unchecked part, and drops the pair of examples of a part a test holds. The content of both entries agrees with the code, and the effect is a needless check by hand, hence Minor. The entries are written only through `the-way-record-decision`.

## Trust boundary (`program-check.ts`)

Probe: `docs/task-cycles/pierwsza-mapa-kucharza/reports/review-8-probe.mjs` (run from the worktree root after `npm run build`).

- A camp program with `walkToWanderers` is refused; the test of the slice covers the condition, the probe the action.
- A stored condition value of `Infinity`, `NaN` or `null` is refused; the test covers `"50"` and `undefined`. A finite -1 loads as stored (D-213), as at „Sytość”.
- An extra key beside `walkToWanderers` is dropped, not kept, as `checkAction` does for the other walks that name nothing.
- By reading: `saved-game.ts`, `fedPeople`, refuses those fed on a map without them and a wrong count of them, so `MAPS[mapId].fed!` in `fedTile` holds after a load. A saved walk in progress needs `stepTo` through `movesCharacter`, which covers the new kind.

## Claims of the executor verified

- The new places of the rule „Gdzie dochodzi nowa mechanika” that concern the two kinds have their entries; a search of `src/browser` for the other walk kinds gave `end-window-lines.ts`, `scene-actions.ts`, `data/skills.ts`, `data/movements-doings.ts` and `rule-sentence.ts` (only `walkTo`, which names a resource). Skills are slice 10 and movement slice 18, both announced by the goal.
- The load taking any finite number is what D-213 asks; the corrected test expectation is right.

## Declined to judge

- `src/browser/view/end-window-lines.ts`, `ON_THE_WAY`, lacks `walkToWanderers`, while item 3 of the task says it counts in „W drodze” in the end window. Beyond this slice: its goal and its *Change* hold only the simulation side and do not name it, and no player can reveal the action before slice 9. I did not read the plan, so I could not see whether a later slice owns it, and the executor reports that his section names none. No test that the executor or I ran fails for it. The orchestrator should confirm an owner; with none, it is a missed requirement of the task (Important).

## Checks

| Check | Result |
| --- | --- |
| `npm run build` (in the reviewed worktree; writes only ignored `dist/`) | exit 0 |
| `node --test --test-concurrency=2` on fed-condition, fed, import-cycles, conditions, camp-programs, condition-contradictions, walk-target, walk-feasibility, actions | 141 pass, 0 fail |
| `PYTHONPATH=tests/invariants python -B -m unittest tests.invariants.test_new_mechanic_entries` | OK |
| `python -B -m unittest tests.quality.test_function_and_file_size` through the heavy queue, `PYTHONPATH=tests/quality` | exit 0, 2 tests OK |
| `npx --no-install prettier --check` and `eslint` on the files of the range | exit 0, exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1, 2 errors: the two announced quotations of D-466 |
| probe named above | as listed under "Trust boundary" |
| test written first, failing | not repeated; taken from the executor's report |
| saved walk to the wanderers loaded from a document | unverified by a run: tests of the current document fail until slice 24; checked by reading |

Not run: `npm test`, the whole `tests/sim` and `tests/view` (rules of this computer). No check ran longer than 15 minutes.

## Reaches beyond the dispatch

`src/browser/sim/fed.ts`, `walk-targets.ts`, `action-kinds.ts`, `data/fed-people.ts` (the callers and new words); passages of `saved-game.ts`, `camp-programs.ts`, `data/revelations.ts` (trust boundary, the revealing event); D-1091 and `.the-way/elements/decisions/template.md`, "Verification" (finding 2); `tests/sim/furnace-walk.test.mjs`, `tests/sim/laid-map.mjs`.

## Working copies

`.runs/review-8/head`, a worktree of the head commit: its build failed for lack of `node_modules`, so it was removed with `git worktree remove --force` and pruned, with its build log. The probe is kept beside this report. `.runs/review-8/` is removed.

## Unread material

The handoff names no file I did not read whole, save the passages of the *Read* list of the plan's section that are no part of the selection of this review (`tests/sim/furnace-conditions.test.mjs`, not read).

## Searches not found or unclear

none
