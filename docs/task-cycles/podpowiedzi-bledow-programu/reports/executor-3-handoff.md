# Handoff: executor of slice 3, `podpowiedzi-bledow-programu`

The person who requested this cycle delegated intermediate choices to the orchestrator; nothing here is that person's approval.

- Worktree (your root): `the task's worktree`, branch `task/podpowiedzi-bledow-programu`.
- Your stage: a slice, or the retry of a slice. Read `.the-way/task-cycle/change/SKILL.md` whole and follow it, with the file it names for a slice.
- Frozen task: `.runs/task-cycles/podpowiedzi-bledow-programu/task.md`; plan: `plan.md` beside it (read only the passages your *Read* names). Spec: none.
- `node_modules` is installed. The foundation entries of the task are written (commits 6bde5350 and e9cdfe31); read them at the ranges given below.
- Your working-copy directory: `.runs/executor-3/`.
- Report: `.runs/task-cycles/podpowiedzi-bledow-programu/reports/executor-3-report.md`.

## Your section of the plan (copied word for word; ranges of the decision log are the current ones)

### Slice 3 — The simulation finds rules whose stock threshold is too low and gives one reason a rule

- **Goal:** A new pure module `src/browser/sim/rule-faults.ts` gives for every rule of a program one fault or none, in the order contradictory, covered, threshold; the first two come from `src/browser/sim/rule-conditions.ts`, which Slice 2 brings: it answers whether a rule is contradictory (with the pair) or covered (with the covering rule), lists the alternatives of a condition and knows the rules switched off by a value nothing fulfils. The input is the program with its trip plan, the reach, the skills as the map lets them act, the map, and what the character holds in the backpack and in the gear. What binds, from the task's To do 1 and 2 and Q4:
  - A gathering rule is live when it is in the repertoire with its group, not switched off, not contradictory and not covered. „Zapas poniżej v” of the gathered item, in the rule or its group, bounds a live „Zbierz” or „Obchód” at v − 1 plus the pieces it takes at once (the function of `src/browser/sim/gathering.ts` that Slice 1 exports). In „wszystkie”, and between group and rule, the lowest bound holds; in „którykolwiek” there is a bound only where each alternative has one, and then the highest. A live gathering rule with no bound means no limit, so silence. The most the character can have is the highest of the bounds and what it holds now.
  - The rule needs, from „Mam co najmniej w” of the rule or its group (in „którykolwiek” only where every alternative is blocked, the first naming it), or from its action through `actionPrice`, more than that most. Where both lack, the condition is named; of several items of a recipe, the first one the program does not gather enough of.
  - Silence on the threshold: no live rule gathers the item (Q4); another rule in the repertoire and not switched off makes it („Wytwórz”); a creature of the map leaves it (`attackers` of the map and `loot` of the creature); „Załóż” of another item of the same place can put it back, when it lies in that place now or another live rule can put it there; the list „Zabierz” of the trip plan holds at least the needed number. Which actions add items is read from the field that Slice 1 brings to `ActionDef`, never from a list written here.
  - The threshold fault names the item, the needed number, whether it is needed by the action, the rule's condition or the group's condition, and the rule with the highest bound (of equal ones the first from the top) with the number the player wrote in its „Zapas poniżej”; where several numbers bound that rule, the one that gives its bound.
  - A second function says whether a fault is in sight in a given map run. Contradictory: always. Covered: the function of the pick, `judgeProgram`, gives the rule the bar `go` and the winner is the covering rule. Threshold: the character holds, of each lacking item, at least the written number of every live gathering rule of it, and the rule would have the bar `go` in `judgeProgram` if the lacking pieces were there; anything else lacking means not yet. For that judging the module gives `judgeProgram` a copy of the run with the backpack raised to the needed number and a copy of the program in which this rule's and its group's „Zapas poniżej” of those items, which hold now, are read as „Zawsze”; `src/browser/sim/program.ts` itself does not change. In the minutes of an attack the judging takes the combat context, as `ruleSigns` does.
  The acceptance criterion „Żaden z programów wzorcowych nie dostaje podpowiedzi o błędzie na swoich mapach i ze swoim zapasem ze skrzynki, chyba że błąd jest w nim naprawdę” has a test here: every program of `REFERENCE_PROGRAMS`, with its map, its branches and gear (`REFERENCE_PROGRAM_MAPS`, `REFERENCE_PROGRAM_NEEDS`), its own trip plan and an empty backpack, has no fault; a program found with one is shown in the report with the reason, never listed as an exception in silence, and `tests/sim/reference-programs.mjs` is not changed. A second test shows that the check can fail: the same program with its threshold lowered and its „Zabierz” emptied has the fault.
