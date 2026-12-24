# Handoff - executor of slice 7

The user who requested this cycle delegated intermediate choices to the orchestrator. Do not ask the human and do not seek approval.

- Worktree (work from its root): `the worktree`, branch `task/walka-cios-po-ciosie`.
- Your method: `.the-way/task-cycle/change/SKILL.md`, the variant "a slice, or the retry of a slice". Commit by path, message in English. Boundary: your slice; no review, no next slice.
- Report path: `docs/task-cycles/walka-cios-po-ciosie/reports/executor-7-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as a file, with the sections "Unread material" and "Searches not found or unclear" and each check with its command and exit code.
- Your directory for working copies: `.runs/executor-7/`.
- `cycle.md` and the other files of the record directory are not yours to read, save what this handoff names.
- The frozen task is `docs/task-cycles/walka-cios-po-ciosie/task.md` and the reviewed spec `spec.md` beside it; your section names the passages, copied below. The ranges of code in your section were taken before later commits: find the place by its heading or identifier where a range has moved.
- Memory of this computer is nearly full. Before any test or build at least 5 GB must be free; tests at most 2 processes at once (`--test-concurrency=2`). `npm run build` and `npm run typecheck` run in the background outside the shared queue, when at least 5 GB is free; this holds over the words of your section that send them through the queue. `tests/quality`, `npm ci`, stryker and larger batches of tests go through the queue: `python the shared queue script of the main checkout -- <command>`, which runs three commands at once in the order they arrived. Never the full gate `npm test` without a file. A browser: one at a time, headless, only with at least 6 GB free. Other worktrees are read-only.
- A wait for the queue is not the run of the check: the run starts when the queue prints `heavy: start`, and the limit of 30 minutes counts from there.
- Where you write into `src/browser/sim/`, run `python the shared queue script of the main checkout -- npm test -- tests/invariants/test_simulation_isolation.py` too: a name of a host global there, even as a type parameter, fails it.

## Your section of the plan, word for word

### Slice 7 — a play says that the hand holds the thing the action is done with

- **Goal:** A row of a play in `src/browser/sim/data/movements.ts` may say that a hand is filled by **the thing the action is done with**, and `src/browser/view/scene-movement.ts` finds that thing by the item's identifier among the held things (Foundation entries, row 3). A new weapon then needs its picture and nothing in the plays. Where the thing has no picture the hand is empty and the movement still plays. The states that are no action, `hitTaken` and `hitHeldOff` today, get a third: readiness. No play uses either yet, so nothing in the game changes; Slice 8 writes the plays. If the merge of `main` already brought the row fields of task 7, the new field stands beside them.
- **Change:** `src/browser/sim/data/movements.ts` · `src/browser/view/scene-movement.ts` · `tests/view/scene-movement.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/coding-content-data.md` · `docs/task-cycles/walka-cios-po-ciosie/spec.md:119-129` choice 5 · `.claude/skills/loop2-scene-art/SKILL.md:196-246` Movements · `foundations/decisions.md:14434-14451` D-710 · `foundations/decisions.md:14453-14470` D-711 · Foundation entries, row 3 · `src/browser/view/scene-actions.ts` · `src/browser/view/scene-figure.ts` · `src/browser/view/scene-pictures.ts`
- **Model:** same — the orchestrator of this cycle works on Sonnet, so a class below it would be Haiku, too weak for these slices and their reading
- **Risk:** none
- **Checks:** first failing cases in `tests/view/scene-movement.test.mjs` with invented plays: the hand holds the thing of the target, a thing with no picture leaves the hand empty, and the listing of played movements holds one entry for each thing that can fill it; `python the shared queue script of the main checkout -- npm run typecheck`; `python the shared queue script of the main checkout -- npm run build`; `node --test --test-concurrency=2 tests/view/scene-movement.test.mjs tests/view/scene-described-movement.test.mjs tests/view/scene-pictures.test.mjs`; `python the shared queue script of the main checkout -- npm test -- tests/quality/test_function_and_file_size.py`; `python -B .the-way/elements/common/foundation_check.py`. **Limits, for every command here:** before any test or build at least 5 GB of memory is free; tests run at most 2 processes at once; `tests/quality`, typecheck, build and `npm ci` always run in the background through the shared queue `python the shared queue script of the main checkout -- <command>`; the full gate, `npm test` with no file, is not run, since CI on the request is the gate; a browser runs one at a time, headless, only with at least 6 GB free, and a check left out for memory is reported as left out.
- **Depends on:** Slice 6 · Foundation entries, row 3

## Current ranges of the foundation entries (these hold over the plan's)

- D-710: `foundations/decisions.md:14417-14435`
- D-711: `foundations/decisions.md:14436-14454`

## Entries written for the plan's Foundation entries rows

- Foundation entries, row 3: D-832 (new) in `foundations/decisions.md`, read whole by its heading

## Passages of the task and the spec, word for word

### spec.md:119-129

### 5. What the character holds, and the fight's data

- Movements of a fight stand in a file of their own, joined to `MOVEMENTS` and `PLAYS` by one line each. The states get a third kind beside `hitTaken` and `hitHeldOff`: readiness.
- A row of a play may say that a hand is filled by **the thing the action is done with**. „Uderz” and „Ucisk” say so, and the things themselves are found by the item's identifier among the held things. A new weapon needs its picture and nothing in the plays.
- Each of the five weapons has a straight and a slanted picture with its grip. The order of hand, thing and head is set by the movement, so that the face stays free.
- A weapon that breaks falls apart into the two halves of its own picture at the end of the strike; the hand is empty until the turn ends. No second drawing is needed, and the break is part of the character's step.
- „Ucisk” has its own movement of the hands, which plays also with no picture of the thing. Until task 8 brings the pictures and „Załóż”, the hand is empty in „Ucisk”, and through an „Załóż” the character stands, as with no action, and not in readiness. „Załóż” takes the movement of task 8 with empty hands.

Rejected: *a row for each weapon in the play of „Uderz”*, the form the data have today: every weapon would be written in two places and the second forgotten.

The test of the fight reads from the data which actions a fight has (`combat` and `alsoInCombat`) and which use a thing (`strikes` and `heals`). The whole-game test beside it goes over every action and holds a temporary list, each entry with the task that owes it; an entry whose picture exists fails the test, so the list empties itself.

## From the review of the weapons

The review of slice 6 found: the spear held straight shows only about half its length, so held level it looks like a dart; the mage's hanging spear and club end 1 px below his boots. Mind this where you choose which drawing and which hand position a blow uses.

## Since the merge of `main` (the gathering task): where your section no longer fits the code

- **Slice 7:** the row fields of task 7 are in; the new field stands beside `walksAcross`. The skill's section "Movements" begins at line 198 and runs to 300.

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

