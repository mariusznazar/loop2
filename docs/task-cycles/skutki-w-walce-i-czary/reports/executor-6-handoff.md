# Handoff — executor of slice 6

You make one slice of a task cycle of the-way. The user delegated intermediate choices to the cycle's orchestrator; you never ask the human.

- Worktree (work from its root, and only in it): `.runs/worktrees/skutki-w-walce-i-czary`.
- Method: `.the-way/task-cycle/change/SKILL.md` in the worktree, read whole; your variant: "a slice, or the retry of a slice".
- Stage: slice 6 of the plan and nothing beyond it. Commit your work by path.
- Frozen task: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/task.md`; plan: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/plan.md` (do not open the plan; your section is copied below).
- Orchestrator's answers: trust boundary of the cycle — the saved game and the carrying files of `simulation`; irreversible operation — none; no open design choice.
- Report: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/executor-6-report.md`. The report file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. The other files of the record directory are not yours to read.
- Your directory for working copies: `.runs/executor-6/`.
- Memory: run Node tests with at most 3 processes (`--test-concurrency=3`, Stryker `--concurrency 3`); before a whole test directory, a mutation run or a browser, check free memory and, below 6 GB, wait in the background, checking every minute; a background command killed for lack of memory is no test failure — run it again later.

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

## Notes of the orchestrator

- The branch holds parts 31 and 33 of the other task (f38013ce); find a named place in code by search, not by a line range. Current ranges in `foundations/decisions.md`: D-213 702-791, D-206 4033-4101, D-140 7603-7678, D-144 7759-7828, D-150 8003-8025, D-580 8090-8114, D-582 8116-8129, D-177 8184-8232, D-581 8845-8858, D-121 8974-9085, D-487 9363-9378, D-309 11676-11716. Row 4 of the plan's table is D-582, row 8 D-309, row 9 D-150, row 10 D-495, row 18 D-121, row 1 D-580.
- The comment about a turn lost to „Zawierucha” that your *Goal* names stands near the record of a turn in `types.ts`.
- The saved game is at version 28 (slice 5, a9e5d137); it does not rise again.
- `node_modules` is installed in the worktree. Run focused test files only, one at a time; never the full gate. Another agent reviews slice 5 in a side worktree at the same time.
- Before your change, these tests are red from unfinished parts 37–39 of the other task and are not yours: `tests/balance/pieces.test.mjs`, `tests/view/scene-picture.test.mjs`, `repair-pick.test.mjs`; measure others on your slice's base.

## Your section of the plan (word for word)

### Slice 6 — „Żar” and „Szron” are spells the mage casts by its program, each with a tree

- **Goal:** Stage 2. The comment in `src/browser/sim/types.ts` that a turn is lost to „Zawierucha” names slowing too, which takes turns since slice 2. The data hold two actions of combat with no target, right after „Zawierucha”, in the group „Żywność i walka”, with the identifiers `ember` and `frost`. „Żar”: 15 nature energy, a burn of 3 damage a turn for 4 turns, `recast` `refused`, status „Rzuca żar”, description „Czar walki, który podpala stworzenie, tak że przez kilka jego tur traci zdrowie, a póki płonie, żaru nie da się rzucić znowu.” „Szron”: 25 nature energy, a slow of 4 turns, `refused`, status „Rzuca szron”, description „Czar walki, który spowalnia stworzenie, tak że przez kilka jego tur traci co drugą, a póki szron trzyma, nie da się go rzucić znowu.” The description of „Zawierucha” becomes „Czar walki, który na chwilę odbiera stworzeniu ruch, a rzucony znowu, zanim stworzenie się pozbiera, odbiera mu go od nowa.” Both new spells are revealed by the attack of the bear. Until slice 13 both show the icon `whirlwind` with its title. Their trees `emberSpell`, „Rzucanie czaru Żar”, and `frostSpell`, „Rzucanie czaru Szron”, stand in this order at the end of the skills and of the predispositions of „Mag żywiołów” alone, each grown by its spell, with thresholds 5, 15, 30, 55, 90; their branches come in slice 7. The checks of a program and of a saved document take both kinds; the full document of the fixture gives each mage both skills, so the load goes on working. A spell whose effect of `recast` `refused` still lasts on the creature refuses in `combatRefusal` (`src/browser/sim/program.ts`) with „trwa walka”, before the reason of nature energy, and the program takes the next rule; the engine gives the lasting effects of its fight to the view the program reads in a turn, and outside a turn that view holds none, so the signs of rules do not change. The failing test, a new file: with „Zawsze → Żar; Zawsze → Iskra” the mage casts „Iskra” while the creature burns and then „Żar” again, the same with „Szron”; „Zawierucha” still refreshes; too little nature energy passes each spell over; one practice for each cast. Tests that list every action, skill or predisposition by hand stay red until slice 11, which repairs them: `tests/sim/program-closed-lists.test.mjs`, `tests/sim/content-identifiers.test.mjs`, `tests/sim/former-names.test.mjs`, `tests/sim/rule-pick-data.test.mjs`, `tests/sim/skills.test.mjs`, `tests/sim/archetypes.test.mjs`, `tests/sim/data.test.mjs`, `tests/sim/spells-data.test.mjs`, `tests/sim/team.test.mjs`; those that list the group „Żywność i walka” until slice 12: `tests/sim/pressure.test.mjs`, `tests/sim/gear-wear.test.mjs`, `tests/view/pressure-pick.test.mjs`, `tests/view/gear-editor.test.mjs`, `tests/view/rule-pick-view.test.mjs`, `tests/view/program-editor.test.mjs`; `tests/view/spells-pick.test.mjs` and `tests/view/icons.test.mjs` until slice 13; `tests/sim/counter.test.mjs` and `tests/sim/tiers.test.mjs` until slice 7 brings the branches. The trees are empty until slice 7, so the running game shows the change whole only then; slice 7 takes over the walk of To do, point 2, and slice 13 that of the icons and of the pick.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/data/actions.ts` · `src/browser/sim/data/skills.ts` · `src/browser/sim/data/archetypes.ts` · `src/browser/sim/program.ts` · `src/browser/sim/program-check.ts` · `src/browser/sim/saved-game.ts` · `src/browser/sim/combat.ts` · `tests/sim/saved-game-fixture.mjs` · `tests/sim/effect-spells.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:282-563` from AI in tests to the end · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `src/browser/AGENTS.md` · `guidelines/coding-content-data.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md:198-198` Trust boundaries, src/browser/sim/saved-game.ts · `.runs/task-cycles/skutki-w-walce-i-czary/task.md:38-46` To do, point 2 · `.runs/task-cycles/skutki-w-walce-i-czary/task.md:268-268` Context, the closed lists · `foundations/decisions.md:7950-7968` D-150 · `foundations/decisions.md:8086-8134` D-177 · `foundations/decisions.md:11564-11603` D-309 · `foundations/decisions.md:9251-9266` D-487 · Foundation entries, rows 1, 4, 8, 9, 10 and 18 · `foundations/invariants.md:957-965` nature-energy-range · `src/browser/sim/saved-game.ts:340-370` COMBAT_VERBS · `src/browser/sim/combat-spells.ts`
- **Model:** same — two spells cross the data, the check, the refusal, the engine and the load
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts` and `src/browser/sim/program-check.ts`
- **Checks:** `npm test -- tests/sim/effect-spells.test.mjs` · `npm test -- tests/sim/combat-effects.test.mjs` · `npm test -- tests/sim/combat-spells.test.mjs` · `npm test -- tests/sim/rule-signs.test.mjs` · `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/sim/carried-versions.test.mjs` · `npm test -- tests/view/icon-credits.test.mjs` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 2 · Slice 4 · Slice 5 · Foundation entries, rows 1, 4, 8, 9, 10 and 18

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Mag używa w walce także „Żaru”, który podpala stworzenie — 3 obrażenia na turę przez 4 tury stworzenia — i „Szronu”, który spowalnia je na 4 tury; żadnego z nich nie da się rzucić, póki trwa jego skutek, a „Zawierucha” rzucona znowu odświeża ogłuszenie jak dziś. — D-582
- Settlements to record, row 3 — „Żar” i „Szron”, póki trwa ich skutek, odmawiają istniejącym powodem „trwa walka”, bez nowych słów odmowy. — D-309
- Settlements to record, row 5 — Pierwsza napaść niedźwiedzia wnosi do Wiedzy czary „Żar” i „Szron”. — D-121
- Settlements to record, row 7 — „Żar” rozwija własne drzewo „Rzucanie czaru Żar”, a „Szron” — „Rzucanie czaru Szron”, oba w predyspozycjach „Maga żywiołów”. — D-150
- Settlements to record, row 8 — Treść drzew „Rzucanie czaru Żar” i „Rzucanie czaru Szron” — progi, rzędy, gałęzie-liczby, ceny i skutki, z trzema nowymi rodzajami skutku — jak w punkcie 3 *To do*. — D-495

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. D-580 „How do the offensive spells of the mage differ?” — D-580
- Foundation entries, row 4 — 4. D-144: „Żar”, „Szron” and the second cast of the three spells; where 600 words do not hold it, an entry of its own with its own question — D-144
- Foundation entries, row 8 — 8. D-309: a spell whose effect lasts refuses with „trwa walka” — D-309
- Foundation entries, row 9 — 9. D-150: the two new trees and what grows them — D-150
- Foundation entries, row 10 — 10. D-495: the thresholds of the two new trees — D-495
- Foundation entries, row 18 — 18. D-121: the first attack of the bear brings the bear, „Żar” and „Szron”; *Verification* and *Rationale* — D-121
