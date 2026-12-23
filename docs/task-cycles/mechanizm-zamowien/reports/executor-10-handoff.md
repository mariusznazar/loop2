# Handoff: executor of slice 10

The person who requested this task cycle has delegated intermediate choices to the orchestrator.

- Worktree (work from its root): the worktree's root, base of your slice: cf56318e
- Method: `.the-way/task-cycle/change/SKILL.md` — read it whole; your variant is "a slice, or the retry of a slice".
- Your section of the plan stands below, word for word; its *Read* is your selection. Line ranges of code, tests and guidelines in it were measured before earlier slices: where they moved, find the passage by the name given. The current ranges of the foundation entries stand below and hold over the plan's.
- The frozen task, the spec and the plan lie in `docs/task-cycles/mechanizm-zamowien/` (`task.md`, `spec.md`, `plan.md`); read the passages your *Read* names, copied below.
- Write your report to `docs/task-cycles/mechanizm-zamowien/reports/executor-10-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file; only if the write is refused, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-10/`
- `cycle.md` and the other files of the record directory are not yours to read unless named here.
- Limits on running checks, set by the person who started the cycle: do not run the full gate (`npm test` with no argument). One test file is `npm test -- <path>`. Run one test run at a time and at most 3 test processes (`--test-concurrency=3` where you call `node --test` yourself); run long commands in the background. No `progression` measurement. A browser only one at a time, headless, with at least 6 GB of memory free. Never run anything that opens a window on the screen.
- `node_modules` is installed in the worktree. Commit your work by path, in English, in the form of the repository's history.
- Other agents and sessions work in other worktrees: write only in yours.

## Working copies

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

## Your slice

### Slice 10 — the screen Mapy says what an order asks for and what does not go in

