# Handoff — review of slice 6

You review one slice of a task cycle of the-way, read-only, as an agent that did not make it. The user delegated intermediate choices to the cycle's orchestrator; you never ask the human.

- Worktree (read from its root): `.runs/worktrees/skutki-w-walce-i-czary-fundament`, detached at ef698097, with `node_modules` installed. Other agents change other worktrees of the task at the same time.
- Method: `.the-way/task-cycle/review/SKILL.md`, read whole. Range: `f38013ce..ef698097` (slice 6 alone).
- Trust boundary: `src/browser/sim/saved-game.ts` and `src/browser/sim/program-check.ts` take documents from outside; check crafted input there.
- The executor's report: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/executor-6-report.md`. Its selection — the slice's section of the plan and what its *Read* names — stands below. The plan assigns: Martwa strefa and the branches to slice 7, the record of a fight in the strict load to slice 9, the tests that list content by hand to slices 11 and 12, icons to slice 13. Judge them as your method gives.
- Frozen task: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/task.md`, the ranges the section names.
- Report: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/review-slice-6-report.md`, written as a file. The other files of the record directory are not yours to read.
- Your directory for working copies: `.runs/review-slice-6/`.
- Memory: Node tests with at most 3 processes; 6 GB free before a whole test directory or a browser.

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

## The slice's section of the plan (word for word)

### Slice 6 — „Żar” and „Szron” are spells the mage casts by its program, each with a tree

- **Goal:** Stage 2. The comment in `src/browser/sim/types.ts` that a turn is lost to „Zawierucha” names slowing too, which takes turns since slice 2. The data hold two actions of combat with no target, right after „Zawierucha”, in the group „Żywność i walka”, with the identifiers `ember` and `frost`. „Żar”: 15 nature energy, a burn of 3 damage a turn for 4 turns, `recast` `refused`, status „Rzuca żar”, description „Czar walki, który podpala stworzenie, tak że przez kilka jego tur traci zdrowie, a póki płonie, żaru nie da się rzucić znowu.” „Szron”: 25 nature energy, a slow of 4 turns, `refused`, status „Rzuca szron”, description „Czar walki, który spowalnia stworzenie, tak że przez kilka jego tur traci co drugą, a póki szron trzyma, nie da się go rzucić znowu.” The description of „Zawierucha” becomes „Czar walki, który na chwilę odbiera stworzeniu ruch, a rzucony znowu, zanim stworzenie się pozbiera, odbiera mu go od nowa.” Both new spells are revealed by the attack of the bear. Until slice 13 both show the icon `whirlwind` with its title. Their trees `emberSpell`, „Rzucanie czaru Żar”, and `frostSpell`, „Rzucanie czaru Szron”, stand in this order at the end of the skills and of the predispositions of „Mag żywiołów” alone, each grown by its spell, with thresholds 5, 15, 30, 55, 90; their branches come in slice 7. The checks of a program and of a saved document take both kinds; the full document of the fixture gives each mage both skills, so the load goes on working. A spell whose effect of `recast` `refused` still lasts on the creature refuses in `combatRefusal` (`src/browser/sim/program.ts`) with „trwa walka”, before the reason of nature energy, and the program takes the next rule; the engine gives the lasting effects of its fight to the view the program reads in a turn, and outside a turn that view holds none, so the signs of rules do not change. The failing test, a new file: with „Zawsze → Żar; Zawsze → Iskra” the mage casts „Iskra” while the creature burns and then „Żar” again, the same with „Szron”; „Zawierucha” still refreshes; too little nature energy passes each spell over; one practice for each cast. Tests that list every action, skill or predisposition by hand stay red until slice 11, which repairs them: `tests/sim/program-closed-lists.test.mjs`, `tests/sim/content-identifiers.test.mjs`, `tests/sim/former-names.test.mjs`, `tests/sim/rule-pick-data.test.mjs`, `tests/sim/skills.test.mjs`, `tests/sim/archetypes.test.mjs`, `tests/sim/data.test.mjs`, `tests/sim/spells-data.test.mjs`, `tests/sim/team.test.mjs`; those that list the group „Żywność i walka” until slice 12: `tests/sim/pressure.test.mjs`, `tests/sim/gear-wear.test.mjs`, `tests/view/pressure-pick.test.mjs`, `tests/view/gear-editor.test.mjs`, `tests/view/rule-pick-view.test.mjs`, `tests/view/program-editor.test.mjs`; `tests/view/spells-pick.test.mjs` and `tests/view/icons.test.mjs` until slice 13; `tests/sim/counter.test.mjs` and `tests/sim/tiers.test.mjs` until slice 7 brings the branches. The trees are empty until slice 7, so the running game shows the change whole only then; slice 7 takes over the walk of To do, point 2, and slice 13 that of the icons and of the pick.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/data/actions.ts` · `src/browser/sim/data/skills.ts` · `src/browser/sim/data/archetypes.ts` · `src/browser/sim/program.ts` · `src/browser/sim/program-check.ts` · `src/browser/sim/saved-game.ts` · `src/browser/sim/combat.ts` · `tests/sim/saved-game-fixture.mjs` · `tests/sim/effect-spells.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:282-563` from AI in tests to the end · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `src/browser/AGENTS.md` · `guidelines/coding-content-data.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md:198-198` Trust boundaries, src/browser/sim/saved-game.ts · `.runs/task-cycles/skutki-w-walce-i-czary/task.md:38-46` To do, point 2 · `.runs/task-cycles/skutki-w-walce-i-czary/task.md:268-268` Context, the closed lists · `foundations/decisions.md:7950-7968` D-150 · `foundations/decisions.md:8086-8134` D-177 · `foundations/decisions.md:11564-11603` D-309 · `foundations/decisions.md:9251-9266` D-487 · Foundation entries, rows 1, 4, 8, 9, 10 and 18 · `foundations/invariants.md:957-965` nature-energy-range · `src/browser/sim/saved-game.ts:340-370` COMBAT_VERBS · `src/browser/sim/combat-spells.ts`
- **Model:** same — two spells cross the data, the check, the refusal, the engine and the load
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts` and `src/browser/sim/program-check.ts`
- **Checks:** `npm test -- tests/sim/effect-spells.test.mjs` · `npm test -- tests/sim/combat-effects.test.mjs` · `npm test -- tests/sim/combat-spells.test.mjs` · `npm test -- tests/sim/rule-signs.test.mjs` · `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/sim/carried-versions.test.mjs` · `npm test -- tests/view/icon-credits.test.mjs` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 2 · Slice 4 · Slice 5 · Foundation entries, rows 1, 4, 8, 9, 10 and 18
