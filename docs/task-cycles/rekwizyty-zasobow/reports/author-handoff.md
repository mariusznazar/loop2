# Handoff — the one author of the task `rekwizyty-zasobow`

The person who requested this cycle has delegated intermediate choices to the cycle; no answer here is that person's approval.

- Worktree (work from its root): `the task's worktree`, branch `task/rekwizyty-zasobow`, base `706b2019` (tip of the local branch `task/strona-przegladu-rysunkow`). The commits `80866e7c..706b2019` are another task's: not your change. Never touch another worktree.
- Stage: make-change, variant **the whole change as the one author**. Method: `.the-way/task-cycle/change/SKILL.md`. Foundation step: `.the-way/task-cycle/skill/foundation_step.md`. Skills of the-way named by a method are read as files.
- Frozen task, read whole: `.runs/task-cycles/rekwizyty-zasobow/task.md`. No spec, no plan. The move of the pin carried no check.
- New decisions of this task take numbers from D-720 to D-729.
- No trust boundary and no irreversible operation was found at start.
- Report: `.runs/task-cycles/rekwizyty-zasobow/reports/author-report.md`. This file is read by the cycle's script `task-cycle/remarks_check.py`, so write it as a file. Do not read `cycle.md`.
- Your directory for working copies: `.runs/author/`.

## Working copies (word for word)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in.

## First step, before any place is chosen (task, To do 1)

1. Draw the four things (fibre, stone, mushroom, herb) and commit the drawings as a commit of their own.
2. Make one image that shows all four at both sizes of the scene (1× and 2×, D-349), on the ground the scene draws, with the brown dust cloud beside for the colour check, and the three present props for scale if it fits. Keep it at `.runs/for-human/rekwizyty-cztery-rysunki.png` (not a working copy; do not remove it, never commit it).
3. At once call `SendMessage` with `to: "main"` and the absolute path of that image, then go on without waiting for any answer. If a later message asks for a change of a drawing, make it.

## Limits of this computer (from the human's side; binding)

- Memory is scarce, ten implementations run at once. A browser only one at a time, only with at least 6 GB of physical memory free (check first), closed at once after use.
- Node tests may run in the background without asking, one run at a time. Do **not** run the full gate (`npm test`) locally; CI on the request is the gate. Focused test files (Node, or a single Python invariant test) are fine.
- Long runs go through `run_in_background`.
- Dependencies are being installed with `npm ci` by the orchestrator (log `.runs/npm-ci-rekwizyty.log`); check that `node_modules/` is complete before the first test.

## What to read

- Foundation entries, whole: D-316, D-318, D-364, D-365, D-366, D-271, D-415, D-18, D-315, D-317, D-319, D-349, D-372, D-373, D-554, D-418, D-419; the invariants `scene-picture-coverage`, `sprite-credits`, `sprite-file-content`, `loop2-container-sprites`, `content-identifiers`; the entries commit `419f5f7a` recorded for the drawings page; the part-map entries of the files you change (`foundations/part_map.md`). Use the index and search for more where your work reaches further, and name each reach.
- Guidelines, whole: `guidelines/coding.md`, `guidelines/coding-content-data.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`; `src/browser/AGENTS.md`. The styleguide's example of the order of work is an example.
- Product skills, read as files: `.claude/skills/loop2-scene-art/SKILL.md`, `.claude/skills/loop2-play/SKILL.md`.

## Screen check and screenshots

- The task's *Acceptance criteria* that an agent observes are yours, in a real browser with a scene the graphics card draws (name the card), with the state check and screenshot inspection `.the-way/task-cycle/change/ui_check.md` gives.
- Screenshots for the human go, pushed by you (D-418, D-419), to the public repository `mariusznazar/screenshots`, branch `loop2/rekwizyty-zasobow`, directory `loop2/rekwizyty-zasobow/`; report each embed address with the commit. Include one map per each of the five present resource sets in the desktop layout and at a 360 px page area, and the image of the four drawings. No personal data in them or in the commit.
- D-415 and the task ask for numbers and an image on whether the brown dust is seen against each new thing: give them in the report.
- The landscapes of task 3 are not merged at this time; say in the report that the criterion conditional on them was not exercised.

## Notes

- Files shared with the running landscape task are listed in the task's *Context*; the one who merges second reconciles. Keep your edits there narrow.
- The drawings page of the base branch takes the props from `SCENE_PROPS`; its tests must stay green.
- Question the task carries to the cycle: whether the test of a repeated picture also compares pixels — your choice; record it in the report with the reason.
