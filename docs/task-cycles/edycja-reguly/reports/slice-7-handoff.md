# Handoff — executor of slice 7, task "edycja-reguly"

The person who requested the cycle delegated intermediate choices to the cycle's orchestrator; nothing here is that person's approval.

- Worktree (work only from its root): `the worktree's root`, branch `task/edycja-reguly`. `node_modules` is installed there. Process pin `33adedc82603015eea7cce7fbf9cb005dfd78bf4` in `.the-way`.
- Your stage and variant: slice 7 of the plan, with `make-change`: "a slice, or the retry of a slice". Read WHOLE `.the-way/task-cycle/change/SKILL.md` and follow it; read `.the-way/task-cycle/change/slice.md` for how a slice is read, and the other files of that directory (`walkthrough.md`, `ui_check.md`) when your slice's section or the method sends you to them. You are not a skill: you read the method as a file.
- Boundary: make the slice's *Goal* within its *Change*, commit by path (`git add <file> ...`, never `-A`), return. You make no other slice, you do not write foundation entries (the foundation step has written them), and you do not start a review.
- Report path (input of the cycle's scripts; the name starts with your stage): `.runs/task-cycles/edycja-reguly/reports/executor-7-report.md`. Its mandatory sections include **Unread material**, **Searches not found or unclear**, **Other places that state what changed** and your own-work check (as the method gives); `none` is an answer.
- Directory for your working copies: `.runs/executor-7/` under the worktree.
- Task, plan and other files of the record directory are not yours to read unless a line below or your *Read* names them. The frozen task is `.runs/task-cycles/edycja-reguly/task-frozen.md`; the plan is `.runs/task-cycles/edycja-reguly/plan.md`.
- Checks you run: the focused checks of your *Checks* (each with command and exit code in your report). The full gate (`npm test` with no file, the whole suite) is NOT yours: the cycle holds it back until a start signal and runs it itself. Where a *Checks* line runs `npm test -- <file>` it runs that file alone. A test that fails on the slice's base too is none of your slice's unless its *Goal* names it (see `slice.md`); measure it on the base.
- Citations: the final gate runs `python -B .the-way/elements/common/foundation_check.py`, which checks every line `decision:` and `invariant:` of the tests against the foundation. Whether or not your *Checks* list it, run it and make it list no failure in any file you change or create: each quotation must begin a sentence of a binding sentence of the entry it names (as the foundation now holds it). Failures in files you do not change are later slices'.
- Risk of the slice: none.
- Walk: this slice has none.

Copied word for word from the cycle's rules ("Working copies"):

> An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in.

## The slice, copied word for word from the plan

### Slice 7 — The picks of the editing as data: named groups, two steps, notes under targets

- **Goal:** A new file `src/browser/view/rule-picks.ts` (Choices: the new picks in a file of their own) builds, from the game state and with nothing drawn: the pick of a condition as the four named groups of the data of the conditions (Slice 1), the group of the condition the rule holds marked as the one shown; the pick of an action as step „1” — the six named groups of actions over the cells of one group, the group of the action the rule holds shown — and step „2” — the question the data of the action give (Slice 1) and its targets — or, for an action that takes no target, the sentence „Ta czynność nie potrzebuje celu.”; under the name of each target that can be picked the note of the map run, whatever the setting of „Objaśnienia”: „leży na tej mapie” at the targets of Idź, Zbierz, Obchód and Wyczuj, „{n} w plecaku” or „brak w plecaku — reguła poczeka” at those of Wyrzuć, Zapal, Zasil, Zjedz, Opatrz and Załóż, none at those of Uderz, Napraw, Odnów, Ucisk and Wytwórz, and none without a map run (row 7); a target that cannot be picked greyed with its reason as today, a target of Idź, Zbierz, Obchód or Wyczuj absent from the map of the run with „nie ma go na tej mapie” (D-289); the time of one carrying out (D-293) and the price in brackets (D-363) where they stand today; the pick of an action that takes a target sets its first target that can be picked, in the order of the data. The pick functions of `program-editor.ts` stay as they are and in use until Slice 28 removes them, so nothing the player sees changes in this slice.
- **Change:** `src/browser/view/rule-picks.ts` · `tests/view/rule-picks.test.mjs`
- **Read:** `.runs/task-cycles/edycja-reguly/task-frozen.md:58-74` To do · `.runs/task-cycles/edycja-reguly/task-frozen.md:189-199` Questions to settle · `.runs/task-cycles/edycja-reguly/task-frozen.md:351-351` Settlements to record · Foundation entries, row 2 · Foundation entries, row 3 · `src/browser/view/program-editor.ts:150-200` · `src/browser/view/program-editor.ts:415-764` · `src/browser/view/item-target-pick.ts` · `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/rule-picks.test.mjs`, written first and failing before the file · `npm test -- tests/quality/test_function_and_file_size.py` — no function or file of this slice's *Change* named · `python -B .the-way/elements/common/foundation_check.py` — no failure of a citation in a file of this slice's *Change* · `npx eslint src/browser/view/rule-picks.ts tests/view/rule-picks.test.mjs` · `npx prettier --check src/browser/view/rule-picks.ts tests/view/rule-picks.test.mjs`
- **Depends on:** Slice 1 · Slice 6

Rows of the task's *Settlements to record* that the section above names:
- row 7 — Dopisek „leży na tej mapie” stoi przy celach czynności Idź, Zbierz, Obchód i Wyczuj; „{n} w plecaku” albo „brak w plecaku — reguła poczeka” — przy celach Wyrzuć, Zapal, Zasil, Zjedz, Opatrz i Załóż; przy celach Uderz, Napraw, Odnów, Ucisk i Wytwórz nie stoi żaden.

## Foundation entries named in your section (read each whole, by its range at the current head)

- Foundation entries row 2: D-306 — How does the rule panel take the player through a rule? — written; now at `foundations/decisions.md:11122-11140`
- Foundation entries row 3: D-290 — How does the pick of the rule panel group its cells? — written; now at `foundations/decisions.md:11008-11048`


## Choices of the plan your Goal names (copied)

| The new picks in a file of their own: the picks of the editing are built in a new file `src/browser/view/rule-picks.ts`, and the pick functions of `program-editor.ts` go in Slice 28, when nothing calls them | the pick functions of `program-editor.ts` changed in place | the editor of today unbuildable between the slices, or a file of pick functions split later |

## Reading

Read what your *Read* names: the passages of the frozen task by their line ranges, the ranges of code and tests, and the guideline files each WHOLE. A range of code or tests is as it stands at your base; if an earlier slice moved it, find it again by its name. Every file you change you read whole before changing it (the method says so).

## Return

Status (`done`, `done with concerns`, `questions`, `returned`, `blocked`), commits, a one-line check result naming what failed or did not run, the report path, questions and concerns, **Unread material**, **Searches not found or unclear**.
