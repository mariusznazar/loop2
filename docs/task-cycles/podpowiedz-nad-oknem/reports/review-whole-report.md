PASS 4b11f1d86699b9cf28361c5b3ce934159674c566

Range: 438d77006b45b9772dfb68032dd9ed23ab12b7b2..4b11f1d86699b9cf28361c5b3ce934159674c566.

## Findings

Critical: none. Important: none. No blocking finding, so no slice is named.

### Minor

1. **`src/browser/view/controls/react-more-menu.tsx:6`** — the line of the module comment that gained the clause on D-1130 is about 160 characters long, while its neighbours wrap near 105. Prettier does not wrap comments, so no check says so. Why it matters: only the reading of the comment. Evidence: the diff of that line. Fix: wrap the paragraph again.

### Outside the task, no fix asked of this change

2. **Minor; `src/browser/view/controls/tutorial-reach.ts` (`holdOutOfReach`) with `src/browser/view/tutorial-layer.tsx:570-573`; the state before this change is the same.** The parts that a modal hint takes out of reach are those marked `data-tutorial-reach`: the menu bar and the block of the screens. A block over the screen stands beside them, in the body, and the dimming has `pointer-events: none` (`src/browser/styles.css:2426`). So where a modal window of the tutorial stood while the large map window is open, presses on the visible part of the map window would still reach it, and a press on the bare edge of the page would close it, although D-482 puts everything under a window of the tutorial out of reach.
   Evidence: `reports/review-whole-dim-browser.mjs`, in a real headless browser at 1280 x 720 with the map window open and an element of the class of the dimming added by the probe: of 2304 points, 1311 lie in a part out of reach, 957 hit the map window, 36 hit the bare page.
   Limit of the evidence: the probe put the dimming in by hand. I did not bring about a real modal window of the tutorial over an open map window, so whether play can reach that state is not established. It is not the defect of the task: such a press does not close the hint, and the task is about closing the hint.

## The task's criteria

- „Rozumiem” of a hint over the large map window closes the hint alone: held by the new test in `tests/view/map-window.test.mjs`, which fails when the guard in `over-screen.tsx` is taken out.
- Other windows, one common place: `onHint` is the one predicate. A search of `src/browser` finds three listeners that close at a click outside (`over-screen.tsx`, `react-more-menu.tsx`, `menu-bar.tsx`), and all three ask it. The author's list of windows for the request's description agrees with the users of these three.
- Closing the hint by another way: Escape with a block open closes the block first and not the hint, as D-529 gives; Enter on a button is a click and is covered.
- The sentence on `resourceTargets` in `guidelines/coding-simulation-module.md` is true for both cases, checked against `program-check.ts` and `action-targets.ts:58`. The sentence in `guidelines/coding-saved-game.md` matches `action-kinds.ts:46`.
- `cooksAt` always true: the new test in `tests/sim/camp-cooking-pick.test.mjs` fails, and three older cases of that file fail with it.
- `src/browser/sim/waited-things.ts` is unchanged by the confirmed choice. Its redundant condition and untrue comment, which the author reports, remain for a later task.
- Out of scope of the task, and untouched: the game's rules, the save version, the look and the text of hints.

## Declined to judge

- Whether a step that appears on a phone scrolls the page and by that closes an open sheet (D-503): the author names it as unverified, it concerns the appearing of a hint, not its closing, and I did not check it.

**Parts neither checked nor named:** none. Of D-1130, the pair of the menu „Konto” and a press on a place of the hint other than a button is held only through the shared predicate, which the tests of the block and of „⋯” check with a press on the title.

**Checks the product gives this review:**

- Mutation run with Stryker for a change of the game's rules (`guidelines/testing.md`): not due. The only changed file of the simulation outside tests is `src/browser/sim/data/actions.ts`, and only a comment changed there.
- Comparison of the changed tests with `guidelines/testing.md`: made; no finding.
- Trust boundaries: none touched.
- Comments and size (`guidelines/coding.md`): made; finding 1. No file or function crosses the threshold.

## Checks run

Tests, build and mutations ran in the worktree of the head, through the shared queue, tests in 2 processes, with 17 GB of memory free or more at the readings taken.

| Command | Exit code | Result |
| --- | --- | --- |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 errors, 0 warnings |
| `python -B .the-way/task-cycle/change_file_sizes.py 438d77006b45b9772dfb68032dd9ed23ab12b7b2 4b11f1d86` | 0 | sizes listed |
| `npm ci`, `node scripts/build.mjs` | 0, 0 | built |
| `node --test --test-concurrency=2` over tests/view: tutorial-step-reach, map-window, menu-bar, over-screen, shared-controls, tutorial-window, tutorial-step; tests/sim: camp-cooking-pick | 0 | 350 of 350 pass |
| `python -B scripts/test.py tests/quality/test_function_and_file_size.py` | 0 | 2 of 2 pass |
| `python -B scripts/test.py tests/quality/test_styleguide_length.py` | 0 | 2 of 2 pass |

Code broken on purpose in the built copy, each only while its tests ran (tutorial-step-reach, map-window and menu-bar; camp-cooking-pick for the last), then put back:

| Broken | Failing cases |
| --- | --- |
| guard out of `over-screen.js` | 3 |
| guard out of `menu-bar.js` | 1 |
| guard out of `react-more-menu.js` | 2 |
| `HINT_FRAMES` without the window | 3 |
| `HINT_FRAMES` without the step | 4 |
| `cooksAt` returns true | 4 |

Browser probe: `node --test .runs/review-whole/dim.test.mjs`, exit 0; it ran on the `dist/` already standing in the task's worktree, not on my build.

One earlier probe of mine clicked the dimming in jsdom. I threw it out, because no browser delivers a click to an element with `pointer-events: none`; nothing in this report rests on it.

Not run:

- `npm test` whole, and the whole directories tests/sim and tests/view: forbidden on this computer; CI on the request runs them.
- ESLint, Prettier and the other files of tests/quality: left to CI.
- The author's walk `author-walk.mjs`: read, not repeated.

No command took over 15 minutes.

## Reaches beyond the dispatch

`foundations/invariants.md`, the entries of browser-view, simulation and every part; the passages of the-way's decision template on Rejected, Verification and narrowing; `src/browser/styles.css`, `tutorial-layer.tsx` and the simulation files named above.

## Working copies

- `.runs/review-whole/head`, a worktree of the head: removed with `git worktree remove --force`, then `git worktree prune`.
- `.runs/review-whole`, with logs, the index and the copy of the probe: removed.
- Kept: `reports/review-whole-dim-browser.mjs`, with its command in its first lines.

**Unread material:** 10 of the 28 decisions listed in full read whole (D-1130, D-482, D-27, D-217, D-285, D-501, D-503, D-1100, D-529, D-1026); the other 18, D-126, D-443 and D-953 among them, by the index only. `author-probe.mjs` and the-way's own glossary not read.

**Searches not found or unclear:** none
