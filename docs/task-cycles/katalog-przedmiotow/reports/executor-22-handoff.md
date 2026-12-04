# Handoff — executor of slice 22 of the task katalog-przedmiotow

## Delegation

The person who requested this task cycle has delegated its intermediate choices to the orchestrator of the cycle. Send your questions back to the orchestrator; never ask a human, and never label an answer as the person's approval.

## Worktree, method and stage

- Worktree: `the task's worktree` — work from its root. Task branch `task/katalog-przedmiotow`. Base of your slice: `6c101f07`; the head now: `6c101f07201f9dded2b8b9d230bd747ae17e8ea7`.
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it. Your variant, in the words of its table: "a slice, or the retry of a slice".
- Boundary: slice 22 alone, as its section below gives it. Commit on the task branch, files by path. Do not start another slice.
- `.runs/task-cycles/katalog-przedmiotow/cycle.md`, the whole plan, the whole task and the other handoffs, reports and findings of the record directory are not yours to read.
- Answers of the start of the cycle: trust boundary — yes for the task (none for this slice); irreversible operation — no.

## Your section of the plan, word for word (`.runs/task-cycles/katalog-przedmiotow/plan.md`)

### Slice 22 — Worn clothing slows the cooling of the body and wears by the minutes

- **Goal:** Worn clothing slows the cooling of the body (Choice C11, making true D-58 as Foundation entries row 16 changed it): the `insulation` of each piece of clothing in the slots Głowa, Tułów and Nogi is a whole percent of the cooling it takes away, the percents of the worn pieces add up to at most a cap the body's data give, and the cooling of a game minute is the map's cooling times (100 − that sum) / 100, kept at the body's decimal places; a body with no clothing cools as D-387 requires. In each game minute of a map run outside combat in which the body's step runs, each worn piece of clothing wears by one minute at the piece, whether the map cools or not; at its `minutes` it breaks and leaves its slot, with no event for the player and no entry of the chronicle (Choice C11). The wear lasts at the piece between map runs, in the chest and the backpack too — the clothing's part of the decision of the wear, Foundation entries row 17. The minutes of the note under temperature, „bez ognia {n} min”, count with the clothing worn (D-337), while the minutes without fire on the card of a map stay those of a body with no warmth and no clothing (D-333). The code stands in a new module, `src/browser/sim/worn.ts`, which Slice 23 extends for the shield, and `src/browser/sim/run.ts` and `src/browser/sim/body.ts` only call it (Choice C21). A new test file, written first, holds a clothed body cooling less than a bare one on the same map, the leather and the fur tunic cooling less than the fibre one (Foundation entries row 9), the cap of the sum, the wear in a manual map run and in an earning loop, the break at the limit and the note's minutes, and `stryker.config.json` lists it.
- **Change:** `src/browser/sim/worn.ts` · `src/browser/sim/body.ts` · `src/browser/sim/run.ts` · `src/browser/sim/data/balance.ts` · `tests/sim/clothing.test.mjs` · `stryker.config.json`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `.runs/task-cycles/katalog-przedmiotow/task.md:46-46` To do · `.runs/task-cycles/katalog-przedmiotow/task.md:121-126` Questions to settle · `.runs/task-cycles/katalog-przedmiotow/task.md:249-253` Settlements to record · Foundation entries, row 9 · Foundation entries, row 16 · Foundation entries, row 17 · `foundations/decisions.md:6443-6466` D-58 · `foundations/decisions.md:6758-6778` D-387 · `foundations/decisions.md:11534-11658` D-337 · `foundations/decisions.md:10954-10978` D-333 · `foundations/decisions.md:7068-7094` D-141 · `foundations/invariants.md:548-557` minute-span-split · `foundations/invariants.md:1148-1157` catch-up-state · `foundations/invariants.md:1428-1437` function-and-file-size · `foundations/part_map.md:34-65` simulation
- **Model:** same — it adds the first effect of worn gear to the body's step of every map run
- **Risk:** none
- **Checks:** `npm test -- tests/sim/clothing.test.mjs` (written first) · `npm test -- tests/sim/body.test.mjs` · `npm test -- tests/sim/otulina.test.mjs` · `npm test -- tests/sim/map-card.test.mjs` · `npm test -- tests/sim/catch-up.test.mjs` · `npm test -- tests/sim/first-map-balance.test.mjs` · `npm test -- tests/invariants/test_minute_span_split.py` · `npm test -- tests/quality/test_function_and_file_size.py` · `npm test -- tests/quality/test_mutation_test_selection.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 21

Rows of the task's *Settlements to record* that the section above names:
- row 9 — „Szybki posiłek” i „Szybka ręka” działają na każdy cel swojej czynności: „Szybki posiłek” na „Zjedz” z każdym jedzeniem, a „Szybka ręka” na „Zapal — ognisko” i na „Zapal” z każdą rzeczą do zapalenia.

Where the section above writes "Foundation entries row N" or "Foundation entries, rows N", it means the plan's table below, not the rows of *Settlements to record* listed here, which stand because the row check asks for every row number. Only "Settlements row N" names a row listed here.

## The rows of the plan's *Foundation entries* your slice rests on, word for word

Rows 1 to 18 are written (commits `81bfa931..c8bbbed1`), with the decision lines of the tests that quote a sentence they change. In the plan's table below, `shirt` and `wool` may be read as the icons `poncho` (delapouite) and `paw` (lorc), which replaced them.

| 9. What each item of the catalog gives over what the game gave in its role without it: dried berries satiety per piece of the backpack against the berry; mushrooms the minutes of eating against the berry; firewood minutes of burning per piece of the backpack against the stick; the torch minutes of burning and warmth against the stick; the poultice healing against the bandage; the stone knife slower wear against the club; the spear damage against the club; the fang knife its numbers against the stone knife; each piece of clothing slower cooling against the body without it, the leather tunic also against the fibre one and the fur tunic also against the leather one; the shield the damage of a blow against a second hand without it; the numbers themselves free | decision (new) | task point 2 and Q3 (a) — beyond the rows of *Settlements to record*, recorded in this cycle (orchestrator's answer); Choice C19 | Slices 14, 17, 21, 22, 23 (the tests of the gains) |
  - written as: D-478 (new)
| 16. D-58 — worn clothing slows the cooling of the body, as Choice C11 gives | decision (changed) | Settlements row 2; Choice C11 | Slices 22, 26 |
  - written as: D-58
| 17. Clothing wears by the minutes it is worn in a map run, a shield by the creature's blows it takes; each breaks at the number of its data and leaves its slot; the count lasts from map run to map run, as a weapon's, and is a number of the piece | decision (new) | Settlements row 6; Choices C11, C12 | Slices 22, 23 |
  - written as: D-481 (new)

## Passages of the task your *Read* names, word for word

### `.runs/task-cycles/katalog-przedmiotow/task.md:46-46` To do

7. Odzież i tarcza pasują do swoich miejsc wyposażenia — czapka do „Głowa”, kaftany do „Tułów”, nogawice do „Nogi”, tarcza do „Druga ręka” (D-456) — a noszone działają: odzież spowalnia wychładzanie ciała (zmiana D-58), tarcza zmniejsza obrażenia od ciosu stworzenia (zmiana D-144), a ekran Postać mówi, co daje każda z nich (pytanie Q1, droga b: „a ekran Postać mówi, co daje”). To, co daje rzecz noszona, jest liczbą jej sztuki, więc ekran Postać podaje je tam, gdzie zadanie 10 stawia liczby sztuki — w jej komórce wyboru miejsca i nad wyborem zajętego miejsca (zadanie 10, `.runs/project-refinement/przedmioty-jako-egzemplarze.md` Q7 b; *Context*) — nie na kafelku miejsca (styleguide, reguła „The screen Postać”: „nazwy przedmiotu ani liczby na nim nie ma”). Odzież (czapka, kaftany, nogawice) zużywa się minutami noszenia w przejściu, a tarcza ciosami stworzenia, które przyjmie; każda pęka po liczbie z danych (punkt 2) i znika z miejsca wyposażenia, a licznik trwa z przejścia na przejście, jak u broni, i jest liczbą sztuki (pytanie Q7). Zużycie odzieży i tarczy gracz widzi tylko na ekranie Postać: na kafelku jej miejsca, tak jak zadanie 9 stawia zużycie broni na kafelku ręki, i w liczbach nad wyborem zajętego miejsca; wiersz wyposażenia na ekranie przejścia zostaje przy ręce i kieszeniach (pytanie Q11). Dokładne brzmienie zużycia na kafelku wybiera cykl według styleguide'u, tak jak zadanie 9 przy broni, a reguła „The screen Postać” styleguide'u dostaje kafelki Głowa, Tułów, Nogi i Druga ręka ze zużyciem tak, jak zadanie 9 daje je kafelkowi ręki. Objaśnienie komórki temperatury w wierszu ciała podaje spadek temperatury postaci w odzieży, którą nosi (D-450: „how fast the value changes”), a minuty bez ognia na karcie mapy zostają liczone dla ciała bez ciepła (D-333). Tarcza działa na cios każdego stworzenia; obrażenia, które zdejmuje tarcza, nie dają wprawy „Unik przed ciosem” — tę daje tylko unik, który sam zdejmuje obrażenia (D-193: „a dodge has its effect when it removes some damage”).

### `.runs/task-cycles/katalog-przedmiotow/task.md:121-126` Questions to settle

- Q7. Jak zużywa się odzież i tarcza? Przyjęta droga pytania Q1 mówi o nich „zużywają się jak broń”, a broń zużywa się ciosami, które zadaje; zdanie daje się odczytać jako zużycie ciosami stworzenia, które postać przyjmie, albo jako zużycie czasem noszenia.
  - Answer: droga a — „Odzież (czapka, kaftany, nogawice) zużywa się minutami noszenia w przejściu, a tarcza ciosami stworzenia, które przyjmie; każda pęka po liczbie z danych i znika z miejsca wyposażenia, licznik trwa z przejścia na przejście, jak u broni, i jest liczbą sztuki.” Koszt, który pytanie podało: „dwie jednostki zużycia rzeczy noszonej — minuty i ciosy — w danych, w testach i tam, gdzie gracz czyta zużycie”; koszt cofnięcia mały. Słaby punkt, który pytanie podało: „gracz czyta trzy jednostki zużycia — ciosy zadane bronią, minuty odzieży, ciosy przyjęte tarczą”.
  - Not chosen:
    - b) wszystko noszone zużywa się ciosami stworzenia, które postać przyjmie — „na mapie bez stworzeń — Skraj lasu, Pustkowie zadania 13 — odzież nie zużywa się wcale, więc jej zapasu nie trzeba tam uzupełniać, wbrew celowi zadania w planie „ich zdobycie daje przewagę, ale zapas trzeba uzupełniać””; koszt cofnięcia mały.
    - c) odzież i tarcza zużywają się minutami noszenia w przejściu — „jedna jednostka rzeczy noszonej; tarcza zużywa się tak samo w przejściu bez walki jak w przejściu z pięcioma wilkami”; koszt cofnięcia mały.
  - Source: Mariusz przez doradcę dnia, 2026-11-29, drugi pakiet rundy, pozycja 7 (`.runs/project-refinement/katalog-przedmiotow.md`, tura 26; treść pozycji: `.runs/project-refinement/kamien-i-tluk.md`, tura 27): „7 a”.

### `.runs/task-cycles/katalog-przedmiotow/task.md:249-253` Settlements to record

| 2 | Noszona odzież spowalnia wychładzanie ciała. | sentence of D-58 | pytanie Q1 (jego *Not chosen*) — wybór Mariusza | czy ciało dalej stygnie zależnie tylko od powietrza mapy |
| 3 | Tarcza w drugiej ręce zmniejsza obrażenia od ciosu stworzenia. | sentence of D-144 | pytanie Q1 (jego *Not chosen*) — wybór Mariusza | czy osłona działa na cios stworzenia, czy tylko stoi w miejscu wyposażenia |
| 4 | Odzież i osłony są sztukami z własnymi liczbami, jak broń; łup, z którego się wytwarza, jedzenie, opał i okłady są liczone w sztukach. | sentence of the entry „Which items are single pieces with numbers of their own?” (zapisuje go zadanie 10) | pytanie Q5 (jego *Not chosen*) — wybór Mariusza | jak oznaczyć w danych kolejną rzecz noszoną albo kolejne jedzenie |
| 5 | Wytwarzanie i używanie przedmiotu rozwija istniejące drzewo jego rodzaju — jedzenie „Jedzenie”, leczenie „Opatrywanie małych ran”, broń „Walka bronią jednoręczną”, opał „Wytwarzanie ogniska”, wytwarzanie broni, narzędzi i odzieży „Wytwarzanie prostych narzędzi” — a katalog nie wnosi nowego drzewa. | decision | pytanie Q4 (jego *Not chosen*) — wybór Mariusza | czy kolejna grupa przedmiotów dostaje nowe drzewo |
| 6 | Odzież zużywa się minutami noszenia w przejściu, a tarcza ciosami stworzenia, które przyjmie; każda pęka po liczbie z danych i znika z miejsca wyposażenia, a licznik trwa z przejścia na przejście i jest liczbą sztuki. | decision | pytanie Q7 (jego *Not chosen*) — wybór Mariusza | czym odmierza się zużycie rzeczy noszonej — ciosami, minutami czy jednym i drugim |

## What else you read

Foundation entries, by identifier with their current ranges (read each whole):

- D-58: `foundations/decisions.md:6443-6473`
- D-387: `foundations/decisions.md:6766-6784`
- D-337: `foundations/decisions.md:11723-11846`
- D-333: `foundations/decisions.md:11143-11166`
- D-141: `foundations/decisions.md:7095-7120`
- minute-span-split: `foundations/invariants.md:548-556`
- catch-up-state: `foundations/invariants.md:1148-1156`
- function-and-file-size: `foundations/invariants.md:1428-1436`
- simulation: `foundations/part_map.md:34-65`
- D-478 (written for row 9): `foundations/decisions.md:13780-13826`
- D-481 (written for row 17): `foundations/decisions.md:13621-13658`

Files:

- `guidelines/coding.md` (whole)
- `guidelines/testing.md` (whole)
- `guidelines/coding-simulation-module.md` (whole)
- `guidelines/coding-content-data.md` (whole)

## State at the dispatch

- Clothing and the shield stand in the data since slice 21; until the screens' slice, the chest list and the pick word them with a weapon's words, which is not yours to change.
- Tests of the simulation that fail since earlier slices added items (`gear-state`, `gear-wear`, `gear-combat-wear`, `combat`, `pressure`, `actions`) belong to a later slice; report any of them that fails for you with its result on your base.

## Limits of this cycle

- Never run the product's full gate (`npm test` with no file): a full run waits for a start signal from outside this cycle, because it takes several gigabytes of memory. Run the focused checks of your section and what your method needs.
- Do not push, open a request or deploy.
- `.runs/base/` is the orchestrator's checkout of the base; do not touch it.
- Dependencies are installed in the worktree.

## Working copies

Your directory for working copies is `.runs/executor-22/` of the worktree. The rule, word for word:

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

## Report

Write your full report to `.runs/task-cycles/katalog-przedmiotow/reports/executor-22-report.md`, as your method gives it. That file is the input of the cycle's scripts (`.the-way/task-cycle/remarks_check.py` reads it), so write it as a file. Return your status, your commits, a one-line check result and the path of the report.
