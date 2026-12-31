# Handoff: reviewer of Slice 41 (role `review-slice-41`)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, task base commit `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6`
- Method of the stage: `.the-way/task-cycle/review/SKILL.md`
- What you review: Slice 41 of the plan, the range `eccc63399..e27c3d2af`; you made none of it. Read-only: you change no file of the branch
- Answers of the cycle's two questions: the change touches a trust boundary (here `assets/sprites/**`, which take in data from saved documents) — check crafted input there; the task holds an irreversible operation (the carrying of saved games) that the change must only prepare, never perform
- The author's report: `.runs/task-cycles/walka-z-zapowiedzia/reports/executor-41-report.md`
- Frozen task: `.runs/task-cycles/walka-z-zapowiedzia/task.md`; plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` (read the passages below and what the section's Read names). Spec: none
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/review-slice-41-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); if your harness refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/review-slice-41/`
- `cycle.md` and the other files of the record directory beyond those named here are not yours to read.
- The full gate is not run; run only tests named by their file, under the limits below.

## Current ranges of the foundation entries your Read names (they hold over the ranges in the section)

- loop2-container-sprites: `foundations/invariants.md:1268-1277`

## Given by the requester

- New decisions of the reactions take numbers from D-1260 to D-1279 (the earlier ones are D-1240 to D-1245).
- Saved-game version: this task takes 46 (the descriptions of the task say 47: that is out of date). Variables in functions take 45; the bigger backpack raises no version; main holds 44 now. They also touch `src/browser/sim/types.ts` and `src/browser/sim/program-check.ts`, and a session adds a map: keep changes in shared files narrow.
- The maps are tuned once, at the end, by a measurement on GitHub.
- Before any test or build at least 5 GB of memory must be free; tests in 2 processes; wait for a result by a loop, not a fixed sleep. `tests/quality`, `npm ci` and larger batches of tests run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. A deliberate breaking of code is run only with the test that should detect it. Never run the full gate locally (CI on the request is it). One browser at a time, with at least 6 GB free, headless.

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

## Your section of the plan, word for word

### Slice 41 — the signs of a dodge and of a counterattack are drawn

- **Goal:** `assets/sprites/fight-signs.png` gains two cells at its end, a green hop for the dodge and an orange blow thrown back for the counterattack, from the patterns `HOP` and `BACKBLOW` of `makiety.py`, lines 17 to 44, in .runs/project-refinement/reakcje/ with a dark outline as the other signs have; the present cells do not change. `src/browser/sim/data/fight-effects.ts` raises the number of the frames and holds the sign of each kind of a creature's defence, keyed by the kind in the data, beside the signs of a blow; the shield leaves the signs of the scene and stays the icon of the condition alone. The two signs of a round stand side by side over the head, 2 pixels apart and centred together, above the place of the stars; the sign of the blow alone stands in the middle. No screen shows them yet: Slice 22 does, and they take the walk of Slice 25. The two cases of `tests/view/fight-effects.test.mjs` on the ice and the cut blow go on failing until Slice 17.
- **Change:** `assets/sprites/fight-signs.png` · `src/browser/sim/data/fight-effects.ts` · `tests/view/fight-effects.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `guidelines/coding-content-data.md` · `.claude/skills/loop2-scene-art/SKILL.md:40-193` The order of steps, The three checks · `.claude/skills/loop2-scene-art/SKILL.md:447-466` A spell and a sign · `tests/view/icons.test.mjs:1-60` the grids · `.runs/task-cycles/walka-z-zapowiedzia/task.md:71-71` To do, item 13 · `foundations/invariants.md:1268-1276` loop2-container-sprites · Foundation entries, row 9
- **Model:** same — the class below the orchestrator's holds too little for a slice that reads more than 100 000 tokens and then has to make its change
- **Risk:** trust boundary — `assets/sprites/**` of the part map
- **Checks:** written first, failing: the cases of the two signs in `tests/view/fight-effects.test.mjs`; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/view/fight-effects.test.mjs tests/view/scene-pictures.test.mjs tests/view/icons.test.mjs`; `python .runs/heavy/heavy.py -- python -B -m unittest discover -s tests/invariants -p "test_sprite_file_content.py"`; `python .runs/heavy/heavy.py -- python -B -m unittest discover -s tests/invariants -p "test_loop2_container_sprites.py"`; `python -B .the-way/elements/common/foundation_check.py`, whose only findings are quotes in files a later slice owns; before each build or test at least 5 GB of memory free, the result waited for by a loop
- **Depends on:** Slice 36 · Slice 15 · Foundation entries, row 9

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 11 — Unik i kontratak mają na scenie osobne znaki obok znaku ciosu; następna obrona nie dostaje znaku z automatu. — see the line of the Foundation entries row that names this row

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 9 — D-1243, the sign of the blow and the sign of the defence stand side by side over the creature, one sign for a dodge and another for a counterattack, and a later defence gets no sign by itself; the condition keeps the shield and its description says it covers both — D-1243

## Passages of the task your Read names, word for word

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:71-71`

13. Nad zwierzęciem stoją obok siebie dwa znaki: cios i, gdy ma siły się obronić, znak jego obrony: osobny na unik i osobny na kontratak. Warunek „Przeciwnik szykuje obronę” jest jeden, ma ikonę tarczy, a jego opis mówi, że obejmuje oba znaki.
