# Handoff — executor of slice 1, task "edycja-reguly"

The person who requested the cycle delegated intermediate choices to the cycle's orchestrator; nothing here is that person's approval.

- Worktree (work only from its root): `the worktree's root`, branch `task/edycja-reguly`. `node_modules` is installed there. Process pin `33adedc82603015eea7cce7fbf9cb005dfd78bf4` in `.the-way`.
- Your stage and variant: slice 1 of the plan, with `make-change`: "a slice, or the retry of a slice". Read WHOLE `.the-way/task-cycle/change/SKILL.md` and follow it; read `.the-way/task-cycle/change/slice.md` for how a slice is read, and the other files of that directory (`walkthrough.md`, `ui_check.md`) when your slice's section or the method sends you to them. You are not a skill: you read the method as a file.
- Boundary: make the slice's *Goal* within its *Change*, commit by path (`git add <file> ...`, never `-A`), return. You make no other slice, you do not write foundation entries (the foundation step has written them), and you do not start a review.
- Report path (input of the cycle's scripts; the name starts with your stage): `.runs/task-cycles/edycja-reguly/reports/executor-1-retry-report.md` (the failed first try wrote executor-1-report.md). Its mandatory sections include **Unread material**, **Searches not found or unclear**, **Other places that state what changed** and your own-work check (as the method gives); `none` is an answer.
- Directory for your working copies: `.runs/executor-1/` under the worktree.
- Task, plan and other files of the record directory are not yours to read unless a line below or your *Read* names them. The frozen task is `.runs/task-cycles/edycja-reguly/task-frozen.md`; the plan is `.runs/task-cycles/edycja-reguly/plan.md`.
- Checks you run: the focused checks of your *Checks* (each with command and exit code in your report). The full gate (`npm test` with no file, the whole suite) is NOT yours: the cycle holds it back until a start signal and runs it itself. Where a *Checks* line runs `npm test -- <file>` it runs that file alone. A test that fails on the slice's base too is none of your slice's unless its *Goal* names it (see `slice.md`); measure it on the base.
- Risk of the slice: none.
- Walk: this slice has none.

Copied word for word from the cycle's rules ("Working copies"):

> An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in.

## The slice, copied word for word from the plan

### Slice 1 — Condition groups, condition targets and action questions in the data

- **Goal:** The data of the conditions name, for each condition, the group of the pick it stands in, one of four named groups in this order and with these members — Ciało: Temperatura, Sytość, Zdrowie, Energia natury, Puste; Plecak: Zapas, Mam co najmniej; Teren: Tu leży, Zostało mniej niż — ognisko, Z dala od — ognisko; Inne: Zawsze, Przeciwnik ma poniżej (Foundation entries, row 3) — and what a condition of each kind points at: a resource, an item, a place of the gear or nothing; one function of the simulation reads that, as `takesItem` and `takesResource` read it for actions (Choices: condition targets in the data). The data of each of the fifteen actions that take a target hold the question of step „2” of the pick (Choices: question in the data): Zasil „Czym zasilić?”, Zbierz „Co zebrać?”, Idź „Dokąd iść?”, Wyrzuć „Co wyrzucić?”, Zjedz „Co zjeść?”, Opatrz „Czym opatrzyć?”, Obchód „Co zebrać obchodem?”, Wyczuj „Co wyczuć?”, Zapal „Co zapalić?”, Uderz „Czym uderzyć?”, Ucisk „Czym ucisnąć ranę?”, Załóż „Co założyć?”, Wytwórz „Co wytworzyć?”, Napraw „Co naprawić?”, Odnów „Co odnowić?”; an action without a target holds none. The field `section` and `CONDITION_SECTIONS` stay, unread by this slice, until Slice 28 removes them, so the editor of today keeps building. The test of the data of the pick in `tests/sim/data.test.mjs` reads the named groups instead of the sections.
- **Change:** `src/browser/sim/data/conditions.ts` · `src/browser/sim/data/actions.ts` · `src/browser/sim/action-targets.ts` · `tests/sim/rule-pick-data.test.mjs` · `tests/sim/data.test.mjs` · `tests/sim/item-at-least.test.mjs`
- **Read:** `.runs/task-cycles/edycja-reguly/task-frozen.md:58-74` To do · `.runs/task-cycles/edycja-reguly/task-frozen.md:120-120` To do · `.runs/task-cycles/edycja-reguly/task-frozen.md:189-204` Questions to settle · Foundation entries, row 3 · Foundation entries, row 2 · `tests/sim/data.test.mjs:1-40` · `tests/sim/data.test.mjs:690-700` · `tests/sim/data.test.mjs:800-880` · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-content-data.md` · `guidelines/coding-simulation-module.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/rule-pick-data.test.mjs`, written first and failing before the data change · `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/actions.test.mjs` · `npm test -- tests/invariants/test_content_identifiers.py` · `python -B .the-way/elements/common/foundation_check.py` — no failure of a citation in a file of this slice's *Change* · `npx eslint src/browser/sim/data/conditions.ts src/browser/sim/data/actions.ts src/browser/sim/action-targets.ts tests/sim/rule-pick-data.test.mjs` · `npx prettier --check src/browser/sim/data/conditions.ts src/browser/sim/data/actions.ts src/browser/sim/action-targets.ts tests/sim/rule-pick-data.test.mjs tests/sim/data.test.mjs`
- **Depends on:** Foundation entries, rows 2 and 3

Rows of the task's *Settlements to record* that the section above names:
- row 7 — Dopisek „leży na tej mapie” stoi przy celach czynności Idź, Zbierz, Obchód i Wyczuj; „{n} w plecaku” albo „brak w plecaku — reguła poczeka” — przy celach Wyrzuć, Zapal, Zasil, Zjedz, Opatrz i Załóż; przy celach Uderz, Napraw, Odnów, Ucisk i Wytwórz nie stoi żaden.

## Foundation entries named in your section (read each whole, by its range at the current head)

- Foundation entries row 2: D-306 — How does the rule panel take the player through a rule? — written; now at `foundations/decisions.md:11122-11140`
- Foundation entries row 3: D-290 — How does the pick of the rule panel group its cells? — written; now at `foundations/decisions.md:11008-11048`


## Choices of the plan your Goal names (copied)

| Condition targets in the data: what a condition of each kind points at — a resource, an item, a place of the gear or nothing — stands in the data of the conditions, read through one function of the simulation, as `takesItem` and `takesResource` for actions | the lists of kinds kept in the view, joined into one list | one data field more to keep in step with each new condition |
| Question in the data: the question of step „2” stands in the data of each action that takes a target | a map of questions in the view | a word of the question changed in the view rather than in the data |

## Reading

Read what your *Read* names: the passages of the frozen task by their line ranges, the ranges of code and tests, and the guideline files each WHOLE. A range of code or tests is as it stands at your base; if an earlier slice moved it, find it again by its name. Every file you change you read whole before changing it (the method says so).

## Return

Status (`done`, `done with concerns`, `questions`, `returned`, `blocked`), commits, a one-line check result naming what failed or did not run, the report path, questions and concerns, **Unread material**, **Searches not found or unclear**.

## This is the retry of slice 1 (one class higher)

The first executor (haiku) returned `done with concerns` at commit `89e9549a`; the orchestrator reset the branch to the slice's base `2d1a67ce`. Its report is `.runs/task-cycles/edycja-reguly/reports/executor-1-report.md` — read it; its approach (data fields, tests) was sound and you may follow it. What failed: the check `python -B .the-way/elements/common/foundation_check.py` exited 1 with citation errors in a file of this slice's *Change*: `tests/sim/data.test.mjs` lines `decision: D-290` that quote sentences D-290 no longer holds (at the failed head: lines 697 and 810); the executor wrongly took them for errors of the base. Bring every `decision:` line of the files of your *Change* to the sentences of the entries as they now stand (the check must list no failure in them; failures in other files belong to later slices). A change the first executor needed and the plan did not list — the literal in `tests/sim/item-at-least.test.mjs` that must carry the new row fields — is now in your *Change*. Your report is `reports/executor-1-retry-report.md`; your directory is `.runs/executor-1-retry/`. The first executor's decisions on member names (labels like „Temperatura poniżej” kept in the data, with D-290's short names matched in the test) and on order (the data does not store the order inside a group; the pick slice orders by D-290) may be kept if you judge them right; name your own choices.
