**State: ready** — five new maps for the mage are in the game; the items under "Fix or let through" wait for your answer.

## What you will see

Five new maps for the mage, after "Las — wataha III": "Las — naganka" (wolves that do not let up), "Las — trzy niedźwiedzie" (three bears to beat), "Pustkowie — głusza" (a fight without combat spells, with a wolf instead of the foxes), "Las — łowisko" (15 wolf hides to carry out) and "Zbocze — zamieć" (frost without the warming spell). Each has its own landscape, sentences and a sample program.

| Map | computer | phone |
|---|---|---|
| Las — naganka | ![Las — naganka, computer](https://github.com/mariusznazar/screenshots/blob/e310b0527d3fe59829603e48bdce53a1135865c9/loop2/nowe-mapy-maga/forestHunt-desktop.png?raw=true) | ![Las — naganka, phone](https://github.com/mariusznazar/screenshots/blob/e310b0527d3fe59829603e48bdce53a1135865c9/loop2/nowe-mapy-maga/forestHunt-phone.png?raw=true) |
| Las — trzy niedźwiedzie | ![Las — trzy niedźwiedzie, computer](https://github.com/mariusznazar/screenshots/blob/e310b0527d3fe59829603e48bdce53a1135865c9/loop2/nowe-mapy-maga/forestThreeBears-desktop.png?raw=true) | ![Las — trzy niedźwiedzie, phone](https://github.com/mariusznazar/screenshots/blob/e310b0527d3fe59829603e48bdce53a1135865c9/loop2/nowe-mapy-maga/forestThreeBears-phone.png?raw=true) |
| Pustkowie — głusza | ![Pustkowie — głusza, computer](https://github.com/mariusznazar/screenshots/blob/e310b0527d3fe59829603e48bdce53a1135865c9/loop2/nowe-mapy-maga/wastelandHush-desktop.png?raw=true) | ![Pustkowie — głusza, phone](https://github.com/mariusznazar/screenshots/blob/e310b0527d3fe59829603e48bdce53a1135865c9/loop2/nowe-mapy-maga/wastelandHush-phone.png?raw=true) |
| Las — łowisko | ![Las — łowisko, computer](https://github.com/mariusznazar/screenshots/blob/e310b0527d3fe59829603e48bdce53a1135865c9/loop2/nowe-mapy-maga/forestHides-desktop.png?raw=true) | ![Las — łowisko, phone](https://github.com/mariusznazar/screenshots/blob/e310b0527d3fe59829603e48bdce53a1135865c9/loop2/nowe-mapy-maga/forestHides-phone.png?raw=true) |
| Zbocze — zamieć | ![Zbocze — zamieć, computer](https://github.com/mariusznazar/screenshots/blob/e310b0527d3fe59829603e48bdce53a1135865c9/loop2/nowe-mapy-maga/slopeBlizzard-desktop.png?raw=true) | ![Zbocze — zamieć, phone](https://github.com/mariusznazar/screenshots/blob/e310b0527d3fe59829603e48bdce53a1135865c9/loop2/nowe-mapy-maga/slopeBlizzard-phone.png?raw=true) |

How often each map's own program wins, out of 100 tries, with and without the craftsman's things (information, not a threshold):

| Map | With the things | Without | With a burning sword instead of the flame (trial) |
|---|---|---|---|
| Las — naganka | 96 | 0 | 100 |
| Las — trzy niedźwiedzie | 91 | 0 | 52 |
| Pustkowie — głusza | 99 | 0 | 99 |
| Las — łowisko (without the leather carrier only) | 93 | 14 | 93 |
| Zbocze — zamieć | 73 | 62 | does not apply |

### Underneath

Data only: map rows, landscapes made of existing pictures, sample programs and tests. The saved game does not change.

## For you to decide

### Needed from you

none

### Fix or let through

1. Some things were never tried in the running game: a fight in "Pustkowie — głusza" with a spell rule in your program, sending a mage onto "Las — łowisko" with wolf hides in the chest, earning in a loop on the new maps, and browsers other than Chrome. If one is wrong, you meet it while playing. Trying them now costs one more session with a browser and a review, undoing it nothing. Making a task of it leaves them unchecked until then, undoing it nothing. Letting it through costs nothing now, and a later fix if something is wrong. I recommend letting it through, since the first two are held by automatic tests; the weak point is that a test does not show what the screen says. Try them in this request, make a task of it, or let it through?
   The steps to check by hand, whose result you write down as a remark:
   1. Open "Pustkowie — głusza" with a program that has a spell rule and watch a fight: the spell should not be used.
   2. Put a wolf hide into the chest and send a mage to "Las — łowisko": the hide should stay in the chest.
   3. Start a loop on one of the new maps and come back after a while: the loot should be in the chest.

   (Checks, 4)
2. The measurement of all maps, run at the end as you asked, shows four older maps that are no longer harder than the map that opens them: "Las — wataha", "Las — wyręb", "Las — wilczy trop" and "Las — wataha II". In the last full measurement before the new combat they were. This change does not touch them, and they stand before the new maps, so the new maps cannot cause it. The end of a project measures and corrects such things. (Findings outside the task's scope, 1) Make a task of it?
3. The measurements of maps on GitHub are slow: the measurement of all maps took 3 hours 11 minutes, and the check of two new maps up to 67 minutes, and a change that adds maps waits for the latter. Other runs beside them were not counted. A task could be "speed up the map measurement on GitHub"; splitting the maps over several runs at once works today without code, but by how much it helps the long check was not measured. (Checks, 3) Make a task of it?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

4. "Las — trzy niedźwiedzie" is passed with the program of "Las — naganka" with nothing changed in it (both win 91 of 100), which by the project's own measure means the map teaches nothing new. This is settled: as your day advisor relayed, you chose to leave the map as it is, and the final measurement of project 6 returns to it.
5. "Las — łowisko" asks for 15 wolf hides instead of 12, because with 12 the leather carrier made almost no difference (93 against 92 of 100); now it is 93 against 14. The skill that enlarges the backpack helps as much as the carrier. Asking for less room was tried and made a much weaker difference.
6. Numbers chosen by measurement, since the new combat made the task's numbers wrong: bears attack more often (chance 0.05 a minute, 30 minutes apart), wolves on "Las — łowisko" too (0.1 and 25 minutes), the wolf of "Pustkowie — głusza" often (0.1 and 12 minutes), and that map is at -22 °C instead of -14, as the rest of its region now is.
7. A new rule: a map may switch off more skills than its whole region does (never fewer), and neither the region nor a journey takes them over. Without it "Pustkowie — głusza" could not forbid the combat spells. The pair of examples added with it: a journey through Pustkowie on which "Iskra" works while the map suppresses it complies; a tile of Pustkowie on a journey suppressing the combat spells because the map does violates it. (Foundation entries)
8. The written order of maps now says that the five new ones stand at the end. Two tests that quote the changed sentences were changed with them. (Foundation entries)

## Cost

About 6 and a half hours from start to this request, of which about 3 hours 16 minutes of agents' work, nearly all of it waiting for tools (measurements). Models: Claude Opus 5.6 for the author and the reviewer (about 42.6 million tokens), Claude Sonnet 5.6 for the orchestrator (about 12.5 million), 52 million of the 55 million read from cache. One review of the whole change with one fix, and one review of a later test. The table of stages is in the record (Course of the cycle, Record).

## How to merge

Merge with a merge commit that keeps the commits, not squash: the link to the record of the work works only then. The measurements of maps are long: the longest, of all maps, took 3 hours 11 minutes (item 3).

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — pięć nowych map maga jest w grze; punkty w „Poprawić czy przepuścić” czekają na Twoją odpowiedź.

## Co zobaczysz

Pięć nowych map maga po „Las — wataha III”: „Las — naganka” (wilki bez przerwy), „Las — trzy niedźwiedzie” (trzeba pokonać trzy niedźwiedzie), „Pustkowie — głusza” (walka bez czarów walki, z wilkiem zamiast lisów), „Las — łowisko” (trzeba wynieść 15 skór wilka) i „Zbocze — zamieć” (mróz bez czaru Otul). Każda ma własny krajobraz, zdania i program wzorcowy.

| Mapa | komputer | telefon |
|---|---|---|
| Las — naganka | ![Las — naganka, komputer](https://github.com/mariusznazar/screenshots/blob/e310b0527d3fe59829603e48bdce53a1135865c9/loop2/nowe-mapy-maga/forestHunt-desktop.png?raw=true) | ![Las — naganka, telefon](https://github.com/mariusznazar/screenshots/blob/e310b0527d3fe59829603e48bdce53a1135865c9/loop2/nowe-mapy-maga/forestHunt-phone.png?raw=true) |
| Las — trzy niedźwiedzie | ![Las — trzy niedźwiedzie, komputer](https://github.com/mariusznazar/screenshots/blob/e310b0527d3fe59829603e48bdce53a1135865c9/loop2/nowe-mapy-maga/forestThreeBears-desktop.png?raw=true) | ![Las — trzy niedźwiedzie, telefon](https://github.com/mariusznazar/screenshots/blob/e310b0527d3fe59829603e48bdce53a1135865c9/loop2/nowe-mapy-maga/forestThreeBears-phone.png?raw=true) |
| Pustkowie — głusza | ![Pustkowie — głusza, komputer](https://github.com/mariusznazar/screenshots/blob/e310b0527d3fe59829603e48bdce53a1135865c9/loop2/nowe-mapy-maga/wastelandHush-desktop.png?raw=true) | ![Pustkowie — głusza, telefon](https://github.com/mariusznazar/screenshots/blob/e310b0527d3fe59829603e48bdce53a1135865c9/loop2/nowe-mapy-maga/wastelandHush-phone.png?raw=true) |
| Las — łowisko | ![Las — łowisko, komputer](https://github.com/mariusznazar/screenshots/blob/e310b0527d3fe59829603e48bdce53a1135865c9/loop2/nowe-mapy-maga/forestHides-desktop.png?raw=true) | ![Las — łowisko, telefon](https://github.com/mariusznazar/screenshots/blob/e310b0527d3fe59829603e48bdce53a1135865c9/loop2/nowe-mapy-maga/forestHides-phone.png?raw=true) |
| Zbocze — zamieć | ![Zbocze — zamieć, komputer](https://github.com/mariusznazar/screenshots/blob/e310b0527d3fe59829603e48bdce53a1135865c9/loop2/nowe-mapy-maga/slopeBlizzard-desktop.png?raw=true) | ![Zbocze — zamieć, telefon](https://github.com/mariusznazar/screenshots/blob/e310b0527d3fe59829603e48bdce53a1135865c9/loop2/nowe-mapy-maga/slopeBlizzard-phone.png?raw=true) |

Ile razy na 100 wygrywa program napisany na mapę, z rzeczami od rzemieślnika i bez nich (informacja, nie próg):

| Mapa | Z rzeczami | Bez nich | Z żarem w mieczu zamiast płomyka (próba) |
|---|---|---|---|
| Las — naganka | 96 | 0 | 100 |
| Las — trzy niedźwiedzie | 91 | 0 | 52 |
| Pustkowie — głusza | 99 | 0 | 99 |
| Las — łowisko (bez samego nosidła) | 93 | 14 | 93 |
| Zbocze — zamieć | 73 | 62 | nie dotyczy |

### Pod spodem

Same dane: wiersze map, krajobrazy z istniejących obrazków, programy wzorcowe i testy. Zapis gry się nie zmienia.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić czy przepuścić

1. Kilku rzeczy nie sprawdzono w działającej grze: walki na „Pustkowie — głusza” z regułą czaru w Twoim programie, wysłania maga na „Las — łowisko” ze skórami wilka w skrzynce, zarabiania w pętli na nowych mapach i przeglądarek innych niż Chrome. Jeśli któraś działa źle, trafisz na to w grze. Sprawdzenie teraz kosztuje jeszcze jedną sesję z przeglądarką i przegląd, cofnięcie nic. Osobne zadanie zostawia to niesprawdzone do czasu jego zrobienia. Przepuszczenie nic teraz nie kosztuje, a później ewentualną poprawkę. Radzę przepuścić, bo dwóch pierwszych pilnują testy automatyczne; słaby punkt: test nie pokazuje, co mówi ekran. Sprawdzić w tej prośbie, zrobić z tego zadanie czy przepuścić?
   Kroki do sprawdzenia ręcznie (wynik zapisz jako uwagę):
   1. Otwórz „Pustkowie — głusza” z programem z regułą czaru i obejrzyj walkę: czar nie powinien paść.
   2. Włóż skórę wilka do skrzynki i wyślij maga na „Las — łowisko”: skóra powinna zostać w skrzynce.
   3. Uruchom pętlę na jednej z nowych map i wróć po chwili: łup powinien być w skrzynce.

   (Checks, 4)
2. Pomiar wszystkich map, zrobiony na końcu na Twoją prośbę, pokazuje cztery starsze mapy, które nie są już trudniejsze od mapy, która je otwiera: „Las — wataha”, „Las — wyręb”, „Las — wilczy trop” i „Las — wataha II”. W ostatnim pełnym pomiarze przed nową walką były. Ta zmiana ich nie dotyka, a stoją przed nowymi mapami, więc nowe mapy nie mogą tego powodować. Takie rzeczy mierzy i poprawia zadanie na końcu projektu. (Findings outside the task's scope, 1) Zrobić z tego zadanie?
3. Pomiary map na GitHubie są wolne: pomiar wszystkich map trwał 3 godziny 11 minut, a sprawdzenie dwóch nowych map do 67 minut, i na to drugie czeka każda zmiana z nową mapą. Innych przebiegów obok nie liczono. Zadanie mogłoby brzmieć „przyspieszyć pomiar map na GitHubie”; podział map na kilka przebiegów naraz działa już dziś bez kodu, ale nie zmierzono, ile to daje przy tym sprawdzeniu. (Checks, 3) Zrobić z tego zadanie?

### Przyjmujesz scalając

Scalenie przyjmuje te punkty; jeśli któryś Ci nie odpowiada, napisz który.

4. „Las — trzy niedźwiedzie” przechodzi się programem z „Las — naganka” bez żadnej zmiany (oba wygrywają 91 na 100), czyli według miary samego projektu mapa nie uczy niczego nowego. Sprawa jest rozstrzygnięta: jak przekazał doradca dnia, wybrałeś, że mapa zostaje bez zmian, a wraca do niej pomiar końcowy projektu 6.
5. „Las — łowisko” prosi o 15 skór wilka zamiast 12, bo przy 12 nosidło prawie nic nie dawało (93 wobec 92 na 100); teraz jest 93 wobec 14. Umiejętność powiększająca plecak pomaga tak samo jak nosidło. Mniejsze ograniczenie miejsca wypróbowano i dawało dużo słabszą różnicę.
6. Liczby dobrane pomiarem, bo po nowej walce liczby z opisu zadania były złe: niedźwiedzie napadają częściej (szansa 0,05 na minutę, przerwa 30 minut), wilki na łowisku też (0,1 i 25 minut), wilk na głuszy często (0,1 i 12 minut), a głusza ma −22 °C zamiast −14, jak reszta jej krainy.
7. Nowa zasada: mapa może wyłączyć więcej umiejętności niż cała jej kraina (nigdy mniej), a kraina ani podróż ich od niej nie przejmują. Bez tego głusza nie mogłaby zabronić czarów walki. Para przykładów dopisana razem z zasadą: podróż przez Pustkowie, na której Iskra działa, choć mapa ją wyłącza, jest zgodna; pole Pustkowia w podróży wyłączające czary walki, bo robi to mapa, ją łamie. (Foundation entries)
8. Zapisana kolejność map mówi teraz, że pięć nowych stoi na końcu. Zmieniono razem z nią dwa testy, które cytują zmienione zdania. (Foundation entries)

## Koszt

Około 6,5 godziny od startu do tej prośby, z czego około 3 godzin 16 minut pracy agentów, prawie w całości czekanie na pomiary. Modele: Claude Opus 5.6 dla autora i przeglądającego (około 42,6 mln tokenów), Claude Sonnet 5.6 dla prowadzącego (około 12,5 mln); 52 z 55 mln tokenów czytane z pamięci podręcznej. Jeden przegląd całości z jedną poprawką i jeden przegląd dopisanego później testu.

## Jak scalić

Scal zwykłym commitem scalającym, bez łączenia commitów w jeden: tylko wtedy działa odnośnik do zapisu pracy. Pomiary map są długie: najdłuższy, wszystkich map, trwał 3 godziny 11 minut (punkt 3).

</details>

## Technical changes

- Five new rows of a mage in `src/browser/sim/data/map-rows-mage.ts` (new file, for the size limit), listed in `maps.ts`; their landscapes in the `landscape-*.ts` files and words in `landscape-words.ts`.
- Five reference programs at the end of `tests/sim/reference-programs.mjs`; tests of the counts, order, lights, frost and lands.
- Follow-ups asked by the day advisor: the den of Las — trzy niedźwiedzie moved from behind the signs (05e22f4bf), 15 hides (fa0839a37), one test that fails for a combat spell Pustkowie — głusza does not suppress (ae693b679).
- Both copies of the balance and scene skills; `guidelines/coding-content-data.md` got the row of the new data file.
- Fix after the review: 47de21a1f, cf4d15adc, e7e1809ac.

## Checks

1. The final gate is the CI run on the request's last head; its result is written here after it ends.
2. Review of the whole change: FAIL with one blocking and four Minor findings, fixed; the review of the fix and of the later test passed. The full gate and `tests/browser/` were not run on this computer.
3. Measurements on GitHub: the measurement of all maps on fa0839a37, run 52933466544, 3 h 11 min: all 50 maps solvable, no rule failure; not harder than the opener: Las — wataha, Las — wyręb, Las — wilczy trop, Las — wataha II. Short checks of the new maps: runs 52915326303 (57 min) and 52915329423 (67 min) on 0140d8718, and 52926565098 (48 min) on fa0839a37: all five solvable and harder than their openers. Later commits change no data of a map.
4. Walk through the running game by the author: maps screen, pages of the five maps, one run of each, the text after solving, phone layout, frost on the ground (at least 3.09:1). Left unchecked: a fight in głusza with a spell rule, sending with hides in the chest, an earning loop on the new maps, other browsers. Screenshots are in `mariusznazar/screenshots`, commit e310b0527d3fe59829603e48bdce53a1135865c9.
5. Form check, private paths check, image check, remarks check and unread material check: the runs are filled in with the record's link.
6. Working copies left: none. Directories of earlier cycles kept by the clean-up: testy-karty-i-python (task/testy-karty-i-python, uncommitted changes) and base (detached, a base copy that goes only with the directory holding it).

## Foundation entries

- D-1340, the cycle's: a game map of a land suppresses every skill its land suppresses and may suppress others of its own, which neither its land nor a journey takes over. Added with a pair of examples for the part no test holds:
  - complies: a journey through Pustkowie on which „Iskra” works, while Pustkowie — głusza suppresses it
  - violates: a tile of Pustkowie on a journey suppressing the combat spells because Pustkowie — głusza does
- D-466, the cycle's: the five new maps stand at the end of the data, each opener followed by the maps it opens.
- D-794, the cycle's: its reason only, now that maps ask for enchanted weapons and the measurement does not say how easy „żar” makes them.
- Tests that hold a sentence of a decision and were changed: `tests/sim/data.test.mjs` (D-466), `tests/sim/land-bounds.test.mjs` (D-1340). No invariant test changed.

## Minor findings

none

## Findings outside the task's scope

1. Four older maps are no longer harder than their openers in the full measurement (Las — wataha, Las — wyręb, Las — wilczy trop, Las — wataha II); they were in the full measurement on 03cca193, before the new combat. The change does not touch them.
2. The older hand list of the combat spells that Martwa strefa suppresses (`maps.ts`, `lands.ts`) has the same weakness that the new test closes for Pustkowie — głusza; the reviewer declined to judge it.

## Course of the cycle

- **Task and sources:** the plan item nowe-mapy-maga of project 3; the task as of 2026-12-29 with its note of 2026-12-30 and the person's words at the start.
- **Process pin:** 05c7b2724b8d246d007518ad38d3e955c977fef8.
- **Spec:** none, no design choice stood open.
- **Route:** one author without a plan.
- **Plan:** none.
- **Choices:** four other choices, in the record's table of questions.
- **Blocking findings left:** none.
- **Record:** linked after the record is committed.
