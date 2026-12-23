# Handoff — executor-33

You are the executor of slice 33 of one task cycle of the-way: variant "a slice, or the retry of a slice".
The person who requested the cycle delegated intermediate choices to the orchestrator; send
questions back to the orchestrator, never to a human.

- Worktree (your working directory, run every command from it): .runs/worktrees/wytwarzanie-rzemieslnika
- Method: .the-way/task-cycle/change/SKILL.md — read it, and the files it names only when the step or variant that names them comes.
- Stage and boundary: make slice 33 alone, commit it, and return.
- Slice base: dbe2f7e29ec21ee08358a5cfdff5f82df97fb4b7
- Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md (the passages your slice needs are copied below). Plan: docs/task-cycles/wytwarzanie-rzemieslnika/plan.md (your section is copied below; do not open the plan). Spec: none.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-33-report.md. The report file is an input of the cycle's scripts (task-cycle/remarks_check.py reads it): write it as a file.
- Your directory for working copies: .runs/executor-33/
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

### Slice 33 — the editing of a rule offers the four new actions with their prices, times and notes

- **Goal:** In the editing of a rule both „Skrzesaj” stand in Ogień right after „Zapal”, „Naostrz” and „Załataj” in Wytwarzanie right after „Napraw”. Prices: „Skrzesaj — ognisko (2 patyki, 1 użycie krzesiwa)”, in the map run of a character with „Sucha hubka” „Skrzesaj — ognisko (1 użycie krzesiwa)”, at the target „Skrzesaj — Patyk (1 patyk, 1 użycie krzesiwa)”, „Naostrz — Toporek (1 kamień)”, „Załataj — {ubranie} (2 włókna)”; the use stands there also with „Oszczędne krzesanie”; „Zbierz — Patyk” has no price. The bare „Skrzesaj”, „Naostrz” and „Załataj” read no price at their cell, as „Zapal” and „Napraw”. Under a target of „Skrzesaj” stands „{n} w plecaku” or „brak w plecaku — reguła poczeka”; under one of „Naostrz” and „Załataj” no note. In a map run the time counts the bought ranks and the minutes of the first flint of the backpack, outside one it is the data's. In the map run of a craftsman „Naostrz” stands greyed „gałąź niewykupiona” before „Ostrzenie” is bought, also with the hatchet unknown, and after it „nie znasz jeszcze celu” while the hatchet is unknown. Tests that list the cells by hand get the four; those that failed since slice 25 are green after this slice, `tests/view/rule-picks.test.mjs` included. The price text of `priceText` gains the component of slice 25: uses of a flint, after the pieces and before the nature energy, in the form its count takes.
- **Change:** `src/browser/view/rule-picks.ts` · `src/browser/view/item-target-pick.ts` · `tests/view/rule-picks.test.mjs` · `tests/view/rule-pick-view.test.mjs` · `tests/view/program-editor.test.mjs` · `tests/view/repair-pick.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md:1-104` styleguide, its opening rules · `guidelines/styleguide-browser-view.md:1517-1543` Program editor and the editing of a rule · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:72-73` To do, point 5, the time and the price · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:75-75` To do, point 5, the other places · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:77-77` To do, point 6 · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:124-124` To do, point 12, the places · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:524-524` Settlements to record, row 16 · `foundations/decisions.md:11286-11354` D-289 · `foundations/decisions.md:11356-11389` D-290 · `foundations/decisions.md:11464-11481` D-306 · `foundations/decisions.md:11671-11690` D-363 · `foundations/decisions.md:7275-7303` D-387 · Foundation entries, rows 10, 21, 25 and 26 · `src/browser/view/program-editor.ts:315-327` actionTime · `src/browser/view/program-editor.ts:347-360` actionPriceText · `src/browser/view/program-editor.ts:365-371` actionCellLabel
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/rule-picks.test.mjs` · `npm test -- tests/view/rule-pick-view.test.mjs` · `npm test -- tests/view/program-editor.test.mjs` · `npm test -- tests/view/repair-pick.test.mjs` · `npm test -- tests/view/archetype-picks.test.mjs` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 32 · Slice 16 · Foundation entries, rows 10, 21, 25 and 26

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 6 — Rozpalanie krzesiwem to czynności „Skrzesaj — ognisko” i „Skrzesaj — {rzecz}” w grupie „Ogień”, które rozwijają „Krzesanie ognia”, czwartą umiejętność rzemieślnika z własnym drzewem. — D-560, D-290
- Settlements to record, row 12 — Powód „robi to {archetyp}” przy rzeczy, której archetyp postaci nie uczy, nazywa archetyp, który ją robi, od razu — także zanim Zrozumienie zna ten archetyp (u maga „robi to rzemieślnik” od Lasu). — D-289, D-310
- Settlements to record, row 14 — „Naostrz — {narzędzie}” (gałąź „Ostrzenie” drzewa narzędzi) i „Załataj — {ubranie}” (gałąź „Łatanie” drzewa ubrań): cele, to, co zużywają i cofają, kiedy się nie wykonują, grupa „Wytwarzanie” po „Napraw”, wejście do Zrozumienia z drzewem; dane oznaczają do ostrzenia tylko narzędzie trzymane w egzemplarzach, a do łatania tylko ubranie. — D-145, D-561, D-469, D-121, D-290
- Settlements to record, row 16 — Cena „Skrzesaj” podaje po kawałkach „1 użycie krzesiwa”, także z „Oszczędnym krzesaniem”; użycie toporka przy zbieraniu ceną nie jest. — D-363
- Settlements to record, row 25 — Wybór tej samej wartości w edycji reguły niczego nie zmienia. — D-306

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 10 — D-290: the two „Skrzesaj” after „Zapal”, „Naostrz” and „Załataj” after „Napraw” — D-290
- Foundation entries, row 21 — D-289: the reason names an archetype the Understanding does not know; „Naostrz” with no known target — D-289
- Foundation entries, row 25 — D-363: the prices of the four actions and the use of the flint as a component — D-363
- Foundation entries, row 26 — D-306: „Skrzesaj” with a note, „Naostrz” and „Załataj” without; a pick of the same value changes nothing — D-306

