# Handoff — executor-29

You are the executor of slice 29 of one task cycle of the-way: variant "a slice, or the retry of a slice".
The person who requested the cycle delegated intermediate choices to the orchestrator; send
questions back to the orchestrator, never to a human.

- Worktree (your working directory, run every command from it): .runs/worktrees/wytwarzanie-rzemieslnika
- Method: .the-way/task-cycle/change/SKILL.md — read it, and the files it names only when the step or variant that names them comes.
- Stage and boundary: make slice 29 alone, commit it, and return.
- Slice base: d96dcd4952c6fa2879d8d46c69115f3d95574819
- Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md (the passages your slice needs are copied below). Plan: docs/task-cycles/wytwarzanie-rzemieslnika/plan.md (your section is copied below; do not open the plan). Spec: none.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-29-report.md. The report file is an input of the cycle's scripts (task-cycle/remarks_check.py reads it): write it as a file.
- Your directory for working copies: .runs/executor-29/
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
- If you change TypeScript under src/browser/, also run `npm test -- tests/sim/content-identifiers.test.mjs` and `npm test -- tests/sim/rules.test.mjs`: no file outside sim/data may name an item, skill, archetype or other content by identifier or word.
- Memory is short: one test run at a time; Node tests with at most 3 processes (`--test-concurrency=3` for every `node --test` run), the same tests as otherwise; before a full set of tests check the free memory and under 6 GB wait in the background, checking every minute; a background command killed for lack of memory is not a failed test: run it again later. A browser may be opened, one at a time, only while at least 6 GB is free; say in the report what that left unchecked.
- Every file you read or edit for this slice lies under  ; a path under src or tests is the main checkout and must never be edited.
- Another branch starts from this one: never rewrite a commit (no rebase, no amend, no reset below your slice base); correct with new commits. Do not change src/browser/sim/combat.ts, combat-spells.ts or combat-line.ts; if your slice needs one of them, return and say so.
- Other branches (a new scene, four defects from play) run beside this one; whoever merges later merges main. Do not merge or fetch yourself.
- Do not make a full `progression` measurement unless your slice asks for it.

## Your section of the plan (word for word)

### Slice 29 — „Oszczędne krzesanie” spares a use of the flint by a chance of its own generator

