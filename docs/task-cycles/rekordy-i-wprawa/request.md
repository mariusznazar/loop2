**State: ready** — the change is complete and reviewed; the items under "Fix or let through" wait for your answer.

## What you will see

A character now remembers how far it has been from the camp on journeys, and coming back from farther than before pays practice.

- Each character keeps two records: the farthest it has ever been, and the farthest it has come back from. A death that takes all the practice sets the second one to zero and leaves the first.
- A return pays practice only for what the character did farther from the camp than its record of return stood when it set off. Dying or ending the journey pays nothing.
- The records are shown on the character's card at the camp, on the journey strip of the maps screen and on the journey page. The journey screen says from how far practice counts, and the window at the end of a journey tells of a new record and of the practice paid, or why there is none.
- During a journey you can buy skill ranks for points the character already has, and they work at once. Taking a rank back waits until the journey ends.
- This changes an earlier decision: the character switch on the maps screen now also changes whose records the journey strip shows.
- A saved game from the previous version carries over; a journey going on in it ends as a safe return that counts the records and pays the practice.

On a computer:

![The card at the camp with the records of journeys](https://github.com/mariusznazar/screenshots/blob/56a6ca35388ed4ffe177f16d39e121a49156eb81/loop2/rekordy-i-wprawa/computer-card.png?raw=true)
![The journey page with the records of the picked character](https://github.com/mariusznazar/screenshots/blob/56a6ca35388ed4ffe177f16d39e121a49156eb81/loop2/rekordy-i-wprawa/computer-page.png?raw=true)
![The journey screen with the practice gathered](https://github.com/mariusznazar/screenshots/blob/56a6ca35388ed4ffe177f16d39e121a49156eb81/loop2/rekordy-i-wprawa/computer-journey-practice.png?raw=true)
![The end window after a return](https://github.com/mariusznazar/screenshots/blob/56a6ca35388ed4ffe177f16d39e121a49156eb81/loop2/rekordy-i-wprawa/computer-end-return.png?raw=true)
![The end window after a death that took the practice](https://github.com/mariusznazar/screenshots/blob/56a6ca35388ed4ffe177f16d39e121a49156eb81/loop2/rekordy-i-wprawa/computer-end-death-zeroed.png?raw=true)
![The skills tab during a journey](https://github.com/mariusznazar/screenshots/blob/56a6ca35388ed4ffe177f16d39e121a49156eb81/loop2/rekordy-i-wprawa/computer-skills-journey.png?raw=true)

On a phone:

![The journey page on a phone](https://github.com/mariusznazar/screenshots/blob/56a6ca35388ed4ffe177f16d39e121a49156eb81/loop2/rekordy-i-wprawa/phone-page.png?raw=true)
![The journey screen on a phone](https://github.com/mariusznazar/screenshots/blob/56a6ca35388ed4ffe177f16d39e121a49156eb81/loop2/rekordy-i-wprawa/phone-journey-practice.png?raw=true)
![The end window after a return on a phone](https://github.com/mariusznazar/screenshots/blob/56a6ca35388ed4ffe177f16d39e121a49156eb81/loop2/rekordy-i-wprawa/phone-end-return.png?raw=true)
![The skills tab during a journey on a phone](https://github.com/mariusznazar/screenshots/blob/56a6ca35388ed4ffe177f16d39e121a49156eb81/loop2/rekordy-i-wprawa/phone-skills-journey.png?raw=true)

### Underneath

The saved game gets version 57, following the two changes merged before this one, and the threshold of each journey is fixed at its start.

## For you to decide

### Needed from you

none

### Fix or let through

1. A few cases were never looked at in the running game: the journey strip for a team of one character, carrying over an older saved game, resetting the game, a few screens on the phone and closing the end window with its cross. A fault there would show to a player on first use of that case; the automatic tests cover the rules behind them, not the look. Looking at them now costs one more walk through the game and a review if something is found; undoing it, nothing. A task of its own costs a later session; letting it through costs nothing now, and undoing it means a correction after someone notices. I recommend letting it through, since both layouts were walked on the main screens with no fault found; the weak point is that carrying over a real old save is the case a player cannot repeat. Do it in this request, make a task of it, or let it through?
   The steps of the check by hand, whose result you write down as a remark:
   1. Start the game and open an account that has only one character.
   2. Open the maps screen and read the journey strip: it should name the lands until the character has been away from the camp, and its records afterwards.
   3. On a phone-sized window, finish a journey and close the end window with the cross: the screen underneath should be usable.

2. The help window that says a character is gaining practice still says that practice from an outing is paid at the first completion of a map. During a journey that is not the rule, so a player may expect practice that will not come. This lies outside the task and the text was not changed. Make a task of it?

3. One automatic check on GitHub ran longer than 15 minutes: the third of the four parts of the full test run took about 20 minutes, and one local batch of saved-game tests took about 23 minutes. Each such wait holds up every request. A task could be named "speed up the third part of the test run and the saved-game tests"; whether they can run in parallel is not known, so it would start by finding that out. Make a task of it?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

4. The answers to the task's open questions were given by the assistant of the day on your behalf and you have not confirmed them: where the records are shown, whose records the strip shows, what the journey screen and the end window say, and that resetting the maps keeps the records.
5. While one character is on a map run you play by hand, no character can buy a skill rank, the travelling one included, as before this change.
6. Where buying a rank on a journey leaves both of its buttons inactive, the keyboard focus moves to the button that folds the skill's tree. The other place was the next skill, which jumps further than the player asked.
7. A journey going on in a very old saved game, from before journeys kept their distance, ends as a return but raises no record, since nothing says how far it went.
8. The log of decisions holds rules you did not see word for word when you accepted the task: the two records and when they change (with examples), what carrying over a saved game does to a journey, and one rule about the program of a journey moved into a decision of its own.
9. Tests that guard rules of the saved game were changed to expect the new behaviour: a carried journey now pays practice, and the version of the save is 57. Many tests were also marked as the check of a sentence of a decision.

## Cost

About four and a half hours of work from start to request, a restart of the computer in between. About 236 million tokens, nine in ten read from a cache: Sonnet 130 million, Haiku 91 million, Opus 16 million. One fix round each after the review of the first merge, the review of the whole change and the review of the return step. The table of stages stands in the record. Two working directories of agents' checks and directories of earlier tasks may still stand; nothing waits for them.

## How to merge

Merge with a merge commit, which keeps the commits and with them the link to the record.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — zmiana jest kompletna i sprawdzona; punkty w „Poprawić czy przepuścić” czekają na Twoją odpowiedź.

## Co zobaczysz

Postać pamięta, jak daleko od obozu zaszła w podróżach, a powrót z dalszej drogi niż dotąd płaci wprawę.

- Każda postać ma dwa rekordy: „Najdalej” i „Najdalej z powrotem”. Śmierć, która kasuje całą wprawę, zeruje ten drugi, a pierwszy zostawia.
- Powrót płaci wprawę tylko za to, co postać zrobiła dalej od obozu niż jej rekord powrotu w chwili wyruszenia. Śmierć i zakończenie podróży nie płacą nic.
- Rekordy widać na karcie postaci w Siedzibie, na pasie „Podróż” na ekranie Mapy i na stronie podróży. Ekran podróży mówi, od jakiej odległości liczy się wprawa, a okno końca mówi o nowym rekordzie i o wprawie albo o tym, czemu jej nie ma.
- W trakcie podróży można kupować stopnie umiejętności za posiadane punkty i działają od razu. Cofnąć stopień można dopiero po podróży.
- To zmienia wcześniejsze ustalenie: przełącznik postaci na ekranie Mapy zmienia teraz także, czyje rekordy pokazuje pas „Podróż”.
- Zapis z poprzedniej wersji przenosi się; trwająca w nim podróż kończy się jak powrót, który liczy rekordy i płaci wprawę.

Zrzuty z komputera i telefonu są wyżej.

### Pod spodem

Zapis gry dostaje wersję 57, po dwóch zmianach scalonych przed tą, a próg każdej podróży jest ustalany na jej początku.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić czy przepuścić

1. Kilku przypadków nikt nie obejrzał w działającej grze: pas „Podróż” dla drużyny z jedną postacią, przeniesienie starszego zapisu, wyzerowanie gry, kilka ekranów na telefonie i zamknięcie okna końca krzyżykiem. Usterkę zobaczyłby gracz przy pierwszym takim przypadku; testy automatyczne pilnują reguł, nie wyglądu. Obejrzenie teraz to jeszcze jedno przejście gry i recenzja, jeśli coś wyjdzie; cofnięcie nic nie kosztuje. Osobne zadanie to późniejsza sesja; przepuszczenie nie kosztuje dziś nic, a cofnięcie to poprawka po zauważeniu. Zalecam przepuścić, bo główne ekrany na obu układach przeszły bez usterek; słaby punkt: przeniesienia prawdziwego starego zapisu gracz nie powtórzy. Zrobić w tej prośbie, założyć zadanie czy przepuścić?
   Kroki sprawdzenia ręcznego, którego wynik wpisujesz jako uwagę:
   1. Uruchom grę i wejdź na konto z jedną postacią.
   2. Otwórz ekran Mapy i przeczytaj pas „Podróż”: do pierwszego wyjścia poza obóz powinien nazywać krainy, potem pokazywać rekordy.
   3. W oknie wielkości telefonu skończ podróż i zamknij okno końca krzyżykiem: ekran pod spodem powinien działać.

2. Okienko pomocy o tym, że postać nabiera wprawy, nadal mówi, że wprawa z wyprawy jest wypłacana przy pierwszym ukończeniu mapy. W podróży reguła jest inna, więc gracz może czekać na wprawę, która nie przyjdzie. To poza zadaniem, tekst bez zmian. Założyć zadanie?

3. Jedna kontrola na GitHubie trwała ponad 15 minut: trzecia z czterech części pełnego przebiegu testów, około 20 minut, a lokalna paczka testów zapisu gry około 23 minut. Każde takie czekanie wstrzymuje każdą prośbę. Zadanie mogłoby się nazywać „przyspieszyć trzecią część przebiegu testów i testy zapisu gry”; nie wiadomo, czy da się je puścić równolegle, więc zaczęłoby od tego. Założyć zadanie?

### Przyjmujesz scalając

Scalenie przyjmuje te punkty; jeśli któryś nie pasuje, napisz który.

4. Odpowiedzi na otwarte pytania zadania dał doradca dnia w Twoim imieniu i ich nie potwierdzono: gdzie widać rekordy, czyje pokazuje pas, co mówią ekran podróży i okno końca oraz że wyzerowanie map zostawia rekordy.
5. Dopóki jedna postać jest na ręcznym przejściu mapy, żadna nie kupi stopnia, podróżująca też, tak jak przed zmianą.
6. Gdy zakup stopnia w podróży wyłącza oba przyciski kafelka, fokus klawiatury przechodzi na przycisk zwijający drzewko. Drugą możliwością była następna umiejętność, czyli skok dalej, niż gracz prosił.
7. Podróż trwająca w bardzo starym zapisie, sprzed liczenia odległości, kończy się jak powrót, ale nie podnosi rekordów, bo nic nie mówi, jak daleko zaszła.
8. Dziennik decyzji ma reguły, których brzmienia słowo w słowo nie było w przyjmowanym zadaniu: dwa rekordy i kiedy się zmieniają (z przykładami), co przeniesienie zapisu robi z podróżą, i jedną regułę o programie podróży przeniesioną do osobnej decyzji.
9. Testy pilnujące reguł zapisu zmieniono na nowe zachowanie: przeniesiona podróż płaci wprawę, a wersja zapisu to 57. Wiele testów oznaczono też jako sprawdzenie zdania decyzji.

## Koszt

Liczby w części angielskiej wyżej.

## Jak scalić

Scal zwykłym merge commitem, który zachowuje commity, a z nimi odnośnik do zapisu przebiegu.

</details>

## Technical changes

- The records and the threshold live in the game state and its saved form; the strict load refuses states where they disagree (`src/browser/sim/saved-game.ts`, `journey.ts`, `types.ts`).
- Practice beyond the threshold, the payment at a return and the zeroing at a death are in `journey-records.ts`, `game.ts` and `resurrection.ts`; the carrying of a saved game pays and records in `closed-outings.ts` and `carried-*.ts`; version 57 and the kept document of version 56.
- Screens: the camp card, the journey strip and page, the journey screen and end window, the skills tab.
- Fix after the review of the whole change (`219366eed`): keyboard focus on a buying tile during a journey, a wrong sentence of the `loop2-play` skill and twelve Minor findings.
- Return step (`3a3b7bf76`, `caf9d9d22`): the Verification of decisions and the lines of tests, one new test of a program change in a journey and one of the character screen.
- Skill `loop2-play`, styleguide of the browser view and the browser coding guideline describe the new behaviour.

## Checks

- Final gate: the CI run on the request's last head; its result is written here when it ends.
- The full set of tests was not run on the computer of the cycle, on the user's limit; CI ran it on the branch at `a0564dd5c` (green) and later heads.
- Reviews: two slices, each merge of the main branch, the whole change, the return step, each by an agent that made none of it.
- Walk in the running game on a computer and a phone layout at `71e99b97a`, which holds the last merge of the main branch; cases left unchecked are item 1.
- Mutation testing of the changed rules by the reviewer of the whole change; `game.ts`, `carried-save.ts` and `carried-closing.ts` were not covered by it.
- Long checks: the third part of the CI test run, 19 min 39 s on `a0564dd5c`; a queued batch of nine saved-game test files, 22 min 30 s with two processes, on the base of slice 8.
- Foundation check: 0 errors. Review reminder: 227 merges since the last review, and the review already has an open line in the backlog.
- Form check, private-path check, image check, remarks check and unread-material check: form, private paths and unread material exit 0 on the original; the checks of the record copy are added with its link

## Foundation entries

- `D-1530` What a journey pays and what its end costs — projected; the sentence on a carried journey that holds no distance is the cycle's.
- `D-1531` The two records and when they change — the cycle's. Pair added: complies: a journey ended in death 30 tiles from the camp leaving „Najdalej” 30 and „Najdalej z powrotem” as it was; a reset of „Mapy” alone leaving both records. violates: „Najdalej” raised only at a return or a death; a reset of „Mapy” alone setting the records to zero.
- `D-1532` A change of the program in a journey alters no record, practice or loot — projected.
- `D-1533` What the window at the end of a journey says of the records and the practice — row 4.
- `journey-practice` The practice a journey adds is that earned beyond the threshold, or zero — projected (new invariant).
- `D-164` One sentence moved to `D-1532` — the cycle's.
- `D-190` A death that takes all practice zeroes the record of return — projected.
- `D-546` A carried journey raises records and pays practice — the cycle's.
- `D-200` A rank bought on a journey acts at once; "Restart" takes the present skills — row 9.
- `D-492` No take-back while a journey goes on — row 9.
- `D-287` The sentence of the skills tab during a journey, and none after it — row 9.
- `D-201` What the journey screen says of practice — row 3.
- `D-447` Records on the card at the camp, none on the character screen — rows 1 and 8.
- `D-1013` The character switch also picks whose records the strip shows — row 2.
- `D-1470` Records on the strip and on the journey page — rows 2 and 7.

No surface changed and no "Violated" mark was set or cleared. Rows 4 and 5 of the task's settlements stand in `D-1533` and `D-1531`, since the entries the task names were full.

## Minor findings

1. A test of a program change during a journey starts with the practice threshold at zero, so a change that reset the threshold would pass unseen: „`practiceFrom`, `farthestBefore` and `farthestReturn` are all 0 there”, `tests/sim/journey-practice.test.mjs`.
2. A decision names as unchecked a part that tests exercise without naming it: „The fixture `aboutToEnter` ends a „Wędruj” on the tile of the camp … By the template a test counts only by its line”, `foundations/decisions.md` (D-1530, Verification).
3. Two comments say a carried journey raises both records and omit the exception for a very old save: „the code is right: a distance of 0 raises nothing”, `src/browser/sim/closed-outings.ts:137` and `:236`.

## Findings outside the task's scope

- The help window on practice says nothing of journeys, which pay by another rule: `src/browser/sim/data/hints.ts:535-540` (from the review of the whole change and the walk).

## Course of the cycle

- **Task and sources:** one task of the plan of project 7 of loop2, accepted 2027-01-01: records of journeys and practice for a farther way; base `52232642d`, with the main branch merged twice, last `3b3b8d345`.
- **Process pin:** `05c7b2724b8d246d007518ad38d3e955c977fef8`, unmoved.
- **Spec:** none; the task and its settlements left no open design choice.
- **Route:** planned slices; too much for one agent.
- **Plan:** thirteen slices, in the record.
- **Choices:** in the questions table of the record; those a player or you would notice are items 5-7 above.
- **Blocking findings left:** none.
- **Record:** added in the next edit, once committed.
