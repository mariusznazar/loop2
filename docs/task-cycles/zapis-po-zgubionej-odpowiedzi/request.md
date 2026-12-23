**State: ready** — the change passed its reviews; the day advisor, answering for you, let both items under "Fix or let through" through.

## What you will see

When the server takes a save but its answer never reaches the browser, the game now recognises that save as its own. It goes on without any loss: no sentence about another browser, no step back, and a map run that is going on does not stop. Until now the next attempt was refused, the game said it had been saved in another browser, and the progress since that save was gone.

The same holds before logging out, before a reset or a restore, and after your session expires and you sign in again to the same account. Where the game cannot fetch the server's save to compare, you see the usual sentence that saving failed, you stay in the game and it tries again. A real save from another browser still wins, as before.

The task also asked whether an error inside the saving code stops the game with its failure sentence. It does, checked in a real browser, so nothing needed fixing there.

### Underneath

The browser remembers the moment of each save whose outcome it does not know, and after a refusal compares it with the save the server holds. The server and the database are unchanged.

## For you to decide

### Needed from you

none

### Fix or let through

1. **Three cases were tried only by automatic tests, not in a real browser:** signing in to a different account after a lost answer, a kept game that cannot be read in full after signing in again, and restoring the previous save after a lost answer. If one is wrong, a player with a weak connection meets it: a wrong game saved over a good one, or the sentence about another browser. Trying them now costs another session with the running game and a review; undoing it, nothing. A task for it costs the same later; until then the cases rest on the tests; undoing it, nothing. Letting it through costs nothing today. I recommend letting it through, since each case has a test that fails when the behaviour is broken. Its weak point: these are the cases where a mistake would overwrite a good save, and a test stands in for the real browser. Run them in this request, make a task of it, or let it through? (Checks, 3)

2. **A reset of the whole game whose answer is lost still ends with the sentence about another browser.** The server has already started the game anew, the browser does not know it, says the reset failed, and the next save is refused; you then see that the game was saved in another browser and get the new game. This happened before this change and the task does not cover it: it concerns the reset request, not a save. It is not a finding of the review; the reviewer set it aside without judging it. Make a task of it?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

3. **Sentences of the project's rules written during the cycle that you have not seen:**
   - An error in the game's code while it handles the server's answer to a save counts as a failed save.
   - Recognising its own save does not by itself remove the sentence about a failed save or stop the retries; only a successful save of the current game does.
   - Before logging out, a failed fetch of the server's save, or an error on the answer, counts as a failed save, so you are not logged out.
   - If the server says there is no session while the game fetches the save to compare, the session counts as expired.
   - The descriptions of what the tests cover for the mark of a replaced game and for errors nothing handled now include the new paths.
   - The reason given for the rule about the moment of saving now says that the recognition reads that moment too.
4. **Tests that guard the rules changed.** A new test guards the rule that unsaved progress survives an expired session. New tests also quote the sentences about saving, logging out, the expired session, the moment of saving and the reset. No rule of the kind that must always hold was altered.

## Cost

About an hour and forty minutes of agent work. The author and the reviewers ran on Claude Opus 5.6, the coordination on Claude Sonnet 5.6; about 45 million tokens, of which about 42 million were read from a cache. Two rounds of fixes: one for three small findings, one for a red CI run. The table of stages is in the record, linked under "Course of the cycle".

## How to merge

Merge with a merge commit, so that the link to the record keeps working. Another request, for the new scene, is being made in parallel; whichever of the two is merged second needs the main branch brought into it first.

The project's foundation has waited for a review through 118 merges since the last one. The review is the skill `the-way-review-foundation`, started in a session in this repository; your backlog already has an open line for it, "Przegląd fundamentu loop2". Nothing in this request waits for it.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — zmiana przeszła przeglądy; doradca dnia, odpowiadając za Ciebie, przepuścił oba punkty z części „Poprawić czy przepuścić”.

## Co zobaczysz

Gdy serwer przyjmie zapis, a jego odpowiedź nie dotrze do przeglądarki, gra rozpoznaje teraz ten zapis jako własny. Gra dalej bez straty: bez zdania o innej przeglądarce, bez cofania, a trwająca wyprawa się nie zatrzymuje. Dotąd kolejna próba była odrzucana, gra pisała, że została zapisana w innej przeglądarce, i postęp od tamtego zapisu przepadał.

To samo działa przed wylogowaniem, przed resetem i przywracaniem oraz po wygaśnięciu sesji i ponownym zalogowaniu na to samo konto. Gdy gra nie może pobrać zapisu z serwera do porównania, widzisz zwykłe zdanie o nieudanym zapisie, zostajesz w grze, a ona ponawia. Prawdziwy zapis z innej przeglądarki dalej wygrywa, jak dotąd.

Zadanie pytało też, czy błąd w samym kodzie zapisu zatrzymuje grę ze zdaniem o awarii. Zatrzymuje, sprawdzone w prawdziwej przeglądarce, więc nic tam nie trzeba było poprawiać.

### Pod spodem

