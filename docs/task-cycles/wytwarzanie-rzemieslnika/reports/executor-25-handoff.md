# Handoff — executor-25

You are the executor of slice 25 of one task cycle of the-way: variant "a slice, or the retry of a slice".
The person who requested the cycle delegated intermediate choices to the orchestrator; send
questions back to the orchestrator, never to a human.

- Worktree (your working directory, run every command from it): .runs/worktrees/wytwarzanie-rzemieslnika
- Method: .the-way/task-cycle/change/SKILL.md — read it, and the files it names only when the step or variant that names them comes.
- Stage and boundary: make slice 25 alone, commit it, and return.
- Slice base: cc4b3ec444b6a1ba182b942c0f7870e14f3bc7bb
- Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md (the passages your slice needs are copied below). Plan: docs/task-cycles/wytwarzanie-rzemieslnika/plan.md (your section is copied below; do not open the plan). Spec: none.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-25-report.md. The report file is an input of the cycle's scripts (task-cycle/remarks_check.py reads it): write it as a file.
- Your directory for working copies: .runs/executor-25/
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

### Slice 25 — „Skrzesaj — ognisko” and „Skrzesaj — {rzecz}” light a fire with a flint of the backpack

- **Goal:** Two new actions stand in the data right after „Zapal”, in the group Ogień, 5 game minutes each, brought into the Understanding by the first flint made: „Skrzesaj — ognisko”, a kind of its own, and „Skrzesaj — {rzecz}”, whose targets are the things to light. Descriptions: „Zapala ognisko na kafelku postaci krzesiwem.” and „Zapala krzesiwem przedmiot, który potem pali się sam i grzeje postać.”; both have for now the icon of „Zapal”. They go only outside combat, on the character's tile, the second only on a revealed one; they do to the fire what „Zapal — ognisko” and „Zapal” do, use up the same pieces — the campfire's 2 sticks, one piece of the target — and in place of nature energy one use of the flint that came first to the backpack. Pieces and use leave together when the lighting ends; an attack that interrupts it takes neither. A flint whose borne uses reach its limit breaks and leaves the backpack, and the landing gives the event of a broken piece at that minute, as „Zbierz — Patyk” does for the hatchet. The flint shortens both by its piece's minutes, down to one game minute, in `actionMinutes`, which the simulation and the editor share; so the tool of an action may lie in the backpack, may serve two verbs, and may serve an action with no target: the field `serves` and `src/browser/sim/tools.ts` change for that, and the hatchet works as before. The price holds „1 użycie krzesiwa” after the pieces, as a third component beside pieces and nature energy. Refusals, the first that holds: „Skrzesaj — ognisko”: „tu nie stoi ognisko”, „ognisko już płonie”, „brakuje {ile} × patyk”, „brakuje 1 × krzesiwo”; „Skrzesaj — {rzecz}”: the words and order of „Zapal — {rzecz}”, then „brakuje 1 × krzesiwo”. The check of a program accepts both. The failing test is a new file with one case for each sentence above. No skill grows them yet, slice 28 brings the tree, its branches and practice; the chance to spare a use comes in slice 29. The tests that list every action by hand stay red until slices 31 (simulation) and 33 (view), and the load of the fixture, whose record counts minutes for each action, until slice 28. Besides: comments in `src/browser/sim/program.ts` still cite D-380 for words and conditions it no longer states since slice 2 (about the lines of the spell with one reason, „brakuje 1 × {rzecz}” and their neighbours); this slice words them by what D-380 states now.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/data/actions.ts` · `src/browser/sim/data/items.ts` · `src/browser/sim/program-check.ts` · `src/browser/sim/program.ts` · `src/browser/sim/run.ts` · `src/browser/sim/landing.ts` · `src/browser/sim/tools.ts` · `src/browser/view/knowledge-facts.ts` · `tests/sim/flint.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:282-563` from AI in tests to the end · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `src/browser/AGENTS.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md:208-208` Trust boundaries, src/browser/sim/program-check.ts · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:68-72` To do, point 5, the actions · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:73-73` To do, point 5, the price · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:127-129` To do, point 14, the refusals of Skrzesaj · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:512-512` Settlements to record, row 4 · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:514-514` Settlements to record, row 6 · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:524-524` Settlements to record, row 16 · `foundations/decisions.md:7309-7354` D-63 · `foundations/decisions.md:7484-7505` D-72 · `foundations/decisions.md:8432-8446` D-374 · `foundations/decisions.md:14533-14549` D-451 · `foundations/decisions.md:9341-9389` D-23 · `foundations/invariants.md:967-975` action-duration-minimum · `foundations/invariants.md:957-965` nature-energy-range · `foundations/invariants.md:1447-1455` function-and-file-size · Foundation entries, rows 4, 6, 7, 20 and 28 · `src/browser/sim/skills.ts:193-205` actionMinutes · `src/browser/sim/skills.ts:185-191` actionTarget · `src/browser/sim/pieces.ts:76-88` rowOfKind · `src/browser/sim/wear.ts`
- **Model:** same — one action crosses the check, the price, the refusal, the clock and the landing, and the tool of an action gets a second place
- **Risk:** trust boundary — `src/browser/sim/program-check.ts`
- **Checks:** `npm test -- tests/sim/flint.test.mjs` · `npm test -- tests/sim/hatchet.test.mjs` · `npm test -- tests/sim/hatchet-gathering.test.mjs` · `npm test -- tests/sim/campfire.test.mjs` · `npm test -- tests/sim/rules.test.mjs` · `npm test -- tests/view/knowledge-facts.test.mjs` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 24 · Foundation entries, rows 4, 6, 7, 20 and 28

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 4 — Krzesiwo leży w plecaku, każde skończone „Skrzesaj” zdejmuje mu jedno użycie, a krzesiwo pęka przy granicy użyć swojego egzemplarza; to wyjątek od zasady, że czynność bierze egzemplarz z wyposażenia. — D-145, D-561, D-451
- Settlements to record, row 6 — Rozpalanie krzesiwem to czynności „Skrzesaj — ognisko” i „Skrzesaj — {rzecz}” w grupie „Ogień”, które rozwijają „Krzesanie ognia”, czwartą umiejętność rzemieślnika z własnym drzewem. — D-560, D-290
- Settlements to record, row 14 — „Naostrz — {narzędzie}” (gałąź „Ostrzenie” drzewa narzędzi) i „Załataj — {ubranie}” (gałąź „Łatanie” drzewa ubrań): cele, to, co zużywają i cofają, kiedy się nie wykonują, grupa „Wytwarzanie” po „Napraw”, wejście do Zrozumienia z drzewem; dane oznaczają do ostrzenia tylko narzędzie trzymane w egzemplarzach, a do łatania tylko ubranie. — D-145, D-561, D-469, D-121, D-290
- Settlements to record, row 16 — Cena „Skrzesaj” podaje po kawałkach „1 użycie krzesiwa”, także z „Oszczędnym krzesaniem”; użycie toporka przy zbieraniu ceną nie jest. — D-363
- Settlements to record, row 20 — W D-380 zostają tylko powody kolejności odmów, a słowa każdej odmowy trzyma kod z testami. — D-380
- Settlements to record, row 21 — Czynność na ognisku ma na stałe własny rodzaj, bo ognisko nie jest przedmiotem z danych; własny rodzaj ma też czynność bez celu. — D-443

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 4 — new decision — How does a character with no nature energy light a fire? — D-560
- Foundation entries, row 6 — new decision — how a flint wears, and how „Naostrz” and „Załataj” give wear back; the overflow of D-145, which has 553 of 600 words — D-561
- Foundation entries, row 7 — D-451: the exception of „Skrzesaj”, which takes the flint from the backpack — D-451
- Foundation entries, row 20 — D-380 again, after slice 3: the order of the four new actions — D-380
- Foundation entries, row 28 — D-443: an action on the campfire and one with no target keep a kind of their own — D-443

