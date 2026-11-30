# Handoff — the executor of slice 11 of the task `czary-maga`

## The delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator. Answers the orchestrator gives are never the human's approval. Ask the human nothing; questions go to the orchestrator in your report (`questions`, `blocked`, `returned`).

## What you make and where
- You make **slice 11** of the plan, a slice of a planned change: variant of `make-change` "a slice, or the retry of a slice". Method: `.the-way/task-cycle/change/SKILL.md` (read it whole) and, for a slice, `.the-way/task-cycle/change/slice.md` (whole). Read `.the-way/task-cycle/change/ui_check.md` before you finish a change that alters what a screen shows, and `.the-way/task-cycle/change/walkthrough.md` before you finish a change that alters behaviour a user sees in the running product (SKILL.md section 3 says when).
- The worktree: `the task's worktree` (branch `task/czary-maga`); work from its root. **The base of this slice: `3202930d0c5d826d752998c175ddae1ca8a4f172`** (the head of the branch now; your commits stand on it). Pinned the-way: the worktree's `.the-way` (`45802dc2`).
- Commit by path (`git add <path> ...`, never `git add -A`, `.` or `commit -a`), English messages in the form of the repository's own (`feat: :sparkles: ...`, `test: :white_check_mark: ...`, `docs: :memo: ...`). Commit before you return; return no uncommitted work. Do the work yourself; dispatch no subagent.
- Your report: `.runs/task-cycles/czary-maga/reports/executor-11-report.md` (its name begins with the role so that the harness does not refuse the write; the file is the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; if the harness refuses all the same, return the report whole as your answer). Return to the orchestrator the status, the commits, a one-line check result naming what failed or did not run, and the report's path.
- Your directory for working copies: `.runs/executor-11/` of the worktree.
- `cycle.md` and the other files of the record directory (other agents' handoffs, reports, findings) are not yours to read unless this handoff names them.
- **Never run the product's full gate**: not `npm test`, not `npm test -- ...` on many files, not `python -B scripts/test.py` with no file. Your checks are the focused ones of your slice's *Checks* (they run one test file: `npm run build`, then `node scripts/test-node-file.mjs <file>`, or `python -B scripts/test.py <file>`). The worktree has no `node_modules` of its own: link or install as the product's rules give (`AGENTS.md`, `guidelines/coding.md`), in your own directory or in the worktree where a check needs it and git ignores it.
- A command that may run longer than four minutes runs in the background; one not ended 30 minutes after it started is stopped and reported as unfinished.

## The answers of step 4 of the cycle
- Trust boundary: **yes** (`src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`, `assets/icons/**`). Slices that touch those files are reviewed by an agent of their own; check crafted input at the boundary where your slice touches it.
- Irreversible operation: no.
- A reviewed spec exists: `.runs/task-cycles/czary-maga/spec.md`; the foundation entries of the plan are written (commits `58718f34`, `50511556`, `b00bdf42`, before slice 1); the decisions you read are the ones now in the log.
- The tests of earlier slices the plan says it leaves failing stand in the *Goal* of the slice that makes them pass; you decide by a measure on your slice's base (`slice.md`) whether a failing test is your slice's fault.

## Working copies (word for word from the process)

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

## Your section of the plan (word for word from `.runs/task-cycles/czary-maga/plan.md`)

### Slice 11 — the pick of the rule panel offers the spells

- **Goal:** `src/browser/view/program-editor.ts` counts „Wyczuj” among the actions that name a resource, so its target is picked as „Zbierz”'s is: only things that lie on maps, greyed with the reasons D-289 gives (row 12). A new test `tests/view/spells-pick.test.mjs` holds the pick as the changed D-290 and D-363 give it: „Czary” the sixth group with „Otul (25 energii natury)”, „Wyczuj” and „Odnów”, each with its icon; „Iskra”, „Podmuch” and „Zawierucha” in „Żywność i walka” after „Odskocz” and before „Ucisk”, each with its price in brackets; in a map run of a character with a rank of „Tańsza otulina” „Otul (20 energii natury)”; „Zawierucha” greyed „gałąź niewykupiona” without its branch; the target of „Wyczuj” offering no bandage. Whether the pick holds at the page area of 360 px is slice 23's check; this slice checks the states in code and its report says that the screenshot is slice 23's.
- **Change:** `src/browser/view/program-editor.ts` · `tests/view/spells-pick.test.mjs`
- **Read:** `src/browser/view/program-editor.ts:120-145` · `.runs/task-cycles/czary-maga/task.md:37-37` To do · `foundations/decisions.md:10193-10223` D-290 · `foundations/decisions.md:10536-10552` D-363 · the plan's Foundation entries D-289, D-290 · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build`, then `node scripts/test-node-file.mjs tests/view/spells-pick.test.mjs` written first and failing · `node scripts/test-node-file.mjs tests/view/repair-pick.test.mjs` · `node scripts/test-node-file.mjs tests/view/item-verb-panel.test.mjs` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 10

Rows of the task's *Settlements to record* that the section above names:
- row 12 — Celem „Wyczuj” jest tylko rzecz, która leży na mapach, tak jak celem „Idź”, „Zbierz”, „Obchód” i „Tu leży mniej niż”. — D-289


## The passages of the task, the spec and the plan your *Read* names (word for word; the file and its lines are the address)

### `.runs/task-cycles/czary-maga/task.md:37-37` To do

```text
10. Panel reguły (pytanie Q2, punkty 10 i 11): każdy nowy czar ma komórkę w siatce wyboru z ceną w nawiasie po nazwie (D-363) i ikoną z game-icons.net z wpisem w sekcji podziękowań (D-27, D-291) — „Otul” `heat-haze`, „Iskra” `spark-spirit`, „Podmuch” `wind-slap`, „Zawierucha” `whirlwind`, „Wyczuj — {rzecz}” `radar-sweep`, „Odnów — {rzecz}” `glowing-hands` (autor Lorc). Siatka dostaje nową grupę „Czary” z „Otul”, „Wyczuj” i „Odnów”; „Iskra”, „Podmuch” i „Zawierucha” stoją w grupie „Żywność i walka”, a Płomyk zostaje w „Ogień” (D-290). „Czary” są szóstą grupą, po „Wytwarzanie”; w „Żywność i walka” czary walki stoją po „Odskocz” i przed „Ucisk”, w kolejności „Iskra”, „Podmuch”, „Zawierucha”, więc „Załóż” dalej kończy grupę (D-290, uzasadnienie: „„Ucisk” stands after „Odskocz”, with the actions of combat, and „Załóż” ends the group „Żywność i walka””); w grupie czynności stoją w kolejności `ACTIONS` (`src/browser/sim/data/actions.ts`, komentarz przed `ACTION_GROUPS`).
```

## The foundation entries your *Read* names — each whole, from its heading to the next heading, at the ranges as they stand now

Decisions (`foundations/decisions.md`):

- D-290 — `foundations/decisions.md:10294-10329`
- D-363 — `foundations/decisions.md:10642-10658`
- D-289 — `foundations/decisions.md:10238-10293`

Other ranges:

- `src/browser/view/program-editor.ts:120-145`

Also named by your *Read* (entries the foundation step wrote, or notes):

- the plan's Foundation entries D-289, D-290

## The guideline files — each whole

- `guidelines/coding.md`
- `guidelines/coding-browser-module.md`
- `guidelines/testing.md`
- `guidelines/styleguide-browser-view.md`
- `src/browser/AGENTS.md`

## Files and ranges of code or tests your *Read* names

- `src/browser/AGENTS.md`
- `src/browser/view/program-editor.ts:120-145`

## Every file you change — read it whole before you change it

- `src/browser/view/program-editor.ts`
- `tests/view/spells-pick.test.mjs`

## From the orchestrator

- The worktree's root holds `node_modules`, a directory junction to the main checkout's `node_modules` (git ignores it); never remove it recursively (`rmdir node_modules` removes the junction alone).
- Slices 1 and 2 are made (data of the six spells, icons and credits); read the current files, not the plan's older picture of them. Where your slice's section names something an earlier slice already made, adapt to the code and report it in one line (`slice.md`).
- Slice 1 (commits `ca409430`..`32ea4a97`) put the bases of the spells in the data (D-18): fields `spell` on the actions of `src/browser/sim/data/actions.ts` and `lastingWrap.blows` on a branch effect in `src/browser/sim/data/skills.ts` — read them there, never write the number again in code. It also added the six kinds to the union `Action` in `types.ts` and one case of `worldRefusal` in `program.ts` (a reach the build forced; slice 7 adds what remains). Read these files as they stand.
- Slice 9's walk found, outside its slice: the rule row of the program and the chronicle show „Wyczuj” without its target („Wyczuj — Mech”). Look for where those labels are made; if the cause is in a file of your *Change* (`src/browser/view/program-editor.ts`), fix it in this slice and test it; if it is in another file, report where and why in your report (the orchestrator will place it) and change no file outside your *Change* for it.
- Slice 7 reported that choosing „Wyczuj” in the rule window with no resource target throws an uncaught page error: your slice makes „Wyczuj” a resource-naming action of the pick, as „Zbierz” is; make sure the pick no longer throws for it and test it.
- Tests that pin the groups of the pick (`tests/view/rule-editor.test.mjs`, `pressure-pick.test.mjs`, `gear-editor.test.mjs`, `program-editor.test.mjs`) fail since slice 1 by the plan and are the work of slices 12 and 13: do not edit them.


## What you return

The report as `.the-way/task-cycle/change/SKILL.md` section 6 gives: status, files changed with line counts, each check as its command and exit code (the failing run of each test written first included, and for each test that fails the result on the slice's base), the own-work check (the requirement of your slice you judge weakest read against the passages above, the check you made, what it showed), the walk of `walkthrough.md` or the sentence that your slice alters no behaviour a user sees, each reach beyond this handoff, each working copy and its removal, **Unread material:** (each file, entry or passage this handoff names that you did not read whole or read in part, with what you read, or `none`), **Searches not found or unclear:** (each, or `none`), every choice with the way rejected and its cost if wrong, problems as observed.
