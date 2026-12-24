# Handoff - executor of slice 19

The user who requested this cycle delegated intermediate choices to the orchestrator. Do not ask the human and do not seek approval.

- Worktree (work from its root): `the worktree`, branch `task/walka-cios-po-ciosie`.
- Your method: `.the-way/task-cycle/change/SKILL.md`, the variant "a slice, or the retry of a slice". Commit by path, message in English. Boundary: your slice; no review, no next slice.
- Report path: `docs/task-cycles/walka-cios-po-ciosie/reports/executor-19-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as a file, with the sections "Unread material" and "Searches not found or unclear" and each check with its command and exit code.
- Your directory for working copies: `.runs/executor-19/`.
- `cycle.md` and the other files of the record directory are not yours to read, save what this handoff names.
- The frozen task is `docs/task-cycles/walka-cios-po-ciosie/task.md` and the reviewed spec `spec.md` beside it; your section names the passages, copied below. The ranges of code in your section were taken before later commits: find the place by its heading or identifier where a range has moved.
- Memory of this computer is nearly full. Before any test or build at least 5 GB must be free; tests at most 2 processes at once (`--test-concurrency=2`). `npm run build` and `npm run typecheck` run in the background outside the shared queue, when at least 5 GB is free; this holds over the words of your section that send them through the queue. `tests/quality`, `npm ci`, stryker and larger batches of tests go through the queue: `python the shared queue script of the main checkout -- <command>`, which runs three commands at once in the order they arrived. Never the full gate `npm test` without a file. A browser: one at a time, headless, only with at least 6 GB free. Other worktrees are read-only.
- A wait for the queue is not the run of the check: the run starts when the queue prints `heavy: start`, and the limit of 30 minutes counts from there.
- Where you write into `src/browser/sim/`, run `python the shared queue script of the main checkout -- npm test -- tests/invariants/test_simulation_isolation.py` too: a name of a host global there, even as a type parameter, fails it.

## Your section of the plan, word for word

### Slice 19 — the stage draws a piece of a picture and the pictures of a fight

- **Goal:** What the scene shows may hold three new kinds of thing, typed in `src/browser/view/scene-timeline.ts` and drawn by `src/browser/view/stage-things.ts`: a piece of one cell of a picture, moved and turned by quarter turns, for the two halves of a weapon that broke; the picture of a spell; and the sign of a lasting effect. All stand in the light and the warmth of the scene like everything it draws (D-315), and none is an exception to that. A spell and a sign throw no shadow. They are drawn in the order the scene gives them. Nothing puts them into the scene yet, so the game looks as before; Slice 21 does, and Slice 24 takes the walk.
- **Change:** `src/browser/view/scene-timeline.ts` · `src/browser/view/stage-things.ts` · `tests/view/scene-stage-figure.test.mjs` · `tests/view/scene-marks.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `docs/task-cycles/walka-cios-po-ciosie/spec.md:112-117` choice 4 · `docs/task-cycles/walka-cios-po-ciosie/spec.md:119-129` choice 5 · `src/browser/view/scene-figure.ts` · `src/browser/view/scene-sprite.ts` · `foundations/decisions.md:13747-13776` D-315 · `foundations/decisions.md:14453-14470` D-711 · and, made by earlier slices of this change, each whole: src/browser/view/scene-fight-frame.ts
- **Model:** same — the orchestrator of this cycle works on Sonnet, so a class below it would be Haiku, too weak for these slices and their reading
- **Risk:** none
- **Checks:** first failing cases in `tests/view/scene-stage-figure.test.mjs`: a piece shows its own part of the cell at its place, and in `tests/view/scene-marks.test.mjs`: a spell and a sign throw no shadow and light nothing; `python the shared queue script of the main checkout -- npm run typecheck`; `python the shared queue script of the main checkout -- npm run build`; `node --test --test-concurrency=2 tests/view/scene-stage-figure.test.mjs tests/view/scene-marks.test.mjs tests/view/scene-timeline.test.mjs tests/view/scene-stage-landscape.test.mjs`; `python the shared queue script of the main checkout -- npm test -- tests/quality/test_function_and_file_size.py`; `python -B .the-way/elements/common/foundation_check.py`. **Limits, for every command here:** before any test or build at least 5 GB of memory is free; tests run at most 2 processes at once; `tests/quality`, typecheck, build and `npm ci` always run in the background through the shared queue `python the shared queue script of the main checkout -- <command>`; the full gate, `npm test` with no file, is not run, since CI on the request is the gate; a browser runs one at a time, headless, only with at least 6 GB free, and a check left out for memory is reported as left out.
- **Depends on:** Slice 18 · Slice 15

## Current ranges of the foundation entries (these hold over the plan's)

- D-315: `foundations/decisions.md:13761-13791`
- D-711: `foundations/decisions.md:14436-14454`

## Passages of the task and the spec, word for word

### spec.md:112-117

### 4. Threat, stills and flashes

- The threat is a movement of its own for each creature, swaying with the head down and bared teeth, and a readiness of the character. It is the same before blows, in passed-over turns and where the map is solved first.
- Under reduced motion a turn's slot is divided equally among its steps and each shows one still picture, the acting side's and the answer's still images together; the fall is a step here too. No threat stands before them, and a spell shows its picture that does not flash. The threat's own still image stands only where no turn is shown at all, since something has to stand there.
- Only spells flash. A spell has a picture that flashes and one that does not, such as sparks, a gust, a flame or rime, and the second always plays. The plan keeps a flash only where fewer than three flashes began in the 1000 ms before it, counting those already shown, also in an earlier plan or an earlier fight. A flash not kept is not shown late. No flash picture is larger than a creature's frame, 64 × 64 px.
- The held things, the pictures of the spells, the flashing ones too, and the signs stand in the light and the warmth of the scene like everything it draws (D-315); none is added to that decision's exceptions.

### spec.md:119-129

### 5. What the character holds, and the fight's data

- Movements of a fight stand in a file of their own, joined to `MOVEMENTS` and `PLAYS` by one line each. The states get a third kind beside `hitTaken` and `hitHeldOff`: readiness.
- A row of a play may say that a hand is filled by **the thing the action is done with**. „Uderz” and „Ucisk” say so, and the things themselves are found by the item's identifier among the held things. A new weapon needs its picture and nothing in the plays.
- Each of the five weapons has a straight and a slanted picture with its grip. The order of hand, thing and head is set by the movement, so that the face stays free.
- A weapon that breaks falls apart into the two halves of its own picture at the end of the strike; the hand is empty until the turn ends. No second drawing is needed, and the break is part of the character's step.
- „Ucisk” has its own movement of the hands, which plays also with no picture of the thing. Until task 8 brings the pictures and „Załóż”, the hand is empty in „Ucisk”, and through an „Załóż” the character stands, as with no action, and not in readiness. „Załóż” takes the movement of task 8 with empty hands.

Rejected: *a row for each weapon in the play of „Uderz”*, the form the data have today: every weapon would be written in two places and the second forgotten.

The test of the fight reads from the data which actions a fight has (`combat` and `alsoInCombat`) and which use a thing (`strikes` and `heals`). The whole-game test beside it goes over every action and holds a temporary list, each entry with the task that owes it; an entry whose picture exists fails the test, so the list empties itself.


## Working copies (copied from the cycle's rules)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.