Przeglądarka pamięta chwilę każdego zapisu, którego wyniku nie zna, i po odmowie porównuje ją z zapisem na serwerze. Serwer i baza się nie zmieniają.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić czy przepuścić

1. **Trzy przypadki sprawdziły tylko testy automatyczne, nie prawdziwa przeglądarka:** zalogowanie na inne konto po zgubionej odpowiedzi, zachowana gra, której po ponownym zalogowaniu nie da się wczytać w całości, i przywrócenie poprzedniego zapisu po zgubionej odpowiedzi. Gdyby któryś był zły, zobaczy to gracz ze słabym połączeniem: złą grę zapisaną na dobrej albo zdanie o innej przeglądarce. Sprawdzenie teraz kosztuje jeszcze jedną sesję z uruchomioną grą i przegląd; cofnięcie: nic. Zadanie kosztuje to samo później, a do tego czasu przypadki trzymają się na testach; cofnięcie: nic. Przepuszczenie dziś nic nie kosztuje. Polecam przepuścić, bo każdy przypadek ma test, który pada, gdy zachowanie się zepsuje. Słaby punkt: to właśnie przypadki, w których błąd nadpisałby dobry zapis, a zamiast prawdziwej przeglądarki stoi test. Sprawdzić w tej prośbie, zrobić zadanie czy przepuścić? (Checks, 3)

2. **Reset całej gry, którego odpowiedź zginie, dalej kończy się zdaniem o innej przeglądarce.** Serwer zaczął już grę od nowa, przeglądarka o tym nie wie, pisze, że reset się nie udał, a następny zapis zostaje odrzucony; widzisz wtedy, że gra została zapisana w innej przeglądarce, i dostajesz nową grę. Tak było przed tą zmianą i zadanie tego nie obejmuje: chodzi o żądanie resetu, nie o zapis. To nie jest znalezisko przeglądu; recenzent odłożył tę sprawę bez oceny. Zrobić z tego zadanie?

### Przyjmujesz scaleniem

Scalając, przyjmujesz te punkty; jeśli któryś Ci nie pasuje, napisz który.

3. **Zdania reguł projektu zapisane w cyklu, których nie widziałeś:**
   - Błąd w kodzie gry przy obsłudze odpowiedzi serwera na zapis liczy się jak nieudany zapis.
   - Samo rozpoznanie własnego zapisu nie usuwa zdania o nieudanym zapisie i nie kończy ponowień; robi to dopiero udany zapis bieżącego stanu.
   - Przed wylogowaniem nieudane pobranie zapisu z serwera albo błąd przy odpowiedzi liczy się jak nieudany zapis, więc nie zostajesz wylogowany.
   - Gdy serwer przy pobraniu zapisu do porównania odpowiada, że nie ma sesji, sesja liczy się jak wygasła.
   - Opisy tego, co sprawdzają testy dla znacznika zastąpionej gry i dla nieobsłużonych błędów, obejmują nowe drogi.
   - Uzasadnienie reguły o chwili zapisu mówi teraz, że czyta ją też rozpoznanie własnego zapisu.
4. **Zmieniły się testy pilnujące reguł.** Nowy test pilnuje, że niezapisany postęp przetrwa wygaśnięcie sesji. Nowe testy cytują też zdania o zapisie, wylogowaniu, wygasłej sesji, chwili zapisu i resecie. Żadnej reguły, która ma zachodzić zawsze, nie zmieniono.

## Koszt

Około godziny i czterdziestu minut pracy agentów. Autor i recenzenci na Claude Opus 5.6, koordynacja na Claude Sonnet 5.6; około 45 milionów tokenów, z czego około 42 milionów odczytanych z pamięci podręcznej. Dwie rundy poprawek: jedna dla trzech drobnych uwag, druga po czerwonym CI. Tabela etapów jest w zapisie cyklu, podlinkowanym w „Course of the cycle”.

## Jak scalić

Scal zwykłym commitem scalającym, żeby link do zapisu cyklu dalej działał. Równolegle powstaje druga prośba, z nową sceną; do tej, która wejdzie druga, trzeba najpierw dociągnąć gałąź główną.

Fundament projektu czeka na przegląd od 118 scaleń. Przegląd to skill `the-way-review-foundation`, uruchamiany w sesji w tym repozytorium; w backlogu masz już na niego otwartą linię „Przegląd fundamentu loop2”. Ta prośba na niego nie czeka.

</details>

## Technical changes

- The sentence, the run of failures and the planned retry of the saver moved to a file of their own first, with no change of behaviour, since the saver's function was at the size limit (`70aeba28`, `src/browser/view/save-failures.ts`).
- The recognition of the game's own save (`a0b50122`): `src/browser/view/game-saver.ts` keeps the save times of saves of unknown outcome, fetches the server's save after a refusal and compares; the list travels with the kept game through `state-store.ts`, `game-view.ts`, `app.ts` and `page-game-acts.ts`.
- The fix of the three Minor findings (`224bec13`): the one test for a missing session now stands in `src/browser/account-api.ts`; two comments corrected.
- The return step (`bc3b8ddd`): three entries of the decision log and four comments brought into line with the code.
- The fix of the red CI (`c0637a5d`): the test of the own save over the real server moved to `tests/view/own-save-server.test.mjs`, since a test of the server's part may not import the simulation.
- The main branch merged in (`fbbb05e0`), with request #235; no conflict, and no code file or decision changed on both sides.