## Passages of the task your section reads (word for word)

### task.md lines 68-72

5. Postać, której archetyp nie ma energii natury, rozpala ognisko i rzecz do zapalenia krzesiwem z plecaka zamiast energii natury (wpis „How does a character with no nature energy light a fire?”); mag rozpala jak dziś (D-63).
   - Czynności „Skrzesaj — ognisko” i „Skrzesaj — {rzecz}”, której celami są rzeczy do zapalenia z danych gry, stoją w grupie „Ogień” wyboru czynności w edycji reguły (to miejsce D-289 i D-290 nazywają panelem reguły) i rozwijają „Krzesanie ognia” (Q4, 4.1); mag tej umiejętności nie ma, więc ich nie użyje (D-120). W tej grupie stoją zaraz po „Zapal”; trwają 5 minut, jak „Zapal”; odsłania je pierwsze wytworzone krzesiwo, jak pierwszy wytworzony opatrunek odsłania „Opatrz” — więc wchodzą do Zrozumienia dopiero wtedy, gdy rzemieślnik jest w grze — a drzewo „Krzesanie ognia” wchodzi razem z nimi (D-195) (Q13.1).
   - Jak „Zapal — ognisko” i „Zapal”, idą poza walką, na kafelku postaci — „Skrzesaj — {rzecz}” tylko na kafelku odkrytym (D-72) — a zużywają kawałki, które bierze dziś „Zapal — ognisko” (patyki ogniska, `src/browser/sim/data/campfire.ts`, `light`) i „Zapal — {rzecz}” (sztuka celu), i jedno użycie krzesiwa z plecaka w miejsce energii natury; kawałki i użycie odchodzą razem, gdy rozpalanie się skończy, a rozpalania przerwanego napadem nie biorą (wpis „How does a character with no nature energy light a fire?”: „in place of the nature energy the mage's lighting takes (D-63)”).
   - Bez krzesiwa w plecaku „Skrzesaj” się nie wykonuje, jak „Zapal” bez energii natury.
   - Krzesiwo skraca obie czynności „Skrzesaj” — także „Skrzesaj — ognisko”, której celem nie jest przedmiot — o minuty egzemplarza, który bierze z plecaka: tego samego, któremu zdejmuje użycie, a z kilku tego, które pierwsze trafiło do plecaka (D-23: „Where the simulation picks among pieces of one kind, it takes the one that came first to the backpack or to the chest (D-474).”); skrócenie daje mu „Ostrzejsze narzędzia” (punkt 3), a czynność trwa co najmniej minutę gry (D-374). Dziś skrócenie narzędzia czyta się tylko z kieszeni pasa i tylko dla jednej pary czasownika i przedmiotu-celu (`src/browser/sim/tools.ts`, `toolPocket`: „null where none does, and for a use with no target”; pole `serves` w `src/browser/sim/data/items.ts`; main 6dfcbd7e), więc cykl zmienia to pole i odczyt skrócenia dla krzesiwa. Skrócony czas pokazuje w przejściu także edycja reguły — o minuty pierwszego krzesiwa w plecaku — a poza przejściem stoi tam czas z danych, tak jak skrócenie toporka stoi „in the game and in the time the program editor shows” (D-387; `actionTime` w `src/browser/view/program-editor.ts` i symulacja liczą czas tą samą funkcją `actionMinutes`).

### task.md lines 73-73

   - Cenę obu czynności gracz czyta w edycji reguły, a cenę „Skrzesaj — ognisko” także na karcie Wiedzy („Zużywa”), jak przy „Zapal” (D-363, D-416). Po kawałkach stoi w niej użycie krzesiwa: „Skrzesaj — ognisko (2 patyki, 1 użycie krzesiwa)”, „Skrzesaj — Patyk (1 patyk, 1 użycie krzesiwa)”, a w przejściu postaci z „Suchą hubką” „Skrzesaj — ognisko (1 użycie krzesiwa)”. Użycie stoi w cenie także z „Oszczędnym krzesaniem”, z którym skończone „Skrzesaj” może go nie zdjąć: cena podaje najwyższy koszt, a szansę gracz czyta przy gałęzi (punkt 3). „Zbierz — Patyk” z toporkiem ceny dalej nie ma (Q18 a).

### task.md lines 127-129

14. Odmowy czterech nowych czynności mają słowa, które stoją w kodzie i w testach, a nie w D-380. Pierwszy powód z listy, który zachodzi, wygrywa:
   - „Skrzesaj — ognisko”: „tu nie stoi ognisko”, „ognisko już płonie”, „brakuje {ile} × patyk”, „brakuje 1 × krzesiwo”;
   - „Skrzesaj — {rzecz}”: słowa i kolejność „Zapal — {rzecz}”, a w miejscu braku energii natury „brakuje 1 × krzesiwo”;

### task.md lines 512-512

| 4 | Krzesiwo leży w plecaku, każde skończone „Skrzesaj” zdejmuje mu jedno użycie, a krzesiwo pęka przy granicy użyć swojego egzemplarza; to wyjątek od zasady, że czynność bierze egzemplarz z wyposażenia. | sentence of D-451 i sentence of D-145 (drugi akapit, zużycie narzędzia) | Q2, z *Not chosen* | cykl włożyłby krzesiwo do kieszeni pasa jak toporek albo liczyłby je w sztukach |

### task.md lines 514-514

| 6 | Rozpalanie krzesiwem to czynności „Skrzesaj — ognisko” i „Skrzesaj — {rzecz}” w grupie „Ogień”, które rozwijają „Krzesanie ognia”, czwartą umiejętność rzemieślnika z własnym drzewem. | sentence of „(new) — How does a character with no nature energy light a fire?” (wpis, który zapisuje to zadanie) i sentence of D-290 | Q4, 4.1, z *Not chosen* | cykl dałby rozpalanie umiejętności narzędzi albo „Wytwarzaniu ogniska”, a mag mógłby wtedy krzesać |

### task.md lines 524-524

| 16 | Cena „Skrzesaj” podaje po kawałkach „1 użycie krzesiwa”, także z „Oszczędnym krzesaniem”; użycie toporka przy zbieraniu ceną nie jest. | sentence of D-363 | Q18, z *Not chosen* | cykl pominąłby krzesiwo w cenie, bo D-363 zna tylko kawałki i energię natury |