## Passages of the task your section reads (word for word)

### task.md lines 72-73

   - Krzesiwo skraca obie czynności „Skrzesaj” — także „Skrzesaj — ognisko”, której celem nie jest przedmiot — o minuty egzemplarza, który bierze z plecaka: tego samego, któremu zdejmuje użycie, a z kilku tego, które pierwsze trafiło do plecaka (D-23: „Where the simulation picks among pieces of one kind, it takes the one that came first to the backpack or to the chest (D-474).”); skrócenie daje mu „Ostrzejsze narzędzia” (punkt 3), a czynność trwa co najmniej minutę gry (D-374). Dziś skrócenie narzędzia czyta się tylko z kieszeni pasa i tylko dla jednej pary czasownika i przedmiotu-celu (`src/browser/sim/tools.ts`, `toolPocket`: „null where none does, and for a use with no target”; pole `serves` w `src/browser/sim/data/items.ts`; main 6dfcbd7e), więc cykl zmienia to pole i odczyt skrócenia dla krzesiwa. Skrócony czas pokazuje w przejściu także edycja reguły — o minuty pierwszego krzesiwa w plecaku — a poza przejściem stoi tam czas z danych, tak jak skrócenie toporka stoi „in the game and in the time the program editor shows” (D-387; `actionTime` w `src/browser/view/program-editor.ts` i symulacja liczą czas tą samą funkcją `actionMinutes`).
   - Cenę obu czynności gracz czyta w edycji reguły, a cenę „Skrzesaj — ognisko” także na karcie Wiedzy („Zużywa”), jak przy „Zapal” (D-363, D-416). Po kawałkach stoi w niej użycie krzesiwa: „Skrzesaj — ognisko (2 patyki, 1 użycie krzesiwa)”, „Skrzesaj — Patyk (1 patyk, 1 użycie krzesiwa)”, a w przejściu postaci z „Suchą hubką” „Skrzesaj — ognisko (1 użycie krzesiwa)”. Użycie stoi w cenie także z „Oszczędnym krzesaniem”, z którym skończone „Skrzesaj” może go nie zdjąć: cena podaje najwyższy koszt, a szansę gracz czyta przy gałęzi (punkt 3). „Zbierz — Patyk” z toporkiem ceny dalej nie ma (Q18 a).

### task.md lines 75-75

   - W pozostałych miejscach, które wymieniają czynności po nazwie, „Skrzesaj — ognisko” idzie za „Zapal — ognisko”, a „Skrzesaj — {rzecz}” za „Zapal — {rzecz}”: postać idzie do ogniska przy pierwszej i zostaje na miejscu przy drugiej (D-318); pod celem „Skrzesaj — {rzecz}” stoi uwaga „{n} w plecaku” albo „brak w plecaku — reguła poczeka” (D-306); „Skrzesaj — ognisko” należy do rozpalania ogniska, przy którym staje przywrócony krok samouczka „Ognisko” (D-482: „at an action of crafting, lighting or feeding the campfire”), a jego tekst nie wiąże rozpalania z „Zapal” ani z energią natury (`src/browser/sim/data/hints.ts`, `campfire`), więc rzemieślnikowi mówi prawdę, a jego zdanie „Każdy z tych kroków coś zużywa; co i ile, podaje edycja reguły przy czynności.” zostaje prawdziwe i bez zmiany, bo cena podaje też użycie krzesiwa (Q18 a); rzecz z wyposażenia nie jest rozpalana, a krzesiwo też bierze się tylko z plecaka (D-455).

