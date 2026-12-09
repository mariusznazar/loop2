**State: draft** — waiting for the run of CI on the request

## What you will see

- **Screen Mapy.** The card of a map no longer has „Wejdź — wybierz postać” in its heading. The button stands in a bar pinned to the bottom of the screen, and only while no part of the section „Kto idzie” is in the window: on a phone, on a tablet and in a low window of a computer. A click or a tap brings that section's heading to the top and gives it the focus. The bar comes and goes without moving anything on the screen.
- **Dragging a rule or a group of rules.** The line „tu wyląduje” no longer jumps between two places while the cursor stands still, and dropping on the line puts the rule where the line stood. The cause guessed in the task was seen in a browser: the line let the cursor fall through it.
- **Screen Programy.** A button „Kopiuj” stands between „Nowy program” and „Zmień nazwę”. It adds at the end of the list a program with the content of the one picked, named „{name} (2)” or the next free number, and opens it. The two programs are independent.
- **The two errors in the browser's console at opening.** The missing page icon (404) is fixed. The other one (401) stays: it is how the server answers „is anyone signed in?” when nobody is; see item 3. Neither comes from a browser extension.
- **The product's documents** no longer give „the old game is the minimum, departed from only for the better” as a reason anywhere.

The two pictures were taken before the last small corrections.