## Checks

1. **The final gate is the CI run on the last head**; the full gate was not run on this computer. The first run, on `0525e0fa`, was red: [run](https://github.com/mariusznazar/loop2/actions/runs/51260728844), check `tests` failure after 8m39s; one test failed, `test_cross_part_imports` `test_every_import_of_the_repository_stays_within_the_part_map` (the new test imported the simulation from a file of the server's part), and the 5906 Node tests passed. Fixed in `c0637a5d`, reviewed PASS; that test file passed locally. The result of the run on the last head is added here once it ends.
2. **Focused checks** passed in the author's and the reviewers' reports: the touched test files, the test of function and file size, ESLint and Prettier on `src` and `tests`, `foundation_check.py` (0 errors), `check_instructions.py` (0 errors). `npx prettier --check guidelines` exits 1 on nine guideline files the change does not touch.
3. **Walk in a real browser** (`a0b50122`, computer layout): a cut answer and an error page in place of an answer during a map run, a failed fetch, logging out, an expired session, a second browser, a reset of a part. Not walked: another account, a kept game that does not load whole, a restore (tests only), the phone layout (no layout changed). No screenshot is shown; the verdicts rest on the logged requests and the text of the page.
4. **Point 10 of the task** (`a0b50122`, real browser, by the review of the change): with the saving code made to throw before the request, on the save's answer and in the comparison, the game state stopped changing, „Coś w grze się zepsuło — odśwież stronę.” stood, and the console held one `uncaught` line. The suspicion loop2#147-1 did not show.
5. **Failing tests before the change:** none, taken from the green CI run of request https://github.com/mariusznazar/loop2/pull/233 (the base has the tree of its head), so no gate ran on the base.
6. **Own-work check:** the author named the mark of a replaced game after a reset or a restore; its test passed, and the reviewer showed that it fails when the mark stays.
7. **Record copy** checked: `private_paths_check.py`, `image_files_check.py`, `remarks_check.py` and `record_form_check.py` exit 0 each; on the original `remarks_check.py` and `record_form_check.py` exit 0. On the description `request_check.py` and `private_paths_check.py` exit 0.
8. **Directories of earlier tasks kept:** `scena-na-three-js` (branch `task/scena-na-three-js`, commits not on origin), `testy-karty-i-python` (branch `task/testy-karty-i-python`, uncommitted changes), `base` (detached, a base copy named for no task).

## Foundation entries

- D-97 (row 5): before a logout the game sends the current state after finding its own save, and that save decides; a failed fetch or an error on the answer counts as a failed save (the cycle's).
- D-208 (row 4): a refusal whose comparison cannot be fetched counts as a failed save; an error on a save's answer counts so too, and finding the own save ends neither the sentence nor the retries (the cycle's).
- D-209 (rows 1, 2, 3, 7, 9, 10): after a refusal, a game with a save of unknown outcome compares the server's save by its save time and goes on from its own; it remembers every such save and accepts the risk of the same millisecond.
- D-211 (rows 6, 8): the memory stays with the kept state for the same account and goes with another account or a kept state that does not load whole; no session at the fetch counts as no session for the save (the cycle's).
- D-248 (the cycle's): rationale only, the search for the own save reads the save time too.
- D-206 and D-323 (the cycle's): *Verification* only, the new paths.
- A test of the invariant `expired-session-unsaved-progress` is added; new tests hold sentences of D-97, D-208, D-209, D-211, D-248 and D-402 by `decision:` lines. No invariant, surface or *Violated* mark altered; no topical section opened.

## Minor findings

1. A guideline counts the moved test as a unit test in one line while another lists it as an integration test; nothing a player meets. Reviewer: "`guidelines/testing.md:415` still counts the new file as a unit test, while line 427 now lists it as an integration test. It needs naming among the exceptions on line 415, with their stated reason widened to cover network and files."

## Findings outside the task's scope

none

## Course of the cycle

- **Task and sources:** the game does not lose progress when the answer to a save is lost; an independent task, as refined on 2026-12-22.
- **Process pin:** `49639a422dcbe4d2b8e4b1ed68c20b922b8250ad`, unchanged.
- **Spec:** none; the refinement's settlements left no design choice open.
- **Route:** one author without a plan, on the strongest class, since the recognition interleaves with the save in flight, a swap of games, logout and session expiry.
- **Plan:** none.
- **Choices:** three other choices, in the questions table of the record.
- **Blocking findings left:** none.
- **Record:** [the record of the cycle](https://github.com/mariusznazar/loop2/blob/a6bd1a57fdba03a95e6398022f313b97d6af84be/docs/task-cycles/zapis-po-zgubionej-odpowiedzi/cycle.md), with [the table of stages](https://github.com/mariusznazar/loop2/blob/a6bd1a57fdba03a95e6398022f313b97d6af84be/docs/task-cycles/zapis-po-zgubionej-odpowiedzi/stages.md).
