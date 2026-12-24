# Handoff — executor of slice 11

You make one slice of a task cycle of the-way. The user delegated intermediate choices to the cycle's orchestrator; you never ask the human.

- Worktree (work from its root, and only in it): `.runs/worktrees/skutki-w-walce-i-czary-wpisy`.
- Method: `.the-way/task-cycle/change/SKILL.md` in the worktree, read whole; your variant: "a slice, or the retry of a slice".
- Stage: slice 11 of the plan and nothing beyond it. Commit your work by path.
- Frozen task: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/task.md`; plan: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/plan.md` (do not open the plan; your section is copied below).
- Orchestrator's answers: trust boundary of the cycle — the saved game and the carrying files of `simulation`; irreversible operation — none; no open design choice.
- Report: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/executor-11-report.md`. The report file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. The other files of the record directory are not yours to read.
- Your directory for working copies: `.runs/executor-11/`.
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

- The branch holds slices 6–8 and 10 and parts 31 and 33 of the other task (54d1999f); find a named place in code by search, not by a line range. Current ranges in `foundations/decisions.md`: D-213 702-791, D-206 4033-4101, D-548 4580-4597, D-143 7735-7757, D-144 7759-7828, D-150 8003-8025, D-580 8090-8114, D-582 8116-8129, D-495 8741-8757, D-581 8845-8858, D-121 8974-9085, D-128 9255-9313, D-290 11468-11501, D-309 11676-11716, D-440 14537-14586.
- Other agents work at the same time in other worktrees of this task. Run focused test files only, one at a time, never two builds of your own at once; never the full gate and never the full `progression`. `node_modules` is installed. Red before your change, from unfinished parts 37–39 of the other task: `tests/balance/pieces.test.mjs`, `tests/view/scene-picture.test.mjs`, `repair-pick.test.mjs`; measure others on your slice's base.
- Your worktree is a side worktree, on its own branch; the orchestrator brings your commits to the task branch.
- Slice 9 is made at the same time in another worktree, so do not run `tests/sim` or `tests/view` whole: run your ten files, and the orchestrator runs the two directories after both slices stand on the task branch.
- Rows of the plan: 9 and 10 are D-495, D-496, D-497 and D-581, 11 D-143, 12 D-128, 13 D-581, 16 D-143, 17 D-128, 18 D-121, 20 D-290.

## Your section of the plan (word for word)

### Slice 11 — the tests that list the content by hand know the two spells, the two trees and the new event

- **Goal:** Stage 2. The tests of the simulation that write the content out by hand pass, each with the new things in their places, by hand and not read from the data: the actions `ember` („Żar”) and `frost` („Szron”) right after „Zawierucha” in the kinds a program accepts and in the group „Żywność i walka”; the identifiers of the two actions, two skills and six branches in the tripwire and in the register of names; the skills `emberSpell` and `frostSpell` last, with thresholds 5, 15, 30, 55, 90, and last among the predispositions of the mage alone, so any place counted from the end moves by two; the two skills with practice 0 at a new mage; the prices, tiers, descriptions and previews of the branches where a list holds every branch; the revealing event of the set of combat, an attack of any creature (`attackedByAny`), and the bear's attack at the two spells. A craftsman's rule with „Żar” or „Szron” gives „robi to mag”; the test shows the reason comes with no code of its own. Quotations of D-143, D-121, D-128, D-150 and D-290 follow the changed sentences; a count word in a quotation of D-495 stays for slice 14. When the files above pass and slice 9 is committed, `tests/sim` and then `tests/view` run once each, whole, in the background; red there may be only the six files slice 12 repairs and `tests/view/spells-pick.test.mjs` and `tests/view/icons.test.mjs`, which slice 13 repairs; any other failure is named in the report with its file.
- **Change:** `tests/sim/program-closed-lists.test.mjs` · `tests/sim/content-identifiers.test.mjs` · `tests/sim/former-names.test.mjs` · `tests/sim/rule-pick-data.test.mjs` · `tests/sim/skills.test.mjs` · `tests/sim/archetypes.test.mjs` · `tests/sim/data.test.mjs` · `tests/sim/spells-data.test.mjs` · `tests/sim/archetype-reason.test.mjs` · `tests/sim/team.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Changing an existing test · `.runs/task-cycles/skutki-w-walce-i-czary/task.md:44-46` To do, point 2, the pick, the revelation and the trees · `.runs/task-cycles/skutki-w-walce-i-czary/task.md:47-57` To do, point 3 · `.runs/task-cycles/skutki-w-walce-i-czary/task.md:120-120` To do, point 12, the tests · `.runs/task-cycles/skutki-w-walce-i-czary/task.md:322-323` Questions carried to cycle, the craftsman · Foundation entries, rows 9, 10, 11, 12, 13, 16, 17, 18 and 20 · `foundations/invariants.md:236-245` content-identifiers
- **Model:** same — the human accepts a higher cost for speed, and a failed slice costs a second dispatch
- **Risk:** none
- **Checks:** `npm test -- tests/sim/program-closed-lists.test.mjs` · `npm test -- tests/sim/content-identifiers.test.mjs` · `npm test -- tests/sim/former-names.test.mjs` · `npm test -- tests/sim/rule-pick-data.test.mjs` · `npm test -- tests/sim/skills.test.mjs` · `npm test -- tests/sim/archetypes.test.mjs` · `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/spells-data.test.mjs` · `npm test -- tests/sim/archetype-reason.test.mjs` · `npm test -- tests/sim/team.test.mjs` · `npm test -- tests/sim` and `npm test -- tests/view` in the background, one after the other · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 7 · Slice 8 · Foundation entries, rows 9, 10, 11, 12, 13, 16, 17, 18 and 20

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 5 — Pierwsza napaść niedźwiedzia wnosi do Wiedzy czary „Żar” i „Szron”. — D-121
- Settlements to record, row 6 — W wyborze panelu reguły „Żar” i „Szron” stoją w grupie „Żywność i walka”, za „Zawieruchą”. — D-290
- Settlements to record, row 7 — „Żar” rozwija własne drzewo „Rzucanie czaru Żar”, a „Szron” — „Rzucanie czaru Szron”, oba w predyspozycjach „Maga żywiołów”. — D-150
- Settlements to record, row 8 — Treść drzew „Rzucanie czaru Żar” i „Rzucanie czaru Szron” — progi, rzędy, gałęzie-liczby, ceny i skutki, z trzema nowymi rodzajami skutku — jak w punkcie 3 *To do*. — D-495, D-496, D-497, D-581
- Settlements to record, row 9 — Gałęzie, które nie są liczbą, nowych drzew zmieniają działanie skutku, gdy spotka go „Iskra”: „Podsycenie” dokłada podpaleniu turę, gdy „Iskra” trafi płonące stworzenie i go nie pokona, a „Kruchy lód” dodaje 3 obrażenia „Iskry” spowolnionemu stworzeniu. — D-495, D-496, D-497, D-581
- Settlements to record, row 11 — Pierwsza napaść dowolnego stworzenia odkrywa podstawowy zestaw walki — „Uderz”, „Kopnij”, „Odskocz”, „Załóż”, „Iskra”, „Podmuch”, „Zdrowie poniżej”, „Przeciwnik ma poniżej” i „Puste” — a każde stworzenie odkrywa siebie przy swojej pierwszej napaści. — D-143
- Settlements to record, row 12 — Napaść dowolnego stworzenia, bez nazwy stworzenia, jest w danych gry osobnym rodzajem zdarzenia, które odkrywa rzeczy. — D-128

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 9 — 9. D-150: the two new trees and what grows them — D-150
- Foundation entries, row 10 — 10. D-495: the thresholds of the two new trees — D-495
- Foundation entries, row 11 — 11. D-496: the tiers of the six new branches — D-496
- Foundation entries, row 12 — 12. D-497: „Tańszy szron”, with Szron in the title — D-497
- Foundation entries, row 13 — 13. D-581: what the other five new branches give, and their prices — D-581
- Foundation entries, row 16 — 16. D-143: the first attack of any creature brings the set of combat, each creature itself — D-143
- Foundation entries, row 17 — 17. D-128: an attack of any creature is a kind of revealing event — D-128
- Foundation entries, row 18 — 18. D-121: the first attack of the bear brings the bear, „Żar” and „Szron”; *Verification* and *Rationale* — D-121
- Foundation entries, row 20 — 20. D-290: „Żar” and „Szron” after „Zawierucha” — D-290
