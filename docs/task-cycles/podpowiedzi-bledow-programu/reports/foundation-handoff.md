# Handoff: agent of the plan's *Foundation entries*, `podpowiedzi-bledow-programu`

The person who requested this cycle delegated intermediate choices to the orchestrator; nothing here is that person's approval.

- Worktree (your root): `the task's worktree`, branch `task/podpowiedzi-bledow-programu`, base `6f6a61a5`.
- Your stage: the agent of the plan's *Foundation entries*. Read `.the-way/task-cycle/change/SKILL.md` and `.the-way/task-cycle/skill/foundation_step.md` whole and follow them; read the `SKILL.md` of an element when you write an entry of it. You write the entries below, commit them by path, and write no product code, test or guideline.
- Frozen task: `.runs/task-cycles/podpowiedzi-bledow-programu/task.md` (read whole). Plan: `plan.md` beside it (read its *Foundation entries* and *Slices*).
- The save version on `main` is 29; items enter a backpack only by „Zbierz”, „Obchód”, „Wytwórz”, loot and „Załóż”.
- Number of the new decision: D-810. Further new decisions, only if a sentence does not fit: D-811 to D-829.
- `npm ci` has run or runs in the worktree; you need no test run beyond `python -B .the-way/elements/common/foundation_check.py`.
- Your working-copy directory: `.runs/foundation/`.
- Report: `.runs/task-cycles/podpowiedzi-bledow-programu/reports/foundation-report.md`.

## The plan's Foundation entries (copied)


The tests quote many binding sentences of D-288, D-295, D-305, D-306, D-396 and D-482 on `decision:` lines. Each quoted sentence keeps its words, and what is new stands in words outside the quotations, so that no test has to change for an entry; `python -B .the-way/elements/common/foundation_check.py` shows it right after the entries are written. "Settlement n" is the numbered line of the task's *Settlements to record*.

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| D-305 — the mark of a program rule that surely will not start: its three reasons and the silence without certainty; the 15 real seconds and the end of the map run; how long the mark stands and when it goes | decision, changed (its scope gains simulation; 25 binding words now, so there is room for all three settlements) | Settlements 1, 2 and 3 | Slices 2, 3, 4, 6, 7, 8, 9, 10 |
| D-288 — the mark is the one button in the row of a rule, and a click on it unfolds the explanation under the row and opens no editing | decision, changed (588 of the 600 binding words are used, so the addition takes at most 12 words or shortens an unquoted sentence) | Settlement 4 | Slices 8, 9 |
| D-306 — the click on a row opens the editing, save on the mark | decision, changed | Settlement 4 | Slice 9 |
| D-396 — the verification „the row of a rule holding no button” gets the exception of the mark | decision, *Verification* changed | Settlement 4 | Slices 9, 10 |
| D-295 — a folded rule group shows the mark too when one of its rules has it | decision, changed | Settlement 5 | Slices 8, 10 |
| D-810 — when the game advises writing the common condition of adjacent rules in a rule group | decision, new, a hint of the tutorial, derives from D-482 | Settlement 6 | Slices 11, 12, 13 |
| D-482 — the relation to the new decision of the advice, which stands on Programy with no map run too | decision, *Relations* and *Verification* changed; its binding sentences hold 600 words, the whole limit, so none is added | Settlement 6 | Slice 13 |


## Working copies (word for word from the cycle's skill)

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


## Limits of this cycle, set by the person who requested it

- Work only in this worktree. Other worktrees and the main checkout: read only.
- Node tests in the background, at most 3 processes at once (`node --test --test-concurrency=3 <files>`). Do not run the full gate (`npm test`) locally; CI on the request is the final gate.
- A browser: one at a time, only when at least 6 GB of memory are free, headless.
- Tasks 11 and 8 of project 3 run in parallel in other sessions (new actions, new creature effects, the save version). Do not prepare for their code; take the save version from `main` as it is now.
- New decisions of this task get numbers D-810 to D-829.
- Never `git stash`.

A question of yours comes back to the orchestrator as your return status; do not ask the human.
Do not read `cycle.md` or the other files of `.runs/task-cycles/podpowiedzi-bledow-programu/` that this handoff does not name.
The report file you write is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it at the path given.
