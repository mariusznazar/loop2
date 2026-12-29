# Report — Foundation entries

**Status:** done with concerns

**Commit:** dff88ca1a `docs: :memo: record the decisions of the cook's dishes, their cooking and the tree`

**Files:** `foundations/decisions.md`, `foundations/environment_facts.md`, `foundations/invariants.md` (235 lines added, 103 removed).

## Concerns

1. **D-121 is not changed**, though the plan (row 5) and Settlements row 5 name it. D-121 already ends "What extraction, a furnace and the cook bring, D-958, D-998 and D-1017 give.", so row 5 is written in D-1017 alone and tied to it. D-121 also stands at 600 words, the limit.
2. **D-1027 is new and not in the plan.** D-337 had no room for the second line (591 of 600 words). D-337 is unchanged, its `tests:` clause included. Slice 18 reads D-1027 beside D-337.
3. **D-1025 and D-1026 split the plan's rows.** D-1025 carries row 3 alone. The tree's effects, prices and the two cookings are a new decision, D-1026, since no existing decision asks that question.
4. **D-387 is changed though the plan does not name it**: it gave satiety loss and cooling with no exception for a dish.
5. **D-992, D-447 and D-1004** take the new content as added sentences with an exception, not as edits of the old sentences, so that the tests' `decision:` quotations still match. D-992 therefore reads "holds only …" and then "Besides the actions and conditions above …".
6. **The soup and the minutes of combat are in D-1023, not in D-58** (plan row 10): D-58 asks what cools a body.
7. **New numbers D-1023 to D-1027** may collide with another session's; the orchestrator settles them.

## Choices that bind later slices

| Choice | Way rejected | Cost if wrong | Slices |
|---|---|---|---|
| „Działanie potrawy” stands right after „Miejsce wyposażenia”, last of the conditions of „Ciało” named there (D-290) | after „Sytość” | one sentence and the order of the data | 11, 20 |
| „Ugotuj”, „Ugotuj garnek” in this order right after „Zjedz” (D-290) | another order | the same | 3, 4, 20 |
| The brew's sentence in the explanation stands before that of the warm meal, and is left out where clothing and a warm meal take the whole cap without it (D-450) | after the warm meal, which tests hold as last | one sentence and its test | 18 |

## Entries

