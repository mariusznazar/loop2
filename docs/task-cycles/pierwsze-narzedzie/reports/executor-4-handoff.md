# Handoff: executor of slice 4, task pierwsze-narzedzie

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions back to the orchestrator; never ask the human, and never label an answer as the human's approval. Your stage is the executor of one slice: make this slice alone, commit it by path, and return before any review.

- Worktree: `the task's worktree` — work from its root. Branch `task/pierwsze-narzedzie`.
- Method: `.the-way/task-cycle/change/SKILL.md`, variant: "a slice, or the retry of a slice".
- Slice 4. Base of the slice: `8b2c490d0581ee9ba0f0ab170d15018a6f4bbc0b`. Head you start from: `8b2c490d0581ee9ba0f0ab170d15018a6f4bbc0b`.
- Frozen task: `docs/task-cycles/pierwsze-narzedzie/task.md` (sha256 8e29635210a1200e). Plan: `docs/task-cycles/pierwsze-narzedzie/plan.md`. Spec: none. Read of both only what stands below or what *Read* names.
- Trust boundary of the task: `src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`, `assets/icons/**`. The plan marks no risk on this slice.
- Operation that cannot be undone: none.
- Report: `docs/task-cycles/pierwsze-narzedzie/reports/executor-4-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file even where your harness advises returning findings as text.
- Your directory for working copies: `.runs/executor-4/`.
- `cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read unless this handoff names them.
- This computer is low on memory. Run the focused checks of the slice, one command at a time; never the whole suite (`npm test` with no file), and no test in the background beside another.
- The dependencies of the worktree are installed.

## Notes of the orchestrator

- The entries your goal makes true (D-456, D-121, D-469) stand as the foundation step wrote them; you write no foundation entry.
- Slices 1 to 3 are made. The toporek's row in `src/browser/sim/data/items.ts` stands under the identifier `stoneHatchet` (the plan's *Choices*, row 5, as changed after the review of slice 3); the icon is `hatchet`. Read the row there.
- The row's words and numbers have no test yet: yours is the first.
- At the head you start from, `python -B .the-way/elements/common/foundation_check.py` exits 1 with 7 errors. The one in `tests/sim/data.test.mjs` is yours; those in `tests/sim/gear-wear.test.mjs`, `tests/sim/gear-combat-wear.test.mjs`, `tests/sim/pressure.test.mjs` and `tests/sim/skills.test.mjs` belong to slices 7 and 8.
- Also failing at your head, and not yours: the case of the targets of „Załóż” of `tests/sim/gear-wear.test.mjs` (slice 7) and the tests of the load of a saved game state of version 16 (slice 6).

## Your section of the plan, word for word (from `plan.md`)

### Slice 4 — the toporek's tests in the simulation and the tests that list the items

- **Goal:** Tests hold the toporek of the data, making true the entries written before Slice 1.
  - **The entries:**
    - D-456: the toporek fits a pocket of the belt and is no weapon and no target of „Uderz — {rzecz}”; the strike, the weapon of the main hand and the shield of the second hand stay unchanged (row 5).
    - D-121: the first gathered stone reveals the toporek as well (row 9).
    - D-469: the toporek stands among the kinds kept piece by piece.
  - **A new test file, `tests/sim/hatchet.test.mjs`, holds:**
    - the row of the toporek with no mark of binding, so nothing from „Mocne wiązanie”;
    - the row with no mark of repair, so no target of „Napraw” or „Odnów” (rows 10 and 11);
    - its recipe and its place;
    - a toporek made by a maker at the first level drawing around 4 minutes and 30 uses, and each level above the first of „Wytwarzanie prostych narzędzi” moving the interval up by its bonus (D-470, D-472);
    - the making growing that tree.
  - **Tests failing since Slice 3:** `tests/sim/data.test.mjs`, `tests/sim/discovery.test.mjs` and `tests/sim/gear-state.test.mjs`, the tests of the simulation that list the items, their places and what reveals them, hold the toporek. The cause of each change is the row of the data.
  - **Quotes:** these files quote any sentence of D-456, D-121 or D-469 that they quote as it stands.
  - **Left failing:** the tests of the view that list the items stay failing until Slice 5: `tests/view/program-editor.test.mjs`, `tests/view/gear-rule-panel.test.mjs` and `tests/view/gear-editor.test.mjs`, where they list them.
