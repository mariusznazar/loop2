**State: ready** — items under "Fix or let through" wait for your answer; none of them blocks the code.

## What you will see

Each character now earns practice for its own first completion of each map, also on a map another character of yours finished before. A character can be put in an earning loop only on a map it finished itself. Maps still open for the whole account, and the returned use of the resurrection still comes once for each map for the account.

On the card of a map, above the button that enters it, each character has a line saying either that its first completion will give it practice, or that it has already finished this map and the run will give none. The screen of a run of a map the character already finished says so in new words. A character keeps its list of finished maps through death.

**After the merge your saved game is discarded**: the shape of the save changed, the merge deploys to the test server, and the game starts anew, as the project definition accepts.

For the agents working on the game: the instruction for playing it in a browser now tells them to save the browser's whole console and the whole chronicle before reloading the page and at the end of a check.

![The card of a map with the practice line at both characters](https://github.com/mariusznazar/screenshots/blob/af0d68e7f58215769169043b8356228ff387fe74/loop2/wprawa-za-mape-dla-postaci/karta-lasu.png?raw=true)
![The card of a map on a phone](https://github.com/mariusznazar/screenshots/blob/af0d68e7f58215769169043b8356228ff387fe74/loop2/wprawa-za-mape-dla-postaci/karta-lasu-telefon.png?raw=true)
![The run of a map the character already finished](https://github.com/mariusznazar/screenshots/blob/af0d68e7f58215769169043b8356228ff387fe74/loop2/wprawa-za-mape-dla-postaci/przejscie-rozwiazanej.png?raw=true)

### Underneath

Each character holds the list of maps it finished, a run remembers at its start whether its character had finished the map, and the version of the saved game goes up by one. The balance instrument counts practice the same way as the game.

## For you to decide

### Needed from you

none

### Fix or let through

1. Two things were not seen in the running game: that a character who loses all its practice at death keeps its list of finished maps, and that a map gives back a use of the resurrection only once for the account when a second character finishes it. Automated tests check both. If one were wrong on screen, a player would see it after such a death or such a completion. Checking in this request costs a session in a browser, nothing to undo; a task of it costs a later session, nothing to undo; letting it through costs nothing now and leaves the tests as the only proof, and a fault found later costs a correction. I recommend letting it through, since both rules are tested in the part that computes the game. Its weak point: nobody has watched either happen on screen. Check it in this request, make a task of it, or let it through?
   The steps of the check by hand, whose result you write down as a remark:
   1. Start the game on your computer with `npm run local` and make two characters.
   2. Finish the first map with one character, then with the other, and watch the count of uses of the resurrection: only the first completion may give one back.
   3. Send a character that finished a map to die repeatedly until the window of death says its practice is lost.
   4. Open the card of the map it had finished: it should still say that this map gives it no practice and still offer the earning loop.

2. Part of the new instruction for saving the console was never tried: the way through the second browser tool, which agents use when the first one fails. If a step there is wrong, the agent that hits an error with that tool loses the console it was to save. Trying it in this request costs a short session started in the task's own directory and a review if it changes anything; a task of it costs a later session; letting it through costs nothing now, and a fault shows at the first use. Undoing any of them costs nothing. I recommend letting it through, since the main tool's way was tried. Its weak point: the second tool is used exactly when something already went wrong. Try it in this request, make a task of it, or let it through?

3. The command in that instruction which copies the browser tool's own console files fails when the tool has written none yet, and joins several files with nothing marking where one ends. An agent may read the failure as a lost console, or not see which lines came before a reload. Fixing it costs one short correction with its review; a task of it costs a later session; letting it through leaves the wording as it is. Undoing any of them costs nothing. I recommend letting it through, since in the game the tool nearly always has a file by then. Its weak point: the next agent may spend time on a failure that means nothing. Fix it in this request, make a task of it, or let it through? (Minor findings, 3 and 4)

4. The window shown after a death still ends with a sentence that a use of the resurrection comes back at the first completion of "a new map". It means new for your account, but now that each character is paid for its own first completion, a player may read it as new for the character and expect a use that does not come. Make a task of it? (Findings outside the task's scope, 1)

5. The review of the whole change read 6 of 152 selected decisions whole; of the others that bear on the change it read eight only as their binding sentences and the changed lines. A contradiction in an unchanged part of one of them would pass unnoticed. Having a fresh reviewer read them costs one more review on the strongest model; a task of it costs the same later; letting it through costs nothing now. Undoing any of them costs nothing. I recommend letting it through, since the binding sentences and every changed line were read and the foundation check passes. Its weak point: the unchanged explanations of those eight were read by their writer only. Have them read in this request, make a task of it, or let it through?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

6. Two new rules in the foundation carry the sentences you approved for the project, with parts added that the approval left open (what checks them and how they are linked): maps open for the account while each character is paid for its own first completion, and a character runs an earning loop only on a map it finished itself.
7. Older rules lost the sentences that answered these two questions and now point to the new ones: what pays practice and loot, when a run pays its practice, what the screen of a run shows about practice, at what pace the earning loop goes, where its button stands, and one rejected way recorded with the judging of a program. What a run is judged by at its start now covers both the character (for practice) and the account (for the returned use of the resurrection).
8. The rule saying what stands at each character on the card of a map now also holds the practice line and the new condition of the loop button.
9. The rule on how an agent learns what went wrong in the browser now rests on a new recorded fact about the browser tools' console files, in place of an open question you approved with it; the instruction for playing was corrected, because the tool's console command answers with only about the last 200 messages since the page was loaded.
10. The tests of the rule that a repeat run gives no practice were rewritten to its new sentence, "a map its character has completed" in place of "a map already solved". Tests of the version of the save, of the team of characters and of the closed lists of a program changed because the saved game and the starting states changed, and tests that quote the older rules quote their new wording.

## Cost

About 5 hours 46 minutes of agent working time, including a pause on the weekly usage limit inside the author's first run; about 190 million tokens, of which 187 million were read from cache. Claude Sonnet 5.5 wrote the change and Claude Opus 5.5 reviewed it. One round of review and fix. The table of stages is linked in "Course of the cycle".

## How to merge

Merge with a merge commit, so that the link to the record of the cycle keeps working. The merge deploys to the test server and the saved games there are discarded.

The foundation has waited for a review through 94 merges since the tag of the last review. The review is the skill `the-way-review-foundation`, started in a session in this repository, and your backlog already holds its line, "Przegląd fundamentu loop2". Nothing in this request waits for it.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — punkty w „Poprawić czy przepuścić” czekają na Twoją odpowiedź; żaden nie blokuje kodu.

## Co zobaczysz

Każda postać dostaje teraz wprawę za własne pierwsze rozwiązanie każdej mapy, także mapy, którą wcześniej przeszła inna Twoja postać. Postać można puścić w pętlę tylko na mapie, którą sama rozwiązała. Mapy nadal otwiera konto, a zwrot użycia wskrzeszenia dalej przychodzi raz na mapę dla konta.

Na karcie mapy, nad przyciskiem wejścia, przy każdej postaci stoi linia: albo że za pierwsze rozwiązanie dostanie wprawę, albo że tę mapę już rozwiązała i przejście wprawy nie da. Ekran przejścia mapy, którą postać już rozwiązała, mówi to nowymi słowami. Postać pamięta swoje rozwiązane mapy także po śmierci.

**Po scaleniu Twój zapis gry zostanie odrzucony**: zmienił się kształt zapisu, scalenie wdraża grę na serwer testowy i gra zaczyna się od nowa — tak przyjmuje definicja projektu.

Dla agentów pracujących nad grą: instrukcja grania w przeglądarce każe teraz zapisać całą konsolę przeglądarki i całą kronikę przed odświeżeniem strony i na końcu sprawdzenia.

Zrzuty ekranu są wyżej, w części angielskiej.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić czy przepuścić

1. Dwóch rzeczy nikt nie widział w działającej grze: że postać, która przy śmierci traci całą wprawę, zachowuje listę rozwiązanych map, i że mapa oddaje użycie wskrzeszenia tylko raz dla konta, gdy rozwiąże ją druga postać. Obie sprawdzają testy automatyczne. Gdyby na ekranie było inaczej, gracz zobaczy to po takiej śmierci albo takim rozwiązaniu. Sprawdzenie w tym PR kosztuje sesję w przeglądarce; zadanie — sesję później; przepuszczenie nic teraz, a błąd znaleziony później kosztuje poprawkę. Cofnięcie którejkolwiek drogi nic nie kosztuje. Polecam przepuścić, bo obie reguły są przetestowane w części, która liczy grę. Słaby punkt: nikt nie widział żadnej z nich na ekranie. Sprawdzić w tym PR, zrobić z tego zadanie czy przepuścić?
   Kroki sprawdzenia ręcznego (wynik wpisz jako uwagę):
   1. Uruchom grę na swoim komputerze poleceniem `npm run local` i załóż dwie postacie.
   2. Rozwiąż pierwszą mapę jedną postacią, potem drugą, patrząc na licznik użyć wskrzeszenia: użycie może wrócić tylko za pierwszym razem.
   3. Wysyłaj na śmierć postać, która ma rozwiązaną mapę, aż okno śmierci powie, że wprawa przepadła.
   4. Otwórz kartę mapy, którą miała rozwiązaną: nadal ma mówić, że wprawy za nią nie dostanie, i nadal proponować pętlę.

2. Części nowej instrukcji zapisu konsoli nikt nie spróbował: drogi przez drugie narzędzie przeglądarki, którego agenci używają, gdy pierwsze zawodzi. Jeśli któryś krok jest tam błędny, agent, który trafi na błąd w tym narzędziu, straci konsolę, którą miał zapisać. Próba w tym PR kosztuje krótką sesję uruchomioną w katalogu zadania i przegląd, jeśli coś zmieni; zadanie — sesję później; przepuszczenie nic teraz, a błąd wyjdzie przy pierwszym użyciu. Cofnięcie nic nie kosztuje. Polecam przepuścić, bo droga głównego narzędzia została sprawdzona. Słaby punkt: drugiego narzędzia używa się właśnie wtedy, gdy coś już poszło źle. Spróbować w tym PR, zrobić zadanie czy przepuścić?

3. Polecenie z tej instrukcji, które kopiuje pliki konsoli narzędzia, kończy się błędem, gdy narzędzie żadnego jeszcze nie zapisało, a kilka plików skleja bez znaku, gdzie który się kończy. Agent może uznać błąd za utratę konsoli albo nie zobaczyć, które linie były przed odświeżeniem. Poprawka to jedna krótka runda z przeglądem; zadanie — sesja później; przepuszczenie zostawia brzmienie. Cofnięcie nic nie kosztuje. Polecam przepuścić, bo w grze narzędzie niemal zawsze ma już wtedy plik. Słaby punkt: następny agent może tracić czas na błąd, który nic nie znaczy. Poprawić w tym PR, zrobić zadanie czy przepuścić? (Minor findings, 3 i 4)

4. Okno po śmierci nadal kończy się zdaniem, że użycie wskrzeszenia wraca przy pierwszym rozwiązaniu „nowej mapy”. Chodzi o nową dla konta, ale teraz, gdy każda postać dostaje wprawę za własne pierwsze rozwiązanie, gracz może zrozumieć „nową dla postaci” i czekać na użycie, które nie przyjdzie. Zrobić z tego zadanie? (Findings outside the task's scope, 1)

5. Przegląd całości przeczytał w całości 6 ze 152 wybranych decyzji; z pozostałych, które dotykają zmiany, osiem poznał tylko po zdaniach wiążących i zmienionych liniach. Sprzeczność w niezmienionej części którejś z nich przeszłaby niezauważona. Doczytanie przez świeżego recenzenta kosztuje jeszcze jeden przegląd na najmocniejszym modelu; zadanie — to samo później; przepuszczenie nic teraz. Cofnięcie nic nie kosztuje. Polecam przepuścić, bo zdania wiążące i każda zmieniona linia zostały przeczytane, a sprawdzenie fundamentu przechodzi. Słaby punkt: niezmienione uzasadnienia tych ośmiu czytał tylko ich autor. Doczytać w tym PR, zrobić zadanie czy przepuścić?

### Przyjmujesz, scalając

Scalenie przyjmuje te punkty; jeśli któryś Ci nie pasuje, powiedz który.

6. Dwie nowe reguły w fundamencie niosą zdania, które zatwierdziłeś dla projektu, z dopisanymi częściami, które zatwierdzenie zostawiło otwarte (czym się je sprawdza i z czym się łączą): mapy otwiera konto, a każda postać dostaje wprawę za własne pierwsze rozwiązanie; postać puszcza pętlę tylko na mapie, którą sama rozwiązała.
7. Starsze reguły straciły zdania, które odpowiadały na te dwa pytania, i odsyłają teraz do nowych: co płaci wprawę i łup, kiedy przejście płaci wprawę, co ekran przejścia mówi o wprawie, w jakim tempie idzie pętla, gdzie stoi jej przycisk i jedna odrzucona droga przy ocenie programu. To, po czym ocenia się przejście w chwili startu, obejmuje teraz i postać (dla wprawy), i konto (dla zwrotu użycia wskrzeszenia).
8. Reguła o tym, co stoi przy każdej postaci na karcie mapy, obejmuje teraz linię o wprawie i nowy warunek przycisku pętli.
9. Reguła o tym, jak agent dowiaduje się, co poszło źle w przeglądarce, opiera się teraz na nowym zapisanym fakcie o plikach konsoli narzędzi, w miejsce otwartej kwestii, którą z nią zatwierdziłeś; poprawiona została też instrukcja grania, bo polecenie konsoli oddaje tylko około 200 ostatnich wiadomości od załadowania strony.
10. Testy reguły, że powtórne przejście nie daje wprawy, przepisano pod jej nowe zdanie („mapa, którą jego postać rozwiązała” zamiast „mapa już rozwiązana”). Testy wersji zapisu, drużyny postaci i zamkniętych list programu zmieniły się, bo zmienił się zapis i stany startowe, a testy cytujące starsze reguły cytują ich nowe brzmienie.

## Koszt

Około 5 godzin 46 minut czasu pracy agentów, razem z przerwą na tygodniowym limicie w pierwszym przebiegu autora; około 190 milionów tokenów, z czego 187 milionów odczytanych z cache. Zmianę napisał Claude Sonnet 5.5, przeglądał Claude Opus 5.5. Jedna runda przeglądu i poprawek. Tabela etapów jest podlinkowana w „Course of the cycle”.

## Jak scalić

Scal commitem scalającym, żeby działał link do zapisu cyklu. Scalenie wdraża grę na serwer testowy, a tamtejsze zapisy gry zostaną odrzucone.

Fundament czeka na przegląd już 94 scalenia od tagu ostatniego przeglądu. Przegląd to skill `the-way-review-foundation`, uruchamiany w sesji w tym repozytorium, a w Twoim backlogu stoi już jego linia „Przegląd fundamentu loop2”. Nic w tym PR na niego nie czeka.

</details>

## Technical changes

- The simulation: `Character.completedMaps`, the run's mark `characterCompletedMap` beside `solvedMapRun`, the start of a loop checked against the character's list, saved game version 19 to 20 with the new fields read and cross-checked (`src/browser/sim/`; commits 2b96252a, 98ef60c6).
- The screens: the practice line in „Kto idzie”, the loop button at a character that completed the map, the new sentence of a run (`src/browser/view/`; 2d9640b9, 03f05700, a95bc638).
- The balance instrument: the one character of a state has completed its solved maps (`balance/engine.mjs`; c06322ba, ffcb7d1b).
- The foundation, guidelines and the play skill (f27ffafd, 32096b97, 83c76cf0, 1c1f63d0).
- The fix of the review: a missing view test of the practice line, the rename of the character's list and mark, one sentence of a rationale, two places of the load sweep (f5d5c1e2, b824c7d1).

## Checks

- The final gate is the CI run on the last head of this request; its result is added here when it ends. The cycle ran no whole gate on its own system.
- Failing tests before the change: none. No gate was run on the base: its tree equals the head of the merged request 209, whose CI run succeeded.
- Simulation, view and balance tests on b824c7d1: `node --test "tests/sim/*.test.mjs" "tests/view/*.test.mjs" "tests/balance/*.test.mjs"`, exit 0, 4123 of 4123.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors. `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors.
- StrykerJS on the changed simulation ranges at a95bc638: exit 0, 92 mutants, none survived.
- Own-work check of the author: the balance instrument could measure differently with no error; `progression` and `loop` measurements on the base and the change gave identical output, and a test holds that the fed runs pay no practice. No full `progression` measurement: the change alters nothing that requires one.
- Walk in a browser at a95bc638, desktop and a 360 px phone: the card's lines and loop button for a character that completed a map and one that did not, a map nobody completed, a run before and after a reload, the account's mark of a solved map. Not walked: a death keeping the maps, the return of a use once for the account (Fix or let through, 1). Not repeated after the fix, which changes no word, role or layout.
- Not run: the Playwright MCP part of the changed skill section (Fix or let through, 2).
- Form check of this description: run before publishing. Remarks check and form of the rounds on the record: exit 0.
- Working copies left: none. Directories of earlier tasks left standing: none.

## Foundation entries

- D-489 (new, the cycle's): a map opens for the account at its first completion, each character is paid practice for its own first completion of each map, and the card says at each character whether it still would.
- D-490 (new, the cycle's): a character runs an earning loop only on a map it completed itself.
- D-215 (row 2): the new sentence stands on a manual run of a map its character completed.
- D-329 (the cycle's, holds row 1 whole): at each character a line says whether the run would pay practice, and „Puść w pętlę” stands only at a character that completed the map.
- D-189 (the cycle's): keeps what pays loot and loop practice.
- D-194 (the cycle's): a manual run pays at its character's first completion of the map.
- D-201 (the cycle's): the unpaid practice line stands on a run of a map the character completed.
- D-214 (the cycle's): the state at the start decides practice (the character's list) and the returned use (the account's), to the run's end and after a load.
- D-239 (the cycle's): keeps the pace of the loop.
- D-243 (the cycle's): „Puść w pętlę” stands beside „Wejdź” where D-490 allows.
- D-439 (the cycle's): the wording of one rejected way follows D-490.
- D-347 (the cycle's): the agent saves the whole console and chronicle after an error, before a reload and at the end of a check, and only then deletes the console files.
- `playwright-console-log-files` (new, the cycle's): the browser tools write the console messages of their level and above to a log file.
- Invariant `solved-map-manual-run` (projected): a manual run of a map its character had completed when it started adds no practice; its method stays `test`.
- Invariant tests changed: `solved-map-manual-run` (rewritten to the new sentence, new cases); `save-version` and `previous-save-programs-reader` (version 20); `character-team` and `program-closed-lists` (their drivers give the character its map). Other files citing invariants changed only in their starting states or in quoted decisions. No surface and no *Violated* mark changed.
- Tests holding a sentence of a decision by a `decision:` line: added for D-489, D-490, D-190, D-214 and D-206; re-quoted for D-189, D-194, D-214, D-239 and D-243 (`tests/sim/`, `tests/balance/engine.test.mjs`).

## Minor findings

1. The version-20 test document was rewritten without raising the version, and no comment over it says so, which the saved-game guideline asks for (`tests/sim/saved-game.test.mjs`, the comment over `DOCUMENT`).
2. The new environment fact names the folders of the console files without the condition the tools' code puts on them: a configured or unwritable directory moves them (`foundations/environment_facts.md`, `playwright-console-log-files`).
3. The command that copies the console files fails and leaves an empty file where the tool has written none (`.claude/skills/loop2-play/SKILL.md`, line 308, and its copy under `.agents/`).
4. The same command joins the files with no mark between them, so the saved file does not show which lines came before a reload (the same line).
5. One line of that skill is not wrapped like the lines around it (line 357).

## Findings outside the task's scope

1. The window after a death says a use of the resurrection comes back "przy pierwszym rozwiązaniu nowej mapy", meaning a map new for the account (`src/browser/view/end-window-lines.ts`, line 120; D-216). The author observed it; the reviewer declined to judge it as outside the task.

## Course of the cycle

- **Task and sources:** the plan's task "wprawa-za-mape-dla-postaci" of project 3, ready for cycle; the project definition approved 2026-12-10; foundation at 432adf8d.
- **Process pin:** c81d2fa3.
- **Spec:** none: the task and its settlements leave no design choice open.
- **Route:** one author without a plan: one rule carried through a few connected places.
- **Plan:** none.
- **Choices:** three, in the questions table of the record.
- **Blocking findings left:** none.
- **Record:** added after the record is committed.
