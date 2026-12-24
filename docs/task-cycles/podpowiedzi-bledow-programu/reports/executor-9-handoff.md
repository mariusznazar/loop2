# Handoff: executor of slice 9, `podpowiedzi-bledow-programu`

The person who requested this cycle delegated intermediate choices to the orchestrator; nothing here is that person's approval.

- Worktree (your root): `the task's worktree`, branch `task/podpowiedzi-bledow-programu`.
- Your stage: a slice, or the retry of a slice. Read `.the-way/task-cycle/change/SKILL.md` whole and follow it, with the file it names for a slice.
- Frozen task: `.runs/task-cycles/podpowiedzi-bledow-programu/task.md`; plan: `plan.md` beside it (read only the passages your *Read* names). Spec: none.
- `node_modules` is installed. The foundation entries of the task are written (commits 6bde5350 and e9cdfe31); read them at the ranges given below.
- Your working-copy directory: `.runs/executor-9/`.
- Report: `.runs/task-cycles/podpowiedzi-bledow-programu/reports/executor-9-report.md`.

## Your section of the plan (copied word for word; ranges of the decision log are the current ones)

### Slice 9 — The mark stands at the rule and unfolds its explanation

- **Goal:** A rule with a standing mark shows it in its row, and a click unfolds the explanation under that row. The standing marks and their faults come from the reading of `src/browser/sim/fault-marks.ts` (Slice 6: for the game state and a shown program); the sentences and the words for a reader of the screen from `src/browser/view/rule-fault-words.ts` (Slice 7). A new component file `src/browser/view/rule-fault.tsx` draws both, in the look the styleguide's section "Program editor and the editing of a rule" gives (Slice 8): the shared button `square` with „!” in `warning`, and the explanation in the frame of the list. What binds, from the task's To do 4 and 5:
  - A click on the mark, and Enter or Space on it, unfolds the explanation and opens no editing; a second folds it; the mark begins no drag of the row. One explanation stands unfolded at a time in a panel; it goes with its mark, and an editing in place of the list folds it.
  - The mark is the only button of the row. The tests of `tests/view/rule-editor.test.mjs` that a row with no mark holds no button stay as they are.
  - The marks stand beside the copy during and after a map run, and on Programy beside the program of the counts after „Zakończ”; beside no other program — where „Wykonano {n}×” of an ended run stands, by `shownContent`.
  - An explanation unfolded follows a change of the numbers.
  - In the phone layout the mark takes its touch over 48 × 48 px, and no text of the explanation crosses its frame at 360 px.
  „Pokaż obie reguły” and the mark of a folded group come with Slice 10. This slice walks its change in the running game, and its walk covers To do 3 and 5 as well, which Slice 6 left: the mark after 15 seconds at two paces with a pause between, its going after a change of another rule, its standing after a reload, a death and „Zakończ”, also on Programy.
- **Change:** `src/browser/view/rule-fault.tsx` · `src/browser/view/rule-row.tsx` · `src/browser/view/rule-list.tsx` · `src/browser/view/program-panel.tsx` · `src/browser/program-panel.css` · `tests/view/rule-fault.test.mjs` · `guidelines/coding-browser-module.md`
- **Read:** `.runs/task-cycles/podpowiedzi-bledow-programu/task.md:40-47` To do 3 · `.runs/task-cycles/podpowiedzi-bledow-programu/task.md:48-58` To do 4 · `.runs/task-cycles/podpowiedzi-bledow-programu/task.md:59-59` To do 5 · `.runs/task-cycles/podpowiedzi-bledow-programu/task.md:70-76` Acceptance criteria · Foundation entries, rows 1 to 4 · `guidelines/coding.md:1-120` · `src/browser/AGENTS.md` · `guidelines/testing.md:85-155` expected values, inputs, changing a test · `guidelines/testing.md:370-387` Tests on a document imitation · `guidelines/styleguide-browser-view.md:1-104` When to read, Roles, first rules · `guidelines/styleguide-browser-view.md:1058-1145` touch target and both layouts · `guidelines/styleguide-browser-view.md:1571-1597` Program editor and the editing of a rule · `foundations/decisions.md:9692-9748` D-93 · `foundations/decisions.md:11755-11835` D-308 · `foundations/invariants.md:477-485` browser-view-token-values · `src/browser/view/controls/react-button.tsx:1-60` kinds and variants · `src/browser/view/controls/react-button.tsx:195-250` common properties · `tests/view/rule-editor.test.mjs:1-210` fixtures · src/browser/sim/fault-marks.ts and src/browser/view/rule-fault-words.ts, made by Slices 6 and 7, whole · `.claude/skills/loop2-play/SKILL.md:1-256` start, operate and phone layout · `.claude/skills/loop2-play/SKILL.md:390-464` Compose a game state · `.the-way/task-cycle/change/ui_check.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build`; first the failing `node --test tests/view/rule-fault.test.mjs`; `node --test --test-concurrency=3 tests/view/rule-editor.test.mjs tests/view/rule-drag.test.mjs tests/view/program-panel.test.mjs tests/view/program-editor.test.mjs tests/view/rule-signs.test.mjs tests/view/rule-plaques-look.test.mjs`; `python -B tests/invariants/test_browser_view_token_values.py`; `python -B tests/invariants/test_cross_part_imports.py`; `python -B .the-way/elements/common/foundation_check.py`; the walk in Chromium, headless, at 1280 × 720 and at 360 px
- **Depends on:** Slice 6 · Slice 7 · Slice 8 · Foundation entries, rows 1 to 4

## Added by the orchestrator

- Fix the head comment of `src/browser/view/rule-row.tsx` (lines 5-6), which says a row holds no button but the collapser.
- D-811 and the styleguide section as written by slice 8 (commits 65ee63e6, b1296fd6) give the look; the standing marks come from `standingMarks(state, shown)` of `src/browser/sim/fault-marks.ts`, the sentences from `src/browser/view/rule-fault-words.ts` (read the reports `reports/executor-6-report.md`, section "Interface for the next slices", and `reports/executor-7-report.md`, "Choices made"; `ruleFaultWords` needs `covering` for a covered rule).
- The walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives, with one browser at a time, headless, only when at least 6 GB of memory are free; your handoff's limit on the full gate does not hold back the walk. Screenshots go where `.the-way/task-cycle/change/ui_check.md` says.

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