- **Change:** `tests/sim/hatchet.test.mjs` · `tests/sim/data.test.mjs` · `tests/sim/discovery.test.mjs` · `tests/sim/gear-state.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` ·
  `docs/task-cycles/pierwsze-narzedzie/task.md:27-30` To do · `docs/task-cycles/pierwsze-narzedzie/task.md:34-36` To do · `docs/task-cycles/pierwsze-narzedzie/task.md:202-203` Settlements to record · `docs/task-cycles/pierwsze-narzedzie/task.md:208-208` Settlements to record · `docs/task-cycles/pierwsze-narzedzie/task.md:212-214` Settlements to record ·
  `foundations/decisions.md:13501-13515` D-456 · `foundations/decisions.md:8096-8190` D-121 · `foundations/decisions.md:13687-13701` D-469 · `foundations/decisions.md:13702-13714` D-470 · `foundations/decisions.md:13734-13746` D-472 · `foundations/decisions.md:7880-7943` D-379 · `foundations/decisions.md:7236-7297` D-145 · `foundations/decisions.md:7177-7235` D-144 · `foundations/decisions.md:7944-7974` D-479 ·
  `foundations/glossary.md:338-342` gear · `src/browser/sim/data/items.ts`
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing cases first in `tests/sim/hatchet.test.mjs`, then `npm test -- tests/sim/hatchet.test.mjs` · `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/discovery.test.mjs` · `npm test -- tests/sim/gear-state.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 3 · D-456 · D-121 · D-469 · rows 10 and 11

Rows of the task's *Settlements to record* that the section above names:
- row 5 — Toporek pasuje do kieszeni pasa i nie jest bronią: nie jest celem „Uderz — {rzecz}”, a cios, broń w ręce głównej i tarcza w drugiej ręce zostają bez zmiany.
- row 9 — Pierwszy zebrany kamień odsłania toporek.
- row 10 — Toporek nie ma znaku wiązania, więc „Mocne wiązanie” go nie dotyczy.
- row 11 — Toporek nie ma znaku naprawy: nie jest celem „Napraw — {rzecz}” ani „Odnów — {rzecz}”, a pęknięty zastępuje nowy z przepisu.

## The plan's *Choices* your section names, word for word

none

## Read, with the current ranges

Where a range below differs from the one in the section above, the range below holds. A file marked whole is read whole.

- `guidelines/coding.md` — whole
- `guidelines/testing.md` — whole
- `foundations/decisions.md:13513-13530` D-456
- `foundations/decisions.md:8105-8198` D-121
- `foundations/decisions.md:13713-13730` D-469
- `foundations/decisions.md:13732-13743` D-470
- `foundations/decisions.md:13765-13776` D-472
- `foundations/decisions.md:7889-7951` D-379
- `foundations/decisions.md:7240-7303` D-145
- `foundations/decisions.md:7181-7238` D-144
- `foundations/decisions.md:7953-7982` D-479
- `foundations/glossary.md:338-342` gear
- `src/browser/sim/data/items.ts` — whole

## Passages of the task, word for word (from `task.md`)

### `task.md:27-30` To do

1. Do gry wchodzi pierwsze narzędzie, toporek, a czynność poza walką, która go używa, to zbieranie patyków, „Zbierz — Patyk” (pytanie 1). Zbieranie działa też bez toporka, jak dziś, a toporek daje w nim tylko przewagę; „Obchód — Patyk” i zbieranie innych surowców toporka nie używają (pytanie 2, punkt 4.1).
2. Toporek jest rodzajem trzymanym egzemplarzami samym znacznikiem w danych (dokument zadania 10, *Settlements to record*, wiersz 1: „kolejny rodzaj trzymany egzemplarzami dochodzi samą zmianą znacznika w danych”). Obie liczby, które dane gry dają toporkowi — o ile minut skraca zbieranie i wytrzymałość w użyciach — są liczbami egzemplarza z umiejętności wytwórcy i z losu, mechanizmem zadania 10: liczba rodzaju w danych jest środkiem przedziału, z którego los wybiera liczbę egzemplarza, a każdy poziom ponad pierwszy umiejętności, którą rośnie wytworzenie toporka, przesuwa przedział w górę o premię z danych (dokument zadania 10, pytania 2, 3 i 8). Zużycie, czyli ile użyć egzemplarz już zniósł, jest liczbą egzemplarza (tamże, pytanie 2).
3. Toporek powstaje przepisem czynności „Wytwórz” (D-443): 1 kamień, 1 patyk, 1 sznur, 15 minut gry — jak tłuk (pytanie 2, punkt 2). Nie ma znaku wiązania, więc gałąź „Mocne wiązanie” go nie dotyczy (tamże). Jego wytwarzanie rozwija drzewo „Wytwarzanie prostych narzędzi” i dostaje „Sprawne ręce” tym samym wierszem danych drzewa (pytanie 2, punkt 9). Żaden przepis gry nie wymaga narzędzia (pytanie zmiany planu H1 „Zużycie narzędzia przy wytwarzaniu”).
4. Toporek pasuje do kieszeni pasa (D-456: dane przedmiotu mówią, do którego miejsca pasuje) i nie jest bronią: nie jest celem „Uderz — {rzecz}”, a cios, broń w ręce głównej i tarcza w drugiej ręce zostają bez zmiany (pytanie 2, punkt 3). „Zbierz — Patyk” bierze egzemplarz toporka z kieszeni (D-451). „Załóż — Toporek” wkłada toporek do pierwszej pustej kieszeni tylko wtedy, gdy żadna kieszeń toporka nie trzyma; gdy któraś trzyma, odmawia „już założone: toporek”, tak jak dziś przy miejscu jednej sztuki, także wtedy, gdy wszystkie kieszenie są zajęte, a program idzie do następnej reguły (D-23). „Kieszenie pełne” mówi tylko wtedy, gdy żadna kieszeń toporka nie trzyma i żadna nie jest pusta, a „brakuje 1 × toporek”, gdy kieszeń jest pusta, a toporka nie ma w plecaku. Reguła „Zawsze → Załóż — Toporek” trzyma więc w kieszeniach najwyżej jeden toporek, a zapas czeka w plecaku i wraca do kieszeni tą samą regułą, gdy toporek pęknie (pytania 6.1 i 8; *Settlements to record*, wiersz 18). Odmowa nie dotyczy rzeczy, które dane gry liczą w sztukach: „Załóż — Opatrunek” i „Załóż” okładu z zadania 11 dalej wypełniają kieszenie jedną po drugiej (D-459, *Verification*). Odmowę wskazuje znacznik „egzemplarzami” z zadania 10: dotyczy każdego przedmiotu kieszeni, którego sztuki mają własne liczby — dziś samego toporka — więc zdania D-458 i D-380 mówią ją ogólnie, „już założone: {rzecz}”, i następny taki przedmiot kieszeni dostaje ją z samych danych (pytanie 9). Na ekranie Postać gracz dalej może przed przejściem włożyć drugi toporek do innej kieszeni: ekran wkłada rzecz ze skrzynki osobną drogą, która odmów „Załóż” nie zna (fakt z kodu na 71cb1f1c: `putOnPiece` w `src/browser/sim/gear.ts`), i tak zostaje. Ten drugi toporek bierze się ze skrzynki, a toporek zrobiony w przejściu trafia do skrzynki tylko z listy „Wynieś” planu wyprawy przy domknięciu przejścia, gdy skrzynka ma wolne miejsce (D-179; fakty z kodu na 71cb1f1c: `putOnPiece` odmawia, gdy skrzynka nie ma sztuki, a „Wytwórz” kładzie wytworzoną sztukę do plecaka, `src/browser/sim/run.ts`). Gdy kieszenie trzymają kilka toporków, zbieranie bierze toporek z kieszeni najbliżej początku, która toporek trzyma, w kolejności kieszeni, w jakiej „Załóż” je wypełnia (D-458: „into the first empty pocket”), także wtedy, gdy gracz włożył nowy toporek do kieszeni bliżej początku niż kieszeń starszego; pozostałe czekają i działają same, gdy pierwszy pęknie (pytanie 2, punkt 3.1; pytanie 7).

### `task.md:34-36` To do

8. Toporek się nie naprawia: nie dostaje znaku naprawy w danych, więc nie jest celem „Napraw — {rzecz}” ani „Odnów — {rzecz}”, a pęknięty zastępuje nowy z przepisu (pytanie 3).
9. Gracz widzi liczby egzemplarza toporka — minuty skrócenia i wytrzymałość — tam, gdzie zadanie 10 stawia liczby egzemplarza: w komórce wyboru miejsca na ekranie Postać, nad wyborem zajętego miejsca i w liście skrzynki Siedziby (dokument zadania 10, *To do* 7). Jego zużycie widzi tam, gdzie zużycie broni: na kafelku kieszeni na ekranie Postać i w wierszu wyposażenia na ekranie przejścia, przy toporku „pod ręką”, na przykład „Toporek — 24 z 30 użyć”, a w tamtych trzech miejscach liczb egzemplarza — tak, jak zadanie 10 pokaże w nich zużycie tłuka; nad wyborem zajętego miejsca zadanie 10 je pokazuje („kafelek i liczby nad wyborem zajętego miejsca pokazują egzemplarz takim, jaki trzyma stan gry, a nie zużycie, które dokłada mu trwające przejście”, dokument zadania 10, *Decisions in play*, D-462). Wiersz wyposażenia na ekranie przejścia podaje przy toporku samo zużycie, bez minut skrócenia: punkt 7 stawia liczby egzemplarza („minuty i wytrzymałość”) w komórkach wyboru miejsca i nad wyborem zajętego miejsca, a wiersz „bez zmiany D-311”, z przykładem „Toporek — 24 z 30 użyć”; obrażenia obok zużycia dokłada temu wierszowi zadanie 10 tylko przy egzemplarzu w ręku (dokument zadania 10, *To do* 7). Dokładne brzmienie wybiera cykl według styleguide'u (pytanie 2, punkt 7). Styleguide `guidelines/styleguide-browser-view.md` idzie za zmianą w regułach „The screen Postać” (kafelek kieszeni) i „The body row of a map run” (przykłady wiersza wyposażenia, dziś „Wyposażenie: patyk w ręku, 2 × opatrunek pod ręką”).
10. Toporek ma wiersz w danych przedmiotów z nazwą „toporek”, trzema formami nazwy przy liczbach, które wybiera cykl, ikoną i tytułem ikony (D-444); ikonę z game-icons.net, którą wybiera cykl, w `assets/icons/` z wpisem w sekcji „Autorzy grafiki” (D-27); i zdarzenie, które odsłania go graczowi — pierwszy zebrany kamień — w danych obok przedmiotu (D-128) (pytanie 2, punkty 1 i 8).

### `task.md:202-203` Settlements to record

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|

### `task.md:208-208` Settlements to record

| 5 | Toporek pasuje do kieszeni pasa i nie jest bronią: nie jest celem „Uderz — {rzecz}”, a cios, broń w ręce głównej i tarcza w drugiej ręce zostają bez zmiany. | sentence of D-456 | Pytanie 2, punkt 3 a (Not chosen: b, c, d) — wybór Mariusza | czy toporek trzyma ręka główna albo druga ręka i czy jest zarazem bronią |

### `task.md:212-214` Settlements to record

| 9 | Pierwszy zebrany kamień odsłania toporek. | sentence of D-121 | Pytanie 2, punkt 8 — ustawienie domyślne bez weta, wybór Mariusza („odkrycie przy pierwszym zebranym kamieniu”) | czy toporek odsłania pierwszy wytworzony sznur albo pierwszy tłuk |
| 10 | Toporek nie ma znaku wiązania, więc „Mocne wiązanie” go nie dotyczy. | data or code: wiersz toporka w danych przedmiotów (`src/browser/sim/data/items.ts`), z testem, który to trzyma, i komentarzem z powodem | Pytanie 2, punkt 2 a (Not chosen tam) — wybór Mariusza | czy dać toporkowi znak wiązania, bo ma sznur w przepisie jak tłuk i włócznia |
| 11 | Toporek nie ma znaku naprawy: nie jest celem „Napraw — {rzecz}” ani „Odnów — {rzecz}”, a pęknięty zastępuje nowy z przepisu. | data or code: wiersz toporka w danych przedmiotów (`src/browser/sim/data/items.ts`), z testem, który to trzyma, i komentarzem z powodem | Pytanie 3 a (Not chosen: b) — wybór Mariusza | czy dać toporkowi znak naprawy, bo ma sznur w przepisie jak naprawialne tłuk i włócznia |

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
