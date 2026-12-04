# Handoff — review of slice 19 of the task katalog-przedmiotow

## Delegation

The person who requested this task cycle has delegated its intermediate choices to the orchestrator of the cycle. Send your questions back to the orchestrator; never ask a human, and never label an answer as the person's approval.

## Worktree, method and stage

- Worktree: `the task's worktree` — work from its root. Task branch `task/katalog-przedmiotow`.
- Method: read `.the-way/task-cycle/review/SKILL.md` whole and follow it. You review a planned slice, slice 19; you did not make it.
- Range: `d03e8cff..6c2f645a757bbe2ff3c386cc4d421c10b33839c6`.
- The executor's report: `.runs/task-cycles/katalog-przedmiotow/reports/executor-19-report.md` (claims to verify).
- `.runs/task-cycles/katalog-przedmiotow/cycle.md`, the whole plan, the whole task and the other handoffs, reports and findings of the record directory are not yours to read.
- You are read-only: change no tracked file.

## Answers of the start of the cycle and what to check besides

- Trust boundary: yes. This slice changes `src/browser/sim/saved-game.ts`, a trust boundary the part map names (the load of a saved game takes in data from the network and the browser's storage). Check crafted input there: a saved piece with a missing, negative, non-integer, oversized or extra number, the numbers of another kind, wear at or above its limit, an insulation above 100, a piece in a place it does not fit, a document of another version.
- Irreversible operation: no.
- The range holds the slice's commit and a later one in which the slice's executor corrected the *Verification* of D-471 on the orchestrator's word (outside the slice's *Change*).
- The executor's report names `tests/sim/combat.test.mjs` (2 cases) and `tests/sim/actions.test.mjs` (1 case) failing on the base as well; a later slice owns them.
- The orchestrator has given the later slices: the bound of insulation within 0 to 100 on the rows of clothing, the words of the new pieces, and the guideline of the saved game.

## The slice's section of the plan, word for word (`.runs/task-cycles/katalog-przedmiotow/plan.md`)

### Slice 19 — A piece of each kind carries the numbers its row names