- **Change:** `src/browser/sim/rule-faults.ts` · `tests/sim/rule-faults.test.mjs` · `tests/sim/rule-faults-reference.test.mjs` · `guidelines/coding-simulation-module.md`
- **Read:** `.runs/task-cycles/podpowiedzi-bledow-programu/task.md:26-39` To do 1 and 2 · `.runs/task-cycles/podpowiedzi-bledow-programu/task.md:40-47` To do 3 · `.runs/task-cycles/podpowiedzi-bledow-programu/task.md:70-76` Acceptance criteria · `.runs/task-cycles/podpowiedzi-bledow-programu/task.md:90-100` Q3 and Q4 · `.runs/task-cycles/podpowiedzi-bledow-programu/task.md:119-132` Context · Foundation entries, row 1 · `guidelines/coding.md` · `guidelines/testing.md:1-155` When to read to Behaviour, not implementation · `guidelines/testing.md:284-520` AI in tests to Where in code · `foundations/decisions.md:9518-9567` D-23 · `foundations/decisions.md:11755-11835` D-308 · `foundations/decisions.md:11836-11882` D-309 · `foundations/decisions.md:9844-9860` D-380 · `foundations/invariants.md:1257-1265` rule-state-from-pick · `foundations/invariants.md:214-224` simulation-isolation · `foundations/invariants.md:1477-1485` function-and-file-size · `foundations/glossary.md:206-210` trip plan · `src/browser/sim/program.ts` · `src/browser/sim/gathering.ts` · `src/browser/sim/loot.ts` · `src/browser/sim/run-readouts.ts:1-72` ruleSigns · `src/browser/sim/understanding.ts:445-535` reachOf and outsideReason · `src/browser/sim/understanding.ts:105-192` suppression and skillsOn · `src/browser/sim/data/campfire.ts` · `src/browser/sim/data/creatures.ts` · `src/browser/sim/data/maps.ts:1-140` the shape of a map and its attackers · `src/browser/sim/types.ts` · src/browser/sim/rule-conditions.ts, made by Slice 2, whole · `src/browser/sim/data/actions.ts:44-150` ActionDef · `tests/sim/reference-programs.mjs` · `tests/sim/program-fixture.mjs` · `tests/sim/understanding-fixture.mjs`
- **Model:** same — it joins the program, the skills, the map, the gear and the pick, and a wrong source of an item gives a false mark
- **Risk:** none
- **Checks:** `npm run build`; `node --test --test-concurrency=3 tests/sim/rule-faults.test.mjs tests/sim/rule-faults-reference.test.mjs tests/sim/simulation-inputs.test.mjs`; `python -B tests/invariants/test_simulation_isolation.py`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1 · Slice 2 · Foundation entries, row 1

## Interface for Slice 3

- `conditionAlternatives(group: JoinedCondition, rule: JoinedCondition): ConditionAlternative[] | null` — `ConditionAlternative` is `{ condition, place: "group" | "rule" }[]`; `[]` is a rule switched off; `null` is past 256.
- `ruleConditionFault(program, ruleId, reach, skills = {}, mapId?): RuleConditionFault | null` — `{ kind: "contradictory", item, below: { value, place }, atLeast: { value, place } }` or `{ kind: "covered", by: RuleId }`. It holds no words.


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
