# Handoff — executor-15

You are the executor of slice 15 of one task cycle of the-way: variant "a slice, or the retry of a slice".
The person who requested the cycle delegated intermediate choices to the orchestrator; send
questions back to the orchestrator, never to a human.

- Worktree (your working directory, run every command from it): .runs/worktrees/wytwarzanie-rzemieslnika
- Method: .the-way/task-cycle/change/SKILL.md — read it, and the files it names only when the step or variant that names them comes.
- Stage and boundary: make slice 15 alone, commit it, and return.
- Slice base: da904cb1cf98df57621449fd9e10024fa69587d2
- Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md (the passages your slice needs are copied below). Plan: docs/task-cycles/wytwarzanie-rzemieslnika/plan.md (your section is copied below; do not open the plan). Spec: none.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-15-report.md. The report file is an input of the cycle's scripts (task-cycle/remarks_check.py reads it): write it as a file.
- Your directory for working copies: .runs/executor-15/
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
- The computer is short of memory: run one test run at a time and do not start a browser (no Playwright, no local game, no view walk) until told otherwise; say in the report what that left unchecked.
- Other branches (a new scene, four defects from play) run beside this one; whoever merges later merges main. Do not merge or fetch yourself.
- Do not make a full `progression` measurement unless your slice asks for it.

## Your section of the plan (word for word)

### Slice 15 — the editing of a rule counts the craftsman's branches

