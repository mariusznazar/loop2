# Handoff — reviewer of the whole change (method: review-change, the whole change)

You review the whole change of a task cycle of the-way as an agent that did not make any of it. Read-only: you change no file of the product and commit nothing. The orchestrator has delegated the intermediate choices of the cycle to itself; nothing here is the human's approval.

## What you review
- Worktree (your working directory root): `the worktree of the task (the repository root)`, branch `task/samouczek`. Range: base `31b454d725190b758055dc05fa42faeade186e1d` to head `ac6e8fcd`. Confirm with `git rev-parse HEAD` (its full sha must start `ac6e8fcd`) and compute the diff yourself (`git diff <base>..<head>`, `git log <base>..<head>`; 65 commits, 144 files). Never `HEAD~1`.
- Method: read `.the-way/task-cycle/review/SKILL.md` whole, then `.the-way/task-cycle/review/whole_change.md` and follow both. You have no skill tool. You alone select your own foundation and guidelines by `.the-way/elements/common/way_of_working.md` ("Reading the foundation") and `.the-way/product-guidelines/reading.md` (the parts touched: `browser-view`, `simulation`, `agent-workflow` for the guidelines, `product-foundation`), run the decision-index script into `.runs/review-whole/` and count the decisions you read whole for your report. Guideline files each whole (that includes the four browser-view files, which together are 127 000 tokens: plan your reading).
- Frozen task (binding): `.runs/task-cycles/samouczek/task-frozen.md` — whole. Plan: `.runs/task-cycles/samouczek/plan.md` — whole (39 slices; its *Foundation entries* table and *Choices*). No spec was written (route: planned slices). Do not open `cycle.md`.
- The approved project definition holds each projected entry the task carries in full: `the approved project definition in the author's private notes` (approved 2026-12-19, fingerprint ad7c9e91; find each entry by its heading, the task's line numbers are stale). The mockups the task cites are in `the mockups folder in the author's private notes: `. Both are private notes: copy nothing of their paths into the repository.
- Answers of step 4: trust boundary **yes** (`src/browser/sim/saved-game.ts`: check crafted input at that boundary), irreversible operation **yes** (the raise of the saved-game version to 23; the cycle deploys nothing).
- Which slices had a review of their own: only slice 13 (`.runs/task-cycles/samouczek/reports/review-13-report.md`, PASS) and slice 14 (`.runs/task-cycles/samouczek/reports/review-14-report.md`, PASS). **Every other slice has no review but yours: judge each as the method judges a slice, its executor's own-work check included.** The foundation step had three agents, A, B, C (reports `.runs/task-cycles/samouczek/reports/foundation-a-report.md`, `foundation-b-report.md`, `foundation-c-report.md`); slice 1's range starts at the base, so you review their entries too (decisions D-482, D-518 to D-530 and the rewritten ones, an invariant, glossary terms, the part of D-499). Check each against the task's *Decisions in play*, the projected entries in the definition, and the rows of *Settlements to record*.
- Slices that took a walk over from an earlier slice (check, as `whole_change.md` says, that each walked the requirements left to it, each with a case and a verdict or a reason it stayed unchecked): slice 24 (from 17, 18, 23), slice 26 (from 16, 19), slice 37 (from 36); also slices 25, 27-35 and 38 walked their own steps.
- Minor and out-of-scope findings of the slice reviews (grade each as a finding of your own review): slice 13's Minor — the comment at `tests/sim/saved-game.test.mjs:2261` calls version 22 "the current version"; slice 13's and 14's three out-of-scope findings (read `.runs/task-cycles/samouczek/reports/review-13-report.md` and `.runs/task-cycles/samouczek/reports/review-14-report.md`).
- Executor reports (claims to verify, not evidence; each holds its own-work check, other places that state what changed, unread material, searches):
  - slice 1: `.runs/task-cycles/samouczek/reports/executor-1-report.md`
  - slice 2: `.runs/task-cycles/samouczek/reports/executor-2-report.md`
  - slice 3: `.runs/task-cycles/samouczek/reports/executor-3-report.md`
  - slice 4: `.runs/task-cycles/samouczek/reports/executor-4-report.md`
  - slice 5: `.runs/task-cycles/samouczek/reports/executor-5-report.md`
  - slice 6: `.runs/task-cycles/samouczek/reports/executor-6-report.md`
  - slice 7: `.runs/task-cycles/samouczek/reports/executor-7-report.md`
  - slice 8: `.runs/task-cycles/samouczek/reports/executor-8-report.md`
  - slice 9: `.runs/task-cycles/samouczek/reports/executor-9-report.md`
  - slice 10: `.runs/task-cycles/samouczek/reports/executor-10-report.md`
  - slice 11: `.runs/task-cycles/samouczek/reports/executor-11-report.md`
  - slice 12: `.runs/task-cycles/samouczek/reports/executor-12-report.md`
  - slice 13: `.runs/task-cycles/samouczek/reports/executor-13-report.md`
  - slice 14: `.runs/task-cycles/samouczek/reports/executor-14-report.md`
  - slice 15: `.runs/task-cycles/samouczek/reports/executor-15-report.md`
  - slice 16: `.runs/task-cycles/samouczek/reports/executor-16-report.md`
  - slice 17: `.runs/task-cycles/samouczek/reports/executor-17-report.md`
  - slice 18: `.runs/task-cycles/samouczek/reports/executor-18-report.md`
  - slice 19: `.runs/task-cycles/samouczek/reports/executor-19-report.md`
  - slice 20: `.runs/task-cycles/samouczek/reports/executor-20-report.md`
  - slice 21: `.runs/task-cycles/samouczek/reports/executor-21-report.md`
  - slice 22: `.runs/task-cycles/samouczek/reports/executor-22-report.md`
  - slice 23: `.runs/task-cycles/samouczek/reports/executor-23-report.md`
  - slice 24: `.runs/task-cycles/samouczek/reports/executor-24-report.md`
  - slice 25: `.runs/task-cycles/samouczek/reports/executor-25-report.md`
  - slice 26: `.runs/task-cycles/samouczek/reports/executor-26-report.md`
  - slice 27: `.runs/task-cycles/samouczek/reports/executor-27-report.md`
  - slice 28: `.runs/task-cycles/samouczek/reports/executor-28-report.md`
  - slice 29: `.runs/task-cycles/samouczek/reports/executor-29-report.md`
  - slice 30: `.runs/task-cycles/samouczek/reports/executor-30-report.md`
  - slice 31: `.runs/task-cycles/samouczek/reports/executor-31-report.md`
  - slice 32: `.runs/task-cycles/samouczek/reports/executor-32-report.md`
  - slice 33: `.runs/task-cycles/samouczek/reports/executor-33-report.md`
  - slice 34: `.runs/task-cycles/samouczek/reports/executor-34-report.md`
  - slice 35: `.runs/task-cycles/samouczek/reports/executor-35-report.md`
  - slice 36: `.runs/task-cycles/samouczek/reports/executor-36-report.md`
  - slice 37: `.runs/task-cycles/samouczek/reports/executor-37-report.md`
  - slice 38: `.runs/task-cycles/samouczek/reports/executor-38-report.md`
  - slice 39: `.runs/task-cycles/samouczek/reports/executor-39-report.md`

- Reports of the agents that repaired after the orchestrator sent them back are appended to the same executor reports (slices 4, 15, 16, 18, 21, 22, 26, 29, 34).
- **Gaps and carried concerns the orchestrator wants you to judge** (it has not judged them): (1) the foundation step's D-482 was written whole, with no sentence moved to the new decisions, and D-517 (task 5's sentence on hints during editing) was withdrawn into D-525 and D-482; (2) executors repeatedly did not read the styleguide whole and did not compare looks with the mockups (compare the screens' steps and windows with the mockups yourself by reading the CSS and the executors' lists of differences, and judge each difference against the task's column "Zmiana wobec makiety" and acceptance criterion 1; screenshots are in the product's screenshots repository, linked in the reports); (3) the phone placement of the step frame (slice 18 repairs b4702131 and e61fe235: the frame never lies on a zone to keep clear; for an element too tall the element may leave the window, never covered) against the acceptance criteria on overlaps; at the chill step the page scrolls the header out of the window (slice 31 report); at 1280 x 720 step 5 leaves the top of the program above the window (slice 30); (4) D-334 read as "no game minute has passed" at the first minute (slice 29); (5) a reload before „Pokaż mi ekran” (slice 22 repair 3d55201c) treats a paused-at-first-minute run with unshown steps as the first run; (6) the kitchen-sink page shows one step or window at a time, with no sample of the window's `note` prop (slices 20, 26) against D-45 "each state"; (7) `guidelines/coding-simulation-module.md` got three rows by hand in slice 15, without the dialogue of the guidelines skill, and `guidelines/coding-browser-module.md` got no rows for the new files; (8) repeats: `ConditionMark` in `tutorial-bracket.tsx` and `condition-field.tsx`; the dead props `underNow` (`now-rows.tsx`) and `underCells` (`body-row-cells.tsx`); (9) a bare `window` literal was replaced by `WINDOW_KIND` after the token-values invariant failed (slice 29), a check slices 21–23 did not run; (10) `tests/view/kitchen-sink.test.mjs`, `tests/view/maps-phone-bar.test.mjs`, `tests/view/program-head.test.mjs` named in the plan's *Checks* do not exist; (11) the guideline margin under 127 000 tokens is 13; (12) the animation layer scans marks only when its observed element changes (slice 38 report); (13) the effect of the raise of the saved-game version, which the human accepted (Q11).
- No agent of the cycle runs the full gate (`npm test` with no file): its run is the orchestrator's or CI's. You may run focused checks (`npm test -- <one file>`, `python -B .the-way/elements/common/foundation_check.py`) and **must run the check of the product's instruction files yourself** (`python -B .the-way/instruction-files/check_instructions.py` from the root; see `.the-way/installation/README.md`; a warning is an Important finding, within scope).
- For the structure of the code the change leaves: run `python -B .the-way/task-cycle/change_file_sizes.py 31b454d725190b758055dc05fa42faeade186e1d ac6e8fcd` and the test named by the rule `### Size of a function and a file` of `guidelines/coding.md` (`tests/quality/test_function_and_file_size.py`) in a worktree of the base and one of the head, both under `.runs/review-whole/`, as `whole_change.md` says.

## Working copies (copied word for word from the cycle's skill)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason.

Your directory for working copies: `.runs/review-whole/`. Before you return remove your copies (`git worktree remove --force`, then `git worktree prune`), by the path written out in full, never through a shell variable, and state in the report where each stood and that it was removed.

## Report
`.runs/task-cycles/samouczek/reports/review-whole-report.md` inside the worktree (never under `the ignored `.runs/` directory of the main checkout `); first line `PASS <sha>` or `FAIL <sha>`; graded findings, each blocking finding with the slice it comes from (number and commit) or "spans slices <n>" or "from none"; every Minor finding with its place and whether it lies outside the task; the checks you ran with command and exit code; the count of decisions read whole; **Unread material**; **Searches not found or unclear**; working copies. Return the first line, a one-line check result and the report path.
