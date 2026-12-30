PASS a8ab165d091c13422dba0c37854392845118db2f

Reviewed: the whole change, `git diff origin/main...HEAD` (29 files, +344/-116).

## Findings

Critical: none. Important: none.

### Minor

1. **The comment of the frost's colours gives a method that was not used for Zbocze — hala.** Within the task.
   - Place: `tests/view/scene-frost-contrast.test.mjs`, the comment above `STATES`, about lines 37-49.
   - Reasoning: this change adds "and of Zbocze — hala" to a sentence that says all the colours were measured with "the clock held" and "with the drawing of the frost taken out of the page". The comment is the only source of these literals, and it tells the next author how to measure again.
   - Evidence: the author's report says that for this map the clock was not held, and that the body was set to 38 °C so that the game drew no frost, with the badge hidden.
   - Effect: on the record only. The first test of the file shows that the frost reaches 3:1 on a ground of any luminance, and the body's temperature sets the thickness of the frost and no other layer (`src/browser/view/scene-picture.ts`, `frostOf`).
   - Remedy: say in the comment how the row of Zbocze — hala was measured.

Findings out of the task's scope: none.

## Declined to judge

- Whether the map passes the short check: solvable by the built character, harder than Zbocze, better with the soup than without it. The orchestrator ordered that measurement on GitHub and the handoff keeps it from me. The author's probe names "harder than the opener" and the 10 % floor (16.2 % in the probe) as the likeliest failures. This PASS says nothing about them.

**Parts neither checked nor named:** none

## Checks the product gives this review

- Comparing each new test with the rule it names (`guidelines/testing.md`): done, by reading; the expected values come from the task and the decisions named beside them.
- Mutation testing: not run. The change alters data, texts and tests and no rule of the simulation, which the guideline exempts.
- The figure readable at night at the phone's width (style guide): looked at on the author's screenshot `hala-scene-phone.png`, readable. I did not run the game in a browser.

## Checks run

| Command | Result |
|---|---|
| `git -C .the-way rev-parse HEAD` against the gitlink | the same commit |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 errors, 0 warnings |
| `python -B .the-way/task-cycle/change_file_sizes.py origin/main HEAD` | ran, 29 files |
| `node tests/quality/eslint-size-rules.mjs` | 0 functions and files over a threshold in 1310 files. Its exit code was not taken: the command was piped into `tail` |
| `cmp` of the `.claude` and `.agents` copies of both changed skills | identical |
| `node --test --test-concurrency=2` on tests/sim: kept-out-items, order-data, ore-maps, furnace-map, data, archetype-meeting, map-landscapes; tests/view: map-landscape, scene-landscape, scene-frost-contrast, send-lines | exit 0, 199 pass, 0 fail |
| `node --test --test-concurrency=2` on tests/balance/dishes; tests/sim: map-run-tiles, content-identifiers, former-names; tests/view: catalog-lines, end-window-lines, map-catalog, map-lines, maps-screen, region-strips, strip-lines, drawings-list | exit 0, 200 pass, 0 fail |

Both test runs went through the shared queue, on the `dist/` that stood in the worktree, built after the commit HEAD. I built nothing.

Deliberate breaks, each in `dist/browser/sim/data/map-rows-ore.js` of my working copy, with only the test that has to catch it:

| Break in the row `slopeAlp` | Test | Caught |
|---|---|---|
| `driedBerry` taken out of `keepsOut` | kept-out-items, pattern "hala" | yes, 2 fail |
| `goalText` made to say "weź zupę" | kept-out-items, pattern "no text of" | yes, 1 fail |
| `time` changed from `night` to `noon`, a pair already taken | map-landscapes | yes, 1 fail |

Not run: `npm test`, the type check, the linter and the build (the handoff keeps the full gate from me; CI runs it on the request); any measurement of balance (see Declined to judge); the tests of the browser; the reference programs played on the map, which I compared by reading with the task's model.

Invariant tests changed: `tests/sim/map-run-tiles.test.mjs` (map-run-tiles), `tests/sim/content-identifiers.test.mjs` (content-identifiers) and `tests/sim/former-names.test.mjs` (former-identifiers), each only extended by the new map.

Longer than 15 minutes: none.

## Reach beyond the dispatch

- Read-only fetch, with `gh api`, of the author's screenshots at the commit the author's report names.

## Working copies

- `.runs/review-whole/wt`, a detached worktree of HEAD with a copy of `dist/`: removed, and `git worktree prune` run. Its `.the-way` was not populated and no dependencies were installed in it; the three tests needed neither.
- `.runs/review-whole`, with the decision index and the screenshots: removed.

**Unread material:** 103 decisions of the index read whole in their binding text. With rationale and verification I read D-136, D-187, D-438, D-448, D-449, D-466, D-468, D-542, D-621, D-622, D-1023, D-1029, D-1290, D-1291 and D-1292; of the others, only the binding text. The 537 decisions the index gives by heading alone were not opened. Of the invariants I read the entries that touch the changed parts, not the whole file. The part of `loop2-scene-art` before its line 540 was read only where the diff changes it.

**Searches not found or unclear:** none
