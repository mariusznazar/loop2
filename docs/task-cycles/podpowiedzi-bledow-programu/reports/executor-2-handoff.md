# Handoff: executor of slice 2, `podpowiedzi-bledow-programu`

The person who requested this cycle delegated intermediate choices to the orchestrator; nothing here is that person's approval.

- Worktree (your root): `the task's worktree`, branch `task/podpowiedzi-bledow-programu`.
- Your stage: a slice, or the retry of a slice. Read `.the-way/task-cycle/change/SKILL.md` whole and follow it, with the file it names for a slice.
- Frozen task: `.runs/task-cycles/podpowiedzi-bledow-programu/task.md`; plan: `plan.md` beside it (read only the passages your *Read* names). Spec: none.
- `node_modules` is installed. The foundation entries of the task are written (commits 6bde5350 and e9cdfe31); read them at the ranges given below.
- Your working-copy directory: `.runs/executor-2/`.
- Report: `.runs/task-cycles/podpowiedzi-bledow-programu/reports/executor-2-report.md`.

## Your section of the plan (copied word for word; ranges of the decision log are the current ones)

### Slice 2 — The simulation finds contradictory and covered rules

- **Goal:** A new pure module `src/browser/sim/rule-conditions.ts` answers, for a program rule of a program and a reach (`reachOf`, with the skills and the map), whether its condition contradicts itself or whether a „Wędruj” above always wins over it. It holds no words. What binds, from the task's To do 1 and 2 and Q3:
  - The condition of a rule and of its group count together, both hold at once. The condition is taken as the list of its alternatives („którykolwiek” gives alternatives, „wszystkie” joins); past 256 alternatives the module gives no answer, which is silence.
  - An alternative holding a part no value fulfils — a condition „below” whose number is the lowest value the thing can have, as „Zapas poniżej 0” or „Sytość poniżej 0” — is left out. A rule with no alternative left is switched off by the player: silence, and it is no source and covers nothing.
  - Contradictory: every alternative left holds „Zapas poniżej v” and „Mam co najmniej w” of the same item with w ≥ v. The answer names the first such pair of the first alternative — pairs within the group first, then within the rule, then one from each — with the item, both numbers and where each of the two stands (group or rule). When the group alone is contradictory, that is the answer for each of its rules.
  - Covered: the first rule from the top above it whose action is „Wędruj”, which is in the repertoire with its group, and whose condition with its group's is fulfilled whenever this rule's with its group's is: each alternative of this rule implies one alternative of that one, part by part — the same part; „Zawsze”; the same „below” kind and target with a number not smaller; „Mam co najmniej” of the same item with a number not larger. What this misses is silence. One rule covers, never several together, and never an action other than „Wędruj”. A rule that can start in combat — an action with `combat`, or „Załóż” (`alsoInCombat`) — is never covered. The answer names the covering rule.
  - No answer, for a rule and for a rule that would cover, where `outsideReason` gives a reason or a part no longer works (`gone-parts.ts`), in the rule or in the condition of its group.
  - Contradiction stands before covering.
  The failing test comes first and names the cases of the task: „Zapas poniżej 4 szt. · Patyk” with „Mam co najmniej 6 szt. · Patyk” in one rule, across group and rule both ways, in the group alone, under „którykolwiek” with one and with every alternative contradictory; „Zawsze → Wędruj” and „Zapas poniżej 8 → Wędruj” over „Zapas poniżej 4 → Zbierz patyk”; each silence above.
- **Change:** `src/browser/sim/rule-conditions.ts` · `tests/sim/rule-conditions.test.mjs` · `guidelines/coding-simulation-module.md`
- **Read:** `.runs/task-cycles/podpowiedzi-bledow-programu/task.md:26-39` To do 1 and 2 · `.runs/task-cycles/podpowiedzi-bledow-programu/task.md:90-100` Q3 and Q4 · Foundation entries, row 1 · `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md:1-155` When to read to Behaviour, not implementation · `guidelines/testing.md:284-520` AI in tests to Where in code · `foundations/decisions.md:9749-9776` D-126 · `foundations/decisions.md:9777-9803` D-127 · `foundations/decisions.md:9817-9843` D-376 · `foundations/decisions.md:9883-9914` D-491 · `foundations/decisions.md:9915-9931` D-547 · `foundations/decisions.md:9518-9567` D-23 · `foundations/decisions.md:8992-9034` D-120 · `foundations/invariants.md:214-224` simulation-isolation · `foundations/invariants.md:1257-1265` rule-state-from-pick · `foundations/invariants.md:1477-1485` function-and-file-size · `foundations/glossary.md:131-135` repertoire · `foundations/glossary.md:53-57` program rule · `foundations/glossary.md:59-63` rule group · `foundations/part_map.md:1-60` browser-view and simulation · `src/browser/sim/types.ts` · `src/browser/sim/data/conditions.ts` · `src/browser/sim/data/actions.ts` · `src/browser/sim/gone-parts.ts` · `src/browser/sim/understanding.ts:40-260` repertoire and conditions · `src/browser/sim/understanding.ts:445-640` reachOf and outsideReason · `src/browser/sim/program.ts:236-415` conditions · `tests/sim/program-fixture.mjs` · `tests/sim/understanding-fixture.mjs`
- **Model:** same — the reading of joined conditions decides every later mark, and a wrong implication gives a false one
- **Risk:** none
- **Checks:** `npm run build`; `node --test --test-concurrency=3 tests/sim/rule-conditions.test.mjs tests/sim/simulation-inputs.test.mjs`; `python -B tests/invariants/test_simulation_isolation.py`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Foundation entries, row 1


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
- Heavy commands (tests/quality, typecheck, build, npm ci, larger batches of tests) run through the machine-wide queue, in the background: `python the heavy-command queue script of the main checkout -- <command>`; it waits for its turn and 5 GB free and returns the command's exit code. A single test file and the browser do not go through it.
- A browser: one at a time, only when at least 6 GB of memory are free, headless.
- Tasks 11 and 8 of project 3 run in parallel in other sessions (new actions, new creature effects, the save version). Do not prepare for their code; take the save version from `main` as it is now.
- New decisions of this task get numbers D-810 to D-829.
- Never `git stash`.

A question of yours comes back to the orchestrator as your return status; do not ask the human.
Do not read `cycle.md` or the other files of `.runs/task-cycles/podpowiedzi-bledow-programu/` that this handoff does not name.
The report file you write is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it at the path given.
