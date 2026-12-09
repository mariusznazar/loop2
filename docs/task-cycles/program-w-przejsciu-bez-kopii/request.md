**State: draft** — the full test run of the request (CI) is the final gate and its result is not in yet; two items below wait for your answer.

## What you will see

On the screen of a map run, the list "Program:" no longer shows the same program twice and no text of the game calls the program the character plays a "copy". The player sees the program they picked: it stands once, at the top of the list, under its own name, and while it holds changes that are not saved it reads "<name> — niezapisane zmiany". The other programs of the player stand below it. Picking the top position shows the played program with its unsaved changes; after "Przełącz postać na ten program" the top position is the program just switched to. A program deleted during the run stays at the top under the name it had, with the same mark.

The words change in six places: the heading over the program is now its name, the line under it reads "Niezapisane zmiany.", the two lines about the saved program read "Zapisany program {nazwa} ma zmiany, których nie ma w tym przejściu." (and the same with "— zapis w programie je zastąpi."), the three entries of the chronicle read "Porzucono niezapisane zmiany", "Zapisano zmiany w programie „…”" and "Zapisano jako nowy program „…”", and the hint of the first change reads "Zmiana działa już w tym przejściu. Zapisany program zmieni się dopiero po „Zapisz w programie”." The word "Kopiuj" on the Programy screen stays; it is not about the played program.

One consequence: on the screen of a map run, "Zmień nazwę" and "Usuń" no longer reach the program the character plays, because that program's saved version is no longer on that list. Both stay on the Programy screen (item 5 below).

