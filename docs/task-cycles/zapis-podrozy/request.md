**State: ready** — the change is made and reviewed, and three items under *Fix or let through* wait for your answer.

## What you will see

Nothing new yet, since a player cannot send a character on a journey. The saved game now keeps a journey: closing the game stops it, and it comes back at the same minute, paused, until "Wznów". A finished journey comes back finished, and nothing is given or taken a second time. A new version of the game ends a journey that goes on as a safe return, with the backpack going to the chest. "Zacznij od nowa" closes a journey as it closes a map run and says so first. The largest whole save measured is 52 479 bytes against the limit of 57 344.

The texts below appear only where the save holds a journey. The pictures use made-up saves.

![The window of starting anew with a journey going on](https://github.com/mariusznazar/screenshots/blob/4ac5c71c8dc407d6247b5172dd1e87f600d5369c/loop2/zapis-podrozy/window.png?raw=true)

![The notice after a damaged save](https://github.com/mariusznazar/screenshots/blob/4ac5c71c8dc407d6247b5172dd1e87f600d5369c/loop2/zapis-podrozy/notice.png?raw=true)

![The line of a save too large](https://github.com/mariusznazar/screenshots/blob/4ac5c71c8dc407d6247b5172dd1e87f600d5369c/loop2/zapis-podrozy/too-large.png?raw=true)

### Underneath

The shape of the saved game rises to version 50. A save of an older version has no journey and moves to the new one without a word about it.

## For you to decide

### Needed from you

none

### Fix or let through

1. Some cases were never seen in a browser, only checked by tests: a resumed journey moving on, a finished journey, a real move from the previous version, two kept programs named in one sentence, and starting anew with characters, discoveries or everything ticked. No screen starts a journey yet, so you cannot check them by hand. If one is wrong, the first players to travel would meet it. Running them now costs a session of prepared saves and a round of review; undoing it, nothing. Making a task of it costs a later session, and undoing it costs nothing. Letting it through accepts the risk until the journey screen is built; undoing it is a correction later. I recommend letting it through, since the task that adds the journey screen walks these paths. Its weak point: a wrong sentence after starting anew may go unnoticed until then. Run them in this request, make a task of it, or let it through?

2. The automatic check that damages the code on purpose, to see that the tests notice, did not finish: it was stopped after 14 minutes with no result. The reviewer broke 31 places by hand instead, found two places the tests did not hold, and both are held now. A weak test elsewhere in this change would show only when a later change breaks the game and no test complains. Running it now with a longer time costs a long run on your computer and a round of review; undoing it, nothing. Making a task to speed up this check costs a later session; it is not known whether it can run in more processes, as it already ran in two. Letting it through costs nothing today; undoing it, nothing. I recommend making the task, since the check will hit the same limit on the next change of the saved game. Its weak point: this change itself stays without the full result. Run it in this request, make a task of speeding it up, or let it through?

3. In a locally prepared game, the headquarters shows a character who is on a journey as if it stood on another character's map run. No player can reach this before the journey screen exists, and that screen's task has to settle what is shown there. Fixing it here costs a change of a screen outside this task and a round of review. A task costs one line in your list now. I recommend a note in the task of the journey screen. Its weak point: a note can be missed when that task is refined. Make a task of it? (Findings outside the task's scope, 1)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

4. In a damaged save where one character is claimed by several outings, the earning loop keeps the character first, then the map run, then the journey. The journey is then the one named as lost. This follows the order that loops and map runs already had.

5. The foundation says, beyond what you saw in the task document: the notice after a move to a new version says a journey ended with a safe return and names the program kept from it in a sentence of its own. The other sentence is the one saying what each box of starting anew does with a journey and what the window says about it. Both are new entries because the older ones were full.

6. Loading now refuses a save where a tile of a journey is missing pieces of a thing that does not lie on it, and accepts more missing pieces than the tile had. The task asks for this, and the older rule about what loading compares had to say so.

7. The glossary word for the program a map run carries out now covers the program a journey carries out too.

8. The tests that check the written rule on the order of room in the chest now include the journey, and new tests hold the new sentences of the foundation.

## Cost

About 2 hours 40 minutes of agent work and about 40 million tokens, mostly cached input. The author and the reviewers worked on Opus, the orchestration on Sonnet. Review rounds: one fix of six small findings and its review, plus the review of the last foundation correction. The table of stages is in the record (see *Course of the cycle*). Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing here waits for them and you may remove them by hand.

## How to merge

Merge with a merge commit, which keeps the commits, since the link to the record survives only then.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — zmiana jest zrobiona i przejrzana, a trzy punkty w sekcji „Naprawić czy przepuścić” czekają na Twoją odpowiedź.

### Co zobaczysz

Na razie nic nowego, bo gracz nie może jeszcze wysłać postaci w podróż. Zapis gry obejmuje teraz podróż: zamknięcie gry ją zatrzymuje, a po otwarciu wraca w tej samej minucie, w pauzie, do „Wznów”. Skończona podróż wraca skończona i nic nie dzieje się drugi raz. Nowa wersja gry kończy trwającą podróż jak bezpieczny powrót, a plecak idzie do skrzynki. „Zacznij od nowa” zamyka podróż tak jak przejście mapy i najpierw to mówi. Największy zmierzony pełny zapis ma 52 479 bajtów przy limicie 57 344.

Nowe napisy widać tylko wtedy, gdy zapis obejmuje podróż. Zrzuty wyżej pochodzą ze spreparowanych zapisów.

### Pod spodem

Kształt zapisu gry rośnie do wersji 50. Zapis starszej wersji nie ma podróży i przechodzi do nowej bez słowa o niej.

### Do Twojej decyzji

#### Potrzebne od Ciebie

none

#### Naprawić czy przepuścić

1. Części przypadków nikt nie widział w przeglądarce, sprawdziły je tylko testy: wznowiona podróż idąca dalej, skończona podróż, prawdziwe przejście z poprzedniej wersji, dwa zachowane programy w jednym zdaniu i „Zacznij od nowa” z zaznaczonymi postaciami, odkryciami albo wszystkim. Żaden ekran nie wysyła jeszcze w podróż, więc ręcznie też tego nie sprawdzisz. Jeśli któryś jest zły, trafią na to pierwsi podróżujący gracze. Sprawdzenie teraz to sesja ze spreparowanymi zapisami i runda przeglądu; cofnięcie nic nie kosztuje. Osobne zadanie to późniejsza sesja; cofnięcie nic nie kosztuje. Przepuszczenie zostawia ryzyko do czasu powstania ekranu podróży; cofnięcie to późniejsza poprawka. Rekomenduję przepuścić, bo zadanie z ekranem podróży przejdzie te ścieżki. Słaby punkt: złe zdanie po „Zacznij od nowa” może do tego czasu nikogo nie zaskoczyć. Sprawdzić w tym PR, zrobić zadanie czy przepuścić?

2. Automatyczne sprawdzenie, które celowo psuje kod, żeby zobaczyć, czy testy to zauważą, nie skończyło się: zostało przerwane po 14 minutach bez wyniku. Recenzent zepsuł zamiast niego ręcznie 31 miejsc, znalazł dwa, których testy nie pilnowały, i oba są już pilnowane. Słaby test w innym miejscu tej zmiany wyszedłby dopiero, gdy późniejsza zmiana zepsuje grę, a żaden test nie zaprotestuje. Uruchomienie teraz z dłuższym czasem to długi przebieg na Twoim komputerze i runda przeglądu; cofnięcie nic nie kosztuje. Zadanie na przyspieszenie tego sprawdzenia to późniejsza sesja; nie wiadomo, czy da się je puścić na więcej procesów, bo szło już na dwóch. Przepuszczenie dziś nic nie kosztuje; cofnięcie też nie. Rekomenduję zadanie, bo przy następnej zmianie zapisu sprawdzenie trafi w ten sam limit. Słaby punkt: ta zmiana zostaje bez pełnego wyniku. Uruchomić w tym PR, zrobić zadanie na przyspieszenie czy przepuścić?

3. W grze przygotowanej lokalnie Siedziba pokazuje postać w podróży tak, jakby stała na przejściu mapy innej postaci. Gracz nie może tam dojść, zanim powstanie ekran podróży, a zadanie z tym ekranem musi rozstrzygnąć, co tam widać. Naprawa tutaj to zmiana ekranu spoza tego zadania i runda przeglądu. Zadanie to jedna linia na liście. Rekomenduję dopisek w zadaniu z ekranem podróży. Słaby punkt: dopisek można przeoczyć przy doprecyzowaniu. Zrobić z tego zadanie?

#### Akceptujesz, scalając

Scalenie przyjmuje te punkty; jeśli któryś nie pasuje, napisz który.

4. W uszkodzonym zapisie, w którym jedną postać zajmuje kilka wypraw, postać zostaje najpierw przy pętli, potem przy przejściu mapy, potem w podróży. Wtedy to podróż jest wymieniona jako stracona. To kolejność, którą pętle i przejścia miały już wcześniej.

5. Fundament mówi ponad to, co widziałeś w opisie zadania: komunikat po nowej wersji gry mówi, że podróż zakończyła się bezpiecznym powrotem, i wymienia zachowany z niej program osobnym zdaniem. Drugi nowy wpis mówi, co każde pole „Zacznij od nowa” robi z podróżą i co o niej mówi okno. Są nowe, bo starsze wpisy były pełne.

6. Wczytanie odmawia teraz zapisu, w którym z kafelka podróży brakuje sztuk rzeczy, która na nim nie leży, i przyjmuje więcej brakujących sztuk, niż kafelek miał. Zadanie tego wymaga, a starsza zasada o tym, co wczytanie porównuje, musiała to powiedzieć.

7. Hasło słownika o programie, który wykonuje przejście mapy, obejmuje teraz też program, który wykonuje podróż.

8. Testy pilnujące zapisanej zasady o kolejności miejsc w skrzynce obejmują teraz podróż, a nowe testy pilnują nowych zdań fundamentu.

### Koszt

Około 2 godzin 40 minut pracy agentów i około 40 milionów tokenów, w większości z pamięci podręcznej. Autor i recenzenci pracowali na Opusie, prowadzenie cyklu na Sonnecie. Rundy przeglądu: jedna poprawka sześciu drobnych uwag z jej przeglądem oraz przegląd ostatniej poprawki fundamentu. Tabela etapów jest w zapisie cyklu. Stoją katalogi wcześniejszych zadań, bo skrypt nie mógł stwierdzić, że są niepotrzebne; nic tu na nie nie czeka i możesz je usunąć ręcznie.

### Jak scalić

Scal z commitem scalającym, który zachowuje commity, bo tylko wtedy link do zapisu cyklu przetrwa.

</details>

## Technical changes

- `ad61ba0f7`: the journey in the saved game, version 50, the strict load and its refusals, the carrying and the reset, the sentences of the page, the foundation entries and guidelines. Revealed tiles are saved as steps from the tile before; with absolute places the worst save was 57 954 bytes, over the limit.
- `5efdc8d90`: a function over the size limit split; a weak test of the pause corrected.
- `46272d243`: a test of the seed alone.
- `afe01c778`: the fix of the six Minor findings (comments, a guideline, a rationale, two tests); no behaviour changed.
- `8a11e9372`: the glossary term *copy*.

Sizes measured, limit of the test 57 344 bytes: without a journey 38 293; with the worst exploring journey of 1800 minutes 52 479; with the worst gathering one 51 978; with the typical journey of 3600 minutes 46 934. The change does not touch how the game counts minutes, so the comparison of 109 500 runs was not made.

## Checks

The final gate is the CI run on the last head of this request; its result is written here once it ends.

- Tests ordered on GitHub by hand at `46272d243`: https://github.com/mariusznazar/loop2/actions/runs/53068451553, success. An earlier run at `ad61ba0f7` failed on a function a line over the size limit (https://github.com/mariusznazar/loop2/actions/runs/53065336314), corrected since.
- Mutation testing by the reviewer of the whole change did not complete: `stryker.js run --concurrency 2` on the changed statements of six files of the simulation was stopped after 14.5 minutes with no result table, other gate runs beside it not counted; `46272d243`. In its place 31 points were broken by hand: 23 caught, two gaps fixed in `afe01c778`.
- Own-work check of the author: the requirement held most likely unmet was that an ended journey gives nothing twice; it held.
- UI states: the author walked six cases with prepared saves in headless Chromium, desktop and 360 px wide; screenshots above. Not walked: a resumed journey moving on, an ended journey, a carrying from version 49, two kept programs, „Postacie”, „Odkrycia” and „Wszystko”.
- Directories of earlier tasks kept: mapa-z-miesem (task/mapa-z-miesem, commits not on origin and not merged), testy-karty-i-python (task/testy-karty-i-python, uncommitted changes), base (detached, a base copy named for no task).

## Foundation entries

- D-212 (row 1): a loaded journey that goes on stands paused at the minute of the save until "Wznów"; one that ended comes back as it ended.
- D-169 (row 2): a program kept from a journey the game closed is named "{name} (z podróży)".
- D-546 (rows 3 and 8): at a carrying a going journey ends as a safe return, its backpack takes room after that of the map run and before those of the loops, and a journey whose end cannot be read gives nothing back.
- D-208 (row 4): while the save holds a journey, the line of a save too large also advises ending it.
- D-1450 (the cycle's, row 5): the notice above a carried game says the journey ended in a safe return and names the program kept from it in a sentence of its own.
- D-1451 (the cycle's, row 6): what each field of a reset does with a journey, and what the window and the sentence after it say of one.
- D-1010 (row 7): the camp takes satiety and nature energy from a journey that a carrying ends; a reset leaves those from before it set off, unless it had returned.
- D-213 (the cycle's): the load refuses missing pieces of a resource that is not on the journey's tile, and admits more missing than the tile was made with.
- Glossary, *copy* (the cycle's): the program a journey carries out is a copy too.
- Invariant tests altered: none weakened. Tests with a `decision:` line of D-546 about the order of room in the chest now name the journey; new tests carry lines of D-206, D-212, D-213, D-546, D-169, D-1010 and D-1451. Rows 1 to 4 are choices of the day's advisor, not confirmed by the author.

## Minor findings

1. The glossary term *copy* says changes reach a program "by the player's save", while the player's two saves of a copy need a map run today; the only way for a journey is the game's own keeping. The clause is older than this change and had the same gap for a map run (`foundations/glossary.md:207`, review of the return step).

## Findings outside the task's scope

1. In a game prepared locally, Siedziba shows a character on a journey as "Przejście: Las — głębiej · minuta 212", the map run of another character, with "Podejrzyj wyprawę". Seen in the walk of the author with the tests' full save; a player cannot reach it before the journey has a screen (task 4 of the project plan). No code place was read.

## Course of the cycle

- **Task and sources:** the saved game keeps a journey; member of the plan of project 7 (zapis-podrozy), after the journey run merged in the previous task.
- **Process pin:** `05c7b2724b8d246d007518ad38d3e955c977fef8`.
- **Spec:** none; the task settles the behaviour and the decision log bounds the saved form.
- **Route:** one author without a plan, on the strongest class, since the saved form, its check and the reader of a damaged journey need design.
- **Plan:** none.
- **Choices:** five recorded in the questions table of the record.
- **Blocking findings left:** none.
- **Record:** linked once committed.
