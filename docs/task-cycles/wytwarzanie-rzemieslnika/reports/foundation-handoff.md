# Handoff — agent of the plan's Foundation entries

You are the agent of the plan's *Foundation entries* in one task cycle of the-way, the foundation step
made apart from the code. You take no row of the table of variants of make-change; your stage is the
foundation step. The person who requested the cycle delegated intermediate choices to the
orchestrator; send questions back to the orchestrator, never to a human.

- Worktree (your working directory, run every command from it): .runs/worktrees/wytwarzanie-rzemieslnika
- Method: .the-way/task-cycle/change/SKILL.md, and the foundation step .the-way/task-cycle/skill/foundation_step.md — read the latter whole. Read the SKILL.md of an element (.the-way/elements/<element>/skill/SKILL.md) when you write an entry of it; you have no skill tool, read a named skill as a file.
- Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md — read it whole, in pages (about 550 lines). The task's To do and Decisions in play give the values and words of every entry.
- Plan: the section below is your part of it; do not open the rest. Spec: none.
- Entries to write: every row of the table below except row 1 (already written by slice 2) and rows 34 and 35 (written by slice 5). Row 33 you write now as the invariant sentence; its test comes in slice 36.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/foundation-report.md (input of the cycle's scripts: write it as a file). For each entry it gives the row of the plan as `Foundation entries, row <n>`.
- Your directory for working copies: .runs/foundation/
- cycle.md and the other files of the cycle's record directory are not yours to read, apart from those this handoff names.
- Commit what you write, by path; messages in English, in the form of the repository's commits (`docs: :memo: ...`).
- Guidelines: tests you touch only in their lines `decision:`; read guidelines/testing.md, "Changing an existing test".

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


## Binding words of the human
- New decisions are numbered from D-560; lower numbers are taken by other branches.
- D-199 is shortened as the document does it for D-416: the list of branch names without a number leaves, only the rule stays. D-416, D-380, D-96, D-145 and D-379 are at the limit of 600 words.
- Node tests may run in the background without asking, one test run at a time. Do not run the full gate. The deliberately-broken-code test (StrykerJS) does not start with the project's settings.
- Other branches run beside this one; whoever merges later merges main. Do not merge or fetch yourself.

## Answers of the cycle's step 4
- Trust boundary: yes (saved-game readers, assets/icons, package-lock.json). Irreversible operation: no.

## Foundation entries

*Order of the start.* Slices 1 to 3 come first, since the task makes the shortening of D-380 the first step of the cycle. The foundation agent then writes every entry of the table given to it, before slice 5 and slice 6. Slice 4 depends on nothing. New decisions take their numbers from D-560. The entries are written only through the project's own skills (`the-way-record-decision`, `the-way-record-invariant`, `the-way-record-environment-fact`); an agent without the skill tool reads their files. An item of the task's *Settlements to record* stands under *From* as its row number there.

| No. | Entry | Kind | From | Written by | What depends on it |
|---|---|---|---|---|---|
| 1 | D-380 shortened to the reasons of the order, its question, *Verification* and *Rationale* too | decision, changed | *Settlements to record*, row 20 | slice 2 | slices 2, 3 |
| 2 | D-479 replaced by the definition's text | decision, changed | projected entry D-479, carried by the task; *Settlements to record*, row 1 | the foundation agent | slice 8 |
| 3 | D-438: the first sentence of its fourth paragraph, with its *Rationale* and *Rejected* | decision, changed | projected entry D-438, the part the plan gives this task | the foundation agent | slices 18, 19 |
| 4 | new decision — How does a character with no nature energy light a fire? | decision | projected entry carried by the task; *Settlements to record*, row 6 | the foundation agent | slices 25, 28 |
| 5 | D-145: „Naprawa” a branch of „Wytwarzanie broni”, the pointer to the entry of the next number, its *Relations* | decision, changed | *Settlements to record*, rows 2, 4 and 14 | the foundation agent | slice 9 |
| 6 | new decision — how a flint wears, and how „Naostrz” and „Załataj” give wear back; the overflow of D-145, which has 553 of 600 words | decision | *Settlements to record*, rows 4 and 14 | the foundation agent | slices 25, 26, 27, 29 |
| 7 | D-451: the exception of „Skrzesaj”, which takes the flint from the backpack | decision, changed | *Settlements to record*, row 4 | the foundation agent | slice 25 |
| 8 | D-469: the flint a tool kept piece by piece, the actions it serves, the marks of sharpening and patching | decision, changed | *Settlements to record*, rows 3 and 14 | the foundation agent | slices 23, 26, 27 |
| 9 | D-121: what brings the flint, both „Skrzesaj”, „Napraw”, „Naostrz”, „Załataj”, and „Zasil” by the first „Skrzesaj” | decision, changed | *Settlements to record*, rows 5, 14 and 17 | the foundation agent | slices 10, 23, 24, 30 |
| 10 | D-290: the two „Skrzesaj” after „Zapal”, „Naostrz” and „Załataj” after „Napraw” | decision, changed | *Settlements to record*, rows 6 and 14 | the foundation agent | slices 31, 33 |
| 11 | D-495: eighteen skills in the title and the text, the curve of the old tree out, four curves in | decision, changed | *Settlements to record*, rows 1 and 10 | the foundation agent | slices 8, 28 |
| 12 | D-496: the tiers of the four trees | decision, changed | *Settlements to record*, rows 2 and 10 | the foundation agent | slices 8, 28 |
| 13 | D-379: the paragraph of „Wytwarzanie prostych narzędzi” out, its title naming the entry of the next number | decision, changed | *Settlements to record*, rows 2 and 10 | the foundation agent | slice 8 |
| 14 | new decision — the effects and prices of the branches of the craftsman's four trees, as D-497 and D-498 are for theirs | decision | *Settlements to record*, rows 2 and 10 | the foundation agent | slices 8, 9, 15, 16, 28, 29 |
| 15 | D-416: the list of branch names out, „Wprawne krzesanie” beside „Szybki posiłek”, the reason and the return condition of one list of trees, the counts of trees and branches | decision, changed | *Settlements to record*, rows 27 and 28 | the foundation agent | slices 16, 34 |
| 16 | D-199: the list of branch names without a number out, the rule alone in its place, „Wprawne krzesanie” beside „Szybki posiłek”, the counts | decision, changed | *Settlements to record*, row 28 and the word of the human in the handoff | the foundation agent | slices 16, 35 |
| 17 | D-467: its question and one sentence also about clothing and the shield; the words of the flint | decision, changed | *Settlements to record*, row 23; *To do*, point 4 | the foundation agent | slices 22, 35 |
| 18 | D-477: how the instrument makes the craftsman's things, what the stock aims at, the meeting map; a new example in place of the club | decision, changed | *Settlements to record*, row 9 | the foundation agent | slices 18, 19 |
| 19 | D-468: the words of its *Rationale* about the club of Martwa strefa | decision, changed | *Decisions in play* | the foundation agent | slice 19 |
| 20 | D-380 again, after slice 3: the order of the four new actions | decision, changed | *Settlements to record*, row 20; *To do*, point 14 | the foundation agent | slices 25, 26, 27 |
| 21 | D-289: the reason names an archetype the Understanding does not know; „Naostrz” with no known target | decision, changed | *Settlements to record*, row 12; *To do*, point 6 | the foundation agent | slices 14, 33, 34 |
| 22 | D-310: the same sentence on the archetype | decision, changed | *Settlements to record*, row 12 | the foundation agent | slice 14 |
| 23 | D-472: the bonus of the level counts up to the fourth, its *Verification* too | decision, changed | *Settlements to record*, row 11 | the foundation agent | slice 7 |
| 24 | D-340: the entry „Krzesiwo pękło”, its *Verification*, *Rationale* and *Rejected* | decision, changed | *Settlements to record*, row 15 | the foundation agent | slice 35 |
| 25 | D-363: the prices of the four actions and the use of the flint as a component | decision, changed | *Settlements to record*, row 16 | the foundation agent | slices 33, 34 |
| 26 | D-306: „Skrzesaj” with a note, „Naostrz” and „Załataj” without; a pick of the same value changes nothing | decision, changed | *Settlements to record*, row 25 | the foundation agent | slice 33 |
| 27 | D-318: „Skrzesaj — ognisko” at the campfire, and one general sentence in place of the list | decision, changed | *Settlements to record*, row 22 | the foundation agent | slice 39 |
| 28 | D-443: an action on the campfire and one with no target keep a kind of their own | decision, changed | *Settlements to record*, row 21 | the foundation agent | slices 25, 31 |
| 29 | D-456: the list of things out, the rules stay; its *Verification* names the test of the hatchet in a pocket | decision, changed | *Settlements to record*, row 26 | the foundation agent | slice 37 |
| 30 | D-120: the reason in *Rejected* | decision, changed | *Settlements to record*, row 24 | the foundation agent | none |
| 31 | D-72 and D-455: „Skrzesaj” beside „Zapal” | decisions, changed | *Decisions in play* | the foundation agent | slice 25 |
| 32 | D-96: the lost skill named once for each mage that practised it, and the sentence about the programs | decision, changed | *Settlements to record*, rows 18 and 19 | the foundation agent | slices 12, 13 |
| 33 | new invariant — a craftsman passes Skraj lasu and Las with the mage's survival skills, no spell, and a flint of its own; method `test`, check `tests/sim/craftsman-first-maps.test.mjs` | invariant | *Settlements to record*, row 13 | the foundation agent, the sentence; slice 36, the test | slice 36 |
| 34 | four environment facts — the titles of the picked icons | environment facts | *Decisions in play*, the facts of the icons | slice 5 | slice 32 |
| 35 | icon-credits: its *Rests on* gains the four facts | invariant, changed | the same | slice 5 | slice 32 |
| 36 | D-387: the words of its *Rationale* that name „Wytwarzanie prostych narzędzi” | decision, changed | the plan's reading of the log | the foundation agent | none |

Items of *Settlements to record* with no entry of their own: row 7 is D-493 and D-494, which say it already for every skill of a character; row 8 is a sentence D-542 holds already at the base („Skraj lasu and Las”); the merge request names both with those entries. The parts of rows 1, 5, 10 and 27 of *Settlements to record* given to data or code are held by slices 8, 23 and 28.

Notes for the foundation agent:

- The entries say what holds once the whole change is made, so they stand ahead of the code until the slice that makes each true.
- Tests quote sentences of decisions in lines `decision:`. The agent moves each quotation of a changed sentence to the new one, in whatever test file it stands, takes out one whose sentence went, and changes nothing else of a test. It ends with `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`, since the test the new invariant names comes in slice 36; the report lists what the check without the switch names. Until slice 36 the slices run the check with the switch; from it on without.
- A new decision, or a changed one no quotation holds, gets a pair of examples in its *Verification* and names the test the slice writes.
- Binding words at the base, of 600: D-416 599, D-199 595, D-96 577, D-145 553, D-379 548, D-477 497, D-363 429, D-121 424, D-467 423. D-96 gains two sentences, so it is shortened by words another entry already says, or its notice goes to an entry of its own; the agent chooses and reports it. A shortening never drops a rule.
- D-199: the list of branch names goes as in D-416, only the rule stays; the human accepted it.
- The counts of trees and branches after the change: eighteen trees; the branches are forty-four less three of the old tree plus four, four, five and three, so fifty-seven. The agent counts again from its own entries.
- The log also names „Wytwarzanie prostych narzędzi” in D-121, D-145, D-379, D-387, D-479, D-495 and D-496; a search for the name after the work finds it only where a *Rejected* or *Rationale* speaks of the past way.
- D-22, D-27, D-63, D-119, D-191 to D-195, D-448, D-470, D-471, D-473, D-475, D-482, D-488, D-492 to D-494, D-503, D-540 and D-542 stand unchanged.

## Rows of the task's *Settlements to record* (word for word: number, settlement, goes to)

| # | Settlement | Goes to |
|---|---|---|
| 1 | Trzy umiejętności wytwarzania rzemieślnika to „Wytwarzanie broni”, „Wytwarzanie narzędzi” i „Wytwarzanie ubrań”, a „Wytwarzanie prostych narzędzi” znika z gry; sznur i nosidło ze skóry rozwija wytwarzanie narzędzi, naprawę broni — wytwarzanie broni, tarczę ze skóry — wytwarzanie ubrań. | sentence of D-495 (umiejętności i ich krzywe), a przypisanie par — data or code: `src/browser/sim/data/skills.ts`, jak daje wpis D-479 („as the game's data give”) |
| 2 | „Mocne wiązanie” i „Naprawa” stoją w drzewie broni, a „Sprawne ręce” w każdym z trzech drzew wytwarzania i skraca wytwarzanie rzeczy swojego rodzaju. | sentence of D-379 (gałęzie), sentence of D-496 (ich rzędy) i sentence of D-145 („Naprawa” gałęzią „Wytwarzania broni”) |
| 3 | Krzesiwo jest narzędziem trzymanym w egzemplarzach: jego wytworzenie rozwija wytwarzanie narzędzi, a dane dają mu liczby narzędzia — użycia i minuty skrócenia. | sentence of D-469 |
| 4 | Krzesiwo leży w plecaku, każde skończone „Skrzesaj” zdejmuje mu jedno użycie, a krzesiwo pęka przy granicy użyć swojego egzemplarza; to wyjątek od zasady, że czynność bierze egzemplarz z wyposażenia. | sentence of D-451 i sentence of D-145 (drugi akapit, zużycie narzędzia) |
| 5 | Pierwszy zebrany kamień odsłania też krzesiwo, które robi się z 1 kamienia i 1 patyka. | sentence of D-121 (odsłanianie; przepis — data or code: `src/browser/sim/data/items.ts`) |
| 6 | Rozpalanie krzesiwem to czynności „Skrzesaj — ognisko” i „Skrzesaj — {rzecz}” w grupie „Ogień”, które rozwijają „Krzesanie ognia”, czwartą umiejętność rzemieślnika z własnym drzewem. | sentence of „(new) — How does a character with no nature energy light a fire?” (wpis, który zapisuje to zadanie) i sentence of D-290 |
| 7 | Drzewa rzemieślnika — wytwarzania i krzesania ognia — mierzy się tą samą miarą co drzewa maga: rzędy otwierane poziomem umiejętności i punkty na około dwie trzecie drzewa; to wiąże też drzewa rzemieślnika z zadania 9. | decision — D-493 i D-494, które już to mówią |
| 8 | „Pierwsze mapy”, na których wpis o spotkaniu nie stawia archetypu, to Skraj lasu i Las. | sentence of „(new) — Where does the player meet an archetype?” (wpis, który zapisuje zadanie 4) |
| 9 | Przyrząd balansu robi wyroby rzemieślnika z zapasu wyniesionego z map przed mierzoną mapą, według przepisu, tylko te, które program wzorcowy nazywa w wyposażeniu albo na liście „Zabierz”, a egzemplarz dostaje liczby ze środka przedziału, jak u wytwórcy na pierwszym poziomie, bez gałęzi i bez losu. | sentence of D-477 |
| 10 | Treść czterech drzew rzemieślnika — progi, rzędy, gałęzie, stopnie, ceny, skutki, z gałęzią, która nie jest liczbą, w każdym drzewie — i ustawienia „Skrzesaj” i krzesiwa jak w punktach 1, 3, 4 i 5 *To do*. | decision — D-379, D-495 i D-496 |
| 11 | Premia za poziom przy wytworzeniu egzemplarza liczy się tylko do poziomu 4; wyższe poziomy dają punkty na gałęzie, a liczb egzemplarza już nie przesuwają. | sentence of D-472 |
| 12 | Powód „robi to {archetyp}” przy rzeczy, której archetyp postaci nie uczy, nazywa archetyp, który ją robi, od razu — także zanim Zrozumienie zna ten archetyp (u maga „robi to rzemieślnik” od Lasu). | sentence of D-289 i sentence of D-310 |
| 13 | Rzemieślnik przechodzi Skraj lasu i Las umiejętnościami przetrwania maga bez czarów, rozpalając ogień krzesiwem, które sam zrobił; trzyma to test symulacji z *Acceptance criteria*. | invariant |
| 14 | „Naostrz — {narzędzie}” (gałąź „Ostrzenie” drzewa narzędzi) i „Załataj — {ubranie}” (gałąź „Łatanie” drzewa ubrań): cele, to, co zużywają i cofają, kiedy się nie wykonują, grupa „Wytwarzanie” po „Napraw”, wejście do Zrozumienia z drzewem; dane oznaczają do ostrzenia tylko narzędzie trzymane w egzemplarzach, a do łatania tylko ubranie. | sentences of D-145 (akapity jak przy „Naprawie”), D-290, D-121 i D-469 |
| 15 | Pęknięcie krzesiwa daje w kronice przejścia własny wpis „Krzesiwo pękło”, bez nazwy postaci, w minucie gry, w której kończy się „Skrzesaj”, które zdjęło jego ostatnie użycie. | sentence of D-340 |
| 16 | Cena „Skrzesaj” podaje po kawałkach „1 użycie krzesiwa”, także z „Oszczędnym krzesaniem”; użycie toporka przy zbieraniu ceną nie jest. | sentence of D-363 |
| 17 | Pierwsze skończone „Skrzesaj” odkrywa „Zasil”, a warunku „Energia natury poniżej” nie. | sentence of D-121 |
| 18 | Przy przejściu starszej gry do wersji bez „Wytwarzania prostych narzędzi” wprawa i kupione gałęzie maga w tej umiejętności przepadają, a „Przepadło” wymienia ją raz dla każdego maga, który miał w niej wprawę. | sentence of D-96 |
| 19 | Po przejściu z wersji sprzed tego zadania komunikat wymienia programy z regułami wytwarzania i naprawy, które mag odtąd pomija: „Broń, narzędzia i ubrania robi i naprawia teraz rzemieślnik. Mag pominie te reguły w programach: {nazwy}.” | sentence of D-96 |
| 20 | W D-380 zostają tylko powody kolejności odmów, a słowa każdej odmowy trzyma kod z testami. | sentence of D-380 |
| 21 | Czynność na ognisku ma na stałe własny rodzaj, bo ognisko nie jest przedmiotem z danych; własny rodzaj ma też czynność bez celu. | sentence of D-443 |
| 22 | Przy każdej czynności, której decyzja nie daje miejsca na scenie, i w walce postać zostaje tam, gdzie stoi. | sentence of D-318 |
| 23 | Decyzja o zużyciu wyposażenia obejmuje też ubrania i tarczę. | sentence of D-467 |
| 24 | „Wytwórz — ognisko” dla każdego archetypu jest odrzucone, bo oba archetypy mają „Wytwarzanie ogniska”. | sentence of D-120 |
| 25 | Wybór tej samej wartości w edycji reguły niczego nie zmienia. | sentence of D-306 |
| 26 | Decyzja o miejscach wyposażenia trzyma zasady, a przydział rzeczy do miejsc trzymają dane gry. | sentence of D-456 |
| 27 | Wiedza pokazuje drzewa jedną listą, bez podziału według archetypu, a dane trzymają obok siebie drzewa wspólne, tylko rzemieślnika i tylko maga; do podziału warto wrócić, gdy gracz nie będzie wiedział, czyje jest drzewo. | sentence of D-416; kolejność — data or code: `src/browser/sim/data/skills.ts` |
| 28 | Podgląd „Wprawnego krzesania” pisze „do {n} min skrócenia”, bo czynność trwa co najmniej minutę. | sentence of D-199 i sentence of D-416 |
