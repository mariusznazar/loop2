# Handoff: executor of slice 9

The person who requested this cycle delegated intermediate choices to the orchestrator; no answer of the
orchestrator is that person's approval.

- Worktree (work from its root): the repository's root, branch task/piec-rzemieslnika, base of your slice cf0dc399126df87817f1b1a0215de92ec8cb01c4
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"
- Frozen task: `docs/task-cycles/piec-rzemieslnika/task.md`; plan: `docs/task-cycles/piec-rzemieslnika/plan.md` (read what your section's *Read* names, not the whole of either)
- Your report: `docs/task-cycles/piec-rzemieslnika/reports/executor-9-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-9/`
- `cycle.md` and the other files of the record directory that this handoff and your section do not name are not yours to read.
- Answers of step 4: trust boundary yes (saved game state; new picture files); irreversible operation no. No spec.

## Your section of the plan (copied word for word from `plan.md`)

### Slice 9 — the five actions and the two conditions are declared

- **Goal:** Names used in every slice: the furnace, „piec”, is `furnace`, its data `FURNACE`; „miecz” is the item `sword`; the skill „Praca przy piecu” is `furnaceWork`; the actions are „Idź — piec” `walkToFurnace`, „Rozpal — piec” `lightFurnace`, „Dołóż do pieca” `feedFurnace`, „Rozdmuchaj — piec” `rekindleFurnace` and „Przekuj” `reforge`; the conditions „Czas palenia pieca” `furnaceLeftBelow` and „Piec tutaj” `awayFromFurnace`; the map „Zbocze — stary piec” is `slopeFurnace`. The types and the data hold the five actions and the two conditions. Groups of the pick: `walkToFurnace` in „Ruch” right after „Idź — ognisko”; `lightFurnace`, `feedFurnace`, `rekindleFurnace` in „Ogień”, in this order after „Zasil” and before „Rozbierz — ognisko”, which stays last; `reforge` in „Wytwarzanie”; both conditions in „Teren”, right after those of the campfire. `lightFurnace` takes 5 minutes, `rekindleFurnace` 5, `reforge` 20, `feedFurnace` the minutes of „Zasil”; `feedFurnace` takes its target by the property `fuel`, `reforge` by a new property `reforge` of the item, which only the sword holds with what it gives back, 3 `ore`. Icons: `walkToFurnace` takes the icon `direction-sign`, `lightFurnace` `sparkles`, `rekindleFurnace` `match-tip`, `feedFurnace` `logging` and `reforge` `claw-hammer`, all icons the game has. The descriptions of `lightFurnace` and of `feedFurnace` tell the player that the branches of „Krzesanie ognia” and of „Wytwarzanie ogniska” do not work at the furnace; the texts follow the neighbours and name no archetype. Reveals: `walkToFurnace`, `lightFurnace` and both conditions by the first entry onto a map with a furnace, `feedFurnace` by the first lighting, `rekindleFurnace` and `reforge` with the tree `furnaceWork`, as „Rozłup” comes with its own (the skill comes in slice 13; until then the two carry the event of the first lighting). The conditions work from this slice on: „Czas palenia pieca” compares the minutes left of the map's furnace from any tile, 0 for a cold one, for embers and for a map without one; „Piec tutaj” whether it stands on the character's tile. Units, range, step and what each direction suggests are those of the campfire's two conditions. The program check reads and refuses all seven as their neighbours of the campfire. The refusals of the five actions are missing: `worldRefusal` refuses each with „nie ma tu pieca” in every case, so nothing starts before slices 11, 12, 15 and 16. The table of nouns in `rule-fault-words.ts` names every kind: „Rozpalenie pieca”, „Dołożenie do pieca”, „Rozdmuchanie pieca”, „Przekucie”, and none for the walk; the sentence of both directions of „Piec tutaj” in one place is „Piec nie może naraz tutaj być i nie być.”. This slice only declares and writes no test. Tests left failing, where they list every action or condition: `tests/sim/data.test.mjs`, `tests/sim/former-names.test.mjs`, `tests/sim/program-closed-lists.test.mjs`, `tests/sim/rule-pick-data.test.mjs`, `tests/sim/condition-directions.test.mjs`, `tests/sim/rule-conditions.test.mjs` until slice 10; `tests/view/action-coverage.test.mjs`, `tests/view/doing-movements.test.mjs` until slice 21; `tests/view/rule-picks.test.mjs`, `tests/view/rule-pick-view.test.mjs`, `tests/view/program-editor.test.mjs`, `tests/view/action-suggestion.test.mjs`, `tests/view/rule-fault-words.test.mjs`, `tests/view/condition-lines.test.mjs` until slice 25.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/data/actions.ts` · `src/browser/sim/data/conditions.ts` · `src/browser/sim/data/items.ts` · `src/browser/sim/program-check.ts` · `src/browser/sim/rule-conditions.ts` · `src/browser/sim/program.ts` · `src/browser/view/rule-fault-words.ts`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `foundations/part_map.md:37-53` simulation · `guidelines/styleguide-browser-view.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-35` browser-view · `docs/task-cycles/piec-rzemieslnika/task.md:29-29` To do, item 3 · `docs/task-cycles/piec-rzemieslnika/task.md:44-44` To do, item 11 · `foundations/decisions.md:11718-11742` D-290 · `foundations/invariants.md:236-245` content-identifiers · `foundations/invariants.md:364-373` program-closed-lists · `src/browser/sim/program.ts:355-415` nearestCampfireMinutes and the conditions · `src/browser/sim/program.ts:630-765` worldRefusal · `src/browser/sim/data/items.ts:225-262` TargetProperty · Foundation entries, rows 10, 24 and 25
- **Model:** same — the compiler asks eight files at once
- **Risk:** trust boundary — `src/browser/sim/program-check.ts`, which reads the programs of a saved game
- **Checks:** `npm run build` · `npm test -- tests/sim/actions.test.mjs` · `npm test -- tests/sim/conditions.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 8 · Foundation entries, rows 10, 24 and 25

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 10 — D-121 — what the first entry onto a map with a furnace and the first lighting of a furnace bring — D-121 — entry D-998
- Foundation entries, row 24 — D-290 — the group of each new action and condition — D-290
- Foundation entries, row 25 — D-988 — what the two conditions of the furnace suggest, where the entry lists conditions — D-988

## Current ranges of the foundation entries (they hold over the ranges above)

- D-290: `foundations/decisions.md:11736-11763`
- invariant content-identifiers: `foundations/invariants.md:236-246`
- invariant program-closed-lists: `foundations/invariants.md:364-374`
- `src/browser/sim/data/items.ts:225-262` is now about lines 229-266
- `src/browser/sim/program.ts:355-415` is now about lines 362-422
- `src/browser/sim/program.ts:630-765` is now about lines 631-766

## Running things on this computer

Memory is short. Before any tests or build check that at least 5 GB is free; run tests in 6 processes where at least 10 GB is free, else in 2. `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>` (`--free 10` for 6 processes). Wait for a result by a loop, not by a fixed sleep. Never run the full gate (`npm test` with no file named) locally. One browser at a time, headless, with at least 6 GB free.

Where your section leaves the walk through the running product to slice 27, make no walk. Where your slice changes what a user sees and leaves no part of that walk to a later slice, make it as `.the-way/task-cycle/change/walkthrough.md` gives.

## Working copies (copied word for word)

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