- **Goal:** Slice 1 gave a map's data `solving.madeHere` (the items asked for, and a kit `{ name, many }` for several) and `keepsOut`; slice 9 gave the requirement `madeHere` its words in `src/browser/view/status-row.ts`. The comment near line 98 of `src/browser/view/map-lines.ts` that names the order of the header (streak, attacks, pieces in the backpack) gets the pieces made on the map. On the page of a map „Cel” holds after the other bars a bar at zero for each item of the order, „Zrobione tutaj: {przedmiot}” with „0 / {ile}”, a kit's items each on its own, in the data's order, each with the item's icon as a mask in the colour of its text; under the bars of the order the sentence „w tej samej minucie, w której domyka się passa — zapas trzeba utrzymać, nie zdobyć raz” stands once, without the line „{n} × {przedmiot} w plecaku”; where the map asks for pieces in the backpack too, their line carries the sentence already and it is not written twice. The section „Odbiera” stands also on a map with a list alone, and holds „Na tę mapę nie wniesiesz: kamień, patyk, sznur, włókno.”, the whole list with the names of the data joined by „, ”, after the caps and before the lines „gasi:”, in `warning`; the sentence comes from one function that slice 11 reads for its warnings. In the lists „Co daje” and „Postęp” the entry of a map gets one fact after the pieces in the backpack: „{n} × {Przedmiot} do zrobienia” with a capital letter, or „{komplet} do zrobienia” for a kit; the list of items is not there. The points on „Cel”, on „Odbiera” and „Wiersz mapy w listach” of the styleguide's section „The screen Mapy” say so. The new `tests/view/order-page.test.mjs`, which starts red, shows all of this on laid maps, for one item, a kit, an order that also asks for pieces in the backpack, a list with no order and an order with no list. No map of the game has either field, so the running game shows nothing of this and there is nothing to walk through.
- **Change:** `src/browser/view/map-lines.ts` · `src/browser/view/map-page.tsx` · `src/browser/view/catalog-lines.ts` · `src/browser/maps-screen.css` · `guidelines/styleguide-browser-view.md` · `tests/view/order-page.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Behaviour, not implementation · `guidelines/testing.md:282-563` AI in tests to the end · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md:1-104` the opening, Roles and the first rules · `guidelines/styleguide-browser-view.md:1631-1674` The screen Mapy · `guidelines/styleguide-browser-view.md:1281-1288` Bars of the game · `docs/task-cycles/mechanizm-zamowien/task.md:39-46` To do, point 4 · `docs/task-cycles/mechanizm-zamowien/task.md:87-99` Questions to settle, Q19 and Q20 · `docs/task-cycles/mechanizm-zamowien/task.md:351-351` Settlements to record, the entry of a map in the lists · `docs/task-cycles/mechanizm-zamowien/spec.md:163-164` Decision 12, „Cel” and „Odbiera” · `docs/task-cycles/mechanizm-zamowien/spec.md:167-172` Decision 12, the lists · `foundations/decisions.md:11782-11799` D-327 · `foundations/decisions.md:10287-10307` D-188 · `foundations/decisions.md:6440-6483` D-133 · `foundations/invariants.md:236-245` content-identifiers · `src/browser/view/status-row.ts:28-75` the words of a requirement · `src/browser/view/capitalized.ts` · `tests/view/map-page.test.mjs:1-130` the setup of the page
- **Model:** same — the orchestrator of this cycle runs on Sonnet, so the class below it is Haiku; the slice carries rules of its own that a failed retry would stop the cycle on
- **Risk:** none
- **Checks:** `npm test -- tests/view/order-page.test.mjs` · `npm test -- tests/view/map-lines.test.mjs` · `npm test -- tests/view/map-page.test.mjs` · `npm test -- tests/view/catalog-lines.test.mjs` · `npm test -- tests/view/map-catalog.test.mjs` · `npm test -- tests/sim/content-identifiers.test.mjs` · `npm test -- tests/invariants/test_browser_view_token_values.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 1 and 9 · Foundation entries, rows 2, 5, 6, 8 and 17

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — D-133: one bar „Zrobione tutaj: …” after the others, one for a kit — D-133
- Foundation entries, row 5 — D-187: a map's list of items that do not go in; *Rationale* and *Rejected* on the entry cap — D-187
- Foundation entries, row 6 — D-188: the clipped plan counted without the listed items; the sentence of the list — D-188
- Foundation entries, row 8 — D-327: „Cel”, „Odbiera” and the warning of a character that cannot make the thing — D-327
- Foundation entries, row 17 — glossary term „zamówienie”, the order — order map

The plan's measure gave this slice `fits by ranges of guidelines/styleguide-browser-view.md`: read that file by the ranges named, not whole.

## Current ranges of the foundation entries

- D-327: `foundations/decisions.md:11802-11822`
- D-188: `foundations/decisions.md:10306-10328`
- D-133: `foundations/decisions.md:6442-6488`
- content-identifiers: `foundations/invariants.md:236-246`

## Passages of the task and the spec your *Read* names

### docs/task-cycles/mechanizm-zamowien/task.md:39-46 — To do, point 4

4. Zamówienie widać tam, gdzie dziś widać pozostałe wymagania mapy: postęp na pasku w nagłówku przejścia, a wymaganą liczbę w „Cel” na stronie mapy. Pasek ma napis „Zrobione tutaj: {przedmiot} {zrobione}/{ile}”, na przykład „Zrobione tutaj: toporek 2/3”, i staje po pozostałych wymaganiach (Q11, 11.1 a).
   - Karta „Wyślij na wyprawę” na stronie mapy mówi przy wybranej postaci, która nie umie zrobić rzeczy z zamówienia, na przykład „Mag nie robi toporków, więc tej mapy nie rozwiąże.” Zdanie wynika z tego, co postać umie, nie z nazwy archetypu (11.3 a): stoi wtedy, gdy umiejętności, która rozwija się przy robieniu tej rzeczy, nie ma w predyspozycjach archetypu postaci albo mapa ją gasi (D-120). Brak materiału i czynność jeszcze nieodkryta zdania nie wywołują. Zdanie stoi w roli `warning`, jak inne ostrzeżenia tej karty (D-188). Nazwę rzeczy zdanie bierze z formy `plural.many` przedmiotu, a przy komplecie z danych mapy: „Mag nie robi ubrań z włókna, więc tej mapy nie rozwiąże.”
   - Strona mapy wymienia, czego nie da się wnieść: „Na tę mapę nie wniesiesz: kamień, patyk, sznur, włókno.” Gdy plan wyprawy wybranej postaci zawiera taką rzecz, zdanie stoi także przy wysyłaniu i przy „Restart” (11.6 a, brzmienie z Q20 b).
   - Uwaga w panelu reguły brzmi na mapie z zamówieniem „Zmiana zeruje passę i licznik zamówienia.” (D-302), a na innych mapach jak dziś. Światło sceny, najdłuższa passa w oknie końca i wpis kroniki o przerwanej passie zostają jak dziś (D-316, D-135, D-368, D-341), bo każde zamówienie ma passę (Q6 b).
   - Przy komplecie w nagłówku stoi jeden pasek „Zrobione tutaj: komplet 1/3”, z nazwą kompletu z danych mapy, a „Cel” wymienia czapkę, kaftan i nogawice osobno.
   - Gdy postać zrobi więcej, niż mapa żąda, pasek jednego przedmiotu pokazuje prawdziwą liczbę, na przykład „toporek 5/4”, i jest pełny, jak dziś pasek sztuk w plecaku (`requirementText` i `requirementShare`, `src/browser/view/status-row.ts`). Pasek kompletu liczy z każdej części najwyżej tyle, ile mapa żąda, więc nie przekracza 3/3.
   - Pod paskami zamówienia w „Cel” stoi raz dzisiejsze zdanie „w tej samej minucie, w której domyka się passa — zapas trzeba utrzymać, nie zdobyć raz” (D-327), bo sztuki też trzeba mieć na koniec. Zamówienie bierze samo to zdanie, bez wiersza „{n} × {przedmiot} w plecaku”, w którym ono dziś stoi (`holdRow`, `src/browser/view/map-lines.ts`): „w plecaku” byłoby nieprawdą, bo liczą się też sztuki na postaci.
   - Wiersz mapy w listach „Co daje” i „Postęp” dostaje po pozostałych wymaganiach fakt „{n} × {Przedmiot} do zrobienia”, na przykład „4 × Toporek do zrobienia”, a przy kilku różnych przedmiotach jeden fakt z nazwą kompletu z danych mapy, „komplet do zrobienia” (Q19 a). O rzeczach, których się nie wnosi, wiersz nie mówi. Cykl dopisuje ten fakt w `guidelines/styleguide-browser-view.md`, w punkcie „Wiersz mapy w listach”.
### docs/task-cycles/mechanizm-zamowien/task.md:87-99 — Questions to settle, Q19 and Q20

- Q19. Co pokazuje wiersz mapy z zamówieniem w listach „Co daje” i „Postęp”? Wiersz ma dziś linię krótkich faktów, na przykład „8 h · 10 × Kamień” (`rowFacts`, `src/browser/view/catalog-lines.ts`), a przyjęty dokument nie mówi, co stoi tam dla sztuk zrobionych na mapie i dla rzeczy, których się nie wnosi.
  - Answer: a — „4 h · 4 × Toporek do zrobienia”, a przy trzech ubraniach „4 h · komplet do zrobienia”. O rzeczach, których się nie wnosi, mówi dopiero strona mapy.
  - Not chosen:
    - b) to co a, a do tego „⊘ nie wniesiesz: kamień, patyk, sznur, włókno” — „długi fakt, a fakty z zasady nie łamią się w środku, więc na telefonie trzeba by dla niego zrobić wyjątek.”
    - c) jak przy sztukach w plecaku: „4 h · 4 × Toporek”, a przy ubraniach trzy fakty „1 × …” — „nie widać różnicy między „zrób tutaj” a „miej w plecaku”, więc ktoś przyjdzie z gotowymi toporkami.”
    - d) sama passa: „4 h” — „wiersz przemilcza to, o co mapa naprawdę prosi.”
  - Source: human — doradca dnia dla Mariusza, 2026-12-23: „1 a, 2 b, 3 a: przyjmuję dokument mechanizmu zamówień 9660030cfff5 z tymi odpowiedziami.”; `.runs/project-refinement/mechanizm-zamowien.md`, Turn 4 i 5
- Q20. Co mówi mapa, która ma listę rzeczy, których się nie wnosi, a nie jest zamówieniem? Takie będą mapy wydobycia z zadania 12: mają własną listę, a proszą o wydobyty materiał, nie o zrobione sztuki. Zdanie przyjęte w Q11 brzmiało „Na to zamówienie nie wniesiesz: […]”.
  - Answer: b — jedno zdanie wszędzie: „Na tę mapę nie wniesiesz: kamień, patyk, sznur, włókno.”
  - Not chosen:
    - a) dwa zdania: na zamówieniu „Na to zamówienie nie wniesiesz: …”, na innej mapie „Na tę mapę nie wniesiesz: …” — „drugi napis i test, z którego do zadania 12 nic nie korzysta.”
    - c) zostaje „Na to zamówienie nie wniesiesz: …”, a poprawi je zadanie 12 — „gdy zadanie 12 o tym zapomni, gra powie nieprawdę.”
  - Source: human — doradca dnia dla Mariusza, 2026-12-23: „1 a, 2 b, 3 a: przyjmuję dokument mechanizmu zamówień 9660030cfff5 z tymi odpowiedziami.”; `.runs/project-refinement/mechanizm-zamowien.md`, Turn 4 i 5; „Przy 2 b sprawdź też zdanie przy wysyłaniu, przy „Restart” i w D-188 oraz D-327, żeby wszędzie stało to samo brzmienie, a w Q11 dopisz, że 11.6 zmienia tylko słowa.”
### docs/task-cycles/mechanizm-zamowien/task.md:351-351 — Settlements to record, the entry of a map in the lists

| 14 | Wiersz mapy w listach pokazuje zamówienie jako „{n} × {Przedmiot} do zrobienia”, a kilka przedmiotów jako „komplet do zrobienia”. Wybór człowieka. | guidelines: styleguide | Q19 (a), z *Not chosen* | sam czas passy albo napis jak przy sztukach w plecaku |
### docs/task-cycles/mechanizm-zamowien/spec.md:163-164 — Decision 12, „Cel” and „Odbiera”

- **„Cel”.** A bar at zero for each part, „Zrobione tutaj: {przedmiot}”, each with the item's icon as a mask in the colour of its text. Under the bars of the order the sentence „w tej samej minucie, …” stands once, without the row „{n} × … w plecaku”. Where a map also asks for pieces in the backpack, their row carries the sentence already, and it is not written twice.
- **„Odbiera”.** The section stands also for a map with a list alone. The line of the list stands after the caps and before the lines „gasi:”, in `warning`.
### docs/task-cycles/mechanizm-zamowien/spec.md:167-172 — Decision 12, the lists

- **Row of a map in the lists.** One fact after the pieces in the backpack: „{n} × {Przedmiot} do zrobienia” with a capital letter, or „{komplet} do zrobienia”. The list of items is not in the row.

Item names in the sentence of the list are the items' names from the data, joined by „, ”.

- Rejected: one joined sentence for both warnings — it breaks badly on a phone, and the tests and D-188 name them apart. A bar of the kit in „Cel” — the task gives its parts there.
- Cost if wrong: low; text and layout only.
