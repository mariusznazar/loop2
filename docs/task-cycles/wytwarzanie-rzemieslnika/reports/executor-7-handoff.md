# Handoff — executor-7

You are the executor of slice 7 of one task cycle of the-way: variant "a slice, or the retry of a slice".
The person who requested the cycle delegated intermediate choices to the orchestrator; send
questions back to the orchestrator, never to a human.

- Worktree (your working directory, run every command from it): .runs/worktrees/wytwarzanie-rzemieslnika
- Method: .the-way/task-cycle/change/SKILL.md — read it, and the files it names only when the step or variant that names them comes.
- Stage and boundary: make slice 7 alone, commit it, and return.
- Slice base: 5680b99d6a2b6e796d03115bc32c6d553b076a1c
- Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md (the passages your slice needs are copied below). Plan: docs/task-cycles/wytwarzanie-rzemieslnika/plan.md (your section is copied below; do not open the plan). Spec: none.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-7-report.md. The report file is an input of the cycle's scripts (task-cycle/remarks_check.py reads it): write it as a file.
- Your directory for working copies: .runs/executor-7/
- cycle.md and the other files of the cycle's record directory are not yours to read, apart from those this handoff names.
- Read everything that the slice's *Read* below names; ranges of foundations/ were measured at the plan's base, so find an entry by its identifier where an earlier slice moved it.

## Working copies (copied from the cycle)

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


## Answers of the cycle's step 4
- Trust boundary: yes — src/browser/sim/saved-game.ts and the carried-*.ts readers, assets/icons/**, /package-lock.json.
- Irreversible operation: no.

## Binding words of the human
- Node tests may run in the background without asking, one test run at a time. Do not run the full gate (`npm test` with no argument); CI on the request is the final gate. Long runs go through run_in_background.
- The deliberately-broken-code test (StrykerJS) does not start with the project's settings; its set of tests is chosen by hand.
- New decisions are numbered from D-560; lower numbers are taken by other branches.
- D-416, D-380, D-96, D-145, D-379 and D-199 are at the limit of 600 words.
- A new action looks in the scene like today's similar one.
- Before you commit, run `npx prettier --check` and `npx eslint` on the files you changed and fix what they report; CI runs both over the whole repository.
- Other branches (a new scene, four defects from play) run beside this one; whoever merges later merges main. Do not merge or fetch yourself.
- Do not make a full `progression` measurement unless your slice asks for it.

## Your section of the plan (word for word)

### Slice 7 — a branch raises any number of a piece at its making, and the level counts up to the fourth

- **Goal:** Two rules of the making hold in the code, with no branch using the first yet. (1) A new kind of branch effect in the data raises one named number of a piece — damage, blows, uses, minutes of shortening, insulation or minutes of wearing — by an amount for each rank the maker holds at that moment, as „Mocne wiązanie” does for blows (D-473). It reaches the kinds whose making the branch's own skill grows and whose row draws that number, so the items follow from the data and no item is named in the code: a branch of „damage” reaches every weapon, one of „blows” in the clothing tree only the shield. A won piece, with no maker, gets nothing. „Mocne wiązanie” keeps its own effect and its mark of binding. (2) The bonus of the maker's level counts only up to level 4 (D-472 as Foundation entries, row 23 changes it): each level above the first, the fourth included, moves the interval; levels 5 and above give points for branches and move nothing. The tests start red: a maker of level 5 and one of the highest level draw what a maker of level 4 draws from the same generator state, and a branch laid in the data by the test raises its number alone. The test „every row of clothing draws its insulation within 0 to 100 …” counts the level bonus to level 4; its three ranks of „Ciepły splot” come with slice 8.
- **Change:** `src/browser/sim/data/skills.ts` · `src/browser/sim/skills.ts` · `src/browser/sim/pieces.ts` · `tests/sim/pieces.test.mjs` · `tests/sim/data.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:282-562` from AI in tests to the end · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `src/browser/AGENTS.md` · `guidelines/coding-content-data.md` · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:57-58` To do, point 3, the piece bonuses and the level bonus · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:519-519` Settlements to record, row 11 · `foundations/decisions.md:14730-14741` D-470 · `foundations/decisions.md:14764-14775` D-472 · `foundations/decisions.md:14777-14788` D-473 · `foundations/invariants.md:1447-1455` function-and-file-size · `foundations/invariants.md:176-185` simulation-randomness · Foundation entries, row 23
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/pieces.test.mjs` · `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/skills.test.mjs` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 6 · Foundation entries, row 23

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 11 — Premia za poziom przy wytworzeniu egzemplarza liczy się tylko do poziomu 4; wyższe poziomy dają punkty na gałęzie, a liczb egzemplarza już nie przesuwają. — D-472

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 23 — D-472: the bonus of the level counts up to the fourth, its *Verification* too — D-472

## Passages of the task your section reads (word for word)

### task.md lines 57-58

   - Nowe gałęzie-liczby wytwarzania podnoszą liczbę egzemplarza przy jego wytworzeniu, ze stopni, które wytwórca ma w tej chwili, jak dziś „Mocne wiązanie” (D-473): egzemplarz zachowuje ją na zawsze, a stopień kupiony później nie zmienia egzemplarzy już zrobionych. Szansa „Oszczędnego krzesania” to nowy rodzaj losowania, więc ma własny generator liczb losowych w stanie przejścia mapy i w zapisie stanu gry (D-22: „one generator for each kind of draw”).
   - Premia za poziom przy wytworzeniu egzemplarza liczy się tylko do poziomu 4: każdy poziom ponad pierwszy, do czwartego włącznie, przesuwa przedział o premię z danych gry, a wyższe poziomy dają punkty na gałęzie i liczb egzemplarza już nie przesuwają (Q13.3 b; zmiana D-472).

### task.md lines 519-519

| 11 | Premia za poziom przy wytworzeniu egzemplarza liczy się tylko do poziomu 4; wyższe poziomy dają punkty na gałęzie, a liczb egzemplarza już nie przesuwają. | sentence of D-472 | Q13.3, z *Not chosen* | cykl wziąłby dzisiejsze premie bez względu na głębokość drzew, a tarcza z najwyższego poziomu zdejmowałaby cały cios niedźwiedzia |

