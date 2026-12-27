# Handoff — reviewer of slice 17

The person who requested this task cycle has delegated intermediate choices to the orchestrator. You never ask a human; your questions come back to the orchestrator in your answer.

- **Worktree (your working root):** `the worktree's root`, branch `task/wydobycie-rzemieslnika`. `npm ci` has been run there.
- **Method:** `.the-way/task-cycle/review/SKILL.md`; you review a slice you did not make.
- **Stage and boundary:** review the range 458c0c3f..811d82d9 (slice 17 of the plan); read-only, no commit.
- **Task and spec** (read only the passages your section names): `.runs/task-cycles/wydobycie-rzemieslnika/task.md`, `.runs/task-cycles/wydobycie-rzemieslnika/spec.md`; the plan is `.runs/task-cycles/wydobycie-rzemieslnika/plan.md`.
- **Two questions at start:** trust boundary yes for the saved game and the asset folders (your section's *Risk* says whether it is yours); irreversible operation no.
- **Decision numbers** D-959 to D-969 are still free for this task.
- **Directory for working copies:** `.runs/review-slice-17/`.
- **Report path:** `.runs/task-cycles/wydobycie-rzemieslnika/reports/review-slice-17-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it as a file.
- **Every new `tests/sim/*.test.mjs` file** goes into the list `tap.testFiles` of `stryker.config.json` in the same slice, which then holds that file beyond its *Change*; do not turn the list into a pattern.
- **node_modules:** do not install them in a working copy that you later remove (the human's rule: nobody deletes node_modules); where a base run needs such a copy, leave the copy and name it as left.

## What you get beside the slice

- The executor's report: `.runs/task-cycles/wydobycie-rzemieslnika/reports/executor-17-report.md`.
- The risk the slice carries: a trust boundary, assets/sprites/** (a new picture file); check crafted input at it.

## The slice's section of the plan, word for word

### Slice 17 — the pickaxe in the hand, and the movements of chipping, splitting and sharpening

- **Goal:** The character holds the pickaxe of the main hand all the time, as a weapon, though it is none. The drawing that stands in until the human chooses is `assets/sprites/held-pickaxe.png`, two frames of 20 × 20, straight and slanted: the hatchet of `held-hatchet.png` (10 × 17) with a second blade drawn, set into both frames, pixels only in the PNG. The table of things the hand holds between the blows gets it, with the pixel of the grip in each frame, and `README.md` names its origin. A second drawing waits as `held-pickaxe/B`; slice 23 shows it on the drawings page. First failing test: a craftsman with a pickaxe in the main hand holds its thing while he stands. It is looked at on the drawings page in both characters’ hands. „Odłup” and „Rozłup” play the movement of the work with a hammer, with the pickaxe in the hand in place of the hammer and the figure turned to the prop as at a gathering. „Naostrz — kilof” plays today’s sharpening with the pickaxe in place of the hatchet, through the things a target of a play can name, as „Opatrz” names the poultice; the whetstone in the other hand stays, by a stone and by a whetstone alike. No new picture and no new timing. Next failing test: each action outside a fight has a movement, the two new ones included. The scene plays „Odłup” and „Rozłup” at the prop from slice 18 on, and slice 20, the first with a map that lays ore, walks them (task, Pictures). The product shows the pickaxe in the hand and its sharpening from this slice on, so their walk is made here: a craftsman with a pickaxe in the main hand on the scene of a map, standing, walking and sharpening, in both layouts, one headless browser at a time with at least 6 GB of memory free. From slice 8: `tests/view/action-coverage.test.mjs` fails since the actions were declared and passes once they have movements.
- **Change:** `assets/sprites/held-pickaxe.png` · `src/browser/sim/data/held-things.ts` · `tests/view/weapon-hand.test.mjs` · `tests/view/held-things.test.mjs` · `README.md` · `src/browser/sim/data/movements-doings.ts` · `src/browser/sim/data/movements.ts` · `src/browser/sim/data/things-doings.ts` · `tests/view/doing-movements.test.mjs` · `tests/view/gathering-movements.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-35` browser-view · `guidelines/testing.md` · `.claude/skills/loop2-scene-art/SKILL.md:109-192` The three checks · `.claude/skills/loop2-scene-art/SKILL.md:235-353` Movements, A thing in a hand, The weapon hand of a movement · `foundations/decisions.md:14668-14685` D-540 · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:121-121` Pictures, Kilof w ręce · `src/browser/sim/data/things-doings.ts:115-140` the hatchet in the hand · `.claude/skills/loop2-play/SKILL.md:31-256` Start the game, Operate the game with Playwright CLI, Check the phone layout · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `foundations/decisions.md:14858-14881` D-720 · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:122-123` Pictures, the movements · Foundation entries, row 31
- **Model:** same — a drawing judged by eye
- **Risk:** trust boundary — `assets/sprites/**`
- **Checks:** `npm test -- tests/view/weapon-hand.test.mjs` · `npm test -- tests/view/held-things.test.mjs` · `npm test -- tests/invariants/test_sprite_file_content.py` · `npm run drawings` · `npm test -- tests/view/doing-movements.test.mjs` · `npm test -- tests/view/gathering-movements.test.mjs`
- **Depends on:** Slices 6, 7 and 8 · Foundation entries, row 31

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 31 — D-540 — the pickaxe in the hand on the scene — D-540

## Current ranges of the foundation entries your section names (where they differ from the plan's, these hold)

- D-540: foundations/decisions.md:14517-14534
- D-720: foundations/decisions.md:14707-14732

Ranges of code and test files are as of the base commit; earlier slices may have moved them, so find a passage by the name the section gives.

## Working copies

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

## Rules of the human for this cycle

- Never remove `node_modules`, or any directory you did not make; never touch `.runs/worktrees/martwa-strefa-proba` or `.runs/worktrees/pakowanie-proba`.
- Before any test or build, at least 5 GB of memory must be free; at most 2 test processes at once; `tests/quality`, `npm ci` and larger test batches always in the background through `python .runs/heavy/heavy.py -- <command>`; no full gate locally.
- Do not read `cycle.md` or other agents' files in the record directory, save those this handoff names.
- Heavy runs of the balance instrument and of the cycle's trial script count as test batches: run them through the same queue, in the background, at most 2 worker processes at once per run.
- One browser at a time, headless, only with at least 6 GB of memory free.
