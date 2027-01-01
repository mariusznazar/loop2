# Handoff — author (behaviour of the background journey and the foundation)

You act for the human who asked for this cycle, who delegated intermediate choices to the cycle.
Never label your answers or the orchestrator's as that human's approval. Your questions go to the
orchestrator (return with status `questions`), never to a human.

- Worktree, your root for every command: `the task's worktree` (branch `task/podroz-w-tle`, base `5e4e7628a`).
- Method: `.the-way/task-cycle/change/SKILL.md` of that worktree, read whole; your variant is "the whole change as the one author", **limited to the part given below** (a second agent writes the sign beside you).
- Foundation step: `.the-way/task-cycle/skill/foundation_step.md`, read whole.
- Frozen task, read whole: `.runs/task-cycles/podroz-w-tle/task.md`.
- Directory for your working copies: `.runs/author/`.
- Report: `.runs/task-cycles/podroz-w-tle/reports/author-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Do not read `cycle.md` or other files of the record directory except those named here.

## Your part

Everything the task asks, **except the sign in the menu bar** (To do point 5 and the part of point 1–7 that only changes that link's words, colour or stickiness). Concretely yours: the journey passing on every screen beside a map run (points 1, 2), the order of settling in one reading, discoveries, the question and the animation on leaving (points 3, 4), the entry on the journey screen (point 6), saving (point 7), the `loop2-play` skill (point 8, **including** the description of the sign as point 5 of the task gives it), every test of this behaviour, and **all foundation entries** of the task: the rows of *Settlements to record* (1–6, the sentences about the sign included) and the projected entry in *Decisions in play*, with the move of the journey's time sentences out of D-21 that *Context* gives. New decisions take numbers D-1550 to D-1569.

The other agent writes: `src/browser/view/screen-address.ts`, `menu-bar.tsx`, `screen-registry.ts` as far as the journey's link needs, the stylesheets for the sticky sign, and the tests of that link. Do not change those files or the link's tests. If your change cannot do without a change in one of them, say so in your report and leave it.

## Foundation and guidelines to read

- Decisions (`foundations/decisions.md`, each by its heading; read further ones as your work shows): D-21, D-118, D-122, D-172, D-173, D-207, D-212, D-242, D-250, D-280, D-283, D-322, D-339, D-368, D-482, D-518, D-529, D-830, D-1160, D-1472, D-1473, D-1474, D-190.
- Invariants: those named by the *Verification* lines of these decisions and those of the parts you touch (`foundations/invariants.md`).
- `foundations/part_map.md` (browser-view, agent-workflow), `foundations/glossary.md` entries "journey", "chronicle".
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`, `src/browser/AGENTS.md`; another `guidelines/coding-<kind>.md` only where the kind index of `coding.md` matches your work.

## The walk and the browser

Do **not** start a browser. The walk of the task in the running game, computer and phone, is made after both parts are joined, by a later agent; name in your report what you leave to it.

## Limits on running checks (binding, from the human)

- Before any test or build: at least 5 GB free (memory and disk).
- Tests in 2 processes (`LOOP2_INVARIANT_PROCESSES=2`, and at most 2 for Node's test runner).
- Wait for a result by a loop or the tool's completion, never a fixed sleep.
- Never run the whole set of tests, nor the whole directories `tests/sim` or `tests/view`, and not the full gate: run only the test files that concern your change. The full run is CI's on the request.
- `tests/quality`, `npm ci` and larger batches of tests: always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- Deliberately breaking code to prove a test: run it only with the test that is to catch it.
- The orchestrator runs `npm ci` in this worktree now; wait until `node_modules` is complete (`.runs/npm-ci.log`).
- Sweeps or comparisons of map runs: split into parts by seeds and run them side by side.

## Public repository

The repository is public. No commit message, file or report names a path or title of a private note; the task document is "the task's note in the author's backlog".
