# Handoff: executor of slice 17

The person who requested this cycle delegated intermediate choices to the orchestrator; no answer of the
orchestrator is that person's approval.

- Worktree (work from its root): the repository's root, branch task/piec-rzemieslnika, base of your slice 5731a271d65a7ab7c127d58a24e69de540dd3573
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"
- Frozen task: `docs/task-cycles/piec-rzemieslnika/task.md`; plan: `docs/task-cycles/piec-rzemieslnika/plan.md` (read what your section's *Read* names, not the whole of either)
- Your report: `docs/task-cycles/piec-rzemieslnika/reports/executor-17-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-17/`
- `cycle.md` and the other files of the record directory that this handoff and your section do not name are not yours to read.
- Answers of step 4: trust boundary yes (saved game state; new picture files); irreversible operation no. No spec.

## Your section of the plan (copied word for word from `plan.md`)

### Slice 17 — the sword in the hand of both characters

- **Goal:** Names used in every slice: the furnace, „piec”, is `furnace`, its data `FURNACE`; „miecz” is the item `sword`; the skill „Praca przy piecu” is `furnaceWork`; the actions are „Idź — piec” `walkToFurnace`, „Rozpal — piec” `lightFurnace`, „Dołóż do pieca” `feedFurnace`, „Rozdmuchaj — piec” `rekindleFurnace` and „Przekuj” `reforge`; the conditions „Czas palenia pieca” `furnaceLeftBelow` and „Piec tutaj” `awayFromFurnace`; the map „Zbocze — stary piec” is `slopeFurnace`. The sword of the main hand is drawn as `assets/sprites/held-sword.png`, two frames of 20 × 20, straight and slanted, made from the drawing the human chose, sword A, the narrow one: `.runs/project-refinement/piec/miecz-a.png` (5 × 18) in the main checkout, read there and never changed or deleted; `items.py` beside it shows how it was made. The human's condition: the sword is held in the hand by the hilt, in every movement with a grip and an angle of its own, and must not look as if it hung in front of the figure. So the grip pixel lies on the hilt in both frames, and each movement and each ready frame of both archetypes in which a shared pose lets the blade cross the face, reach the ground or part from the hand gets a pose of the sword's own, as the pickaxe has. `README.md` names the origin of the picture, once for this file, among the own drawings. First failing test: a character with a sword in the main hand holds its thing standing, and its hand lies on the hilt in every movement that shows the weapon. Look at both characters standing, walking and striking at 1× and enlarged on the drawings page, and on the scene of a present map in a composed state whose gear holds a sword, in the computer and the phone layout; judge each frame, not the numbers. Tests left failing: `tests/view/drawings-list.test.mjs`, `tests/view/drawings-page.test.mjs`, `tests/view/scene-pictures.test.mjs`, `tests/view/standing-figure.test.mjs`, `tests/view/icons.test.mjs` until slice 19. One headless browser at a time, with at least 6 GB of memory free. Left failing by slice 7 until this slice: two tests of `tests/view/fight-coverage.test.mjs`, `sword has no picture in THINGS`.
- **Change:** `assets/sprites/held-sword.png` · `src/browser/sim/data/held-things.ts` · `src/browser/sim/data/ready-hands.ts` · `src/browser/sim/data/movements-fight.ts` · `src/browser/sim/data/movements-gathering.ts` · `src/browser/sim/data/movements-doings.ts` · `README.md` · `tests/view/held-things.test.mjs` · `tests/view/weapon-hand.test.mjs` · `tests/ready-hands.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-content-data.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-35` browser-view · `docs/task-cycles/piec-rzemieslnika/task.md:39-39` To do, item 8 · `docs/task-cycles/piec-rzemieslnika/task.md:54-60` Questions to settle, the drawings · `foundations/decisions.md:14439-14456` D-540 · `foundations/invariants.md:1248-1256` sprite-file-content · `README.md:31-34` First run · `.claude/skills/loop2-scene-art/SKILL.md:109-192` The three checks · `.claude/skills/loop2-scene-art/SKILL.md:235-355` Movements, A thing in a hand, The weapon hand of a movement · `.claude/skills/loop2-scene-art/SKILL.md:425-437` A weapon · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · Foundation entries, row 29
- **Model:** strongest — a drawing judged by eye in every movement of two figures
- **Risk:** trust boundary — `assets/sprites/**`
- **Checks:** `npm test -- tests/view/held-things.test.mjs` · `npm test -- tests/view/weapon-hand.test.mjs` · `npm test -- tests/ready-hands.test.mjs` · `python -B -m unittest tests.invariants.test_sprite_file_content` · `npm run drawings` · `npm test -- tests/view/fight-coverage.test.mjs`
- **Depends on:** Slice 16 · Foundation entries, row 29

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 29 — D-540 — the sword in the hand on the scene — D-540

## Current ranges of the foundation entries (they hold over the ranges above)

- D-540: `foundations/decisions.md:14459-14479`
- invariant sprite-file-content: `foundations/invariants.md:1248-1257`

## Running things on this computer

Memory is short. Before any tests or build check that at least 5 GB is free; run tests in 6 processes where at least 10 GB is free, else in 2. `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>` (`--free 10` for 6 processes). Wait for a result by a loop, not by a fixed sleep. Never run the full gate (`npm test` with no file named) locally. One browser at a time, headless, with at least 6 GB free.

Where your section leaves the walk through the running product to slice 27, make no walk. Where your slice changes what a user sees and leaves no part of that walk to a later slice, make it as `.the-way/task-cycle/change/walkthrough.md` gives.

## Working copies (copied word for word)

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