- **Goal:** A kind kept piece by piece carries the numbers its row names (Choice C10, task point 13 first item, D-469 as Foundation entries row 15 changed it): a weapon `damage` and `blows`, a piece of clothing `insulation` and `minutes`, a shield `reduction` and `blows`; the row's `drawn` is keyed by those names, the draw takes one step of the generator for each number in that order, the order being part of the contract as `NUMBER_ORDER` is today, and the wear of a piece breaks it at its limit number — `blows` for a weapon and a shield, `minutes` for clothing. The types of `src/browser/sim/data/items.ts` gain the row properties `clothing: { insulation; minutes }` and `shield: { reduction; blows }`, with no row holding them yet (Slice 21 adds the rows). Weapons behave as before: the club's pieces, its draw from a seed and its load are unchanged. The load of a saved game (`src/browser/sim/saved-game.ts`) reads a piece's numbers exactly as its kind names them, each a safe whole number from its least (a damage and a reduction from 0, blows and minutes from 1, insulation from 0 to 100), and its wear from 0 below its limit number, refusing as `shape` a piece with the numbers of another kind; the gear, the backpack and the result of an encounter read their pieces through it. No file of `src/browser/view/` changes and the view still compiles; the words of a piece of a kind other than a weapon come with Slice 24. The table of trust boundaries of `guidelines/testing.md` names the new refusal cases (Foundation entries row 21). Start from the case of `tests/sim/saved-game-pieces.test.mjs` refusing a club whose numbers are those of clothing, written first.
- **Change:** `src/browser/sim/data/items.ts` · `src/browser/sim/pieces.ts` · `src/browser/sim/wear.ts` · `src/browser/sim/program.ts` · `src/browser/sim/saved-game.ts` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/pieces.test.mjs` · `guidelines/testing.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` · `guidelines/coding-content-data.md` · `.runs/task-cycles/katalog-przedmiotow/task.md:48-48` To do · `.runs/task-cycles/katalog-przedmiotow/task.md:52-56` To do · `.runs/task-cycles/katalog-przedmiotow/task.md:121-126` Questions to settle · Foundation entries, row 15 · `foundations/decisions.md:13401-13514` Items kept piece by piece · `foundations/decisions.md:7198-7250` D-145 · `foundations/decisions.md:688-732` D-213 · `foundations/decisions.md:4269-4287` D-386 · `foundations/invariants.md:1048-1057` save-version · `foundations/invariants.md:176-186` simulation-randomness · `foundations/invariants.md:1338-1347` simulation-type-check · `foundations/part_map.md:34-65` simulation · `src/browser/view/gear-lines.ts`
- **Model:** same — it changes the shape of a piece across the simulation and the load of a saved game at once
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`
- **Checks:** `npm test -- tests/sim/saved-game-pieces.test.mjs` (written first) · `npm test -- tests/sim/pieces.test.mjs` · `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/sim/piece-wear.test.mjs` · `npm test -- tests/sim/gear-pieces.test.mjs` · `npm test -- tests/sim/pieces-run.test.mjs` · `npm test -- tests/balance/pieces.test.mjs` · `npm run typecheck` · `npm test -- tests/invariants/test_simulation_randomness.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 18

## The rows of the plan's *Foundation entries* the slice rests on, word for word

Rows 1 to 18 are written (commits `81bfa931..c8bbbed1`), with the decision lines of the tests that quote a sentence they change. In the plan's table below, `shirt` and `wool` may be read as the icons `poncho` (delapouite) and `paw` (lorc), which replaced them.

| 15. D-469 — clothing and shields are pieces with numbers of their own, and loot, food, fuel and poultices are counted; its *Verification* no longer saying the club alone is kept piece by piece, and naming the numbers each kind of piece carries (Choice C10) | decision (changed) | Settlements row 4; Choice C10 | Slices 17, 19, 21 |
  - written as: D-469
| 21. `guidelines/testing.md`, table of trust boundaries — the case refusing version 15 and the cases of the three translations; the refusal cases of the pieces of each kind | guidelines: testing | save-version · previous-save-programs-reader | Slices 2, 19 |
  - written as: guidelines, no entry

## Passages of the task the slice's *Read* names, word for word

### `.runs/task-cycles/katalog-przedmiotow/task.md:48-48` To do

9. Dane gry trzymają sztuka po sztuce, z własnymi liczbami z wytwórcy i z losu, jak tłuk po zadaniu 10, kamienny nóż, włócznię, nóż z kła, odzież i tarczę; liczone w sztukach zostają łup (skóra, kieł, futro), jedzenie, opał, pochodnia, zioła i okłady (pytania Q5 i P Q1; plan, wiersz 10: „patyki, jagody i podobne zostają liczone w sztukach”).

### `.runs/task-cycles/katalog-przedmiotow/task.md:52-56` To do

13. Uwagi z przeglądu poprawki zadania 10 (przedmioty jako egzemplarze; opis prośby o scalenie https://github.com/mariusznazar/loop2/pull/190, *Findings outside the task's scope*), dopisane przez doradcę dnia 2026-11-30:
   - drugi rodzaj trzymany egzemplarzami wchodzi samymi danymi tylko wtedy, gdy jest bronią; rodzaj bez liczby obrażeń wymaga kodu (`src/browser/sim/pieces.ts:45-54`, egzemplarz w zapisie gry czyta dokładnie `damage` i `blows`, `tests/sim/data.test.mjs:927-951`, `pieceWords`, wiersz nad wyborem ręki głównej w `src/browser/view/character-gear.tsx:111-116`);
   - broń liczona w sztukach, którą dane znaczą do wiązania, nie dostaje nic z „Mocnego wiązania” (`src/browser/sim/wear.ts:104-113`, `src/browser/sim/pieces.ts:105`), a żaden test danych nie zabrania takiej pary — dziś znak niesie tylko tłuk, trzymany egzemplarzami; gdy katalog doda broń wiązaną, cykl rozstrzyga, czy liczy się ją egzemplarzami, czy test danych zabrania pary;
   - lista skrzynki w Siedzibie: gdy dojdzie drugi rodzaj trzymany egzemplarzami, cykl rozstrzyga kolejność między rodzajami (dziś rodzaje w kolejności danych, w obrębie rodzaju kolejność przybycia);
   - tabela wytycznych symulacji nie ma wierszy dla `gear.ts`, `wear.ts`, `judging.ts` i `judging-record.ts` — cykl je dopisuje.

### `.runs/task-cycles/katalog-przedmiotow/task.md:121-126` Questions to settle

- Q7. Jak zużywa się odzież i tarcza? Przyjęta droga pytania Q1 mówi o nich „zużywają się jak broń”, a broń zużywa się ciosami, które zadaje; zdanie daje się odczytać jako zużycie ciosami stworzenia, które postać przyjmie, albo jako zużycie czasem noszenia.
  - Answer: droga a — „Odzież (czapka, kaftany, nogawice) zużywa się minutami noszenia w przejściu, a tarcza ciosami stworzenia, które przyjmie; każda pęka po liczbie z danych i znika z miejsca wyposażenia, licznik trwa z przejścia na przejście, jak u broni, i jest liczbą sztuki.” Koszt, który pytanie podało: „dwie jednostki zużycia rzeczy noszonej — minuty i ciosy — w danych, w testach i tam, gdzie gracz czyta zużycie”; koszt cofnięcia mały. Słaby punkt, który pytanie podało: „gracz czyta trzy jednostki zużycia — ciosy zadane bronią, minuty odzieży, ciosy przyjęte tarczą”.
  - Not chosen:
    - b) wszystko noszone zużywa się ciosami stworzenia, które postać przyjmie — „na mapie bez stworzeń — Skraj lasu, Pustkowie zadania 13 — odzież nie zużywa się wcale, więc jej zapasu nie trzeba tam uzupełniać, wbrew celowi zadania w planie „ich zdobycie daje przewagę, ale zapas trzeba uzupełniać””; koszt cofnięcia mały.
    - c) odzież i tarcza zużywają się minutami noszenia w przejściu — „jedna jednostka rzeczy noszonej; tarcza zużywa się tak samo w przejściu bez walki jak w przejściu z pięcioma wilkami”; koszt cofnięcia mały.
  - Source: Mariusz przez doradcę dnia, 2026-11-29, drugi pakiet rundy, pozycja 7 (`.runs/project-refinement/katalog-przedmiotow.md`, tura 26; treść pozycji: `.runs/project-refinement/kamien-i-tluk.md`, tura 27): „7 a”.

## What else you read

Foundation entries, by identifier with their current ranges (read each whole):

- Items kept piece by piece: `foundations/decisions.md:13654-13769`
- D-145: `foundations/decisions.md:7235-7296`
- D-213: `foundations/decisions.md:688-731`
- D-386: `foundations/decisions.md:4269-4286`
- save-version: `foundations/invariants.md:1048-1056`
- simulation-randomness: `foundations/invariants.md:176-185`
- simulation-type-check: `foundations/invariants.md:1338-1346`
- simulation: `foundations/part_map.md:34-65`
- D-469 (written for row 15): `foundations/decisions.md:13658-13671`

Files:

- `guidelines/coding.md` (whole)
- `guidelines/testing.md` (whole)
- `guidelines/coding-simulation-module.md` (whole)
- `guidelines/coding-saved-game.md` (whole)
- `guidelines/coding-content-data.md` (whole)
- `src/browser/view/gear-lines.ts` (whole)

## Limits of this cycle

- Never run the product's full gate (`npm test` with no file): a full run waits for a start signal from outside this cycle, because it takes several gigabytes of memory. Run focused checks only.
- Do not push, open a request or deploy.
- `.runs/base/` is the orchestrator's checkout of the base; do not touch it.

## Working copies

Your directory for working copies is `.runs/review-19/` of the worktree. The rule, word for word:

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

Write your full report to `.runs/task-cycles/katalog-przedmiotow/reports/review-19-report.md`, as your method gives it. That file is the input of the cycle's scripts (`.the-way/task-cycle/remarks_check.py` reads it), so write it as a file. Return its first line, a one-line check result and the path of the report.
