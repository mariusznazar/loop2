# Handoff: executor of slice 1, `podpowiedzi-bledow-programu`

The person who requested this cycle delegated intermediate choices to the orchestrator; nothing here is that person's approval.

- Worktree (your root): `the task's worktree`, branch `task/podpowiedzi-bledow-programu`.
- Your stage: a slice, or the retry of a slice. Read `.the-way/task-cycle/change/SKILL.md` whole and follow it, with the file it names for a slice.
- Frozen task: `.runs/task-cycles/podpowiedzi-bledow-programu/task.md`; plan: `plan.md` beside it (read only the passages your *Read* names). Spec: none.
- `node_modules` is installed. The foundation entries of the task are written (commits 6bde5350 and e9cdfe31); read them at the ranges given below.
- Your working-copy directory: `.runs/executor-1/`.
- Report: `.runs/task-cycles/podpowiedzi-bledow-programu/reports/executor-1-report.md`.

## Your section of the plan (copied word for word; ranges of the decision log are the current ones)

### Slice 1 — Every kind of action says whether it can add an item to the backpack

- **Goal:** Settlement 7 of the task holds: each kind of action says in one place whether it can add an item to the backpack, and a new kind that does not say it does not compile. `ActionDef` in `src/browser/sim/data/actions.ts` gets one required field, a closed list of how the action adds an item: gathers its target („Zbierz”, „Obchód”), makes its target („Wytwórz”), puts back what lay in the place of its target („Załóż”), or none (every other kind, the crafting and lighting of a campfire among them). Loot is no action and is not named here. The number of pieces one gathering takes at once — `PATROL_LIMIT` for „Obchód”, `1 + skillBonus(skills, "gatherAmount")` for „Zbierz” — becomes one exported function of `src/browser/sim/gathering.ts`, which the end of a gathering itself uses, with no change of what a gathering gives; Slice 3 reads it. The new test starts from the four kinds above and „none” for all others, and the author shows once, in the report, that `npm run typecheck` fails with the field taken from one kind.
- **Change:** `src/browser/sim/data/actions.ts` · `src/browser/sim/gathering.ts` · `tests/sim/item-sources.test.mjs`
- **Read:** `.runs/task-cycles/podpowiedzi-bledow-programu/task.md:32-39` Description, To do 2 · `.runs/task-cycles/podpowiedzi-bledow-programu/task.md:174-187` Settlements to record · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md` · `foundations/decisions.md:59-200` D-04 · `foundations/decisions.md:7657-7730` D-140 · `foundations/invariants.md:214-224` simulation-isolation · `foundations/part_map.md:1-60` browser-view and simulation · `src/browser/sim/landing.ts` · `src/browser/sim/loot.ts` · `src/browser/sim/gear.ts:1-60` types and refusals
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build`; first the failing `node --test tests/sim/item-sources.test.mjs`; `node --test --test-concurrency=3 tests/sim/gather.test.mjs tests/sim/hatchet-gathering.test.mjs tests/sim/data.test.mjs tests/sim/actions.test.mjs tests/sim/simulation-inputs.test.mjs`; `npm run typecheck`
- **Depends on:** none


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
