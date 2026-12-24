PASS f889894b

# Review of Slice 4, „Rozbierz — ognisko” (f6ce5125..f889894b)

## Findings

Critical: none. Important: none.

### Minor

1. `src/browser/sim/branch-actions.ts:1-3` — the header says the module "imports only the data and the backpack helpers", but it also imports `sameHex` from `./hex.js`. The point of the sentence (no import of `program.ts`, so no cycle) holds; the list of imports it gives does not. A reader adding an import later may read it as a closed list.

## What was checked against the task

- Action row: group `fire`, last after `feedCampfire`; 10 minutes; `returns` of 3 sticks; status, description and revelation by the tree match point 2 of *To do*.
- Branch: tier 4, one rank at 3, `skill: campfireCrafting`, the task's description; in `BRANCHES` the tree reads tiers 1, 2, 4, 6. Thresholds gain 900 and 1200; `grownBy` gains the action.
- Refusals in the order of D-380; the surplus is lost with no entry (D-68); a finish where the action cannot be carried out changes nothing and pays no practice; `extinguishedEvents` pairs campfires before the landing removes one, so the removal does not shift its pairing.
- Trust boundary (`program-check.ts` reading a saved game), probed on the built game: a saved activity `dismantleCampfire` loads; the same with an added `item` field, with a `stepTo`, with the kind `__proto__`, and a record with an extra key in `minutesByAction` are each refused as `shape`, with no exception thrown. In a program, extra fields of the action are dropped (test in `dismantle.test.mjs`).
- Reserved choices: none taken. No screenshot file in the range.
- Red tests, scene, icon: the author's red list is what the plan leaves to Slices 13 and 17 to 25; the scene rules of point 2 belong to Slice 14 (`plan.md`, Slice 14). I did not rerun the 52 red tests.

## Declined to judge

- The scene of the taking apart (walk to the campfire, `USES_BACKPACK`; `goalOf` in `scene-actions.ts` keeps the mage where it is today) — Slice 14 of the plan.
- The borrowed icon and the comment that says so (`data/actions.ts`) — Slice 13.
- An older save whose campfire tree is already discovered does not yet get the new action in the Understanding — Slice 23.
- `former-names` register and the other hand-written lists — Slices 17 to 23; the table of `coding-simulation-module.md` without `branch-actions.ts` — Slice 25.
- The *Verification* of D-68, D-380 and D-479 still says of the taking apart "which no test holds yet", while `tests/sim/dismantle.test.mjs` now holds it — outside this slice's files; belongs to the return step of the cycle (out of scope).
- The same lookup of the campfire on the character's tile in `src/browser/view/scene-picture.ts:216` — outside the slice; structure, below any threshold.
- The full `progression` measurement that the new tiers and prices need before the merge (`AGENTS.md`) — the human gives its start signal later.

## Checks

| Check | Result |
|---|---|
| `git rev-parse HEAD`; `.the-way` HEAD against the gitlink | f889894b; both 49639a42 |
| `npm run build` | 0 |
| `node --test --test-concurrency=2 tests/sim/dismantle.test.mjs tests/sim/campfire.test.mjs tests/sim/carried-versions.test.mjs tests/sim/carried-programs.test.mjs` | 88 of 88 pass |
| `npm run typecheck` | 0 |
| `python -B tests/quality/test_function_and_file_size.py` (through the queue) | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| Probe of crafted saved documents (manual, Node on `dist`) | as under Trust boundary above |

Not run: `npm test`, the other tests of `tests/sim`, view and browser tests, stryker (the whole-change review's), the `progression` measurement; no walk in the browser of my own. No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.runs/task-cycles/galezie-nie-liczbowe/plan.md`, searched (lines of the slice headings, their *Change*, and the table of foundation entries), not read whole: to see whether the scene rules of the task passage and the other left-over items belong to a later slice.
- `guidelines/coding.md`, `coding-simulation-module.md`, `coding-content-data.md`, `testing.md`, `src/browser/AGENTS.md`, whole (the method asks each guideline file whole).
- `src/browser/sim/saved-game.ts`, `run.ts`, `world.ts`, `program.ts`, `understanding.ts`, `src/browser/view/scene-actions.ts`, `scene-gathering.ts`, passages: callers and readers of the new action kind.

## Working copies

`.runs/review-4/` in the task's worktree (three probe scripts and a copy of `dist` with one trace line): removed. No worktree made.

## Unread material

Of the foundation entries of the handoff, D-771 and D-774 were not read (this slice implements neither); D-68, D-380, D-479, D-770, D-772, D-773 and D-775 were read. Code files of the plan's *Read* (`mending.ts`, `data/campfire.ts`) were not read whole: `mending.ts` not opened, the new module judged from its own code and callers.

## Searches not found or unclear

None.
