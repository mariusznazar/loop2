# Handoff: executor of slice 8, `podpowiedzi-bledow-programu`

The person who requested this cycle delegated intermediate choices to the orchestrator; nothing here is that person's approval.

- Worktree (your root): `the task's worktree`, branch `task/podpowiedzi-bledow-programu`.
- Your stage: a slice, or the retry of a slice. Read `.the-way/task-cycle/change/SKILL.md` whole and follow it, with the file it names for a slice.
- Frozen task: `.runs/task-cycles/podpowiedzi-bledow-programu/task.md`; plan: `plan.md` beside it (read only the passages your *Read* names). Spec: none.
- `node_modules` is installed. The foundation entries of the task are written (commits 6bde5350 and e9cdfe31); read them at the ranges given below.
- Your working-copy directory: `.runs/executor-8/`.
- Report: `.runs/task-cycles/podpowiedzi-bledow-programu/reports/executor-8-report.md`.

## Your section of the plan (copied word for word; ranges of the decision log are the current ones)

### Slice 8 — The styleguide describes the mark and the explanation

- **Goal:** Settlement 8 of the task is written into the section "Program editor and the editing of a rule" of the styleguide, with D-305 among its decisions, by the method of `.the-way/product-guidelines/styleguide/SKILL.md` where it stands, read as a file. It says: the mark is the shared button in its variant `square`, with the sign „!” in the role `warning`, small, in the column at the right of the row of a rule beside the time and the count, and in the header of a folded group before its count; it takes neither `accent` (D-499) nor a background of a state of a rule (D-308); in the phone layout it holds the touch field 48 × 48 px; it says for a reader of the screen what it unfolds and whether it stands open. The explanation stands under its row, inside the frame of the list, set in as the text of the row, as sentences in `text` with „Pokaż obie reguły” as a small plain button below, on `panel`, and nothing of it lies over other rows. „Pokaż obie reguły” sets both rows apart with an outline in `warning` inside the edge of the row, never with a background, so that the bar and the background of D-308 stay readable. The page of all states gets no sample, for the reason that section already gives: the content is game state (D-45). Each rule carries its reason, and the names of the files are `src/browser/view/rule-fault.tsx`, which Slice 9 makes, and `src/browser/program-panel.css`.
- **Change:** `guidelines/styleguide-browser-view.md`
- **Read:** `.runs/task-cycles/podpowiedzi-bledow-programu/task.md:48-58` To do 4 · `.runs/task-cycles/podpowiedzi-bledow-programu/task.md:68-68` To do 7 · `.runs/task-cycles/podpowiedzi-bledow-programu/task.md:174-187` Settlements to record · Foundation entries, rows 1 to 5 · `guidelines/styleguide-browser-view.md:1-104` When to read, Roles, first rules · `guidelines/styleguide-browser-view.md:187-321` focus and contrast · `guidelines/styleguide-browser-view.md:1058-1112` touch target · `guidelines/styleguide-browser-view.md:1571-1597` Program editor and the editing of a rule · `foundations/decisions.md:11110-11173` D-288 · `foundations/decisions.md:11755-11835` D-308 · `foundations/decisions.md:5969-5987` D-499 · `foundations/decisions.md:5411-5429` D-39 · `foundations/decisions.md:5430-5456` D-40 · `foundations/decisions.md:5508-5528` D-44 · `foundations/decisions.md:5529-5543` D-45 · `foundations/decisions.md:5948-5968` D-396 · `foundations/invariants.md:477-485` browser-view-token-values · `src/browser/view/rule-row.tsx` · `.the-way/product-guidelines/styleguide/SKILL.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py`; `python -B .the-way/instruction-files/check_instructions.py`
- **Depends on:** Foundation entries, rows 1 to 5

## Added by the orchestrator

- D-811 (`foundations/decisions.md`, search its heading) settles the outline in `warning` around both rules; read it too and name it among the decisions of the styleguide section.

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
- `npm run build` and `npm run typecheck` run directly when at least 5 GB of memory are free. tests/quality, npm ci, stryker and larger batches of tests run in the background through the machine-wide queue: `python the heavy-command queue script of the main checkout -- <command>` (it runs up to three at a time, in order of arrival, and returns the command's exit code). A single test file and the browser do not go through it.
- A browser: one at a time, only when at least 6 GB of memory are free, headless.
- Tasks 11 and 8 of project 3 run in parallel in other sessions (new actions, new creature effects, the save version). Do not prepare for their code; take the save version from `main` as it is now.
- New decisions of this task get numbers D-810 to D-829.
- Never `git stash`.

A question of yours comes back to the orchestrator as your return status; do not ask the human.
Do not read `cycle.md` or the other files of `.runs/task-cycles/podpowiedzi-bledow-programu/` that this handoff does not name.
The report file you write is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it at the path given.
