# Handoff — executor of slice 7

You make one slice of a task cycle of the-way. The user delegated intermediate choices to the cycle's orchestrator; you never ask the human.

- Worktree (work from its root, and only in it): `.runs/worktrees/skutki-w-walce-i-czary`.
- Method: `.the-way/task-cycle/change/SKILL.md` in the worktree, read whole; your variant: "a slice, or the retry of a slice".
- Stage: slice 7 of the plan and nothing beyond it. Commit your work by path.
- Frozen task: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/task.md`; plan: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/plan.md` (do not open the plan; your section is copied below).
- Orchestrator's answers: trust boundary of the cycle — the saved game and the carrying files of `simulation`; irreversible operation — none; no open design choice.
- Report: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/executor-7-report.md`. The report file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. The other files of the record directory are not yours to read.
- Your directory for working copies: `.runs/executor-7/`.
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

- The branch holds slice 6 (ef698097: the two spells, their empty trees, the refusal) and parts 31 and 33 of the other task; find a named place in code by search, not by a line range. Current ranges in `foundations/decisions.md`: D-548 4580-4597, D-438 6709-6728, D-143 7735-7757, D-144 7759-7828, D-582 8116-8129, D-195 8352-8364, D-493 8708-8723, D-495 8741-8757, D-496 8759-8773, D-497 8775-8790, D-498 8792-8805, D-581 8845-8858, D-120 8931-8972, D-121 8974-9085, D-128 9255-9313, D-249 10950-10976, D-488 14477-14492.
- Other agents work at the same time in other worktrees of this task. Run focused test files only, one at a time, never two builds of your own at once; never the full gate and never the full `progression`. `node_modules` is installed. Red before your change, from unfinished parts 37–39 of the other task: `tests/balance/pieces.test.mjs`, `tests/view/scene-picture.test.mjs`, `repair-pick.test.mjs`; measure others on your slice's base.
- Rows of the plan: 11 is D-496, 12 D-497, 13 D-581, 14 D-379, 15 D-199, 21 D-493.
- Your walk in the browser: one browser at a time on this computer and at least 6 GB free; slice 8 walks too, so end your start of the game as soon as your walk is done.

## Your section of the plan (word for word)

### Slice 7 — the six branches of „Rzucanie czaru Żar” and „Rzucanie czaru Szron” act

- **Goal:** Stage 2. Two statements slice 6 left stale follow: the doc of `castInCombat` in `src/browser/sim/combat-spells.ts` names „Żar” and „Szron” among the spells that do nothing at once, and the head comment of `tests/sim/combat-effects.test.mjs` no longer says that no spell carries burning or slowing. The comment of `creatureTurnWords` in `src/browser/view/combat-line.ts` that a turn is lost to „Zawierucha” names slowing too. In the trees slice 6 brought (`emberSpell` and `frostSpell`, thresholds 5, 15, 30, 55, 90, still with no branch) stand, in this order: „Mocniejszy żar”, tier 1, prices 1, 1, +1 damage of the burn a turn, „Żar parzy mocniej”, preview „3 obrażenia → 4 obrażenia”; „Dłuższy żar”, tier 2, prices 1, 2, +1 turn of burning, „Żar tli się dłużej”, „4 tury → 5 tur”; „Podsycenie”, tier 5, price 3, „Iskra podsyca żar”; „Tańszy szron”, tier 1, prices 1, 1, −5 nature energy by the kind `spellEnergy`, „Szron kosztuje mniej energii natury”, „25 energii natury → 20 energii natury”; „Dłuższy szron”, tier 2, prices 1, 2, +2 turns of slowing, „Szron trzyma dłużej”, „4 tury → 6 tur”; „Kruchy lód”, tier 5, price 3, „Iskra mocniej rani spowolnione stworzenie”. The kinds of effect in `src/browser/sim/data/branch-effects.ts` gain three numbers — damage of a burn a turn, turns of a burn, turns of a slow — and two that are no number. „Podsycenie”: each „Iskra” that hits a burning creature and does not beat it adds one turn to the burn, with no limit. „Kruchy lód”: „Iskra” on a slowed creature deals 3 more, beside „Mocniejsza iskra”. A creature burns or is slowed while at least one turn of that effect is left. The forms „tura”, „tury”, „tur” stand in the data. The two branches with no number show a price alone on Postać and no tiles of steps on Wiedza. The paragraph of a fight gets no new sentence. Martwa strefa and its rungs suppress both new trees (`suppresses` of `deadZone` in `src/browser/sim/data/maps.ts`), so there neither the spells nor their branches act; `tests/sim/suppression.test.mjs` lists the suppressed trees and actions by hand and gains them. The points of each tree buy 5 of its 8 (63 %). Failing test first, a new file, with the example of the task for a mage of state S1. This slice's walk, in both layouts, covers also what slice 3 left to it — in a fight with the bear, the sentences of casting, of each turn of an effect and of its end — and what slice 6 left — the two spells in a program, their trees on Postać and on Wiedza; slice 13 walks the icons and the pick.
- **Change:** `tests/sim/combat-effects.test.mjs` · `src/browser/view/combat-line.ts` · `src/browser/sim/data/skills.ts` · `src/browser/sim/data/branch-effects.ts` · `src/browser/sim/combat.ts` · `src/browser/sim/combat-spells.ts` · `src/browser/sim/data/maps.ts` · `tests/sim/effect-branches.test.mjs` · `tests/sim/tiers.test.mjs` · `tests/sim/suppression.test.mjs` · `tests/view/spell-trees.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:282-563` from AI in tests to the end · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `src/browser/AGENTS.md` · `guidelines/coding-content-data.md` · `guidelines/styleguide-browser-view.md:1-104` styleguide, its opening rules · `guidelines/styleguide-browser-view.md:1596-1630` The screen Postać · `guidelines/styleguide-browser-view.md:1693-1714` The screen Wiedza · `.runs/task-cycles/skutki-w-walce-i-czary/task.md:38-41` To do, point 2, the two spells · `.runs/task-cycles/skutki-w-walce-i-czary/task.md:47-60` To do, points 3 and 4 · `.runs/task-cycles/skutki-w-walce-i-czary/task.md:61-71` To do, point 5, the turns of effects · `foundations/decisions.md:8819-8860` D-120 · Foundation entries, rows 11, 12, 13, 14, 15 and 21 · `foundations/decisions.md:8611-8626` D-493 · `foundations/decisions.md:8677-8693` D-497 · `foundations/decisions.md:8695-8708` D-498 · `foundations/invariants.md:1447-1455` function-and-file-size · `.claude/skills/loop2-play/SKILL.md` · `.the-way/task-cycle/change/ui_check.md`
- **Model:** same — two branches change what one spell does to another's effect
- **Risk:** none
- **Checks:** `npm test -- tests/sim/effect-branches.test.mjs` · `npm test -- tests/sim/combat-effects.test.mjs` · `npm test -- tests/sim/tiers.test.mjs` · `npm test -- tests/sim/counter.test.mjs` · `npm test -- tests/sim/cheaper-spells.test.mjs` · `npm test -- tests/sim/suppression.test.mjs` · `npm test -- tests/view/spell-trees.test.mjs` · `npm test -- tests/view/knowledge-trees.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · the walk · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 6 · Foundation entries, rows 11, 12, 13, 14, 15 and 21

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 8 — Treść drzew „Rzucanie czaru Żar” i „Rzucanie czaru Szron” — progi, rzędy, gałęzie-liczby, ceny i skutki, z trzema nowymi rodzajami skutku — jak w punkcie 3 *To do*. — D-581
- Settlements to record, row 9 — Gałęzie, które nie są liczbą, nowych drzew zmieniają działanie skutku, gdy spotka go „Iskra”: „Podsycenie” dokłada podpaleniu turę, gdy „Iskra” trafi płonące stworzenie i go nie pokona, a „Kruchy lód” dodaje 3 obrażenia „Iskry” spowolnionemu stworzeniu. — D-581

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 11 — 11. D-496: the tiers of the six new branches — D-496
- Foundation entries, row 12 — 12. D-497: „Tańszy szron”, with Szron in the title — D-497
- Foundation entries, row 13 — 13. D-581: what the other five new branches give, and their prices — D-581
- Foundation entries, row 14 — 14. D-379: its title names D-581 — D-379
- Foundation entries, row 15 — 15. D-199, *Verification* alone: „Podsycenie” and „Kruchy lód” among the branches with a price alone — D-199
- Foundation entries, row 21 — 21. D-493 „Do the points of a character skill buy its whole tree?” — D-493
