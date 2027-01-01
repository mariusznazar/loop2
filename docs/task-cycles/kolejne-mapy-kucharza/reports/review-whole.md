FAIL ae3c7ed1bd0899a0a6919db29dad41b04203d536

# Review of the whole change

Range: `62b15e56e..ae3c7ed1b`. The handoff named head `7b61a9a38`. During the review the orchestrator reverted `43b94b082`, which moved the head to `ae3c7ed1b` (two files, one number each). I read that revert and judge the new head. Checks marked "old head" ran at `7b61a9a38`.

## Blocking findings: 1

### 1. Important. D-1352 and the skill say less than the instrument does (slice 14, commit `e76c7b295`; the skill's bullet: slice 16, commit `4b60021c4`)

- **Where:** `foundations/decisions.md:16385` (D-1352), `.claude/skills/loop2-balance/SKILL.md` and `.agents/skills/loop2-balance/SKILL.md`, bullet "Meat", against `balance/stock.mjs:285` (`triedFor`).
- **The entry:** "A list that asks for no meat in either way is brought out as if this rule did not stand." Its "violates" example is "a carcass brought out for a list that asks for no meat". It speaks only of a stock run of a candidate.
- **The code:** in a fed attempt, `triedFor` also makes the runs of the candidate's supplier bring out carcasses when the candidate's own program takes meat or a dish of it, whatever the measured list asks.
- **Shown by:** `tests/balance/meat-stock.test.mjs`, "the supplier of a fed attempt brings out the carcasses of the dish its candidate takes". Its measured list is one moss, and it expects two wolf carcasses. The test holds what the entry calls a violation.
- **Consequence:** an agent that compares the code with D-1352 finds a violation in right code and may remove the supplier's carcasses, or reads a later map's stock wrongly. The case is reachable: `wastelandWreck`, whose program takes pemmican, can be a candidate for later cook's maps.
- **Smallest fix:** keep the code. Add to D-1352, through the-way-record-decision, that the supplier of a fed attempt also brings out the carcasses of the meat its candidate's program takes, within the fill target, and narrow the last sentence and the "violates" example. Put the same sentence in the "Meat" bullet of both copies of the skill. Executor 16 had named this gap.

## Known and not graded, on the orchestrator's message

Neither was fixed at the head I judge, and both must be closed before the merge.

- `tests/balance/dishes.test.mjs:206` fails (program from slice 15, test last changed in slice 14). It expects every cook's program to hold `berrySoup` alone. `slopeHutTwoDishes` also holds `mushroomsWithBerries`. By reading, `wastelandWreckPemmican` would fail next, in the dishes it holds and in those it takes from the stock, so the fix must cover both programs.
- The measurement stops with "program: duplicate trip item or invalid count" when `forestUprooted` is measured with the two new maps. I did not reproduce it or look for its cause.

Closed by the revert: the wasteland's berry density of 0.2 lay outside the bound of its land (D-1161, `src/browser/sim/data/lands.ts`), and `tests/sim/land-bounds.test.mjs` failed at the old head. It passes at the new one. The request must therefore give 45 % for the wasteland, not 30 %.

## Minor findings: 6

1. **Verification lines out of date.** Beyond those the handoff lists, D-136, D-1006, D-1090, D-1350 and D-1352 say no test checks parts that tests now hold (`hut-and-wreck-maps`, `meat-stock`, `craftwork` and the tests of those fed). Work of the return step.
2. **Only the wolf's carcass counts** (slice 14). D-1352 says "the carcasses it is dressed from"; the code counts by the carcass with the fewest pieces alone, the wolf's. A later cook's map with only bears would give no meat. No present map is affected.
3. **Layout of those fed** (slice 3). No permanent test holds that a layout's clear place is counted per group. It was checked once only.
4. **One check of the map data is loosely held.** At `src/browser/sim/data/map-checks.ts:63` the mutant `some` to `every` survives, as the test uses a list of one resource. A list of two resources, one of them right, would kill it.
5. **The version 52 save.** The whole-document test does not assert that the carried game gets no new dish and no new map. Only a probe of the executor did.
6. **Comment in a test.** `tests/sim/hut-and-wreck-maps.test.mjs:1` says "the last two maps of the cook", while „Las — wykrot” stands later in the data.

To name in the request: in walk 19 one run on the wasteland failed and was not reproduced (the page listed no sticks while the sent save held 18). Its cause is unknown.

