# Executor-4 report — Slice 4: a program may hold a cooking, and its start is tested

**Status:** done

**Commit:** edf3a3b5b `feat: :sparkles: let a program hold the two cookings and test their start` (on branch task/potrawy-kucharza, on top of 4d365e8ed)

## Files changed

| File | Added | Removed |
|---|---|---|
| src/browser/sim/program-check.ts | 2 | 0 |
| tests/sim/cooking-start.test.mjs (new) | 187 | 0 |
| tests/sim/data.test.mjs | 7 | 2 |
| tests/sim/former-names.test.mjs | 2 | 0 |
| tests/sim/item-sources.test.mjs | 2 | 0 |
| tests/sim/program-closed-lists.test.mjs | 5 | 1 |
| tests/sim/rule-pick-data.test.mjs | 3 | 1 |

What changed:
- `program-check.ts`: `cookDish` and `cookPot` are added to the case list of the verbs with an item target. They go through the existing `checkTarget`, so only items with a `dish` property pass (`itemTargets` of the data). Before this, the check refused both kinds as "not on the closed list".
- `cooking-start.test.mjs`: the data of both actions, the pieces of 3 and 9 (via `cookingPieces`), the refusals of `cookingRefusal` (no campfire, extinguished, a stick or torch in the backpack with no campfire, a campfire on another tile, missing pieces with a fire, the pot's 9 pieces, fire before pieces), and the program check (accepts a dish target, refuses berry, bandage and a missing item with `ProgramCheckError`).
- The other six files were the Slice 3 data catching up with the tests: the cook actions added to the hand-written lists (pick groups, the meeting row of the cook in the revealing table, the "free" list of actions no skill grows, the pick questions, the item-source kinds, the closed kinds and the rule examples, the former-names register).

## Checks

Written first (red): `node --test tests/sim/cooking-start.test.mjs` before the code change gave exit 1, one failing test: `Error: program: action kind cookDish is not on the closed list`. Log: `.runs/executor-4-cooking-red.log`. The other 10 tests of that file passed at red, since they call `cookingRefusal` and `cookingPieces` directly.

| Check | Command | Exit |
|---|---|---|
| Build | `npm run build` | 0 |
| Red run | `node --test tests/sim/cooking-start.test.mjs` (before the fix) | 1 (expected, see above) |
| Focused set, before the test updates | `node --test --test-concurrency=2 <8 files of the handoff>` | 1 (8 failing: the Slice 3 lists, see below) |
| Focused set, final | same command, after the list updates and the fix | 0 (157 tests, 0 failing) |
| Cooking test alone, final | `node --test tests/sim/cooking-start.test.mjs` | 0 (12 tests) |
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` | 0 ("0 errors"), after one fix of the invariant line format |

The eight failures before the list updates were: `data.test.mjs` (pick groups; the walks-stand-in-none list; the revealing row of the cook; the one-row rule), `rule-pick-data.test.mjs` (the target question list), `item-sources.test.mjs` (the source of the two kinds), `program-closed-lists.test.mjs` (the ACTION_KINDS tripwire), `former-names.test.mjs` (the register). All of them named the two new kinds and nothing else.

Not run:
- The full suite `npm test`: not run on this computer by rule of the cycle (CI on the request is the gate).
- `tests/invariants/` and the trust-boundary invariant `saved-game-reader` / `save-version` (the trust boundary of `program-check.ts`): not in this slice's Checks, not run. The saved-program read of the cook kinds is therefore not checked here.
- Mutation run (StrykerJS) on `program-check.ts`: not run; by hand, a removed `case` or a missing `checkTarget` breaks the new test in `cooking-start.test.mjs` and the rows of `program-closed-lists.test.mjs`.

## Own-work check (section 3)

- Requirement: a program takes the two cookings only with a dish as target, and refuses any other target. Check: `cooking-start.test.mjs`, last test, which feeds `berry`, `bandage` and `nothing` as targets of both kinds and asserts `ProgramCheckError` with the message "is not a target of the action kind cook…". Result: passes after the fix.
- Requirement: the fire is named before the pieces. Check: "no fire and no pieces at once" and "the pot's nine pieces missing". Result: passes.
- The `walkthrough.md` reading: this slice adds no screen. I did not verify whether the pick of the browser view already shows the two kinds; that is Slice 3's and later slices' territory. I did not walk the game.

## Choices made

- The refusal test asserts the message, not only that a throw happens. Reason: the closed-list refusal would also throw, so a bare `assert.throws` would pass on a missing case.
- Skill growth: the "walks stand in none" test now lists `cookDish` and `cookPot` as actions no skill grows. Cause: Slice 3 added them and the cooking tree (Gotowanie) that grows them is a later slice. Cost if wrong: when that slice adds the pairs, this expectation has to change in the same step (it is named in the test's free list).
- The meeting row of the cook (revealing table in `data.test.mjs`) now lists `cookDish` and `cookPot` beside `lanternCampfire`, as Slice 3 data says (D-1017, D-1024).
- The `decision:` line for D-1024 is on the "no campfire" test. The test of the stick and torch names no decision line of its own.

## Other places that state what changed

Search: `rg` for `"eat"` and `cookDish`/`cookPot` in tests and src. Places changed: the ACTION_KINDS list and the header of `program-closed-lists.test.mjs`; the register of `former-names.test.mjs`; the question list of `rule-pick-data.test.mjs` (count title "twenty-eight" changed to "thirty"); the source list of `item-sources.test.mjs`; the revealing row and the free list of `data.test.mjs`; the group list of `data.test.mjs`.

Not changed, named only: the decision quotes in `data.test.mjs` (the group test, D-290) and in `rule-pick-data.test.mjs` list the Żywność group as „Zjedz” only. I did not read the text of D-290 in the foundation (11820-11850), so I do not know whether it already names the cookings. The quotes stay as they are; if D-290 names them, the quote in the test is the one that is old.

## Unread material

- `guidelines/coding.md`: read only the first part (table of kinds and when to read); the rest not read.
- `guidelines/coding-content-data.md`: not read (the slice names it; I did not touch the data files in this slice).
- `guidelines/testing.md`: read whole.
- `src/browser/AGENTS.md`: read whole.
- `guidelines/coding-simulation-module.md`: read whole.
- `foundations/decisions.md` D-380 (9954-9979): read whole; not used for a change.
- `foundations/decisions.md` D-289 (11768-11818): read partly (first 5000 characters); D-290 (11820-11850): not read.
- `foundations/invariants.md` program-closed-lists (364-373) and former-identifiers (1438-1446): read whole.
- `foundations/decisions.md` D-1024 (7697-7712): read whole.
- `.runs/task-cycles/potrawy-kucharza/task.md` lines 1-60: read; the To do item 1 and the Need section. The plan (`plan.md`) was not read; the slice section came in the handoff.
- Foundation entries rows 2 and 11 of the plan: the handoff's words were used; `handoff_rows_check.py` was not run, since the handoff gave the words of the rows.

Searches not found or unclear: none that changed the work. The one unclear point is the "burning stick or torch on the tile": the code's refusal is only about campfires (`campfireHere`); a stick or torch in the backpack is modelled as "no campfire", which is what the code does. I did not check what a burning stick on the tile is in the map run data.

## Working copies

None made. No temporary worktree or clone. Logs are in `.runs/` of this worktree (`executor-4-build.log`, `executor-4-cooking-red.log`, `executor-4-green1.log`, `executor-4-green2.log`, `executor-4-cooking-green.log`, `executor-4-foundation.log`), ignored by git.

## Problems as observed

- The Bash hook `rules-on-demand` blocked two of my commands once each (first a `node -e` call, then the `git commit`) and asked me to read `scripts.md` and `git.md`. I read the content it gave and reran the commands in the rule's form. No effect on the result.
- The commit author is `the author's configured address`, from the global config, as on the earlier commits of this branch.