- **Goal:** With bought ranks of „Oszczędne krzesanie” a finished „Skrzesaj” leaves the flint's use untaken with a chance of 25 % a rank, drawn at the end of the lighting from a generator of its own in the state of the map run, seeded from the run's seed like the others („one generator for each kind of draw”, D-22), so no other draw moves. With no rank nothing is drawn. The practice, the pieces and the price are as without the branch. The generator is a new field of the map run and of its saved shape under version 27: the strict load asks for it, the reader of older saves lists it among the fields it skips, since outings end at the carrying and the next map run makes its own. The tests start red: one seed gives one result on every run and another seed another; at rank 2 some lightings of a long run spare a use and some do not; the draws of gathering, attacks and pieces stay the same with and without the branch.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/run.ts` · `src/browser/sim/landing.ts` · `src/browser/sim/saved-game.ts` · `tests/sim/flint.test.mjs` · `tests/sim/saved-game-fixture.mjs` · `tests/sim/carried-fields.test.mjs` · `tests/sim/simulation-randomness.test.mjs` · `tests/sim/map-run-repeatability.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:282-563` from AI in tests to the end · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `src/browser/AGENTS.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md:198-198` Trust boundaries, src/browser/sim/saved-game.ts · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:55-57` To do, point 3, the branch and its generator · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:117-117` To do, point 10, the new fields · `foundations/decisions.md:6142-6201` D-22 · `foundations/invariants.md:176-185` simulation-randomness · `foundations/invariants.md:165-174` map-run-repeatability · `foundations/invariants.md:1047-1055` save-version · Foundation entries, rows 6 and 14 · `src/browser/sim/random.ts` · `src/browser/sim/saved-game.ts:1235-1290` MAP_RUN_KEYS · `src/browser/sim/saved-game.ts:1385-1430` the generators read
- **Model:** cheaper
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`
- **Checks:** `npm test -- tests/sim/flint.test.mjs` · `npm test -- tests/sim/carried-fields.test.mjs` · `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/sim/simulation-randomness.test.mjs` · `npm test -- tests/sim/map-run-repeatability.test.mjs` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 28

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — „Mocne wiązanie” i „Naprawa” stoją w drzewie broni, a „Sprawne ręce” w każdym z trzech drzew wytwarzania i skraca wytwarzanie rzeczy swojego rodzaju. — D-145, D-496, D-379, D-562
- Settlements to record, row 4 — Krzesiwo leży w plecaku, każde skończone „Skrzesaj” zdejmuje mu jedno użycie, a krzesiwo pęka przy granicy użyć swojego egzemplarza; to wyjątek od zasady, że czynność bierze egzemplarz z wyposażenia. — D-145, D-561, D-451
- Settlements to record, row 10 — Treść czterech drzew rzemieślnika — progi, rzędy, gałęzie, stopnie, ceny, skutki, z gałęzią, która nie jest liczbą, w każdym drzewie — i ustawienia „Skrzesaj” i krzesiwa jak w punktach 1, 3, 4 i 5 *To do*. — D-495, D-496, D-379, D-562
- Settlements to record, row 14 — „Naostrz — {narzędzie}” (gałąź „Ostrzenie” drzewa narzędzi) i „Załataj — {ubranie}” (gałąź „Łatanie” drzewa ubrań): cele, to, co zużywają i cofają, kiedy się nie wykonują, grupa „Wytwarzanie” po „Napraw”, wejście do Zrozumienia z drzewem; dane oznaczają do ostrzenia tylko narzędzie trzymane w egzemplarzach, a do łatania tylko ubranie. — D-145, D-561, D-469, D-121, D-290

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 6 — new decision — how a flint wears, and how „Naostrz” and „Załataj” give wear back; the overflow of D-145, which has 553 of 600 words — D-561
- Foundation entries, row 14 — new decision — the effects and prices of the branches of the craftsman's four trees, as D-497 and D-498 are for theirs — D-562

## Passages of the task your section reads (word for word)

### task.md lines 55-57

     - od poziomu 3 (6 wprawy): „Oszczędne krzesanie” (nowa) — ceny 1, 1 — +25 punktów procentowych szansy na stopień, że skończone „Skrzesaj” nie zdejmie użycia krzesiwa; opis „Krzesiwo zużywa się wolniej”; podgląd „0 → 25 % szansy”.
     - od poziomu 5 (30 wprawy): „Sucha hubka” (nowa; gałąź, która nie jest liczbą) — cena 3 — „Skrzesaj — ognisko” nie bierze patyków, jak „Zapal — ognisko” z „Czystym płomieniem” (D-63); opis „Rozpala ognisko krzesiwem bez zużywania patyków”; bez podglądu „teraz → po kupnie”.
   - Nowe gałęzie-liczby wytwarzania podnoszą liczbę egzemplarza przy jego wytworzeniu, ze stopni, które wytwórca ma w tej chwili, jak dziś „Mocne wiązanie” (D-473): egzemplarz zachowuje ją na zawsze, a stopień kupiony później nie zmienia egzemplarzy już zrobionych. Szansa „Oszczędnego krzesania” to nowy rodzaj losowania, więc ma własny generator liczb losowych w stanie przejścia mapy i w zapisie stanu gry (D-22: „one generator for each kind of draw”).

### task.md lines 117-117

   - **Nowe pola.** Egzemplarz krzesiwa w skrzynce czytnik przenosi jak każdy egzemplarz, z liczbą użyć, skróceniem i zużyciem; zapis bez krzesiwa nie dostaje żadnego. Generator szansy „Oszczędnego krzesania” (punkt 3) stoi na liście pól pomijanych, bo należy do przejścia mapy, a wyprawy i pętle przy przeniesieniu się kończą; następne przejście zakłada własny. Zapis bez niego niczego nie traci.