### task.md lines 77-77

6. Wybór panelu reguły i wiersz reguły w programie pokazują w przejściu cel albo czynność, których archetyp postaci przejścia nie uczy, tak jak odpowiedź na Q9: u maga stoją wyszarzone z powodem „robi to rzemieślnik” wyroby rzemieślnika jako cele „Wytwórz” (sama komórka „Wytwórz” zostaje otwarta, bo mag robi nią jedzenie, opał i opatrunki) i w całości komórki „Skrzesaj — ognisko”, „Skrzesaj”, „Napraw”, „Naostrz” i „Załataj” (punkt 12), których mag nie uczy się z żadnym celem — tak dzieli komórki i cele punkt 3 *To do* zadania 4, a po wybraniu „Wytwórz” do reguły wchodzi pierwszy cel, który nie jest wyszarzony (tamże): archetyp stoi w tym zdaniu swoim słowem do zdań z danych archetypu, które wprowadza zadanie 4 — „mag”, „rzemieślnik” (Q15 b) — a wiersz reguły z taką czynnością podaje ten sam powód zamiast „jeszcze nieodkryte”. Powód archetypu stoi w kolejności przed „gałąź niewykupiona” (zadanie 4, punkt 3 *To do*), więc „Naostrz” u maga nie mówi o gałęzi. U rzemieślnika „Naostrz” stoi wyszarzone jak każda czynność z gałęzi: przed kupnem „Ostrzenia” z „gałąź niewykupiona”, także gdy gracz nie zna jeszcze toporka, a po kupnie, dopóki go nie zna, z „nie znasz jeszcze celu” (D-289; tę kolejność ma już `actionCells` w `src/browser/view/rule-picks.ts`). U rzemieślnika wyroby jego umiejętności, które w zadaniu 4 stoją u niego wyszarzone z „robi to mag”, stają się dostępne. Zmianę D-289 i D-310 dla tego przypadku pisze zadanie 4, scalane wcześniej (jego Q8 a); to zadanie rozszerza jej brzmienie i kod tam, gdzie po zadaniu 4 obejmują tylko czary maga u rzemieślnika albo tylko czynności, a nie cele. Powód nazywa archetyp, który rzecz robi, także wtedy, gdy Zrozumienie jeszcze go nie zna: mag, który na Lesie zebrał pierwsze włókno, widzi od tej chwili przy sznurze, czapce, kaftanie i nogawicach z włókna, a także przy „Naostrz” i „Załataj”, które wchodzą do Zrozumienia ze swoimi drzewami (D-195), powód „robi to rzemieślnik”, choć rzemieślnika spotka dopiero na Zboczu (Q14 a).

### task.md lines 124-124

   - Obie stoją w grupie „Wytwarzanie” wyboru panelu reguły po „Napraw”, w kolejności „Wytwórz”, „Napraw”, „Naostrz”, „Załataj” (D-290), i wchodzą do Zrozumienia razem ze swoim drzewem, jak „Napraw” (D-121, D-195). Opisy z danych: „Ostrzy toporek w kieszeni pasa, oddając mu część zużycia.” i „Łata noszone ubranie, oddając mu część zużycia.”; ikony z game-icons.net z wpisami w „Autorzy grafiki” wybiera cykl (D-27, niezmiennik `icon-credits`). W pozostałych miejscach, które wymieniają czynności po nazwie, idą za „Napraw”: cena stoi przy celu — „Naostrz — Toporek (1 kamień)”, „Załataj — {ubranie} (2 włókna)” (D-363) — a pod celem nie ma uwagi o plecaku, bo rzecz leży w wyposażeniu (D-306). Mag tych umiejętności nie ma, więc u niego stoją wyszarzone z powodem z punktu 6.

### task.md lines 524-524

| 16 | Cena „Skrzesaj” podaje po kawałkach „1 użycie krzesiwa”, także z „Oszczędnym krzesaniem”; użycie toporka przy zbieraniu ceną nie jest. | sentence of D-363 | Q18, z *Not chosen* | cykl pominąłby krzesiwo w cenie, bo D-363 zna tylko kawałki i energię natury |

