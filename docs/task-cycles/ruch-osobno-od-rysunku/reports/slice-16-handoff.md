# Handoff — slice 16

You are dispatched by the task cycle of the-way; the user delegated intermediate choices to the orchestrator.

- Worktree (work only here): . — branch task/ruch-osobno-od-rysunku. Your slice's base: 5748b0db. Merge commits of task/strona-przegladu-rysunkow on the branch are another task's work.
- Method: .the-way/task-cycle/change/SKILL.md, read whole; your variant: "a slice, or the retry of a slice" (it names task-cycle/change/slice.md).
- Below is your section of the plan, word for word, with today's ranges of the decisions. Read what its *Read* names. Task, spec and plan are in .runs/task-cycles/ruch-osobno-od-rysunku/ (task.md, spec.md, plan.md); do not read cycle.md or other files there beyond those named.
- Where the root AGENTS.md asks for the styleguide whole, your *Read* names the part meant; a guideline file not named there is not needed.
- Report path: .runs/task-cycles/ruch-osobno-od-rysunku/reports/slice-16-report.md
- The merge of origin/main is part of your slice and is its own commit, before your change. Do not push.
- Your walk runs the product as .the-way/task-cycle/change/walkthrough.md gives. Check free memory right before each browser (at least 6 GB free, else wait and check each minute); one browser at a time, closed at once; other sessions on this machine use browsers too. Node tests at most 3 processes. the three.js trial copy beside the repository is read only.
- Screenshots for the pull request: replace the six of slice 13 that show the old mage, in the same place the play skill and ui_check.md settle; give their links in your report.
- Stage files by explicit paths, never `git add -A`; temporary files only under your directory.
- Your directory for working copies: .runs/executor-16/
- Memory on this machine is scarce: Node tests at most 3 processes at once (--test-concurrency=3), never the full gate (CI runs it); a command killed for lack of memory is not a test failure, rerun it later; a browser only where your Goal asks, one at a time, with at least 6 GB free, closed at once.

### Slice 16 — the own mage of main moves by the description

- **Goal:** `origin/main` now holds task 4's own mage (merge 6bf92893): its sheets of standing, running, bending and dying are joined by `scripts/mage-sprites.mjs` from the parts of `assets/sprite-sources/mage/` (parts.json, frames.json, layers body, start, kaftan), and the pack's mage is gone. This branch merges second, so it moves the new mage. First merge `origin/main` with an ordinary merge and resolve the conflicts (both skill copies, README.md, foundations/decisions.md, src/browser/view/scene-picture.ts, tests/craftsman-sprites.test.mjs, tests/view/icons.test.mjs), keeping what both sides settle; commit the merge alone. Then: the mage's figure in `src/browser/sim/data/figures.ts` draws the new mage's parts, from a picture of parts in `assets/sprites/` that the repository's own script makes from the materials (the starting clothes over the body, as the sheets are joined; never edited by hand), in the parts' names this description already uses; `mage-bodies.png` and `mage-arms.png`, their rows in README and in the icons test, and every sentence that names them as the mage's go away. The drawing of the game stays what main draws: the game takes standing, running, bending and dying from main's sheets, and no pixel of the game differs from `origin/main`. The trial movement on the drawings page runs on the new mage as on the craftsman, with the held thing in the hand. The craftsman stays as it is (task 5 has not merged). A foundation entry that now says something untrue of the mage is updated in the same commit.
- **Change:** what the merge's conflicts hold · `src/browser/sim/data/figures.ts` · `scripts/mage-sprites.mjs` · `assets/sprites/` (the mage's parts picture; `mage-bodies.png`, `mage-arms.png` removed) · `tests/mage-sprites.test.mjs` · `tests/view/scene-figure.test.mjs` · other tests and docs that name the removed pictures · `foundations/decisions.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-node-script.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `.claude/skills/loop2-scene-art/SKILL.md` · `.claude/skills/loop2-play/SKILL.md` · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md` · `.runs/task-cycles/ruch-osobno-od-rysunku/reports/slice-9-report.md` (how the pixels of the game were compared) · `.runs/task-cycles/ruch-osobno-od-rysunku/reports/slice-13-report.md` (how the trial was looked at and measured)
- **Model:** strongest
- **Risk:** trust boundary: a new picture of `assets/sprites/` and a script that writes it
- **Checks:** `npm run build` · `npm run typecheck` · `npm run drawings -- --build-only` · `npm test -- tests/mage-sprites.test.mjs` · `npm test -- tests/craftsman-sprites.test.mjs` · `npm test -- tests/view/scene-figure.test.mjs` · `npm test -- tests/view/icons.test.mjs` · `npm test -- tests/view/drawings-page.test.mjs` · the other view tests of the scene and the drawings page, in one run of `node --test --test-concurrency=3` · `npm test -- tests/invariants/test_sprite_file_content.py` · `npm test -- tests/invariants/test_application_build_drawings.py` · `python -B .the-way/elements/common/foundation_check.py` · the comparison of the game's pixels against `origin/main`, as slice 9 did · the look at the trial on the page for the new mage, both sizes, both directions, normal and reduced motion, with new screenshots
- **Depends on:** Slice 15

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
