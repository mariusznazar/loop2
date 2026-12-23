# Handoff — executor-31

You are the executor of slice 31 of one task cycle of the-way: variant "a slice, or the retry of a slice".
The person who requested the cycle delegated intermediate choices to the orchestrator; send
questions back to the orchestrator, never to a human.

- Worktree (your working directory, run every command from it): .runs/worktrees/wytwarzanie-rzemieslnika
- Method: .the-way/task-cycle/change/SKILL.md — read it, and the files it names only when the step or variant that names them comes.
- Stage and boundary: make slice 31 alone, commit it, and return.
- Slice base: 1afddb1d56bc67289fb6eed6381857b5a343e76f
- Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md (the passages your slice needs are copied below). Plan: docs/task-cycles/wytwarzanie-rzemieslnika/plan.md (your section is copied below; do not open the plan). Spec: none.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-31-report.md. The report file is an input of the cycle's scripts (task-cycle/remarks_check.py reads it): write it as a file.
- Your directory for working copies: .runs/executor-31/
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

### Slice 31 — the simulation's tests that list every action know the four new ones

- **Goal:** The tests of the simulation that write the actions out by hand pass with „Skrzesaj — ognisko”, „Skrzesaj — {rzecz}”, „Naostrz” and „Załataj” in their places: the closed list of kinds a program accepts, the actions that take a target with their questions of step 2, the groups, the tripwire of the content identifiers, the kinds of revelation, the repertoire of the known archetypes, the list of the curves of practice with „Krzesanie ognia” (2, 6, 14, 30, 60). In the groups both „Skrzesaj” stand right after „Zapal”, „Naostrz” and „Załataj” right after „Napraw” (D-290). A test of the closed list shows a program with each of the four accepted and one with a target the verb does not take refused. The whole of `tests/sim` is run once at the end, in the background; what is still red is named in the report with the slice that mends it. Besides: two test names and one comment still speak of the words of D-380, which holds none since slice 2 — `tests/sim/actions.test.mjs` („... in the words of D-380”), `tests/sim/rule-signs.test.mjs` („each refusal of an action gives the reason of its row in D-380”) and the comment in `tests/sim/drop.test.mjs` („in the words of its row”); this slice renames them without changing a case. Besides (found by slice 15): `tests/sim/actions.test.mjs` (about lines 491-524) still names the removed tree „Wytwarzanie prostych narzędzi” and `toolmaking`; this slice names the craftsman's trees there. Besides (found by slice 28): `tests/sim/skills.test.mjs` (about line 853) expects the craftsman's tree directly before `flameSpell`, where `fireStriking` now stands between; It passes again by its expectation.
- **Change:** `tests/sim/program-closed-lists.test.mjs` · `tests/sim/rule-pick-data.test.mjs` · `tests/sim/content-identifiers.test.mjs` · `tests/sim/data.test.mjs` · `tests/sim/archetype-reason.test.mjs` · `tests/sim/actions.test.mjs` · `tests/sim/skills.test.mjs` · `tests/sim/rule-signs.test.mjs` · `tests/sim/drop.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Changing an existing test · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:69-69` To do, point 5, the group · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:124-124` To do, point 12, the group · `foundations/decisions.md:11356-11389` D-290 · `foundations/decisions.md:9686-9706` D-443 · Foundation entries, rows 10 and 28 · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:53-53` To do, point 3, the curve of Krzesanie ognia · `src/browser/sim/data/actions.ts:90-120` the groups
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/program-closed-lists.test.mjs` · `npm test -- tests/sim/rule-pick-data.test.mjs` · `npm test -- tests/sim/content-identifiers.test.mjs` · `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/archetype-reason.test.mjs` · `npm test -- tests/sim/actions.test.mjs` · `npm test -- tests/sim/skills.test.mjs` · `npm test -- tests/sim` in the background · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 30 · Slice 29

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 6 — Rozpalanie krzesiwem to czynności „Skrzesaj — ognisko” i „Skrzesaj — {rzecz}” w grupie „Ogień”, które rozwijają „Krzesanie ognia”, czwartą umiejętność rzemieślnika z własnym drzewem. — D-560, D-290
- Settlements to record, row 14 — „Naostrz — {narzędzie}” (gałąź „Ostrzenie” drzewa narzędzi) i „Załataj — {ubranie}” (gałąź „Łatanie” drzewa ubrań): cele, to, co zużywają i cofają, kiedy się nie wykonują, grupa „Wytwarzanie” po „Napraw”, wejście do Zrozumienia z drzewem; dane oznaczają do ostrzenia tylko narzędzie trzymane w egzemplarzach, a do łatania tylko ubranie. — D-145, D-561, D-469, D-121, D-290
- Settlements to record, row 21 — Czynność na ognisku ma na stałe własny rodzaj, bo ognisko nie jest przedmiotem z danych; własny rodzaj ma też czynność bez celu. — D-443

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 10 — D-290: the two „Skrzesaj” after „Zapal”, „Naostrz” and „Załataj” after „Napraw” — D-290
- Foundation entries, row 28 — D-443: an action on the campfire and one with no target keep a kind of their own — D-443

## Passages of the task your section reads (word for word)

### task.md lines 69-69

   - Czynności „Skrzesaj — ognisko” i „Skrzesaj — {rzecz}”, której celami są rzeczy do zapalenia z danych gry, stoją w grupie „Ogień” wyboru czynności w edycji reguły (to miejsce D-289 i D-290 nazywają panelem reguły) i rozwijają „Krzesanie ognia” (Q4, 4.1); mag tej umiejętności nie ma, więc ich nie użyje (D-120). W tej grupie stoją zaraz po „Zapal”; trwają 5 minut, jak „Zapal”; odsłania je pierwsze wytworzone krzesiwo, jak pierwszy wytworzony opatrunek odsłania „Opatrz” — więc wchodzą do Zrozumienia dopiero wtedy, gdy rzemieślnik jest w grze — a drzewo „Krzesanie ognia” wchodzi razem z nimi (D-195) (Q13.1).

### task.md lines 124-124

   - Obie stoją w grupie „Wytwarzanie” wyboru panelu reguły po „Napraw”, w kolejności „Wytwórz”, „Napraw”, „Naostrz”, „Załataj” (D-290), i wchodzą do Zrozumienia razem ze swoim drzewem, jak „Napraw” (D-121, D-195). Opisy z danych: „Ostrzy toporek w kieszeni pasa, oddając mu część zużycia.” i „Łata noszone ubranie, oddając mu część zużycia.”; ikony z game-icons.net z wpisami w „Autorzy grafiki” wybiera cykl (D-27, niezmiennik `icon-credits`). W pozostałych miejscach, które wymieniają czynności po nazwie, idą za „Napraw”: cena stoi przy celu — „Naostrz — Toporek (1 kamień)”, „Załataj — {ubranie} (2 włókna)” (D-363) — a pod celem nie ma uwagi o plecaku, bo rzecz leży w wyposażeniu (D-306). Mag tych umiejętności nie ma, więc u niego stoją wyszarzone z powodem z punktu 6.

### task.md lines 53-53

   - **Krzesanie ognia** — progi 2, 6, 14, 30, 60 → 5 punktów, drzewo kosztuje 8 → 63 % (progi i udział jak „Rzucanie czaru Płomyk”, 5 punktów na drzewo za 8; rzędy ma własne — w Płomyku „Czysty płomień” stoi od poziomu 4, a „Tańszy płomyk” od 5, D-496).