- **Goal:** The tests of the editing of a rule that need a maker pass again with a craftsman: in a map run the time of a making follows „Sprawne ręce” of the tree the thing belongs to, −2 minutes a rank — the club by the branch of the weapons' tree, the rope by that of the tools' tree, the bandage by none — and „Napraw” is picked, and shows its target „Tłuk (1 sznur)”, in the map run of a craftsman that bought „Naprawa” of „Wytwarzanie broni”. Each test keeps what it proves; no product code changes.
- **Change:** `tests/view/repair-pick.test.mjs` · `tests/view/program-editor.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:282-563` from AI in tests to the end · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md:1-104` styleguide, its opening rules · `guidelines/styleguide-browser-view.md:1517-1543` Program editor and the editing of a rule · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:37-52` To do, point 3, the weapons, the tools and the clothing · `foundations/decisions.md:7275-7303` D-387 · `foundations/decisions.md:11671-11690` D-363 · Foundation entries, row 14
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/repair-pick.test.mjs` · `npm test -- tests/view/program-editor.test.mjs` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 14

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — „Mocne wiązanie” i „Naprawa” stoją w drzewie broni, a „Sprawne ręce” w każdym z trzech drzew wytwarzania i skraca wytwarzanie rzeczy swojego rodzaju. — D-145, D-496, D-379, D-562
- Settlements to record, row 10 — Treść czterech drzew rzemieślnika — progi, rzędy, gałęzie, stopnie, ceny, skutki, z gałęzią, która nie jest liczbą, w każdym drzewie — i ustawienia „Skrzesaj” i krzesiwa jak w punktach 1, 3, 4 i 5 *To do*. — D-495, D-496, D-379, D-562

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 14 — new decision — the effects and prices of the branches of the craftsman's four trees, as D-497 and D-498 are for theirs — D-562

## Passages of the task your section reads (word for word)

### task.md lines 37-52

   - **Wytwarzanie broni** — progi 3, 8, 15, 25, 40, 60, 85, 115 → 8 punktów, drzewo kosztuje 12 → 67 %.
     - od poziomu 1: „Mocne wiązanie” (dziś) — ceny 1, 1, 2 — +5 ciosów, które znosi tłuk albo włócznia (broń oznaczona do wiązania), przy wytworzeniu.
     - od poziomu 1: „Sprawne ręce” (dziś, odtąd dla broni) — ceny 1, 2 — −2 min wytwarzania każdej broni na stopień (tłuk i włócznia 15 → 13 → 11 min, noże 10 → 8 → 6 min); opis „Krótsze wytwarzanie broni”.
     - od poziomu 4 (15 wprawy): „Naprawa” (dziś; gałąź, która nie jest liczbą) — cena 3 — otwiera „Napraw — {rzecz}”; opis „Sznur cofa 10 ciosów zużycia tłuka albo włóczni.”, bo dzisiejszy mówi tylko o tłuku.
     - od poziomu 6 (40 wprawy): „Ostra krawędź” (nowa) — cena 2 — +2 obrażenia każdej wytworzonej broni, przy wytworzeniu; opis „Wytwarzana broń zadaje większe obrażenia — stopień dodaje je przy wytworzeniu”; podgląd „0 → 2 dodatkowe obrażenia”.
   - **Wytwarzanie narzędzi** — progi 5, 12, 22, 35, 55, 80, 110, 145, 185 → 9 punktów, drzewo kosztuje 14 → 64 %.
     - od poziomu 1: „Sprawne ręce” (dziś, odtąd dla narzędzi) — ceny 1, 2 — −2 min wytwarzania każdego narzędzia na stopień (sznur i krzesiwo 10 → 8 → 6 min, toporek 15 → 13 → 11, nosidło 20 → 18 → 16); opis „Krótsze wytwarzanie narzędzi”.
     - od poziomu 3 (12 wprawy): „Wytrzymałe narzędzia” (nowa) — ceny 1, 1, 2 — +5 użyć toporka albo krzesiwa na stopień, przy wytworzeniu; opis „Wytwarzane narzędzie znosi więcej użyć — stopień dodaje je przy wytworzeniu”; podgląd „0 → 5 dodatkowych użyć”.
     - od poziomu 4 (22 wprawy): „Ostrzenie” (nowa; gałąź, która nie jest liczbą) — cena 3 — otwiera „Naostrz — {narzędzie}” (punkt 12); opis „Kamień cofa 10 użyć zużycia toporka.”; bez podglądu „teraz → po kupnie”.
     - od poziomu 5 (35 wprawy): „Ostrzejsze narzędzia” (nowa) — ceny 2, 2 — +1 min, o którą toporek skraca zbieranie patyka, a krzesiwo „Skrzesaj”, na stopień, przy wytworzeniu; opis „Wytwarzane narzędzie bardziej skraca swoją czynność”; podgląd „0 → 1 min szybciej”.
   - **Wytwarzanie ubrań** — progi 3, 8, 15, 25, 40, 60, 85, 115, 150, 190 → 10 punktów, drzewo kosztuje 15 → 67 %.
     - od poziomu 1: „Sprawne ręce” (dziś, odtąd dla ubrań) — ceny 1, 2 — −2 min wytwarzania każdego ubrania i tarczy na stopień (czapka 10 → 8 → 6 min, kaftan z futra 25 → 23 → 21); opis „Krótsze wytwarzanie ubrań i tarczy”.
     - od poziomu 2 (3 wprawy): „Ciepły splot” (nowa) — ceny 1, 1, 2 — +2 punkty procentowe ocieplenia każdego ubrania na stopień, przy wytworzeniu (kaftan ze skóry 26 → 28 → 30 → 32 %); opis „Wytwarzane ubranie lepiej chroni przed chłodem — stopień dodaje to przy wytworzeniu”; podgląd „0 → 2 % ocieplenia więcej”.
     - od poziomu 4 (15 wprawy): „Trwałe szwy” (nowa) — ceny 1, 2 — +120 minut noszenia każdego ubrania na stopień, przy wytworzeniu; opis „Wytwarzane ubranie dłużej się nie niszczy — stopień dodaje to przy wytworzeniu”; podgląd „0 → 120 min dłużej”.
     - od poziomu 5 (25 wprawy): „Łatanie” (nowa; gałąź, która nie jest liczbą) — cena 3 — otwiera „Załataj — {ubranie}” (punkt 12); opis „Włókno cofa 120 minut zużycia noszonego ubrania.”; bez podglądu „teraz → po kupnie”.
     - od poziomu 6 (40 wprawy): „Mocna tarcza” (nowa) — cena 2 — +5 ciosów, które znosi tarcza, przy wytworzeniu; opis „Wytwarzana tarcza znosi więcej ciosów”; podgląd „0 → 5 dodatkowych ciosów”.