## Out of scope: 2

- „Działanie potrawy” asks at most 240 minutes while pemmican works 480 (D-376). A program can still test for any shorter time, so the dish stays usable. Named in the request.
- `tests/sim/data.test.mjs`, `ROWS`, lacks the older stew recipe.

## Declined to judge

- Whether the wasteland at 45 % is hard enough against its opener at 28 %. The task allows it and leaves the numbers to the measurement at the end of the project (D-448).
- How later maps of the cook move by the two new candidates of the stock (D-438): same measurement.

## Parts of binding sentences neither checked nor named

None.

## The two sides of the merge with PR 335

They hold together. The guard `"world" in run` keeps the rules of those fed out of a journey, `slopeHut` belongs to no land, and the wasteland map is within its land again, so journeys do not change. `git merge-tree` of the old head with the later `origin/main` `4cd1e2ac5` gives no conflict.

## Trust boundary

`saved-game.ts` changes only its version, 52 to 53. 13 crafted saves of the current version were read. 12 were refused, among them a dish with 0, negative, fractional or NaN minutes, a thing that is no dish, `__proto__`, an extra field, an unknown map, a run moved to the map with those fed, and a missing or negative count. A dish with very many minutes loads, as D-213 and D-386 say. Probe: `review-whole-probe-saved-dish.mjs` beside this report, run as `node <probe> <root of a built worktree>`, exit 0.

## Checks the product gives this review

StrykerJS on the changed rules of the simulation, old head: `layout.ts:42-46`, `body.ts:59-66,118-123`, `cooking.ts:111-116`, `map-checks.ts:63-67,75-78`, with the tests layout, dish-effect, fed-map and hut-and-wreck-maps. Exit 0. 50 mutants: 42 killed, 5 survived, 3 errors, score 89.36 %. Survivors: Minor 4; two in `cooking.ts:113`, equivalent with the present data; two in older code of `layout.ts` held by furnace tests outside the selection. The one changed call in `run.ts` was left out.

## Checks run

| Check | Head | Result |
| --- | --- | --- |
| `npm test -- tests/sim/land-bounds.test.mjs` | new | exit 0, 6 of 6 |
| `npm test -- tests/sim/hut-and-wreck-maps.test.mjs` | new | exit 0, 12 of 12 |
| `npm test -- tests/sim/land-bounds.test.mjs` | old | exit 1, 1 of 6 failed |
| `npm test -- tests/balance/dishes.test.mjs` | old | exit 1, 1 of 11 failed |
| GitHub run 53122689208 | old | failure: parts 1 and 4 passed; part 2 failed on `dishes.test.mjs` only, part 3 on `land-bounds.test.mjs` only |
| `npm test -- tests/quality/test_function_and_file_size.py` | old | exit 0 |
| `change_file_sizes.py 62b15e56e 7b61a9a38` | old | exit 0, 104 files |
| `check_instructions.py` | old | exit 0, 0 errors, 0 warnings |
| `foundation_check.py` | old | exit 0, 0 errors |
| ESLint and Prettier on the changed files, `npm run typecheck` | old | exit 0 each |
| `diff -r` of the two changed skills in `.claude` and `.agents` | old | equal |

Not run: the full tests at the new head (GitHub has no run of it that I saw; one is needed after the fixes), and the balance measurement (made by the cycle on GitHub). No check took over 15 minutes.

## Reaches beyond the dispatch

Job logs of the GitHub run were read through `gh api`. A hook showed the user's rule files on scripts and git, and the start of the user's code review playbook was read. The form of this report follows the handoff and the-way.

## Working copies

A git worktree at `.runs/review-whole/head` and scratch files in the directory above it. Both were removed and `git worktree prune` was run. Nothing stayed but the probe and this report.

## Unread material

- `tests/sim/carried-document-52.mjs` (4293 lines), not read line by line; executor 17 states it equals the document at the base.
- `guidelines/styleguide-browser-view.md`, only the passages on those fed and the changed line.
- File tables of `coding-saved-game`, `coding-browser-module` and `coding-balance-instrument`; the part map after line 140; the invariants one by one.
- D-1474, by title only; the other entries of PR 335 (D-1471 to D-1473, D-1475, D-1476) without their reasons. About 20 more distant decisions were also read without their reasons.

## Searches not found or unclear

No stale text was found for "four dishes", "51 maps", "76 programs" or "version 52".
