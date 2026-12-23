# Handoff — slice 17

You are dispatched by the task cycle of the-way; the user delegated intermediate choices to the orchestrator.

- Worktree (work only here): . — branch task/ruch-osobno-od-rysunku. Your slice's base: a78a7668. Merge commits of task/strona-przegladu-rysunkow on the branch are another task's work.
- Method: .the-way/task-cycle/change/SKILL.md, read whole; your variant: "a slice, or the retry of a slice" (it names task-cycle/change/slice.md).
- Below is your section of the plan, word for word, with today's ranges of the decisions. Read what its *Read* names. Task, spec and plan are in .runs/task-cycles/ruch-osobno-od-rysunku/ (task.md, spec.md, plan.md); do not read cycle.md or other files there beyond those named.
- Where the root AGENTS.md asks for the styleguide whole, your *Read* names the part meant; a guideline file not named there is not needed.
- Report path: .runs/task-cycles/ruch-osobno-od-rysunku/reports/slice-17-report.md
- The merge of origin/main is part of your slice and is its own commit, before your change. Do not push. Another agent reviews commit a78a7668 at the same time, reading only.
- Check free memory right before each browser (at least 6 GB free, else wait and check each minute); one browser at a time, closed at once. Node tests at most 3 processes. the three.js trial copy beside the repository is read only.
- Screenshots: replace those in the screenshots repository that show the old craftsman, as the play skill and ui_check.md settle; give all six links in your report.
- Stage files by explicit paths, never `git add -A`; temporary files only under your directory.
- Your directory for working copies: .runs/executor-17/
- Memory on this machine is scarce: Node tests at most 3 processes at once (--test-concurrency=3), never the full gate (CI runs it); a command killed for lack of memory is not a test failure, rerun it later; a browser only where your Goal asks, one at a time, with at least 6 GB free, closed at once.

### Slice 17 — the own craftsman of main moves by the description

- **Goal:** `origin/main` (merge 72ebd332) holds task 5's own craftsman, fox and bear: the craftsman's sheets are joined by `scripts/craftsman-sprites.mjs` from the parts of `assets/sprite-sources/craftsman/` (parts.json, frames.json, layers), as the mage's are, and the pack's craftsman is gone. First merge `origin/main` with an ordinary merge, resolve the conflicts keeping what both sides settle, repair what breaks without a conflict marker (the figure of an animal measured anew where main changed its sheets), and commit the merge alone. Then move the new craftsman by the description exactly as slice 16 moved the mage: a picture of parts in `assets/sprites/` written by the repository's script, the craftsman's figure in `src/browser/sim/data/figures.ts` drawing those parts, `craftsman-bodies.png` and `craftsman-arms.png` and every sentence naming them as the craftsman's gone. The game draws what `origin/main` draws: no pixel differs. The trial on the drawings page runs on the new craftsman and on the mage, with the thing in hand. A foundation entry that the change makes untrue is updated in the same commit (D-271, D-710, D-711 and others that name the craftsman).
- **Change:** what the merge's conflicts hold · `src/browser/sim/data/figures.ts` · `scripts/craftsman-sprites.mjs` (and a shared module with `scripts/mage-sprites.mjs`, where that keeps one copy of the joining) · `assets/sprites/` · tests and docs that name the removed pictures · `src/browser/drawings/trial-movement.ts` if the look calls for it · `foundations/decisions.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-node-script.md` · `guidelines/testing.md` · `.claude/skills/loop2-scene-art/SKILL.md` · `.claude/skills/loop2-play/SKILL.md` · `.runs/task-cycles/ruch-osobno-od-rysunku/reports/slice-16-report.md` (the same work for the mage, and how pixels and the look were checked)
- **Model:** strongest
- **Risk:** trust boundary: a new picture of `assets/sprites/` and a script that writes it
- **Checks:** `npm run build` · `npm run typecheck` · `npm run drawings -- --build-only` · `npm test -- tests/craftsman-sprites.test.mjs` · `npm test -- tests/mage-sprites.test.mjs` · all view tests of the scene and the drawings page with `icons`, in one run of `node --test --test-concurrency=3` · the invariant tests `test_sprite_file_content.py` and `test_application_build_drawings.py` · the size test `tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py` · the comparison of the game's pixels against `origin/main` · the look at the trial for both characters, both sizes and directions, normal and reduced motion, with new screenshots
- **Depends on:** Slice 16

## Working copies (word for word from the cycle's rules)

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
