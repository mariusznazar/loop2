# Handoff — executor of slice 12, task "edycja-reguly"

The person who requested the cycle delegated intermediate choices to the cycle's orchestrator; nothing here is that person's approval.

- Worktree (work only from its root): `the worktree's root`, branch `task/edycja-reguly`. `node_modules` is installed there. Process pin `33adedc82603015eea7cce7fbf9cb005dfd78bf4` in `.the-way`.
- Your stage and variant: slice 12 of the plan, with `make-change`: "a slice, or the retry of a slice". Read WHOLE `.the-way/task-cycle/change/SKILL.md` and follow it; read `.the-way/task-cycle/change/slice.md` for how a slice is read, and the other files of that directory (`walkthrough.md`, `ui_check.md`) when your slice's section or the method sends you to them. You are not a skill: you read the method as a file.
- Boundary: make the slice's *Goal* within its *Change*, commit by path (`git add <file> ...`, never `-A`), return. You make no other slice, you do not write foundation entries (the foundation step has written them), and you do not start a review.
- Report path (input of the cycle's scripts; the name starts with your stage): `.runs/task-cycles/edycja-reguly/reports/executor-12-report.md`. Its mandatory sections include **Unread material**, **Searches not found or unclear**, **Other places that state what changed** and your own-work check (as the method gives); `none` is an answer.
- Directory for your working copies: `.runs/executor-12/` under the worktree.
- Task, plan and other files of the record directory are not yours to read unless a line below or your *Read* names them. The frozen task is `.runs/task-cycles/edycja-reguly/task-frozen.md`; the plan is `.runs/task-cycles/edycja-reguly/plan.md`.
- Checks you run: the focused checks of your *Checks* (each with command and exit code in your report). The full gate (`npm test` with no file, the whole suite) is NOT yours: the cycle holds it back until a start signal and runs it itself. Where a *Checks* line runs `npm test -- <file>` it runs that file alone. A test that fails on the slice's base too is none of your slice's unless its *Goal* names it (see `slice.md`); measure it on the base.
- Citations: the final gate runs `python -B .the-way/elements/common/foundation_check.py`, which checks every line `decision:` and `invariant:` of the tests against the foundation. Whether or not your *Checks* list it, run it and make it list no failure in any file you change or create: each quotation must begin a sentence of a binding sentence of the entry it names (as the foundation now holds it). Failures in files you do not change are later slices'.
- Risk of the slice: none.
- Walk: your slice alters what a user sees in the running product, so after the tests run the product as `task-cycle/change/walkthrough.md` gives; keep the screenshots where `ui_check.md` says and name the evidence in your report. This walk is not held back by the limit on the full gate.

Copied word for word from the cycle's rules ("Working copies"):

> An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in.

## The slice, copied word for word from the plan

### Slice 12 — The pick in the editing

- **Goal:** The rule panel draws its picks from `src/browser/view/rule-picks.ts`, which Slice 7 made: the pick of a condition under its row, with the names of its four groups as pills selected in their group — the chosen one in `selected` — over the cells of one group, in two columns in the computer layout and one in the phone layout, the number field and the target where the condition has them, and „Gotowe z warunkiem”; the row of the action — its icon, the action with its target, its description under it while „Objaśnienia” is on, the time of one carrying out (D-293), „zmień ▾” or „zwiń ▴” — and under it the pick of the action in two steps with „Gotowe z czynnością”; the notes under targets; the descriptions of the cells while „Objaśnienia” is on; one pick open at a time, none when the window opens, and the pick of the condition open after „+ reguła” (Foundation entries, rows 2, 3 and 4). No pick moves on by itself to another field. The second place of the hint on the campfire stays at the pick of an action of crafting, lighting or feeding the campfire, as D-482 gives. It makes pass `tests/view/rule-pick-view.test.mjs`, `tests/view/condition-window.test.mjs`, `tests/view/item-verb-panel.test.mjs` and `tests/view/gear-rule-panel.test.mjs`, which Slice 11 wrote. The walk covers both screens and both layouts, with the screenshots of the pick of an action and of the targets of „Wytwórz” at 360 px, with price and time in the cells, which the request shows (Acceptance criteria, the fourth).
- **Change:** `src/browser/view/rule-pick.tsx` · `src/browser/view/rule-panel.tsx` · `src/browser/program-panel.css`
- **Read:** `src/browser/program-panel.css:772-803` · `src/browser/program-panel.css:976-1147` · `.runs/task-cycles/edycja-reguly/task-frozen.md:58-74` To do · `.runs/task-cycles/edycja-reguly/task-frozen.md:125-130` Acceptance criteria · `.runs/task-cycles/edycja-reguly/task-frozen.md:351-351` Settlements to record · Foundation entries, row 2 · Foundation entries, row 3 · Foundation entries, row 4 · src/browser/view/rule-picks.ts, which Slice 7 creates · `.claude/skills/loop2-play/SKILL.md` · `.the-way/task-cycle/change/walkthrough.md` · `.the-way/task-cycle/change/ui_check.md` · `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md`
- **Model:** same — the pick in two steps changes the flow of the panel across its fields
- **Risk:** none
- **Checks:** `npm test -- tests/view/rule-pick-view.test.mjs` · `npm test -- tests/view/condition-window.test.mjs` · `npm test -- tests/view/item-verb-panel.test.mjs` · `npm test -- tests/view/gear-rule-panel.test.mjs` · `npm test -- tests/view/rule-panel-descriptions.test.mjs` · `npm test -- tests/view/hints-program-panel.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` — no function or file of this slice's *Change* named · `npx eslint src/browser/view/rule-pick.tsx src/browser/view/rule-panel.tsx` · `npx prettier --check src/browser/view/rule-pick.tsx src/browser/view/rule-panel.tsx src/browser/program-panel.css`
- **Depends on:** Slice 7 · Slice 9 · Slice 11

Rows of the task's *Settlements to record* that the section above names:
- row 7 — Dopisek „leży na tej mapie” stoi przy celach czynności Idź, Zbierz, Obchód i Wyczuj; „{n} w plecaku” albo „brak w plecaku — reguła poczeka” — przy celach Wyrzuć, Zapal, Zasil, Zjedz, Opatrz i Załóż; przy celach Uderz, Napraw, Odnów, Ucisk i Wytwórz nie stoi żaden.

## Foundation entries named in your section (read each whole, by its range at the current head)

- Foundation entries row 2: D-306 — How does the rule panel take the player through a rule? — written; now at `foundations/decisions.md:11122-11140`
- Foundation entries row 3: D-290 — How does the pick of the rule panel group its cells? — written; now at `foundations/decisions.md:11008-11048`
- Foundation entries row 4: D-124 — What does „+ reguła” do? — written; now at `foundations/decisions.md:8800-8822`


## Choices of the plan your Goal names (copied)

(none)

## Reading

Read what your *Read* names: the passages of the frozen task by their line ranges, the ranges of code and tests, and the guideline files each WHOLE. A range of code or tests is as it stands at your base; if an earlier slice moved it, find it again by its name. Every file you change you read whole before changing it (the method says so).

## Return

Status (`done`, `done with concerns`, `questions`, `returned`, `blocked`), commits, a one-line check result naming what failed or did not run, the report path, questions and concerns, **Unread material**, **Searches not found or unclear**.


## From the report of slice 11's executor (copied word for word; the tests it wrote hold your code to this contract — if a point is wrong, change the test minimally in your Change and name it in your report)

## The contract the tests hold Slice 12 to

The slice says „written against no code yet”, so the tests fix the markup they read. Beside the classes that stand today (`.condition-open` right under the open row, `.condition-body > .button` for the rows of a condition, `.pick-cell`, `.pick-cell-name`, `.pick-cell-reason`, `.pick-cell-description`, `.rule-panel-pick[aria-label]`, `.rule-panel-time` beside a cell, `.rule-panel-label`), they require:

1. **The row of the action** is a button whose accessible name begins `Czynność` (today `Czynność: {value}`), `aria-pressed` true while its pick is open; the time of one carrying out stands in it or in its parent (`.rule-panel-time`).
2. **The rows of the conditions** are `aria-pressed` true while their pick is open; a window opens with none pressed and no `.condition-open`.
3. **A group of a pick** is a `button` that is no `.pick-cell`, its text exactly the group's name (Ciało, Plecak, Teren, Inne; Ruch, Zbieranie, Ogień, Żywność i walka, Wytwarzanie, Czary), `aria-pressed` true while shown, all of one pick in one parent, before the cells.
4. **„Gotowe z warunkiem” and „Gotowe z czynnością”** are buttons (text exactly).
5. **Step 1 of the action** is `.rule-panel-pick[aria-label="Czynność"]` holding the cells of the shown group only; **step 2** is `.rule-panel-pick[aria-label="Cel czynności"]` after it, absent while the action takes no target; the text of the panel then holds „1 Czynność” and „2 {question}” (read with all white space dropped), or „Ta czynność nie potrzebuje celu.”
6. **The condition's number and target** stand in `.condition-open`, under the labels „Liczba” and „Cel warunku”, at once with the pick of the condition.
7. **The note under a target** is `.pick-cell-note` inside its cell, after the description; none at a greyed cell.
8. **„+ reguła”** opens the new rule with `.condition-open` under the row „Zawsze”; a click on a rule's row opens with none. The test goes through `createProgramPanel`, so how `RulePanelOpen` says it is Slice 12's. Today's `field` of `RulePanelOpen` is used by no test of mine.
9. A click on a pick cell does not move the focus into the number field or the second step; Enter in the number field commits and moves nothing; leaving it and Escape confirm it (Escape also asks to close).

## A gap carried from slice 7

The executor of slice 7 did not read D-293, D-363, D-289 and D-486; the executor of slice 11 compared `rule-picks.ts` with them and found it agrees. You read D-289, D-293, D-363 and D-486 (find each by its heading in `foundations/decisions.md`) before you draw time, price, reasons and descriptions.