![The screen of a map run: "Program 2 — niezapisane zmiany" on the list, the question and the lines about the saved program](https://github.com/mariusznazar/screenshots/blob/af7a919bb0f8575e45e6534d6e6239f074a7d4af/loop2/program-w-przejsciu-bez-kopii/run-question-desktop.png?raw=true)

![A phone, 360 px wide: a long program name on the list "Program:"](https://github.com/mariusznazar/screenshots/blob/af7a919bb0f8575e45e6534d6e6239f074a7d4af/loop2/program-w-przejsciu-bez-kopii/run-phone.png?raw=true)

### Underneath

Only what the player reads and the list of the program panel changed; the mechanism is untouched, so the changes still go into a temporary version of the program that is saved, saved as a new program or dropped as before.

## For you to decide

### Needed from you

none

### Fix or let through

1. Some screens of a map run were never opened in the running game: the window that ends a run, the screens after the character dies or the run is completed, the link "Otwarte: {mapa} →", and the game in Firefox, Edge and on a real phone (it was looked at in Chromium, on a wide screen and at 360 px with touch). A problem there would be felt by a player who ends a run or loses it with unsaved changes. The texts and buttons of those screens are held by automatic tests, and their wording did not change here. Opening them now costs a session with the game running and possibly a round of correction with its review; undoing it, nothing. Making a task of it leaves them unopened until someone does; undoing it, nothing. Letting it through accepts that risk; undoing it, a correction after someone meets a wrong screen. I recommend letting it through, since each of those screens reads the same text as the screen that was opened. Its weak point: the real phone and the other browsers were not covered at all. Do it in this request, make a task of it, or let it through?
   The steps of a check by hand, whose result you write down as a remark:
   1. Start the game and enter a map run with two programs.
   2. Change a rule of the played program, so the list shows "<name> — niezapisane zmiany" at the top.
   3. Press "Zakończ" and read the question and the line under it; they should say "Zapisany program … ma zmiany, których nie ma w tym przejściu." and nowhere "kopia".
   4. Let the character die, or finish the run, and read the screen that follows.
   (Checks, 6)
2. The mutation check (it changes the code in small ways and expects a test to fail) made no change at all in the file that holds the new hint sentence, so it says nothing about that file. One automatic test holds the exact sentence, and it would fail if the sentence were altered, so a wrong sentence would still be caught there. A wrong hint would be felt by a new player on their first change of a program. Finding out why the check skips that file costs a small investigation; undoing it, nothing. Making a task of it leaves the gap; undoing it, nothing. Letting it through accepts that gap, since the exact-text test stands. I recommend letting it through. Its weak point: if the check skips every file of that kind, other hint sentences are not mutation-checked either. Look into it in this request, make a task of it, or let it through? (Checks, 3)
3. A player who names a program "Las — niezapisane zmiany" and plays "Las" with unsaved changes sees two positions on the list that read the same; the top one is always the played program, so they can tell them apart by place. The mark is the format the task gave. Separating them means changing that format or the rule that program names are unique, and each costs a round of correction with its review and a new decision; undoing it costs the same. Making a task of it leaves the rare case; undoing it, nothing. Letting it through accepts it; undoing it, a correction later. I recommend letting it through, since the case needs a deliberately odd name. Its weak point: nothing stops that name, so it can happen to anyone. Fix it in this request, make a task of it, or let it through? (Minor findings, 1)
4. When the player first presses "Zapisz jako nowy program", the hint of the first change stands over the field where the name is typed, and the field stays out of reach until the player closes the hint with "✕". It was seen in the walk of the author and is outside this task. Make a task of it? (Findings outside the task's scope, 1)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

5. On the screen of a map run, "Zmień nazwę" and "Usuń" do not stand at the top position, as they did not stand at the old "Kopia w przejściu". The task made that position behave like the old one and sent the saved version to the Programy screen, where both buttons stay. The cycle did not put the two buttons on the top position, because they would act on the saved version while the screen shows the unsaved one.
6. Where the first program of the player's list is the one the character plays and the player deletes the program shown, the panel shows the top position (the played program, with its unsaved changes), and the focus goes to the list. The task gives no wording for this case; the cycle took the one that keeps the played program on the list once, as the task asks, and the first program of the list as the older rule says.
7. Entries of the foundation that you did not see at the task document, each in one sentence: one says that the heading over the program is its name and the line under it is "Niezapisane zmiany.", and that no text of the game calls the program the character plays a "copy" (the word on the Programy screen is not meant), with a pair of examples of what keeps to it and what breaks it; one says that a program deleted during the run stays at the top of the list under its name with the mark; one says that the two lines about the saved program speak of the saved program and of this run; one says that the three entries of the chronicle read without "kopia"; one says that after deleting the program shown, where the first of the list is the one played, the panel shows the played program; and three older entries quote the old wording of the line in their rejected ways, and now quote the new one.
8. Three automatic tests that hold a sentence of the decisions about the unsaved-changes line, the line about the saved program and a deleted program now quote the new wording of that sentence; the foundation check lists no invariant for a corrected sentence, and no invariant test was changed.

## Cost

About 47 minutes of working time over two orchestrator sessions (the first ended while the author worked), 79.6 million tokens in all, 51.5 million on Sonnet 5.5 and 28.0 million on Opus 5.5. One round of fix and review: the three Minor findings of the review of the whole change were fixed in one commit and that fix passed its review. The table of stages is in the committed record, linked under *Course of the cycle*.

## How to merge

Merge it with a merge commit, not a squash or a rebase: the link to the record of this cycle survives only when the commits are kept.

The foundation has waited for a review through 89 merges since the tag of the last review, and the line of that review stands in the backlog under the name "Przegląd fundamentu loop2 (skill `the-way-review-foundation`)"; the review is the skill `the-way-review-foundation`, started in a session in this repository; nothing in this request waits for it.

<details>
<summary>Po polsku</summary>

**Stan: wersja robocza** — pełny przebieg testów żądania (CI) jest ostateczną bramką, a jego wyniku jeszcze nie ma; dwie pozycje poniżej czekają na Twoją odpowiedź.

## Co zobaczysz

Na ekranie przejścia lista „Program:” nie pokazuje już tego samego programu dwa razy i żaden napis gry nie nazywa programu, którym gra postać, „kopią”. Gracz widzi program, który wybrał: stoi raz, na górze listy, pod swoją nazwą, a gdy ma niezapisane zmiany, czyta „{nazwa} — niezapisane zmiany”. Pozostałe programy gracza stoją niżej. Wybór pierwszej pozycji pokazuje program, którym gra postać, z jego niezapisanymi zmianami; po „Przełącz postać na ten program” pierwsza pozycja to program, na który przełączono. Program usunięty w trakcie przejścia zostaje na górze pod nazwą, którą miał, z tym samym dopiskiem.

Słowa zmieniły się w sześciu miejscach: nagłówek nad programem to jego nazwa, linia pod nim czyta „Niezapisane zmiany.”, dwie linie o zapisanym programie czytają „Zapisany program {nazwa} ma zmiany, których nie ma w tym przejściu.” (i to samo z „— zapis w programie je zastąpi.”), trzy wpisy kroniki czytają „Porzucono niezapisane zmiany”, „Zapisano zmiany w programie „…”” i „Zapisano jako nowy program „…””, a podpowiedź przy pierwszej zmianie czyta „Zmiana działa już w tym przejściu. Zapisany program zmieni się dopiero po „Zapisz w programie”.” Słowo „Kopiuj” na ekranie Programy zostaje; nie dotyczy ono programu, którym gra postać.

Jedna konsekwencja: na ekranie przejścia „Zmień nazwę” i „Usuń” nie sięgają już programu, którym gra postać, bo jego zapisanej wersji nie ma już na tej liście. Oba przyciski zostają na ekranie Programy (pozycja 5 niżej).

### Pod spodem

Zmieniły się tylko napisy, które czyta gracz, i lista panelu programu; mechanizm został, więc zmiany nadal idą do tymczasowej wersji programu, którą gracz zapisuje, zapisuje jako nowy program albo porzuca.

## Do rozstrzygnięcia

### Potrzebne od Ciebie

none

### Napraw albo przepuść

1. Niektóre ekrany przejścia nie były otwarte w działającej grze: okno kończące przejście, ekrany po śmierci postaci albo ukończeniu przejścia, odsyłacz „Otwarte: {mapa} →” oraz gra w Firefoksie, Edge i na prawdziwym telefonie (patrzono w Chromium, na szerokim ekranie i przy 360 px z dotykiem). Problem tam odczułby gracz, który kończy przejście lub je przegrywa z niezapisanymi zmianami. Teksty i przyciski tych ekranów trzymają testy automatyczne, a ich brzmienie się tu nie zmieniło. Otwarcie ich teraz kosztuje sesję z działającą grą i ewentualnie rundę poprawki z recenzją; cofnięcie nic. Zrobienie z tego zadania zostawia je nieotwarte, aż ktoś to zrobi; cofnięcie nic. Przepuszczenie przyjmuje to ryzyko; cofnięcie to poprawka, gdy ktoś trafi na zły ekran. Polecam przepuścić, bo każdy z tych ekranów czyta ten sam tekst co ekran, który otwarto. Słaby punkt: prawdziwy telefon i inne przeglądarki nie były sprawdzone wcale. Zrobić to w tym żądaniu, zrobić z tego zadanie czy przepuścić?
   Kroki sprawdzenia ręcznego, którego wynik zapisujesz jako uwagę:
   1. Uruchom grę i wejdź w przejście z dwoma programami.
   2. Zmień regułę programu, którym gra postać, żeby lista pokazała na górze „{nazwa} — niezapisane zmiany”.
   3. Naciśnij „Zakończ” i przeczytaj pytanie oraz linię pod nim; mają mówić „Zapisany program … ma zmiany, których nie ma w tym przejściu.” i nigdzie „kopia”.
   4. Pozwól postaci zginąć albo dokończ przejście i przeczytaj ekran, który następuje.
   (Checks, 6)
2. Test mutacyjny (zmienia kod w drobny sposób i oczekuje, że jakiś test padnie) nie zmienił nic w pliku z nowym zdaniem podpowiedzi, więc nic o tym pliku nie mówi. Jeden test automatyczny trzyma dokładne zdanie i padłby, gdyby zdanie zmieniono, więc błędne zdanie i tak by wpadło. Błędną podpowiedź odczułby nowy gracz przy pierwszej zmianie programu. Ustalenie, czemu test pomija ten plik, kosztuje małe śledztwo; cofnięcie nic. Zrobienie z tego zadania zostawia lukę; cofnięcie nic. Przepuszczenie przyjmuje tę lukę, bo test z dokładnym zdaniem stoi. Polecam przepuścić. Słaby punkt: jeśli test pomija każdy plik tego rodzaju, inne zdania podpowiedzi też nie są sprawdzone mutacyjnie. Zbadać to w tym żądaniu, zrobić z tego zadanie czy przepuścić? (Checks, 3)
3. Gracz, który nazwie program „Las — niezapisane zmiany” i gra „Lasem” z niezapisanymi zmianami, widzi na liście dwie pozycje, które czytają się tak samo; górna jest zawsze programem postaci, więc odróżni je po miejscu. Dopisek to format, który podało zadanie. Rozdzielenie ich wymaga zmiany tego formatu albo reguły, że nazwy programów są unikalne, a każde kosztuje rundę poprawki z recenzją i nową decyzję; cofnięcie tyle samo. Zrobienie z tego zadania zostawia rzadki przypadek; cofnięcie nic. Przepuszczenie go przyjmuje; cofnięcie to późniejsza poprawka. Polecam przepuścić, bo przypadek wymaga umyślnie dziwnej nazwy. Słaby punkt: nic nie blokuje takiej nazwy, więc może się zdarzyć każdemu. Naprawić w tym żądaniu, zrobić z tego zadanie czy przepuścić? (Minor findings, 1)
4. Gdy gracz pierwszy raz naciska „Zapisz jako nowy program”, podpowiedź pierwszej zmiany stoi nad polem, w które wpisuje się nazwę, i pole jest nieosiągalne, dopóki gracz nie zamknie podpowiedzi przyciskiem „✕”. Zauważył to autor w przejściu i jest to poza tym zadaniem. Zrobić z tego zadanie? (Findings outside the task's scope, 1)

### Akceptujesz przez scalenie

Scalenie przyjmuje te pozycje; jeśli któraś Ci nie odpowiada, powiedz która.

5. Na ekranie przejścia „Zmień nazwę” i „Usuń” nie stoją przy pierwszej pozycji, tak jak nie stały przy dawnej „Kopii w przejściu”. Zadanie kazało tej pozycji zachowywać się jak dawna i odesłało zapisaną wersję na ekran Programy, gdzie oba przyciski zostają. Cykl nie dał obu przycisków pierwszej pozycji, bo działałyby na zapisaną wersję, gdy ekran pokazuje niezapisaną.
6. Gdy pierwszy program listy gracza to ten, którym gra postać, a gracz usuwa pokazany program, panel pokazuje pierwszą pozycję (program postaci z niezapisanymi zmianami), a fokus idzie na listę. Zadanie nie podaje brzmienia tego przypadku; cykl wziął to, które trzyma program postaci na liście raz, jak chce zadanie, i pierwszy program listy, jak mówi starsza reguła.
7. Wpisy fundamentu, których nie widziałeś przy dokumencie zadania, każdy jednym zdaniem: jeden mówi, że nagłówek nad programem to jego nazwa, a linia pod nim to „Niezapisane zmiany.”, i że żaden napis gry nie nazywa programu, którym gra postać, „kopią” (słowo na ekranie Programy nie jest tu myślane), z parą przykładów tego, co się tego trzyma i co to łamie; jeden mówi, że program usunięty w trakcie przejścia zostaje na górze listy pod swoją nazwą z dopiskiem; jeden mówi, że dwie linie o zapisanym programie mówią o zapisanym programie i o tym przejściu; jeden mówi, że trzy wpisy kroniki czytają się bez „kopia”; jeden mówi, że po usunięciu pokazanego programu, gdy pierwszy na liście to ten, którym gra postać, panel pokazuje program postaci; a trzy starsze wpisy cytują w swoich odrzuconych drogach dawne brzmienie linii i cytują teraz nowe.
8. Trzy testy automatyczne, które trzymają zdanie decyzji o linii niezapisanych zmian, linii o zapisanym programie i programie usuniętym, cytują teraz nowe brzmienie tego zdania; kontrola fundamentu nie wypisuje żadnego inwariantu z poprawionym zdaniem i żaden test inwariantu nie został zmieniony.

## Koszt

Około 47 minut czasu pracy w dwóch sesjach orkiestratora (pierwsza urwała się w trakcie pracy autora), łącznie 79,6 mln tokenów, 51,5 mln na Sonnet 5.5 i 28,0 mln na Opus 5.5. Jedna runda poprawki z recenzją: trzy uwagi Minor z recenzji całej zmiany naprawiono jednym commitem i ta poprawka przeszła recenzję. Tabela etapów jest w zatwierdzonym rekordzie, do którego link stoi w *Course of the cycle*.

## Jak scalić

Scal zwykłym commitem scalającym, nie squashem ani rebase: link do rekordu tego cyklu przeżywa tylko wtedy, gdy commity zostają.

Fundament czeka na przegląd od 89 scaleń od tagu ostatniego przeglądu, a linia tego przeglądu stoi w backlogu pod nazwą „Przegląd fundamentu loop2 (skill `the-way-review-foundation`)”; przegląd to skill `the-way-review-foundation`, uruchamiany w sesji w tym repozytorium; nic w tym żądaniu na niego nie czeka.

</details>

## Technical changes

The change is the commit `78f2e831` (the wording, the list, nine decision entries, one quoted line of the styleguide and the tests) and the commit `b20bcb65` (the fix of the Minor findings). The wording: `COPY_TEXT`-based position of the list is replaced by `programListOptions` and `asPlayed` in `src/browser/view/program-panel.tsx`, the heading and the line in `RunHead`, the two lines in `copyLacksSentence` of `src/browser/view/end-question.tsx`, the three entries in `actEntries` of `src/browser/view/chronicle-entries.ts` (with `copyProgramName` exported), the hint `copyChange` in `src/browser/sim/data/hints.ts`, and one quoted line in `guidelines/styleguide-browser-view.md`. The fix makes `showProgram` of a map-run panel go through `asPlayed` (a call that only the Programy screen makes, so no player reached the state), drops the condition of `canSwitchTo` that could no longer be false, and gives the test of the scroll to a rule a second saved program so it no longer rests on that state. Tests changed in `tests/view/` and `tests/sim/`; the helper `pick` of `tests/view/program-panel.test.mjs` now refuses a value the list does not offer, and the cases that picked "another" program that was in fact the played one now hold a second program.

## Checks

1. **Final gate:** the CI run of `.github/workflows/tests.yml` on the last head of this request; the cycle ran no full test run on its own system and has no local time of it. Result: pending, to be written here when the run ends.
2. **Failing before the change:** none; the list comes from the CI run on the merged request #204 (check `tests`, passed in 8 min 16 s), read from the record of the cycle of that request, since the base is a merge commit with the tree of that branch's head.
3. **Not run:** the full `npm test` on the cycle's own system; Stryker made no mutant of `src/browser/sim/data/hints.ts` lines 85–87 (reviewer's two runs, exit 0, "All files n/a"); the Python invariant tests the first author ran were not repeated by the reviewer (the CI run covers them).
4. **Author's checks:** `npm run build` exit 0; `node --test "tests/view/*.test.mjs" "tests/sim/*.test.mjs"` exit 0, 3899 of 3899 (first author); the fix author: `node --test "tests/view/*.test.mjs"` exit 0, 2240 of 2240; ESLint and Prettier exit 0 on the changed files; `node tests/quality/eslint-size-rules.mjs` exit 0, nothing over a threshold (`program-panel.tsx` holds 783 lines of code of 800); `python -B .the-way/elements/common/foundation_check.py` exit 0, 0 errors; `python -B .the-way/instruction-files/check_instructions.py` exit 0, 0 errors and 0 warnings.
5. **Own-work checks:** the first author: no text of the game calls the played program "kopia" — a search of `src`, a case reading the whole panel in five states and the page text in the walk found only "Kopiuj" on Programy; the fix author: the sentence "shows it as the copy alone, never as the saved program" for `showProgram` — the new case fails without the fix.
6. **Walk through the running game:** done by the first author in Chromium at 1280 × 720 px with a mouse and at 360 × 740 px with touch; every case listed passed. Not checked: the window that ends a run and the screens after a death or completion, "Otwarte: {mapa} →", Firefox, Edge and a real phone (item 1).
7. **Foundation check without `--skip-test-citations`:** `python -B .the-way/elements/common/foundation_check.py` exit 0, 0 errors, no `listed:` line.
8. **Records of the cycle:** the checks on the record and the description (form check, private paths, image files, remarks check, form of the rounds) are written under *Course of the cycle* after the record's commit.
9. **Working copies left:** none. **Directories of earlier tasks kept:** none.

## Foundation entries

- D-166 (row 1): the list of a map run holds the program played once, at the top, marked while unsaved, and never its saved version.
- D-174 (row 1): after a switch the panel shows the top position of the list, now the program switched to.
- D-171 (row 2, and the cycle's for its pair): the heading is the name, the line "Niezapisane zmiany.", and no text of the game calls the program played "kopia"; the pair of examples added by the cycle:
  - complies: „Niezapisane zmiany.” drawn in the colour of the role `warning`; a new entry of the chronicle about the program played that reads „Cofnięto niezapisane zmiany”; „Kopiuj” on Programy
  - violates: the line drawn in the colour of plain text or of another role; a new entry of the chronicle or a new sentence of a hint that reads „Cofnięto zmiany kopii”
- D-168 (the cycle's): a deleted program stays at the top of the list under its name with the mark; the line reads "Niezapisane zmiany.".
- D-172 (the cycle's): the two lines speak of the saved program and of this run.
- D-342 (the cycle's): the three chronicle entries read without "kopia".
- D-384 (the cycle's): on the screen of a map run, where the first program of the list is the one played, the panel shows it as the top position. No row gives it; it carries into D-384 the meaning the task gives (the played program stands once and its saved version is not on the list).
- D-96, D-173, D-212: the quoted line in *Rejected* in its new wording; nothing else.
- No invariant, glossary term, environment fact or part of the map changed. Tests holding a sentence by a line `decision:` that changed: D-168, D-171 and D-172.

## Minor findings

1. (Review of the whole change, M3, `src/browser/view/program-panel.tsx:213-254`, `UNSAVED_MARK`, `programListOptions`, mandated by the task, *To do* 1.) "The mark is appended to a name the player types, and D-169 keeps names unique precisely so that „two positions of one select list” never read the same. A player who names a program „Las — niezapisane zmiany” and plays „Las” with unsaved changes sees two positions reading the same; the top one is always the played program, so the player can still tell them apart by place. The author names this as a side observation. A defect of the format the task gives, rare and of small effect on the user; Minor." The fix author contested it with evidence (every separation changes the task's format or D-169's rule) and the review of the fix accepted that.
2. (Review of the fix, N1, `tests/view/run-screen.test.mjs:966-974`.) The test of the click on "Teraz" builds its second program by hand; the product already has `copyProgram`, which makes exactly that, and `rule-signs.test.mjs` already uses it. Test code only, no effect on the player.

## Findings outside the task's scope

1. The hint of the first change stands over the name field that opens at the first "Zapisz jako nowy program", and the field is out of reach until "✕" (the first author's walk, `reports/author-report.md`; the reviewer declined to judge it as outside the task, the order of the stack and of the field is not changed here, and the foundation lets a frame cover what lies under it).
2. Defect left uncorrected by the fix author: M3 above (the mark of the format of the task can read like a name the player typed), contested, listed once under *Minor findings*.

## Course of the cycle

- **Task and sources:** the task "program w przejściu bez słowa „kopia”" (independent), accepted 2026-12-08; its frozen copy is in the record. Sources: the decision log and the part map of the repository at the base commit.
- **Process pin:** `1c4e3df4f2b9d2e30ab8a93d5345ad27b0ef5178`, unmoved by the task. The main checkout's copy of the process stood on an older commit at the start of this session and was brought to the pin before work went on.
- **Spec:** none; the task answers both of its questions and leaves no open design choice.
- **Route:** one author without a plan, since a few strings, one list of one panel, their tests, nine entries of the decision log and one quoted line fit one agent; the author's class `same` as the orchestrator. The first session ended while the author worked; the fix and the return step were made by fresh agents of the same class on the same branch.
- **Plan:** none.
- **Choices:** 3 other choices of the cycle, in the questions table of the record (the two buttons at the top position, the reading of guidelines by the orchestrator, no local full run before the advisor's signal).
- **Blocking findings left:** none.
- **Record:** the link is added after the record's commit.