![The card of a map in a low computer window, the section „Kto idzie” below the window, the bar with the button at the bottom](https://github.com/mariusznazar/screenshots/blob/77a61f6f801a62be5b0851c33d20d66a125d0cdb/loop2/trzy-bledy-ekranow/maps-bar-computer-low-window.png?raw=true)

![The card of a map on a phone, the bar with the button at the bottom](https://github.com/mariusznazar/screenshots/blob/77a61f6f801a62be5b0851c33d20d66a125d0cdb/loop2/trzy-bledy-ekranow/maps-bar-phone.png?raw=true)

### Underneath

The bar listens to the browser's report of whether the section is in the window. Copying uses the naming rule the game already applies to programs pulled from a previous save.

## For you to decide

### Needed from you

none

### Fix or let through

1. The fix of the blinking line was never tried with a real hand on a mouse. It was checked in a real browser by sending the browser's own drag events to whatever lies under each point, because the automation tool stopped reporting the drag while the cursor stood still. If something differs with a real mouse, a player dragging a rule sees it at once. Trying it by an agent in this request costs a session and a round of review, and the tool may fail the same way; undoing it, nothing. Making a task of it leaves the main acceptance criterion unconfirmed until someone does it; undoing it, nothing. Letting it through costs nothing today; if the line still misbehaves, it costs a further correction. I recommend trying it yourself before merging (a few minutes) and then letting it through, since the cause was seen and removed. Its weak point: it rests on your time. Do it in this request, make a task of it, or let it through? The steps of the check by hand, whose result you write down as a remark:
   1. Take the branch of this request, start the game with `npm run local`, open the address it prints and register an account.
   2. On Programy, make two groups with two rules each.
   3. Drag a rule by its handle and hold the cursor still on the border of two rows, then of a row and the end of a group, then of two groups. The line „tu wyląduje” should stand in one place.
   4. Release on the line. The rule should land where the line stood. Repeat with a whole group.

   (Checks, 3)
2. Some things were not looked at in a real browser. After the last corrections nobody saw the heading of a map's card, or what happens to the keyboard focus when the bar disappears while its button holds it. Firefox, Edge, a real phone and a long list of maps were not tried at all. A fault would show as a heading laid out wrongly, a keyboard player losing their place, or a bar that looks wrong in another browser. Checking in this request costs a session and a round of review for what an agent can reach, and cannot reach a real phone; undoing it, nothing. Making a task of it costs a later session; undoing it, nothing. Letting it through accepts the risk; a fault then costs a correction. I recommend letting it through, since the bar was seen in five window sizes and a test holds the focus behaviour. Its weak point: the changed heading of the card was never seen on a screen. Do it in this request, make a task of it, or let it through? The steps of the check by hand:
   1. Start the game as above, open Mapy and pick a map: the name, the tag and the icons stand in one row as before.
   2. Lower the window until „Kto idzie” is out of it: the bar appears.
   3. Press Tab until its button holds the focus, then scroll down with the mouse wheel: the bar goes, and the next Tab continues from „Kto idzie”, not from the top of the page.
   4. If you have them at hand, repeat step 2 on a phone, in Firefox or in Edge: the bar stands at the bottom and covers nothing you cannot scroll to.

   (Checks, 4)
3. When nobody is signed in, whoever opens the browser's console at the start of the game sees one red line, „401 (Unauthorized)”. Players see nothing on the screen. The task asked for the two errors to be fixed, or described if they come from outside the game; this one is neither: it is the game's own and intended. Removing it in this request means changing a recorded rule about how the server answers that question, on the side that takes data from the network, with the server, the browser part and a review of both; undoing it costs another such change. Making a task of it costs the same later. Letting it through keeps the line. I recommend letting it through, since the answer is correct and only the browser paints it red. Its weak point: a real error at opening is easier to overlook next to a line that is always there. Change it in this request, make a task of it, or let it through?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

4. The bar watches the whole section „Kto idzie”, not only its heading. Watching the heading alone would show the bar while you are looking at the characters with the heading scrolled above, and your answer says there is no button when the list is in sight. The other way is a one-line change.
5. How the bar behaves where the task did not say: the plain button stands at its right; the screen Mapy now always ends with an empty strip as tall as the bar, so the bar never covers the last of the screen; the click brings the heading to the top of the window, not just into view; and if the bar disappears while its button has the keyboard focus, the focus goes to that heading.
6. The missing page icon is fixed by naming an empty one, so the browser's tab looks as before. Drawing an icon for the game would be a choice of look that is yours.
7. „Kopiuj” is greyed when no program is picked, and shows no message after it works, as „Nowy program” shows none.
8. In the decision about what the card of a map holds, the cycle added a pair of examples, good and bad, for what only a real browser shows: the bar stands at the bottom on a narrow phone while „Kto idzie” is below, and does not stand in a large window where that section is in sight. Later changes will be compared with them. The list of kinds of window moved from the binding sentence to its reasons, to keep within the length limit. (Foundation entries, 1)
9. Three decisions the task did not list also gave the old game as the minimum, and the cycle removed that reason from them: the catalog of maps, the screen Wiedza and the chronicle. What each takes from the old game is unchanged. In two listed decisions, a rejected option now names what it costs the player instead of „it departs from the old game”. Comparisons with the old game that give a cost of their own and state no rule were left. (Foundation entries, 9 to 11)
10. Tests that hold sentences of decisions changed: the test of the old button was replaced by tests of the bar; the test of the first tutorial hint now presses the bar's button; the tests of the list of programs expect „Kopiuj”; and the quoted sentences in several tests follow the new wording. No test that guards a rule the product must always keep changed. (Foundation entries, tests)

## Cost

About 1 h 10 min of working time, most of it by the model Opus 5.5 (about 157 million tokens, almost all read from a cache) with Sonnet 5.5 coordinating (about 8 million); the figures were taken before this description was written. One round of fixes after the review of the whole change, and one further review of the last step. The table of stages is in the record: link added after the record is committed.

## How to merge

Merge with a merge commit, not squash or rebase, since the link to the record survives only then.

The foundation of the product has waited for a review through 88 merges since the tag of the last one. The backlog already holds the line „Przegląd fundamentu loop2 (skill `the-way-review-foundation`)”; the review is the skill `the-way-review-foundation`, started in a session in this repository. Nothing in this request waits for it.

<details>
<summary>Po polsku</summary>

**Stan: wersja robocza** — czeka na przebieg CI na tej prośbie

## Co zobaczysz

- **Ekran Mapy.** Karta mapy nie ma już w nagłówku przycisku „Wejdź — wybierz postać”. Przycisk stoi w pasku przypiętym do dołu ekranu i tylko wtedy, gdy żadnej części sekcji „Kto idzie” nie ma w oknie: na telefonie, tablecie i w niskim oknie komputera. Kliknięcie albo dotknięcie przewija nagłówek tej sekcji na górę i daje mu fokus. Pasek pojawia się i znika, nie przesuwając niczego na ekranie.
- **Przeciąganie reguły albo grupy reguł.** Linia „tu wyląduje” nie skacze już między dwoma miejscami przy nieruchomym kursorze, a upuszczenie na linię kładzie regułę tam, gdzie linia stała. Domyślana w zadaniu przyczyna potwierdziła się w przeglądarce: linia przepuszczała kursor przez siebie.
- **Ekran Programy.** Przycisk „Kopiuj” stoi między „Nowy program” a „Zmień nazwę”. Dopisuje na koniec listy program z treścią wybranego, o nazwie „{nazwa} (2)” albo z następnym wolnym numerem, i go otwiera. Oba programy są od siebie niezależne.
- **Dwa błędy w konsoli przeglądarki przy otwarciu.** Brakująca ikona strony (404) jest naprawiona. Drugi (401) zostaje: tak serwer odpowiada na pytanie „czy ktoś jest zalogowany?”, gdy nikt nie jest; zob. punkt 3. Żaden nie pochodzi z rozszerzenia przeglądarki.
- **Dokumenty produktu** nie podają już nigdzie jako powodu zasady „stara gra jest minimum, od którego odchodzi się tylko na lepsze”.

Oba zrzuty ekranu (wyżej) powstały przed ostatnimi drobnymi poprawkami.

### Pod spodem

Pasek słucha meldunku przeglądarki, czy sekcja jest w oknie. Kopiowanie korzysta z reguły nazw, którą gra stosuje już do programów wciąganych z poprzedniego zapisu.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić czy przepuścić

1. Poprawki migającej linii nikt nie próbował prawdziwą myszą w ręku. Sprawdzono ją w prawdziwej przeglądarce, wysyłając jej własne zdarzenia przeciągania do tego, co leży pod każdym punktem, bo narzędzie do automatyzacji przestawało zgłaszać przeciąganie przy nieruchomym kursorze. Jeśli z prawdziwą myszą jest inaczej, gracz przeciągający regułę zobaczy to od razu. Próba przez agenta w tej prośbie kosztuje sesję i rundę przeglądu, a narzędzie może zawieść tak samo; cofnięcie nic nie kosztuje. Osobne zadanie zostawia główne kryterium akceptacji niepotwierdzone, dopóki ktoś go nie wykona; cofnięcie nic nie kosztuje. Przepuszczenie nic dziś nie kosztuje; jeśli linia dalej źle działa, kosztuje kolejną poprawkę. Rekomenduję spróbować samemu przed scaleniem (kilka minut) i przepuścić, bo przyczynę zaobserwowano i usunięto. Słaby punkt: opiera się to na Twoim czasie. Zrobić w tej prośbie, założyć zadanie czy przepuścić? Kroki sprawdzenia ręcznego, którego wynik zapisujesz jako uwagę:
   1. Weź gałąź tej prośby, uruchom grę poleceniem `npm run local`, otwórz wypisany adres i załóż konto.
   2. Na ekranie Programy zrób dwie grupy po dwie reguły.
   3. Przeciągnij regułę za uchwyt i przytrzymaj kursor nieruchomo na granicy dwóch wierszy, potem wiersza i końca grupy, potem dwóch grup. Linia „tu wyląduje” powinna stać w jednym miejscu.
   4. Puść na linii. Reguła powinna wylądować tam, gdzie stała linia. Powtórz z całą grupą.
2. Kilku rzeczy nie oglądano w prawdziwej przeglądarce. Po ostatnich poprawkach nikt nie widział nagłówka karty mapy ani tego, co dzieje się z fokusem klawiatury, gdy pasek znika, a jego przycisk ma fokus. Firefoksa, Edge, prawdziwego telefonu i długiej listy map nie próbowano wcale. Błąd wyglądałby tak: źle ułożony nagłówek, gracz z klawiaturą gubiący miejsce albo pasek źle wyglądający w innej przeglądarce. Sprawdzenie w tej prośbie kosztuje sesję i rundę przeglądu za to, do czego agent sięga, a do prawdziwego telefonu nie sięga; cofnięcie nic nie kosztuje. Osobne zadanie kosztuje późniejszą sesję; cofnięcie nic nie kosztuje. Przepuszczenie przyjmuje ryzyko; błąd kosztuje wtedy poprawkę. Rekomenduję przepuścić, bo pasek widziano w pięciu rozmiarach okna, a zachowanie fokusu trzyma test. Słaby punkt: zmienionego nagłówka karty nikt nie widział na ekranie. Zrobić w tej prośbie, założyć zadanie czy przepuścić? Kroki sprawdzenia ręcznego:
   1. Uruchom grę jak wyżej, otwórz Mapy i wybierz mapę: nazwa, znacznik i ikony stoją w jednym wierszu jak dotąd.
   2. Zmniejszaj wysokość okna, aż „Kto idzie” z niego wyjdzie: pojawia się pasek.
   3. Naciskaj Tab, aż przycisk paska dostanie fokus, potem przewiń kółkiem w dół: pasek znika, a następny Tab idzie od „Kto idzie”, nie od góry strony.
   4. Jeśli masz pod ręką, powtórz krok 2 na telefonie, w Firefoksie albo w Edge: pasek stoi na dole i nie zakrywa niczego, do czego nie da się przewinąć.
3. Gdy nikt nie jest zalogowany, osoba, która otworzy konsolę przeglądarki na starcie gry, widzi jedną czerwoną linię „401 (Unauthorized)”. Gracz na ekranie nic nie widzi. Zadanie chciało naprawy obu błędów albo opisu, jeśli pochodzą spoza gry; ten nie jest ani jednym, ani drugim: jest własny gry i zamierzony. Usunięcie go w tej prośbie to zmiana zapisanej reguły o tym, jak serwer odpowiada na to pytanie, po stronie przyjmującej dane z sieci, z serwerem, częścią przeglądarkową i przeglądem obu; cofnięcie kosztuje drugą taką zmianę. Osobne zadanie kosztuje to samo później. Przepuszczenie zostawia linię. Rekomenduję przepuścić, bo odpowiedź jest poprawna, a na czerwono maluje ją tylko przeglądarka. Słaby punkt: prawdziwy błąd przy otwarciu łatwiej przeoczyć obok linii, która jest zawsze. Zmienić w tej prośbie, założyć zadanie czy przepuścić?

### Akceptujesz scalając

Scalenie przyjmuje te punkty; jeśli któryś Ci nie odpowiada, napisz który.

4. Pasek patrzy na całą sekcję „Kto idzie”, nie tylko na jej nagłówek. Patrzenie na sam nagłówek pokazywałoby pasek, gdy oglądasz postacie z nagłówkiem przewiniętym w górę, a Twoja odpowiedź mówi, że przy widocznej liście przycisku nie ma. Druga droga to zmiana jednej linii.
5. Zachowanie paska tam, gdzie zadanie nie mówiło: zwykły przycisk stoi po jego prawej stronie; ekran Mapy kończy się teraz zawsze pustym pasem wysokości paska, żeby pasek nie zakrywał końca ekranu; kliknięcie przewija nagłówek na samą górę okna, a nie tylko w pole widzenia; a gdy pasek znika, kiedy jego przycisk ma fokus klawiatury, fokus przechodzi na ten nagłówek.
6. Brak ikony strony naprawia wskazanie pustej ikony, więc karta przeglądarki wygląda jak dotąd. Narysowanie ikony gry byłoby decyzją o wyglądzie, która należy do Ciebie.
7. „Kopiuj” jest wyszarzone, gdy nie wybrano programu, i po zadziałaniu nie pokazuje komunikatu, tak jak „Nowy program”.
8. W decyzji o tym, co zawiera karta mapy, cykl dopisał parę przykładów, dobry i zły, na to, co pokazuje tylko prawdziwa przeglądarka: na wąskim telefonie pasek stoi na dole, gdy „Kto idzie” jest niżej, a w dużym oknie z widoczną sekcją go nie ma. Z nimi będą porównywane późniejsze zmiany. Lista rodzajów okien przeszła ze zdania wiążącego do uzasadnienia, żeby zmieścić się w limicie długości.
9. Trzy decyzje spoza listy w zadaniu też podawały starą grę jako minimum i cykl usunął z nich ten powód: o katalogu map, o ekranie Wiedza i o kronice. To, co każda bierze ze starej gry, zostaje. W dwóch decyzjach z listy odrzucony wariant mówi teraz, co kosztuje gracza, zamiast „odchodzi od starej gry”. Porównania ze starą grą, które podają własny koszt i nie stawiają zasady, zostały.
10. Zmieniły się testy pilnujące zdań z decyzji: test starego przycisku zastąpiły testy paska; test pierwszej podpowiedzi naciska teraz przycisk paska; testy listy programów oczekują „Kopiuj”; a cytaty zdań w kilku testach idą za nowym brzmieniem. Żaden test pilnujący reguły, którą produkt ma zawsze zachować, się nie zmienił.

## Koszt

Około 1 godz. 10 min czasu pracy, głównie modelu Opus 5.5 (około 157 mln tokenów, prawie w całości czytanych z pamięci podręcznej), przy koordynacji Sonnet 5.5 (około 8 mln); liczby zebrano przed napisaniem tego opisu. Jedna runda poprawek po przeglądzie całości i jeden dodatkowy przegląd ostatniego kroku. Tabela etapów jest w dzienniku cyklu (odnośnik po angielsku wyżej).

## Jak scalić

Scal zwykłym commitem scalającym, nie „squash” ani „rebase”, bo tylko wtedy przetrwa odnośnik do dziennika cyklu.

Fundament produktu czeka na przegląd od 88 scaleń od znacznika ostatniego przeglądu. W backlogu stoi już linia „Przegląd fundamentu loop2 (skill `the-way-review-foundation`)”; przegląd to ten skill uruchomiony w sesji w tym repozytorium. Nic w tej prośbie na niego nie czeka.

</details>

## Technical changes

- The drop line takes the drag where it lies under the pointer, so it no longer blinks and a drop on it lands: `a6f3e2d3` (`src/browser/view/rule-drag.ts`, `rule-list.tsx`, `program-panel.css`).
- „Kopiuj”: `307966d2` (`copyProgram` in `src/browser/sim/programs.ts`, `program-list.tsx`, `programs-entry.ts`).
- The bar: `a6b8776a`, `c9753915` (new `src/browser/view/maps-choose-bar.tsx`, `maps-screen.tsx`, `map-card.tsx`, `maps-screen.css`), the second also naming the empty page icon in `src/browser/index.html`.
- Decisions, styleguide and test quotations: `93310ec2`.
- Fix of the review's findings, one blocking and seven Minor: `8017fefe` (focus handover, the table of saved acts, the separation test, the leftover wrapper) and `0ce8230e` (decisions).
- Return step: `47a62463` (test of the page icon) and `83898ff8` (the checks named in the card's decision; the skill of playing the game no longer calls a favicon 404 ordinary).

## Checks

1. The final gate is the CI run on the request's last head; its result is added here after the run. The full `npm test` was not run on this computer.
2. No gate ran on the base: the list of checks failing before the change was taken from the CI run of https://github.com/mariusznazar/loop2/pull/203 on `5331a53d`, whose tree is the base's; it passed, so the list is empty.
3. Own-work check of the drop line: with the pointer still at a border it read two alternating places before the fix and one after (Chromium, drag events dispatched at the element under each point). A drop by a real mouse drag was not performed.
4. Not checked in a real browser: the card heading without its wrapper and the focus handover of the bar after the fix; Firefox, Edge, a real phone; the bar under a long catalog of maps.
5. Own-work check of the bar: in Chromium at 1280×330, 360×740, 740×360 and 768×1024 px the content stood where it was as the bar came and went.
6. Focused checks of the author and reviewers (Node test files, Python invariant tests, ESLint, Prettier, StrykerJS on `copyProgram` with 9 mutants killed and 1 survivor on the text of an internal error, `foundation_check.py` with 0 errors, `check_instructions.py` with 0 errors) all exited 0. No check failed and passed again.
7. No long check. No working copy left. No directory of an earlier task kept.
8. Checks of this description and of the record's copy: added after the record is committed.

## Foundation entries

1. The card of a map: no button in the heading; „Wejdź — wybierz postać” in a bar pinned at the bottom only while no part of „Kto idzie” is in the window (D-327; row 1, row 4; the cycle's, for the pair of examples). The pair, word for word, complies: „at a page area 360 px wide with the card of Las scrolled to its top, „Wejdź — wybierz postać” in a bar at the bottom of the window, and a tap on it bringing „Kto idzie” to the top of the window; in a window of 1280 × 720 px with a part of „Kto idzie” in sight, no bar”; violates: „at a page area 360 px wide a bar standing over a character of „Kto idzie” in the window, or no bar with the card of Las scrolled to its top and „Kto idzie” below the window”.
2. The list of programs offers „Kopiuj” (D-167; row 2).
3. A program „Kopiuj” makes takes the name with „(n)” (D-169; row 3).
4. It starts at content revision 0 (D-442; row 5).
5. Where the player reads what an action costs: no rule of the old game as a minimum (D-363; row 4).
6. The layout of the screen of a map run: the same; a rejected option names its cost to the player (D-311; row 4).
7. The end-of-run window: the same (D-368; row 4).
8. What a manual map run keeps for that window: the same (D-369; row 4).
9. The catalog of maps takes the old game's as its model, not its floor (D-325; the cycle's).
10. The screen Wiedza: a rejected option no longer calls the old screens the minimum (D-416; the cycle's).
11. The chronicle takes the old game's as its model, not its floor (D-338; the cycle's).

Tests holding decision sentences by a `decision:` line that the change adds, drops or alters: `tests/view/maps-screen.test.mjs` (D-327), `tests/view/hints-maps-screen.test.mjs`, `tests/sim/program-list.test.mjs` and `tests/view/program-list.test.mjs` (D-165, D-167, D-169, D-386, D-442), `tests/view/account-screen.test.mjs`, `tests/view/rule-editor.test.mjs` (D-288), `tests/view/previous-save.test.mjs`, `tests/view/program-panel.test.mjs`, `tests/sim/content-revision.test.mjs`, `tests/sim/judging-record.test.mjs` (quotations). No invariant test, surface or *Violated* mark changed. The styleguide's rule of the screen Mapy describes the bar.

## Minor findings

From the review of the return step; not fixed at that stage.

1. A test of the page icon checks how the fix was made rather than what it must achieve, so a correct later change of the icon would fail it. Reviewer: „The test asserts exactly one `<link rel="… icon …">` and that its address starts with `data:`. A correct later change that keeps the requirement … fails the test.” (`tests/view/page-icon.test.mjs:20-26`)
2. The list of checks under the card's decision names a behaviour its binding sentences do not state; nothing breaks. Reviewer: „"the focus going to that heading where the bar leaves while it holds the focus". The binding sentences of D-327 … say nothing of the focus when the bar leaves.” (`foundations/decisions.md:11144`)
3. A sentence of the skill for playing the game describes the change instead of the rule as it stands; wording only. Reviewer: „"No longer" describes the way from the earlier state.” (`.claude/skills/loop2-play/SKILL.md:283-284` and its twin in `.agents/`)

## Findings outside the task's scope

none

## Course of the cycle

- **Task and sources:** three screen errors from a pass through the game, the removal of the old-game-as-minimum rule and two console errors; an independent task, the task's note in the author's backlog, accepted 2026-12-08. https://github.com/mariusznazar/loop2/pull/56 introduced the drop line.
- **Process pin:** `1c4e3df4`, not moved.
- **Spec:** none; the task left no open design choice.
- **Route:** one author without a plan, on the strongest class; the five items fit one agent.
- **Plan:** none
- **Choices:** 6 rows in the questions table of the record.
- **Blocking findings left:** none. One blocking finding was fixed in the one round: a further decision still gave the old game as the minimum.
- **Record:** added after the record is committed.
