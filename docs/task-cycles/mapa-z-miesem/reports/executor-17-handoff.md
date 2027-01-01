# Handoff — executor of Slice 17

Stage: `make-change`, method `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice".

- Slice base: c59f9109f4ad1da74f836a880b5fd43ab6cf42a9.
- Report path: `.runs/task-cycles/mapa-z-miesem/reports/executor-17-report.md`
- Your directory for working copies: `.runs/executor-17/`
- Your Change alters what a user sees: walk through it, or the part your Goal leaves to no later slice, as `.the-way/task-cycle/change/walkthrough.md` gives.

## Your section of the plan, word for word (`.runs/task-cycles/mapa-z-miesem/plan.md`)

### Slice 17 — the whole change is walked

- **Goal:** The agent walks the running game in both layouts, at a computer's window and at a phone's, from its own cases drawn from the task, on a game composed as the skill of playing gives and on one saved before the change, and covers what no slice before could show whole: the editor of rules with „Idź — podopieczni”, „Sytość podopiecznych” and „Nakarm — mięso”, on both maps; the reasons „nie ma tu podopiecznych”, „już przy podopiecznych”, „tego tu nie jedzą” and „brakuje 1 × mięso”; a cook on „Las — wykrot” from the entrance through a wolf, „Opraw” and the feeding to the end, with the chronicle „Rysica zjadła mięso”, „Rysiątko jest głodne”; the reward on the page before the solving and „Poznano przepis: gulasz.” after it; the cooking of the stew on a map with mushrooms and at the camp; the row under health in a fight; the warning for a mage and the sending in spite of it; „Las — rozstaje” with the words and the drawing it had; the three icons in the sizes the game shows them. A fault it finds goes back to the orchestrator with the slice that owns it. It publishes the screenshots for the description of the request where the skill of playing says, and its report gives their links and what each shows; the lynxes, the layout and the three icons are among them. It makes no file of the product: To do, 1 to 9.
- **Change:** none
- **Read:** `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `.claude/skills/loop2-play/SKILL.md` · `.the-way/task-cycle/change/ui_check.md` · `.runs/task-cycles/mapa-z-miesem/task.md:16-61` Need, To do, Acceptance criteria · `foundations/decisions.md:7007-7022` D-1090 · `foundations/decisions.md:7952-7967` D-1091 · `foundations/decisions.md:10262-10289` D-380 · `foundations/decisions.md:14881-14916` D-344 · `foundations/decisions.md:13172-13193` D-327 · `foundations/part_map.md:3-35` browser-view
- **Model:** same — the walk crosses every screen the change touches
- **Risk:** none
- **Checks:** before each build or test at least 5 GB of memory free, the tests in 2 processes; `npm test -- tests/sim/fed-program-kept.test.mjs`; `npm test -- tests/sim/uprooted-map.test.mjs`; one headless browser at a time with at least 6 GB of memory free, closed at the end
- **Depends on:** Slices 6, 8, 9, 14 and 16

## What earlier slices left for the walk

- HEAD c59f9109f; the saved game is version 51, and `main` (version 50, with the journey and „Idź — obóz”) is merged in. A game saved before the change is one of version 50.
- `reports/executor-5-report.md` has screenshots of „Las — wykrot” from before the log and the words changed: take new ones. `reports/executor-7-report.md` names places that then still showed the wanderers' name and icon on the lynx map (the tile table, the drawing of the map during a run): look at them. Labels longer than before („Idź — podopieczni”, „Sytość podopiecznych”, „Najedzone rysie”) must wrap without cutting in the phone layout.
- The merge report `reports/merge-1-report.md` says what `main` added.

## Current ranges of the foundation entries

The foundation step (commit 2b1479352) moved the lines of `foundations/decisions.md`; these hold in place of the ranges above. It wrote the card's warning as the new D-1331 (row 8; D-327 is unchanged) and the stew in the explanation of health into D-1027 (row 26; D-450 is unchanged).

- foundations/decisions.md:7009-7027 D-1090
- foundations/decisions.md:7975-7993 D-1091
- foundations/decisions.md:10298-10328 D-380
- foundations/decisions.md:14950-14986 D-344
- foundations/decisions.md:13218-13240 D-327
- foundations/decisions.md:13684-13698 D-1331

## Common terms of every dispatch of this cycle

- The person who requested this cycle delegated intermediate choices to the orchestrator. Send questions back to the orchestrator; never ask the human.
- Worktree (work from its root, run nothing from the main checkout): ``. The pinned the-way is its `.the-way`. Product rules: its `AGENTS.md`.
- Base of the task: `main` 396d8ab681d781df26b809694cf650bb1ddcce36, branch `task/mapa-z-miesem`.
- Frozen task: `.runs/task-cycles/mapa-z-miesem/task.md`.
- Step 4: trust boundary yes (saved-game reading files of `simulation`, picture and icon files under `assets/`); irreversible operation no; no open design choice; no reserved choice.
- `cycle.md` and the other files of the record directory are not yours to read unless this handoff names them. Your report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Sketches of the refinement, outside the worktree, read only: `.runs/refine/mapa-z-miesem/` (`zwierzeta-do-wyboru.png` and `zwierzeta.py`: lynx drawings, variant A; `ikony-do-wyboru.png` and `ikony.py`: the icon grids).

### Working copies (word for word from the cycle's skill)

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

### Rules of this computer (from the person who started the cycle; they bind)

- Do not run the whole test set, `npm test`, or the whole directories `tests/sim` and `tests/view` on this computer. Run only the test files that concern your change. A full run is GitHub's: the orchestrator orders it.
- Before every test run and build, check that at least 5 GB of memory is free. Run tests in 2 processes.
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- Wait for a result by a loop on a condition, never by a fixed sleep.
- Split a `sweep` or any other replay of many seeds into parts and run them side by side.
- A measurement of a map goes to GitHub (`measure-progression.yml`), not to this computer.
- Break code on purpose only together with the test that must catch it.
- Do not run the full gate locally: the CI run on the request is enough.
- A browser: one at a time, headless, with at least 6 GB free.
- Other sessions work beside this one; session `loop2-przebieg-podrozy` takes save version 49. Where this change needs a new save version it takes 50, raised at the end after `main` is merged.