| Row in the plan | Entry | Mark | Meaning (en) | Meaning (pl) |
|---|---|---|---|---|
| Foundation entries, row 1 | D-1023 new | the cycle's (holds the projected entry and Settlements row 1) | Only the dish eaten last works; the two dishes and their numbers. | Działa tylko ostatnio zjedzona potrawa; zupa jagodowa i wywar z mchu mają te liczby i te zasady czasu. |
| Foundation entries, row 2 | D-1024 new | the cycle's (holds Settlements row 2) | A cooking needs a burning campfire at its start, save one try on embers for each lighting. | Każde gotowanie wymaga na starcie palącego się ogniska, poza jedną próbą na żarze na rozpalenie. |
| Foundation entries, row 3 | D-1025 new | row 3 (with a pair; see below) | Dishes are counted and hold no numbers of their own. | Potrawy liczy się w sztukach i nie mają własnych liczb. |
| Foundation entries, row 4 | D-376 changed | the cycle's (holds Settlements row 4) | Every character has „Działanie potrawy”, 0 to 240, at first 1. | Warunek „Działanie potrawy” ma każda postać, od 0 do 240, na początku 1. |
| Foundation entries, row 5 | D-1017 changed | the cycle's (holds Settlements row 5) | The meeting of the cook brings the cooking, both dishes, the condition and the tree. | Spotkanie kucharza odsłania gotowanie, obie potrawy, warunek i drzewo. |
| Foundation entries, row 6 | D-1005 changed | projected | A dish eaten at the camp does not go into a map run. | Potrawa zjedzona w obozie nie działa na mapie. |
| Foundation entries, row 7 | D-1004 changed | the cycle's (holds the "and cooking" of the projected entry) | Hunger and a dead fire do not stop cooking as work; with no camp program a dish is eaten last. | Głód i zgaszone ognisko nie zatrzymują gotowania jako pracy; bez programu obozowego potrawę zjada się na końcu. |
| Foundation entries, row 8 | D-479 changed | the cycle's (holds the cooking part of the projected entry) | A finished cooking grows the cook's „Gotowanie”, not „Jedzenie”. | Skończone gotowanie rozwija „Gotowanie” kucharza, nie „Jedzenie”. |
| Foundation entries, row 8 | D-495 changed | the cycle's | The thresholds of „Gotowanie” are 3 to 115, eight points. | „Gotowanie” ma progi od 3 do 115, razem osiem punktów. |
| Foundation entries, rows 8 and 9 | D-1026 new | the cycle's | The branches of „Gotowanie”, their effects and prices, and what the two cookings take and give. | Gałęzie „Gotowania”, ich skutki i ceny oraz to, co biorą i dają obie czynności gotowania. |
| Foundation entries, row 9 | D-496 changed | the cycle's | The branches of „Gotowanie” open at levels 1, 2, 4 and 5. | Gałęzie „Gotowania” otwierają się na poziomach 1, 2, 4 i 5. |
| Foundation entries, row 10 | D-58 changed | the cycle's | The brew slows cooling by 25 % under the common cap. | Wywar spowalnia stygnięcie o 25 % pod wspólną granicą. |
| not in the plan | D-387 changed | the cycle's | The body's numbers of cooling and satiety are those with no working dish. | Liczby stygnięcia i sytości ciała są liczbami bez działającej potrawy. |
| Foundation entries, row 11 | D-289 changed | the cycle's | In a camp program the greyed „Ugotuj garnek” reads „gałąź niewykupiona”. | W programie obozowym wyszarzone „Ugotuj garnek” ma powód „gałąź niewykupiona”. |
| Foundation entries, row 11 | D-290 changed | the cycle's | The places of the two cookings and of the condition in the pick. | Miejsca obu czynności gotowania i warunku w panelu reguły. |
| Foundation entries, row 12 | D-988 changed | the cycle's | The condition and the stock of a dish suggest „Żywność”. | Warunek i „Zapas” potrawy podpowiadają „Żywność”. |
| Foundation entries, row 13 | D-992 changed | the cycle's | A camp program holds both cookings and the condition. | Program obozowy ma obie czynności gotowania i warunek. |
| Foundation entries, row 13 | D-196 changed | the cycle's | „Ugotuj garnek” is picked at the camp once any character bought the branch. | „Ugotuj garnek” w obozie da się wybrać, gdy gałąź kupiła choć jedna postać. |
| Foundation entries, row 14 | D-1027 new | the cycle's | A second line under satiety or temperature names the working dish. | Druga linia pod sytością albo temperaturą podaje działającą potrawę. |
| Foundation entries, row 14 | D-450 changed | the cycle's | The explanations of satiety and temperature name the working dish. | Objaśnienia sytości i temperatury podają działającą potrawę. |
| Foundation entries, row 15 | D-344 changed | the cycle's | The chronicle names a dish that another one replaced. | Kronika nazywa potrawę zastąpioną przez inną. |
| Foundation entries, row 16 | D-447 changed | the cycle's | The card names the working dish after „W obozie”. | Karta postaci podaje po „W obozie” działającą potrawę. |
| Foundation entries, row 16 | D-1009 changed | the cycle's | The report counts cooking by the portions. | Raport liczy gotowanie w porcjach. |
| Foundation entries, row 17 | game-icons-camp-cooking-pot-title new | the cycle's | The icon's page names it "Camp cooking pot icon". | Strona ikony nazywa ją „Camp cooking pot icon”. |
| Foundation entries, row 17 | game-icons-cauldron-title new | the cycle's | The icon's page names it "Cauldron icon". | Strona ikony nazywa ją „Cauldron icon”. |
| Foundation entries, row 17 | game-icons-teapot-leaves-title new | the cycle's | The icon's page names it "Teapot leaves icon". | Strona ikony nazywa ją „Teapot leaves icon”. |
| Foundation entries, row 18 | icon-credits changed (*Rests on* alone) | the cycle's | The credits invariant rests on the three new titles. | Niezmiennik o autorach ikon opiera się na trzech nowych tytułach. |

The pairs of examples are temporary for the parts a later slice's test will hold: the return step removes each such part and pair once its line `decision:` stands.

D-196 and D-450 lost their `tests:` clauses, as the template requires for an entry a change touches; the parts I found no test for stand as unchecked.

## Checks

- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` — exit 0, 0 errors.
- `python -B .the-way/elements/common/foundation_check.py` — 0 errors.
- `node --test --test-concurrency=2 tests/view/icon-credits.test.mjs` — exit non-zero, **did not run**: `ERR_MODULE_NOT_FOUND` for `dist/`, the worktree has no build. It does not read *Rests on*; Slice 5 runs it. The invariant's sentence is unchanged, so no failing run of its test was made.
- Full gate and `npm run build`: not run.
- Own check (WAY-164): the requirement most at risk was that no quotation of a test's `decision:` line breaks; the full foundation check shows 0 errors.
- Icon titles: each live page and the archived copy named in its fact was read with `curl` on 2026-12-29 and holds the heading.

No walk: no behaviour of the running game changes.

## Other places that state what changed

Searched, outside `foundations/` and `tests/`, for the number of character skills, "work that brings them back", "jeszcze nie gotuje", "eats by itself", "holds only the actions", "bought branches contribute", "warm meal stand", and in `foundations/` for „cook” in binding text. Only named, not changed:

- `src/browser/sim/data/archetypes.ts:73` — „Kucharz jeszcze nie gotuje.” (Slice 25).
- `src/browser/sim/camp-pick.ts:295` — comment that a character with no camp program eats by itself, with no word of a dish (Slice 16).
- `foundations/decisions.md`, D-71 and D-141 — they speak of the minutes of a warm meal alone; D-1023 states the same for a dish. Not contradicted, left as the plan leaves them; D-71's rationale calls itself the one place of the order of a minute.

## Reach beyond the dispatch

- Decisions read beside the plan's: D-58's neighbours D-71, D-141, D-387; D-68, D-193, D-541, D-560, D-995, D-1003, D-1006, D-1008 — to search the foundation and to word the new entries.
- `definicja_projektu_6_loop2.md` (folder named by `~/.the-way/locations.json`): the projected entries of dishes, D-1005, D-1004 and D-479, for their wording, *Rationale* and *Rejected*.

## Working copies

`.runs/foundation/` (one editing script, a word count, the check's output): removed.

## Unread material

- The plan and the task: read whole.
- The decision, invariant and environment-fact examples that the way of working names (`examples.md` of the elements) and the glossary entries: not read; the glossary's headings alone were read.
- Of the invariants file, the entry `icon-credits` alone.

## Searches not found or unclear

- `foundation-handoff.md` did not exist at the first read; it was there after 20 seconds.

## Added pairs, word for word

- **D-447**
  - complies: „W obozie · zupa 140 min” at a character with nothing to do and a working soup
  - violates: a working dish of the camp shown nowhere
- **D-58**
  - complies: a brew and a warm meal together slowing the cooling by 70 % and not by 75 %
  - violates: a brew slowing the cooling past the cap of the worn clothing
- **D-387**
  - complies: satiety falling by 0.3 in a game minute outside combat while the soup works
  - violates: the soup written into the game's data as another fall of satiety of every body
- **D-1005**
  - complies: a character that ate a soup at the camp entering a map run with no working dish
  - violates: the minutes left of a dish of the camp carried into a map run
- **D-1023**
  - complies: a brew eaten while a soup works leaving the brew alone working, for 240 game minutes
  - violates: the soup and the brew working on one character together
- **D-1024**
  - complies: a cook with „Gotowanie na żarze” starting one cooking 30 game minutes after its campfire went out, and no second one
  - violates: a second cooking started on the same embers after the campfire was fed and went out again
- **D-1025**
  - complies: the portions of two cooks of different ranks counted together as one stock of soup
  - violates: a portion that keeps a longer time of working from the ranks of its cook
- **D-196**
  - complies: „Ugotuj garnek” picked in a camp program of any character once one character bought „Duży garnek”
  - violates: „Ugotuj garnek” open in a camp program only for the character that bought the branch
- **D-479**
  - complies: a pot of three portions adding one practice to „Gotowanie”
  - violates: a finished „Ugotuj” adding practice to „Jedzenie”
- **D-495**
  - complies: 3 practice of „Gotowanie” giving a point
  - violates: 8 points of „Gotowanie” bought out of fewer than 115 practice
- **D-496**
  - complies: a rank of „Duży garnek” bought at level 4 of „Gotowanie”
  - violates: „Gotowanie na żarze” bought at level 1
- **D-1026**
  - complies: a cook with two ranks of „Szybkie gotowanie” cooking a soup in 11 game minutes
  - violates: a pot drawing the chance of one portion more for each of its portions
- **D-1017**
  - complies: both dishes standing in the Understanding in the game minute of the meeting, before a berry is gathered
  - violates: the brew coming with the first gathered moss
- **D-376**
  - complies: a mage's rule reading „Działanie potrawy poniżej 1” while no dish works on it
  - violates: „Działanie potrawy” offered to the cook alone
- **D-992**
  - complies: a saved game state with a camp rule „Ugotuj — zupa jagodowa” loading
  - violates: the program check of a camp program refusing „Działanie potrawy”
- **D-1004**
  - complies: a starving cook cooking at a burning campfire of the camp; a character with no camp program eating a berry while more portions of soup lie in the chest
  - violates: a cook whose work stops for hunger; a character with no camp program eating a soup beside berries
- **D-1009**
  - complies: a pot of 3 portions adding 3 to „zrobione” of the soup
  - violates: a pot counted as one thing made
- **D-289**
  - complies: „Ugotuj garnek” greyed with „gałąź niewykupiona” in a camp program before any character bought „Duży garnek”
  - violates: it reading there „wybierzesz w przejściu postaci, która ją kupiła”
- **D-290**
  - complies: „Ugotuj” standing under Żywność beside „Zjedz”
  - violates: „Ugotuj” standing under Wytwarzanie
- **D-988**
  - complies: a new rule on „Zapas” of soup below 2 opening „Żywność”
  - violates: that rule opening „Walka”
- **D-450**
  - complies: the explanation of satiety naming the soup, its minutes left and that it slows hunger by 50 %
  - violates: the explanation of temperature naming a brew where the worn clothing alone reaches the cap
- **D-1027**
  - complies: „bez jedzenia 90 min” with „zupa 40 min” in a line under it
  - violates: „zupa 40 min” standing in place of „bez jedzenia {n} min”
- **D-344**
  - complies: a brew eaten while the soup works writing „Zupa jagodowa przestała działać”
  - violates: an entry written when the time of a soup has passed
