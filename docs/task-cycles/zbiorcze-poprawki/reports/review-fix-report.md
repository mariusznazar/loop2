PASS dce3cfa33c10190bc21ae0e9b9e84114479a4202

Review of the fix, range `57cc1122..dce3cfa3`. All 7 findings are fixed. New: 0 Critical, 0 Important, 2 Minor.

## Findings of the findings file

None was contested.

| Finding | State | Evidence |
|---|---|---|
| I1 | fixed | `hitOf` gives no hit to an action whose data hold `reducesNextDamageBy`, which „Odskocz” alone does (`actions.ts:455`). My probe on the new head: step 400 ms, `answersFromMs` null, the wolf's hurt pose from 0 ms and standing from 300 ms, as on the base. The new test in `tests/view/scene-fight-frame.test.mjs` asserts the hurt pose at the start of the dodge, where the old code drew the wolf standing. |
| M1 | fixed | My probe at 360 × 640, long notice, three or more maps opened: the window ends at 694 px and its buttons at 693 px, inside the frame; the report is 48 px high (24 before). With no notice and with a one-line one nothing moved: report 189 and 104 px, buttons to 623 px. The buttons still end below a 640 px screen under the long notice, which the new sentence of D-370 now says, with the page scrolling to them. |
| M2 | fixed | The parts held by tests left the *Verification* of D-481, D-340, D-831 and D-370, with their examples; see N1 for one that went too far. |
| M3 | fixed | The comment in `scene.ts` now says only that the mage stands far enough to the right to keep clear of the edge, which the tests of the props hold. |
| M4 | fixed | The left bound is column 4, and both tests of `scene-props` now require every image of the character, gathering and running, to stay right of it. The case of the wall moved with it (4 px passes, 5 px fails). |
| M5 | fixed | D-379 names the prices. The list matches, one by one, the prices that `fix-probe-prices-result.txt` shows open; those of `parry`, `legSweep`, `quickFlint`, `slowFlint` and `dryTinder` belong to other decisions. I did not run that probe again. |
| M6 | fixed | The comment says what the fallback leaves room for, with no history. |

## New findings

Critical: none. Important: none.

Minor:

- **N1.** `foundations/decisions.md`, *Verification* of D-481 (commit `eeb0d34d`). The pair "an entry of the chronicle at the break of a shield" is gone, though no test looks at the chronicle when a shield breaks. `tests/sim/shield.test.mjs` cites the sentence but reads only the record of the fight, and `tests/sim/encounter-gear.test.mjs` checks only that no event `pieceBroke` comes. Minor: the chronicle learns of a break from that event alone, so the missing event carries the missing entry. Putting the pair back would be enough.
- **N2.** Outside the diff of the fix, reported by its author: `tests/sim/clothing.test.mjs:219`. The comment lists "an event of its break" among what the test catches, while the test now expects one event. It should read "one with no event of its break" or the like.

## For the request

The new sentence of D-370, „Where that room is too low for the heading, the buttons and a line of the middle part, the window is as tall as these three and the page scrolls to its buttons.”, is a choice of the fix. The human has not seen it.

## Declined to judge

- The author's rows with warnings beside „Restart”: my probe has none, so I did not measure them.
- The author's price probe beyond its result file.

## Checks run

In a copy of `dce3cfa3`, save the last two, which ran in the reviewed worktree.

| Command | Exit code |
|---|---|
| `npm run build` | 0 |
| `reports/review-whole-probe-counter.mjs` | 0 |
| `reports/review-whole-probe-end-window.test.mjs` (measures, asserts nothing) | 6 pass |
| `node --test tests/browser/end-window.test.mjs` | 0: 5 pass |
| `node --test tests/browser/screen-layout.test.mjs` | 0: 28 pass |
| `node --test --test-concurrency=2` over the scene, end-of-run window, run screen, chronicle, creature movement, clothing, shield, encounter gear and counter tests | 0: 1051 pass, 0 fail |
| `npm run typecheck` | 0 |
| Prettier `--check` and ESLint on the changed files | 0, 0 |
| `test_function_and_file_size.py`, `test_browser_view_token_values.py` | 0, 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0: 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0: 0 errors, 0 warnings |

## Checks not run

- `npm test`: forbidden locally by the dispatch. The other tests are left to the gate.
- The new tests on the code before the fix: not run by me; for I1 I compared the asserted poses with my earlier probe of that code.

**Check commands longer than 15 minutes:** none.

**Reaches beyond the dispatch:** none.

**Working copies:** the git worktree `.runs/review-fix/head`, removed with all of `.runs/review-fix/`.

**Unread material:** the fix handoff and `fix-probe-end-window.test.mjs`, neither named to be read whole; the *Rationale* and *Rejected* of D-370 read only in their changed parts.

**Searches not found or unclear:** no other place says the old thing: "column 6", "as far right as" and `useWindowOffset` searched in `src`, `tests`, `guidelines`, `foundations` and `.claude`, no hit.
