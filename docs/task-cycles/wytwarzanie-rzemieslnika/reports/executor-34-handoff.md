# Handoff — executor-34

You are the executor of slice 34 of one task cycle of the-way: variant "a slice, or the retry of a slice".
The person who requested the cycle delegated intermediate choices to the orchestrator; send
questions back to the orchestrator, never to a human.

- Worktree (your working directory, run every command from it): .runs/worktrees/wytwarzanie-rzemieslnika
- Method: .the-way/task-cycle/change/SKILL.md — read it, and the files it names only when the step or variant that names them comes.
- Stage and boundary: make slice 34 alone, commit it, and return.
- Slice base: 17710f513ced4cfba5bde863d72ad0fd0f87e322
- Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md (the passages your slice needs are copied below). Plan: docs/task-cycles/wytwarzanie-rzemieslnika/plan.md (your section is copied below; do not open the plan). Spec: none.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-34-report.md. The report file is an input of the cycle's scripts (task-cycle/remarks_check.py reads it): write it as a file.
- Your directory for working copies: .runs/executor-34/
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

### Slice 34 — Wiedza, the tutorial's step and the mage's greyed cells know the four actions

- **Goal:** Three places follow. The card of the campfire on Wiedza gives in „Zużywa” the price of „Skrzesaj — ognisko” beside that of „Zapal — ognisko”; the card of the flint gives its uses and the minutes of its making and no shortening. The step „Ognisko” of the restored tutorial stands also at „Skrzesaj — ognisko”, since its list of actions in `src/browser/sim/data/hints.ts` gains it; its text does not change. In the map run of a mage „Skrzesaj — ognisko”, „Skrzesaj”, „Napraw”, „Naostrz” and „Załataj” stand greyed whole with „robi to rzemieślnik”, not with the reason of the branch, also before the craftsman is met, and a rule with one of them reads the same; tests hold it. New trees, actions and the flint carry the mark „nowe” as every new thing does, with no change of the code. Besides (found by slice 14): `actionCells` in `src/browser/view/rule-picks.ts` shows an action only when the predisposition-narrowed repertoire holds it, so in a mage's run the craftsman's cells are missing until the craftsman is held; task point 6 asks them greyed with „robi to rzemieślnik”, also before the craftsman is met. This slice makes that hold.
- **Change:** `src/browser/sim/data/hints.ts` · `src/browser/view/knowledge-facts.ts` · `tests/view/knowledge-lines.test.mjs` · `tests/view/knowledge-facts.test.mjs` · `tests/view/archetype-picks.test.mjs` · `tests/sim/hints.test.mjs` · `src/browser/view/rule-picks.ts`
- **Read:** `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:282-563` from AI in tests to the end · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md:1-104` styleguide, its opening rules · `guidelines/coding-content-data.md` · `guidelines/styleguide-browser-view.md:1693-1714` The screen Wiedza · `guidelines/styleguide-browser-view.md:1517-1543` Program editor and the editing of a rule · `guidelines/styleguide-browser-view.md:1544-1561` Hints of the tutorial · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:73-75` To do, point 5, the price, the revelation and the other places · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:77-77` To do, point 6 · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:63-63` To do, point 4, the card of the flint · `foundations/decisions.md:5107-5130` D-416 · `foundations/decisions.md:11671-11690` D-363 · `foundations/decisions.md:15047-15066` D-482 · `foundations/decisions.md:11286-11354` D-289 · `foundations/decisions.md:5246-5261` D-531 · Foundation entries, rows 15, 21 and 25 · `src/browser/sim/data/hints.ts:490-515` campfire
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/knowledge-lines.test.mjs` · `npm test -- tests/view/knowledge-facts.test.mjs` · `npm test -- tests/view/archetype-picks.test.mjs` · `npm test -- tests/sim/hints.test.mjs` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 33 · Foundation entries, rows 15, 21 and 25

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 12 — Powód „robi to {archetyp}” przy rzeczy, której archetyp postaci nie uczy, nazywa archetyp, który ją robi, od razu — także zanim Zrozumienie zna ten archetyp (u maga „robi to rzemieślnik” od Lasu). — D-289, D-310
- Settlements to record, row 16 — Cena „Skrzesaj” podaje po kawałkach „1 użycie krzesiwa”, także z „Oszczędnym krzesaniem”; użycie toporka przy zbieraniu ceną nie jest. — D-363
- Settlements to record, row 27 — Wiedza pokazuje drzewa jedną listą, bez podziału według archetypu, a dane trzymają obok siebie drzewa wspólne, tylko rzemieślnika i tylko maga; do podziału warto wrócić, gdy gracz nie będzie wiedział, czyje jest drzewo. — D-416
- Settlements to record, row 28 — Podgląd „Wprawnego krzesania” pisze „do {n} min skrócenia”, bo czynność trwa co najmniej minutę. — D-416, D-199

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 15 — D-416: the list of branch names out, „Wprawne krzesanie” beside „Szybki posiłek”, the reason and the return condition of one list of trees, the counts of trees and branches — D-416
- Foundation entries, row 21 — D-289: the reason names an archetype the Understanding does not know; „Naostrz” with no known target — D-289
- Foundation entries, row 25 — D-363: the prices of the four actions and the use of the flint as a component — D-363

## Passages of the task your section reads (word for word)

### task.md lines 73-75

   - Cenę obu czynności gracz czyta w edycji reguły, a cenę „Skrzesaj — ognisko” także na karcie Wiedzy („Zużywa”), jak przy „Zapal” (D-363, D-416). Po kawałkach stoi w niej użycie krzesiwa: „Skrzesaj — ognisko (2 patyki, 1 użycie krzesiwa)”, „Skrzesaj — Patyk (1 patyk, 1 użycie krzesiwa)”, a w przejściu postaci z „Suchą hubką” „Skrzesaj — ognisko (1 użycie krzesiwa)”. Użycie stoi w cenie także z „Oszczędnym krzesaniem”, z którym skończone „Skrzesaj” może go nie zdjąć: cena podaje najwyższy koszt, a szansę gracz czyta przy gałęzi (punkt 3). „Zbierz — Patyk” z toporkiem ceny dalej nie ma (Q18 a).
   - Pierwsze skończone „Skrzesaj”, ogniska albo rzeczy, odkrywa „Zasil”, gdy Zrozumienie go jeszcze nie zna, a warunku „Energia natury poniżej” nie odkrywa; ten przychodzi, jak dziś, z pierwszym skończonym „Zapal”. Dziś obie rzeczy odkrywa jedno zdarzenie `lit` (`src/browser/sim/understanding.ts`; w danych `revelations.ts`, `actions.ts` i `conditions.ts` w `src/browser/sim/data/`), więc cykl je rozdziela (Q19 a).
   - W pozostałych miejscach, które wymieniają czynności po nazwie, „Skrzesaj — ognisko” idzie za „Zapal — ognisko”, a „Skrzesaj — {rzecz}” za „Zapal — {rzecz}”: postać idzie do ogniska przy pierwszej i zostaje na miejscu przy drugiej (D-318); pod celem „Skrzesaj — {rzecz}” stoi uwaga „{n} w plecaku” albo „brak w plecaku — reguła poczeka” (D-306); „Skrzesaj — ognisko” należy do rozpalania ogniska, przy którym staje przywrócony krok samouczka „Ognisko” (D-482: „at an action of crafting, lighting or feeding the campfire”), a jego tekst nie wiąże rozpalania z „Zapal” ani z energią natury (`src/browser/sim/data/hints.ts`, `campfire`), więc rzemieślnikowi mówi prawdę, a jego zdanie „Każdy z tych kroków coś zużywa; co i ile, podaje edycja reguły przy czynności.” zostaje prawdziwe i bez zmiany, bo cena podaje też użycie krzesiwa (Q18 a); rzecz z wyposażenia nie jest rozpalana, a krzesiwo też bierze się tylko z plecaka (D-455).

### task.md lines 77-77

6. Wybór panelu reguły i wiersz reguły w programie pokazują w przejściu cel albo czynność, których archetyp postaci przejścia nie uczy, tak jak odpowiedź na Q9: u maga stoją wyszarzone z powodem „robi to rzemieślnik” wyroby rzemieślnika jako cele „Wytwórz” (sama komórka „Wytwórz” zostaje otwarta, bo mag robi nią jedzenie, opał i opatrunki) i w całości komórki „Skrzesaj — ognisko”, „Skrzesaj”, „Napraw”, „Naostrz” i „Załataj” (punkt 12), których mag nie uczy się z żadnym celem — tak dzieli komórki i cele punkt 3 *To do* zadania 4, a po wybraniu „Wytwórz” do reguły wchodzi pierwszy cel, który nie jest wyszarzony (tamże): archetyp stoi w tym zdaniu swoim słowem do zdań z danych archetypu, które wprowadza zadanie 4 — „mag”, „rzemieślnik” (Q15 b) — a wiersz reguły z taką czynnością podaje ten sam powód zamiast „jeszcze nieodkryte”. Powód archetypu stoi w kolejności przed „gałąź niewykupiona” (zadanie 4, punkt 3 *To do*), więc „Naostrz” u maga nie mówi o gałęzi. U rzemieślnika „Naostrz” stoi wyszarzone jak każda czynność z gałęzi: przed kupnem „Ostrzenia” z „gałąź niewykupiona”, także gdy gracz nie zna jeszcze toporka, a po kupnie, dopóki go nie zna, z „nie znasz jeszcze celu” (D-289; tę kolejność ma już `actionCells` w `src/browser/view/rule-picks.ts`). U rzemieślnika wyroby jego umiejętności, które w zadaniu 4 stoją u niego wyszarzone z „robi to mag”, stają się dostępne. Zmianę D-289 i D-310 dla tego przypadku pisze zadanie 4, scalane wcześniej (jego Q8 a); to zadanie rozszerza jej brzmienie i kod tam, gdzie po zadaniu 4 obejmują tylko czary maga u rzemieślnika albo tylko czynności, a nie cele. Powód nazywa archetyp, który rzecz robi, także wtedy, gdy Zrozumienie jeszcze go nie zna: mag, który na Lesie zebrał pierwsze włókno, widzi od tej chwili przy sznurze, czapce, kaftanie i nogawicach z włókna, a także przy „Naostrz” i „Załataj”, które wchodzą do Zrozumienia ze swoimi drzewami (D-195), powód „robi to rzemieślnik”, choć rzemieślnika spotka dopiero na Zboczu (Q14 a).

### task.md lines 63-63

   - ta sama zasada rządzi linią wartości bazowych krzesiwa na karcie ekranu Wiedza, którą powtarzają szczegóły kafla w skrzynce (D-503): stoi w niej liczba użyć i minuty wytworzenia, bez „o 0 min szybciej”, bo karta podaje „each number the game's data hold for the thing that the player feels in the game” (D-416), a zera gracz nie czuje; dziś `gearParts` w `src/browser/view/knowledge-facts.ts` pisze minuty skrócenia przy każdym narzędziu;

