**State: ready** — items 1 and 2 below wait for your answer; everything under "You accept by merging" waits for nothing.

## What you will see

Every screen of the game now stands in one warm look instead of the grey one: a dark brown ground with an amber accent, larger text (body text 15 px, section headings 18 px, screen titles 24 px), and the same set of controls everywhere. This is the first of the seven tasks that change the interface, so it gives the screens their common look in their present layout; the new layouts come with the next tasks.

- **Buttons have three levels.** The one main action of a screen or of a part with its own task is filled with amber with dark text („Wybierz mapę →”, „Pauza”, „Wejdź”, „Zapisz w programie”, the button that sends a form). An action that works inside one section has an amber frame and amber text with no fill („Kup”, „+ reguła”, „Oceń na 12 ziarnach”, „Puść w pętlę”). Everything else is a plain button. A disabled button of either amber level goes grey like every disabled button.
- **Tabs** are marked by an amber line under the chosen one and may carry a counter; a bar whose tabs do not fit scrolls sideways with a fade and a chevron at the edge, and stays at the top of the window while the page scrolls.
- **One folding control.** Every tree, rule group, section and list that folds now has the same square button with a thick chevron at the start of its row, which turns when the row is open; the whole row reacts to the pointer and to a tap, and the keyboard stops at the square only. The old small „▸” and „▾” are gone, and the credits at the bottom of Siedziba and on the login card fold the same way.
- **A switch for settings.** „Opisy” in the window of a rule is now a switch whose track fills with amber while it is on.
- **Cards with headings.** Every section of every screen is a card with a heading in the section size and a short amber bar at its left; headings of groups inside a section are plain strong text without a bar.
- **Frames of blocks over the screen** (a hint of the tutorial, the window of a rule or of a group, the open menu „Konto”, the end-of-run window) are amber on a dark panel; the fuchsia hint frame is gone. Only the end-of-run window casts a shadow.
- **Sizes.** Buttons and fields are 40 px high on a computer (small ones 32 px in the program column and in the editing of a rule), 48 px on a phone; „Wybierz mapę →” is a larger 52 px button. The pace buttons, filters, switches and signs („↑”, „↓”, „✕”) have the sizes of the mockups.
- **The page of all states** (a developer's page) shows every new control in every state and every colour role, and the style guide and the guidelines describe the new look.

Pictures taken while the work went on; later parts of the work changed neighbouring places on the same screens, and the walk of the last part checked every screen again.

![The login card with its tabs and the folded credits](https://github.com/mariusznazar/screenshots/blob/bdf1e955f53b905b16427e702e8a7633f4c69fc8/loop2/wyglad-wspolny/slice6-login-card-tabs.png?raw=true)

![Postać on a computer: the large main button and the amber action „Kup”](https://github.com/mariusznazar/screenshots/blob/1474419cb0600dd55117163321777d4f89cb315d/loop2/wyglad-wspolny/s20-computer-1280.png?raw=true)

![Postać on a phone](https://github.com/mariusznazar/screenshots/blob/1474419cb0600dd55117163321777d4f89cb315d/loop2/wyglad-wspolny/s20-phone-360.png?raw=true)

![Mapy on a computer: cards with section headings, the folded solved maps](https://github.com/mariusznazar/screenshots/blob/0f054db55f92e86eda110b6e1ec935f30387ddca/loop2/wyglad-wspolny/slice9-mapy-desktop.png?raw=true)

![The screen of a map run as cards, with the main „Pauza”](https://github.com/mariusznazar/screenshots/blob/2893331eaa29734494bd268c3dc763a4fba08c23/loop2/wyglad-wspolny/s22-run-computer-1280.png?raw=true)

![The end-of-run window with its amber frame and shadow](https://github.com/mariusznazar/screenshots/blob/1fcc72ca09be849419587c650fd1dc41c6b703a1/loop2/wyglad-wspolny/slice10-end-window.png?raw=true)

![The program editor: rule groups with their folding squares](https://github.com/mariusznazar/screenshots/blob/6f9eda1887fa0143b30c19617d574ccccb7dd112/loop2/wyglad-wspolny/slice11-program-computer.png?raw=true)

![The page of all states: the folding control and the switch in every state](https://github.com/mariusznazar/screenshots/blob/d3649c4a2469f632994b1c7d3691ef7d2db5154f/loop2/wyglad-wspolny/slice5-kitchen-sink-collapser-switch.png?raw=true)

Siedziba and Wiedza were looked at in the running game in both layouts and were not photographed during the work, so they are not shown here.

### Underneath

The colours and sizes come from one file of design values with the source of every value, the buttons, the folding control, the switch and the bar of tabs are shared controls that every screen builds on, and the foundation, the style guide and the guidelines were brought to the new look.

## For you to decide

### Needed from you

none

### Fix or let through

1. Some places were not seen in a browser: Firefox and Edge at all (only Chrome's engine was used, as the rules ask), the form for a new password after a reset link and the card that replaces the login card after a fault in the game (both need conditions the test start cannot make), a map with solved maps in the count of a region, the page of all states on a phone, the window of a group with several rows on a phone, and the choice of a piece of gear with a full chest. If one of them is wrong, a player finds it on first use, mostly as a misplaced margin or a button of the wrong look, not as a break. Checking them in this request costs a session with a browser of each kind and a round of correction with its review; undoing it costs nothing. Making a task of them leaves them unseen until someone opens them; undoing it costs nothing. Letting it through accepts that risk; undoing it costs a correction after a player meets it. I recommend letting it through, since every screen and state the game can show in a normal session was walked in both layouts. Its weak point: Firefox draws focus rings and scroll behaviour differently, so a fault there would reach players on that browser first. Check them in this request, make a task of them, or let it through? The steps of the check by hand, whose result you write down as a remark:
   1. Start the game with `npm run local` and open the address it prints in Firefox, then in Edge.
   2. Make an account, then open Siedziba, Postać, Mapy, Programy and Wiedza and compare them with the pictures above.
   3. On Programy open a rule and a rule group, fold and unfold a group, and switch „Opisy”; on the login card press the tabs.

   (Checks, 5)

2. Four faults a player may notice remain; none comes from this change except where noted, and none was mended here. (a) On a computer, the outer tiles of the gear on Postać reach about 8 px into the padding of their card, inside its frame; the task leaves the size of such tiles to later tasks, and this change made the text and the card padding larger. (b) After opening a screen by its address, a light frame stands round the whole screen: it is the focus ring of the screen itself, it was there before and was as light before; removing it needs a decision about how the game moves keyboard focus. (c) On a phone, the first hint of the tutorial lies over the heading „Kto idzie” on Mapy by about 21 px and covers the whole scene on the screen of a map run until it is closed; both stood before. (d) On a computer the „✕” of a hint, of the end-of-run window and of other blocks is about 12 px wide, since the task gives it no frame and no side padding. Mending them here costs a correction with its review for each and, for (b), a decision of yours; undoing it costs a revert of one commit. Making a task of them costs a later task; undoing it, nothing. Letting it through leaves them, and a player who uses the keyboard or a phone meets (b) and (c) first. I recommend making a task of (a), (b) and (c) and letting (d) through, since (a) belongs to the tasks that rebuild the screens, (b) to a decision about focus, (c) to the tutorial task, and (d) follows the task's words. Its weak point: a task is not a fix, so the faults stay until it is done. Fix them in this request, make a task of them, or let them through? (Findings outside the task's scope, 1 to 4)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

3. „Załóż” of the open „+ postać” tile and „Zapisz” of each name field of a program (rename, „Zmień nazwę”, „Zapisz jako nowy program”) are drawn as the main button. The task says that the button sending a form of a game screen is a main button, but no game screen has a form in the technical sense, so the cycle read the groups of a field and a sending button as the forms; „Zapisz” of the question „Zapisać, odrzucić, wrócić?” stays plain, since it is a question and no form. The other way, leaving them plain, would leave the task's words with nothing to apply to; undoing the choice costs one property on four buttons.
4. Some places the task does not name became cards or stayed as they were: the areas of the screen of a map run and the list and the panel on Programy are cards with the narrower spacing of the program column; the list of accounts is one card with its title (24 px, no bar) above it; the waiting screens („Sprawdzanie logowania…”) are not cards, since a card would flash at every reload of a signed-in player. The other way for the waiting screens was a card round the text; for the list of accounts, a title inside the card with a bar. Undoing any of these costs a class on one element.
5. The look of the main button under the pointer and while pressed was chosen by the cycle, as the task asks: the text is underlined and the fill stays under the pointer, and while pressed an inner frame in the dark text colour is drawn inside the fill; no new colour was added. An unchosen tab and an item of the menu bar that does not mark the place stand in the colour of explanations, not the grey of captions. The other ways were a lighter fill under the pointer, which makes the dark text hard to read, and the old caption grey. Undoing costs one style rule.
6. In the program editor every button that carries a word is the small one (32 px high, 13 px text), including „Usuń” of a rule, „Dodaj przedmiot” of the trip plan and the value buttons of the fields in the window of a rule; „Wznów” of the band of a discovery and the three answers of the question „Zapisać, odrzucić, wrócić?” take the narrower side padding at the normal height, since the task names neither. The other way was the normal 40 px button everywhere, which leaves two heights in one column. Undoing costs one property per button.
7. Headings that the task's list does not name were sorted: the name of a map on its card and the heading of a form on the login card are screen titles (24 px, no bar); „Zabierz”, „Wynieś”, the headings of the tiers on Postać, the names of the groups in the choice of an action and „od poziomu {n}” in Wiedza are headings of groups (plain strong text, no bar); „Plan wyprawy” has a heading and a bar but no card of its own, since it lies inside the program's card. The other way was a heading with a bar for each, which would put the amber bar on headings that are not sections. Undoing costs a class per heading.
8. The new words of the foundation: the rule about the colours of neutral parts (the longest one) had to be shortened from 711 to 599 words to stay within the limit of a decision, so its words are not those you approved; the meaning was compared with the approved text by the cycle and by a reviewer, who found two sentences that lost meaning and had them restored. The other way was to split the rule into two, which the cycle did not take, since two other decisions point to it. Undoing it costs a later edit of that one decision.
9. The cycle corrected older entries of the foundation that the new look made untrue, apart from those it was asked to write: the unfolding of a tree in Wiedza and of a rule group, the picture band over Siedziba, the list of what the shared stylesheet holds (split into two paragraphs for the word limit), the filter buttons of the chronicle (rounded pills on a computer, buttons of the touch height on a phone), and the tests that hold each sentence of the new entries are now named in them. The other way was to leave them to a later review of the foundation, which would leave entries that contradict the game.
10. Two tests that hold sentences of the foundation changed in plain words: the test of the pairs of colours was changed to the new pairs (amber and its dark text on the amber, the knob of a switch that is off against its track, no hint and no window frame colours), and the test of the credits now reads the folded row with its list kept hidden in place of the opened element. The foundation check lists nothing else.

## Cost

About 6 hours 12 minutes of work by the agents and about 643 million tokens in all (about 572 million on the middle model, 56 million on the strongest and 15 million on the smallest, which was dropped for the slices after it returned one as too large). The work ran as 25 slices after a plan, a step that wrote the foundation entries, a review of the whole change that failed once on one stale test and passed after its fix, and a return step whose review failed once on one decision and passed after its fix. The table of the stages stands in the record linked under "Course of the cycle". A copy of one agent's check stayed in the ignored working directory of the task; nothing waits for it, and it is removed by hand or goes when the task's directory goes.

## How to merge

Merge with a merge commit, not a squash or a rebase, since the link to the record of the cycle survives only when the commits stay. The foundation has waited for a review through 97 merges since the review marked 2026-11-13; the review is the skill `the-way-review-foundation`, started in a session in this repository, and your list already holds the line „Przegląd fundamentu loop2 (`the-way-review-foundation`)”; nothing in this request waits for it.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — pozycje 1 i 2 poniżej czekają na twoją odpowiedź; wszystko w części „Przyjmujesz przez scalenie” na nic nie czeka.

## Co zobaczysz

Każdy ekran gry stoi teraz w jednym ciepłym wyglądzie zamiast szarego: ciemnobrązowe tło z bursztynowym akcentem, większy tekst (treść 15 px, nagłówki sekcji 18 px, tytuły ekranów 24 px) i te same kontrolki wszędzie. To pierwsze z siedmiu zadań zmieniających interfejs, więc daje ekranom wspólny wygląd w dzisiejszym układzie; nowe układy przyjdą z kolejnymi zadaniami.

- **Przyciski mają trzy poziomy.** Jedna główna akcja ekranu albo części z własnym zadaniem jest wypełniona bursztynem z ciemnym tekstem („Wybierz mapę →”, „Pauza”, „Wejdź”, „Zapisz w programie”, przycisk wysyłający formularz). Akcja w obrębie jednej sekcji ma bursztynową ramkę i bursztynowy tekst bez wypełnienia („Kup”, „+ reguła”, „Oceń na 12 ziarnach”, „Puść w pętlę”). Reszta to zwykłe przyciski. Wyłączony przycisk któregokolwiek poziomu bursztynowego robi się szary jak każdy wyłączony.
- **Zakładki** zaznacza bursztynowa linia pod wybraną i mogą mieć licznik; pasek, w którym zakładki się nie mieszczą, przewija się w bok ze zanikiem i szewronem przy krawędzi i zostaje u góry okna, gdy strona się przewija.
- **Jedna kontrolka zwijania.** Każde drzewo, każda grupa reguł, sekcja i lista, które się zwijają, mają teraz ten sam kwadratowy przycisk z grubym szewronem na początku wiersza, który obraca się, gdy wiersz jest otwarty; cały wiersz reaguje na kursor i dotyk, a klawiatura zatrzymuje się tylko na kwadracie. Dawnych małych „▸” i „▾” już nie ma, a autorzy grafiki na dole Siedziby i na karcie logowania zwijają się tak samo.
- **Przełącznik ustawień.** „Opisy” w oknie reguły jest teraz przełącznikiem, którego tor wypełnia się bursztynem, gdy ustawienie jest włączone.
- **Karty z nagłówkami.** Każda sekcja każdego ekranu to karta z nagłówkiem w rozmiarze sekcji i krótką bursztynową belką z lewej; nagłówki grup wewnątrz sekcji to zwykły mocny tekst bez belki.
- **Ramki bloków nad ekranem** (podpowiedź samouczka, okno reguły albo grupy, rozwinięte menu „Konto”, okno końca wyprawy) są bursztynowe na ciemnym panelu; fuksjowej ramki podpowiedzi już nie ma. Cień rzuca tylko okno końca wyprawy.
- **Rozmiary.** Przyciski i pola mają 40 px wysokości na komputerze (małe 32 px w kolumnie programu i w edycji reguły), 48 px na telefonie; „Wybierz mapę →” to większy przycisk 52 px. Przyciski tempa, filtry, przełączniki i znaki („↑”, „↓”, „✕”) mają rozmiary z makiet.
- **Strona wszystkich stanów** (strona dla twórcy) pokazuje każdą nową kontrolkę w każdym stanie i każdą rolę koloru, a wytyczne stylu i inne wytyczne opisują nowy wygląd.

Obrazy z toku prac; późniejsze części zmieniły sąsiednie miejsca tych samych ekranów, a przejście z ostatniej części sprawdziło każdy ekran jeszcze raz. Siedziba i Wiedza były oglądane w działającej grze w obu układach, ale nie fotografowane w trakcie prac, więc ich tu nie ma.

### Pod spodem

Kolory i rozmiary biorą się z jednego pliku wartości wyglądu ze źródłem każdej wartości, przyciski, kontrolka zwijania, przełącznik i pasek zakładek to wspólne kontrolki, na których budują wszystkie ekrany, a fundament, wytyczne stylu i pozostałe wytyczne dostosowano do nowego wyglądu.

## Do rozstrzygnięcia

### Potrzebne od ciebie

none

### Napraw albo przepuść

1. Kilku miejsc nie widziano w przeglądarce: Firefoksa i Edge'a w ogóle (użyto tylko silnika Chrome, jak każą zasady), formularza nowego hasła po odnośniku z resetu i karty, która zastępuje kartę logowania po usterce w grze (oba wymagają warunków, których start testowy nie robi), mapy z rozwiązanymi mapami w liczniku regionu, strony wszystkich stanów na telefonie, okna grupy z kilkoma wierszami na telefonie i wyboru elementu wyposażenia przy pełnej skrzynce. Jeśli któreś jest złe, gracz trafi na to przy pierwszym użyciu, najczęściej jako źle ustawiony margines albo przycisk w złym wyglądzie, nie jako awarię. Sprawdzenie ich w tym PR-ze kosztuje sesję z każdą przeglądarką i rundę poprawki z przeglądem; cofnięcie nic. Zrobienie z nich zadania zostawia je niewidziane, aż ktoś je otworzy; cofnięcie nic. Przepuszczenie przyjmuje to ryzyko; cofnięcie kosztuje poprawkę po tym, jak trafi na to gracz. Polecam przepuścić, bo każdy ekran i stan, który gra pokazuje w zwykłej sesji, przeszedł w obu układach. Słaby punkt: Firefox inaczej rysuje obwódki fokusu i przewijanie, więc błąd tam dotarłby najpierw do graczy tej przeglądarki. Sprawdzić w tym PR-ze, zrobić z tego zadanie, czy przepuścić? Kroki sprawdzenia ręcznego, którego wynik zapiszesz jako uwagę:
   1. Uruchom grę poleceniem `npm run local` i otwórz adres, który wypisze, w Firefoksie, a potem w Edge'u.
   2. Załóż konto, potem otwórz Siedzibę, Postać, Mapy, Programy i Wiedzę i porównaj z obrazami powyżej.
   3. Na Programach otwórz regułę i grupę reguł, zwiń i rozwiń grupę i przełącz „Opisy”; na karcie logowania naciśnij zakładki.

   (Checks, 5)

2. Zostały cztery usterki, które gracz może zauważyć; żadna nie pochodzi z tej zmiany, poza zaznaczonymi, i żadnej tu nie naprawiono. (a) Na komputerze skrajne kafelki wyposażenia na Postaci wchodzą na około 8 px w odstęp swojej karty, wewnątrz jej ramki; zadanie zostawia rozmiar takich kafelków późniejszym zadaniom, a ta zmiana powiększyła tekst i odstęp karty. (b) Po otwarciu ekranu przez adres jasna ramka stoi wokół całego ekranu: to obwódka fokusu samego ekranu, była tam wcześniej i była wtedy tak samo jasna; usunięcie jej wymaga decyzji o tym, jak gra przenosi fokus klawiatury. (c) Na telefonie pierwsza podpowiedź samouczka leży nad nagłówkiem „Kto idzie” na Mapach na około 21 px i zasłania całą scenę na ekranie wyprawy, aż ją zamkniesz; jedno i drugie było wcześniej. (d) Na komputerze „✕” podpowiedzi, okna końca wyprawy i innych bloków ma około 12 px szerokości, bo zadanie nie daje mu ramki ani odstępu z boków. Naprawa tu kosztuje poprawkę z przeglądem dla każdej i, dla (b), twoją decyzję; cofnięcie to wycofanie jednego commita. Zadanie z nich kosztuje późniejsze zadanie; cofnięcie nic. Przepuszczenie zostawia je, a gracz z klawiaturą albo telefonem trafi najpierw na (b) i (c). Polecam zrobić zadanie z (a), (b) i (c), a (d) przepuścić, bo (a) należy do zadań przebudowujących ekrany, (b) do decyzji o fokusie, (c) do zadania o samouczku, a (d) idzie za słowami zadania. Słaby punkt: zadanie to nie naprawa, więc usterki zostają, dopóki go nie zrobisz. Naprawić w tym PR-ze, zrobić z tego zadanie, czy przepuścić? (Findings outside the task's scope, 1 to 4)

### Przyjmujesz przez scalenie

Scalenie przyjmuje te pozycje; jeśli któraś ci nie odpowiada, powiedz która.

3. „Załóż” przy otwartym kafelku „+ postać” i „Zapisz” przy każdym polu nazwy programu (zmiana nazwy, „Zmień nazwę”, „Zapisz jako nowy program”) są rysowane jako przycisk główny. Zadanie mówi, że przycisk wysyłający formularz ekranu gry jest głównym, ale żaden ekran gry nie ma formularza w sensie technicznym, więc cykl odczytał jako formularze zestawy pola i przycisku wysyłającego; „Zapisz” przy pytaniu „Zapisać, odrzucić, wrócić?” zostaje zwykłe, bo to pytanie, nie formularz. Inna droga, zostawienie ich zwykłymi, zostawiłaby słowa zadania bez zastosowania; cofnięcie wyboru kosztuje jedną właściwość na czterech przyciskach.
4. Niektóre miejsca, których zadanie nie nazywa, stały się kartami albo zostały jak były: obszary ekranu wyprawy oraz lista i panel na Programach to karty z węższymi odstępami kolumny programu; lista kont to jedna karta z tytułem (24 px, bez belki) nad nią; ekrany oczekiwania („Sprawdzanie logowania…”) nie są kartami, bo karta migałaby przy każdym przeładowaniu zalogowanego gracza. Inną drogą dla ekranów oczekiwania była karta wokół tekstu, dla listy kont tytuł wewnątrz karty z belką. Cofnięcie któregokolwiek kosztuje klasę na jednym elemencie.
5. Wygląd przycisku głównego pod kursorem i wciśniętego wybrał cykl, jak prosi zadanie: tekst jest podkreślony, a wypełnienie zostaje pod kursorem, wciśnięty rysuje wewnątrz wypełnienia wewnętrzną ramkę w kolorze ciemnego tekstu; nie dodano żadnego nowego koloru. Niewybrana zakładka i pozycja paska menu, która nie znaczy miejsca, stoją w kolorze objaśnień, nie w szarości podpisów. Innymi drogami było jaśniejsze wypełnienie pod kursorem, przez które ciemny tekst słabo widać, i dawna szarość podpisów. Cofnięcie kosztuje jedną regułę stylu.
6. W edytorze programu każdy przycisk z napisem jest małym (32 px wysokości, tekst 13 px), także „Usuń” przy regule, „Dodaj przedmiot” w planie wyprawy i przyciski wartości pól w oknie reguły; „Wznów” w pasku odkrycia i trzy odpowiedzi na pytanie „Zapisać, odrzucić, wrócić?” mają węższy odstęp z boków przy zwykłej wysokości, bo zadanie nie nazywa żadnego z nich. Inną drogą był zwykły przycisk 40 px wszędzie, który zostawia dwie wysokości w jednej kolumnie. Cofnięcie kosztuje jedną właściwość na przycisk.
7. Nagłówki, których lista zadania nie nazywa, posortowano: nazwa mapy na jej karcie i nagłówek formularza na karcie logowania to tytuły ekranów (24 px, bez belki); „Zabierz”, „Wynieś”, nagłówki stopni na Postaci, nazwy grup w wyborze czynności i „od poziomu {n}” w Wiedzy to nagłówki grup (zwykły mocny tekst, bez belki); „Plan wyprawy” ma nagłówek z belką, ale nie ma własnej karty, bo leży wewnątrz karty programu. Inną drogą był nagłówek z belką dla każdego, który stawiałby bursztynową belkę na nagłówkach niebędących sekcjami. Cofnięcie kosztuje klasę na nagłówek.
8. Nowe słowa fundamentu: reguła o kolorach części neutralnych (najdłuższa) musiała zostać skrócona z 711 do 599 słów, by zmieścić się w limicie decyzji, więc jej słowa nie są tymi, które przyjąłeś; sens porównał z przyjętym tekstem cykl i recenzent, który znalazł dwa zdania z utraconym sensem i kazał je przywrócić. Inną drogą był podział reguły na dwie, czego cykl nie wybrał, bo wskazują na nią dwie inne decyzje. Cofnięcie kosztuje późniejszą edycję tej jednej decyzji.
9. Cykl poprawił starsze wpisy fundamentu, które nowy wygląd uczynił nieprawdziwymi, poza tymi, które miał zapisać: zwijanie drzewa w Wiedzy i grupy reguł, pasek obrazu nad Siedzibą, listę tego, co trzyma wspólny arkusz stylów (podzieloną na dwa akapity ze względu na limit słów), filtry kroniki (zaokrąglone pigułki na komputerze, przyciski o wysokości dotyku na telefonie), a testy, które trzymają każde zdanie nowych wpisów, są teraz w nich nazwane. Inną drogą było zostawienie ich późniejszemu przeglądowi fundamentu, co zostawiłoby wpisy sprzeczne z grą.
10. Dwa testy, które trzymają zdania fundamentu, zmieniły się prostymi słowami: test par kolorów zmieniono na nowe pary (bursztyn i jego ciemny tekst na bursztynie, gałka wyłączonego przełącznika wobec toru, bez kolorów podpowiedzi i ramki okna), a test autorów grafiki czyta teraz zwinięty wiersz z listą ukrytą zamiast otwieranego elementu. Sprawdzenie fundamentu nie wypisuje nic więcej.

## Koszt

Około 6 godzin 12 minut pracy agentów i około 643 milionów tokenów w sumie (około 572 miliony na średnim modelu, 56 milionów na najmocniejszym i 15 milionów na najmniejszym, który został porzucony przy kolejnych wycinkach po tym, jak zwrócił jeden jako za duży). Praca poszła jako 25 wycinków po planie, kroku zapisującym wpisy fundamentu, przeglądzie całej zmiany, który raz nie przeszedł z powodu jednego nieaktualnego testu i przeszedł po poprawce, oraz kroku powrotnym, którego przegląd raz nie przeszedł z powodu jednej decyzji i przeszedł po poprawce. Tabela etapów stoi w zapisie cyklu, do którego odnosi się „Course of the cycle”. Kopia sprawdzeń jednego agenta została w ignorowanym katalogu roboczym zadania; nic na nią nie czeka, a usuwa się ją ręcznie albo znika z katalogiem zadania.

## Jak scalić

Scal commitem scalającym, nie przez squash ani rebase, bo odnośnik do zapisu cyklu przetrwa tylko wtedy, gdy commity zostaną. Fundament czeka na przegląd przez 97 scaleń od przeglądu oznaczonego 2026-11-13; przegląd to skill `the-way-review-foundation`, uruchamiany w sesji w tym repozytorium, a na twojej liście stoi już linia „Przegląd fundamentu loop2 (`the-way-review-foundation`)”; nic w tym PR-ze na niego nie czeka.

</details>

## Technical changes

- **Foundation and guidelines, first** (commits `0127dd4f` to `900a6535`): the foundation step wrote the new decisions (the meaning of the accent, what folds, the shared switch), the three glossary terms, and changed in whole or in part the decisions for the signal and neutral colours, accessibility, the controls, the three levels of a button, the tab, the menu bar and the others the task names; slices 1 and 2 wrote the style guide's rules for the common look and for every screen and window.
- **Tokens and palette** (`2a2a62da`): the file of design values holds the palette „ognisko” with `accent` and `on-accent`, the new text sizes and the radii, each value with its source; `hint` and `window-frame` are gone; the invariant test of contrast follows.
- **Shared controls** (`ccb3a2fd`, `609489ce`, `a81d4fe8`): the three levels of the shared button, the action of a section, the collapser, the switch of a setting and the bar of tabs, with their sizes by place, and the samples on the page of all states.
- **Screens** (`1c89aaae` to `a291bbde`, `ee07909b`, `364d9b8f`, `9a287e69`, `ddae9b06`, `565b3de1`, `1ff57966`, `027d4f5b`, `f5f62359`, `f33d8fb1`): Siedziba and Wiedza, Postać (with its larger „Wybierz mapę →”, the actions „Kup” and the folds), Mapy, the screen of a map run and its end-of-run window, the program editor and its rule groups, the trip plan, the window of a rule and the field „Warunek”, the login card and the list of accounts, the credits, the buttons that send a form, and the cards of the screen of a map run and of Programy. Two small moves with no change of behaviour (`786fd99a`, `20d0b883`) keep two functions under the size limit.
- **Guidelines for code** (`634b6a1a`): the example of the controls names the kinds of the button, the variants and the shared controls.
- **Fix of the review of the whole change** (`d332de9b`, `1d91416b`, `e35a9b67`, `13862e12`, `7d58498a`): the stale test of „Zapisz” expects the small main button; the words of the guidelines; the contrast numbers in the comments of the tokens; the count of a region header in the colour of explanations; two sentences of the rule about neutral colours restored and its tests named.
- **Return step** (`4c471ea4`, `d2a4761e`): the foundation brought to what the code now does (the picture band of Siedziba, the contents of the shared stylesheet, the filters of the chronicle in the computer and the phone layout), and the tests that hold each new sentence named in it.

## Checks

- **Final gate:** the CI run on the last head of this request; its result is written here after the run.
- **Failing tests before the change:** none, from the CI result of the merged request 212 (head `c86d2baa`, whose tree the base `a2d43a64` holds); no gate was run on the base.
- **Own-work checks and focused checks:** every slice ran the test files and invariant tests it changed or that read its stylesheets, Prettier and ESLint on the changed files, and the foundation check; the whole-change reviewer ran every test file of the view directory one at a time (111 of 112 passed at the reviewed head, the one failure being the stale test the fix mended), the seven invariant tests of the browser view, the size test and the formatters, all with exit code 0 at the fixed head. The foundation check at the head: 0 errors, no listed invariant. The instruction check: 0 errors, 0 warnings. No gate was run on the cycle's own system; no check ran longer than 15 minutes.
- **User-interface states and screenshots:** every slice with a screen walked it in the running game in Chromium in both layouts; the last slice walked every screen and state in both layouts with a verdict per case (the places it left unwalked stand in item 1). The pictures above were pushed to the public screenshots repository by the slices; screenshots of Siedziba and Wiedza were looked at and not pushed.
- **Not run:** Firefox and Edge, and the places named in item 1; the full gate on the cycle's own system (CI is the final gate); a mutation run on the changed lines.
- **Form check, private paths, record checks:** written after the record is committed.
- **Working copies left:** the agent of slice 3: `.runs/executor-3/` (logs and four screenshots of made-up data, kept by the agent). Directories of earlier tasks kept: none.

## Foundation entries

Marked `projected` (the projected entry of the task, whole or the part this code makes true), `row <n>` (a row of the task's *Settlements to record*, written as style-guide text) or `the cycle's`.

- D-499, new — projected: amber `accent` means the player acts or the game leads the eye, only in the uses named.
- D-500, new — projected: one collapser folds every tree, group, section and list.
- D-501, new — projected: the switch of a setting is a shared control.
- D-39 — projected: signal colours stand as text on five backgrounds, with no `hint`.
- D-40 — projected, changed in part: `selected` is a value chosen in a setting; the switch takes the mockup's roles; a block over the screen is framed in `accent`; compressed to 599 words, with two sentences restored after the review (item 8); its *Verification* names the tests.
- D-42 — projected: thresholds of `accent`, `on-accent` and the switch; no `hint`, no `window-frame`.
- D-44 — projected: the main button and the action of a section are kinds of the button; a destructive button is framed in `danger`; „Restart” is plain.
- D-274 — projected: the three levels of a button and which button takes which.
- D-276 — projected: the tab with its line in `accent`, a counter, a bar that stays at the top and scrolls sideways.
- D-277 — projected: the menu bar marks the current place with a line in `accent`.
- D-279 — projected: frames at a text take its colour; the chosen mark is `selected` for a setting and `accent` for place and what is open.
- D-261, D-298, D-275 — projected: only the *Rationale* or the reason changed.
- D-27, D-199, D-180, D-311, D-396 — projected, in part: the credits' collapser, a tree's collapser and „Kup” as an action, the collapser of „Plan wyprawy”, the levels of the header's buttons, the bar of tabs that scrolls sideways and the touch target of a smaller control.
- Glossary: `collapser`, `action of a section`, `switch of a setting` — projected.
- Invariant `design-token-contrast` — projected: the pairs of `accent`, `on-accent` and of the knob of a switch that is off; no `hint`, no `window-frame`; its test was changed.
- The cycle's: D-416, D-288, D-296 (the fold is the collapser, not a small „▸”); D-272, D-389 (the picture band lies over the title and cards of Siedziba); D-421 (the shared stylesheet's contents, its binding paragraph split in two); D-343 (the filters of the chronicle are rounded pills in the computer layout and buttons of the touch height in the phone layout); the `tests:` clauses of D-499, D-500, D-501, D-40, D-276, D-274, D-279, D-44, D-311, D-396, D-180 and D-199.
- Rows 1 to 8 of *Settlements to record* are written in the style guide: sources of the values, the screen title on a phone, the frame of the end-of-run window, the one larger main button, the source of a value a threshold of contrast changed, the sizes of the shared controls by place, the headings and cards, and which blocks cast a shadow.
- Invariant tests changed: `tests/invariants/test_design_token_contrast.py` (the pairs above) and `tests/invariants/test_icon_credits.py` (it reads the folded row with its list kept hidden).

## Minor findings

The Minor findings no fix made (the five of the review of the whole change were fixed in its fix; these are the three of the review of the return step, which the cycle's rule leaves unfixed):

1. **Some `tests:` clauses name parts that only tests carrying another decision's `decision:` line hold** — `foundations/decisions.md`, the clauses of D-500, D-396, D-501 and D-343. Reviewer's words: „Some parts named under `tests:` are held by tests that carry no `decision:` line of that decision, so a search by the decision's lines does not find them: the credits row starting with the collapser (D-500), the collapser 40 px on a phone with its row's touch (D-396), the switch in the roles of D-40 (D-501), and the pill shape and 12 px of the filters (D-343).” Each part is held by a test, so no break would pass unseen.
2. **D-311's new clause reads as if „Zakończ” were drawn as the main button** — `foundations/decisions.md`, D-311. Reviewer's words: „„… the warning of a cut trip plan after it and „Zakończ”, „Pauza” or „Wznów” drawn as the main button, …” can be read as a list of three buttons drawn as the main button; a semicolon after „Zakończ” would keep the order of the header apart from the levels.”
3. **D-44's list of the kinds of the button still lacks the collapser, which D-500 calls one of them** — `foundations/decisions.md`, D-44 and D-500. Reviewer's words: „D-500 names the collapser a kind of the shared button of D-44, but D-44's list of kinds does not name it, nor do its later paragraphs („Besides the kinds above …”), so a reader of D-44 alone does not learn the kind exists.” D-44 stands at 595 of 600 words.

## Findings outside the task's scope

1. **The gear tiles on Postać reach 7.8 px into the padding of their card at 1280 px** (slices 8, 21): inside the card's frame; the sizes of tiles belong to later tasks; place: the gear grid in the stylesheet of Postać.
2. **A light frame round the whole screen after a move by address** (slices 17, 20): the focus ring of the element of the screen; the rule `:focus-visible` of the shared stylesheet and the code that moves focus on a navigation did not change in this change; a fix inside this change's files would break the invariant on focus outlines, so it is a decision.
3. **The first hint of the tutorial overlaps the heading „Kto idzie” on a phone by 21 px, and covers the scene of a map run until it is closed** (slices 9, 22): measured with the old sizes injected, the same overlap; place: the rule that stacks the hints.
4. **The „✕” of a block over the screen is about 12 px wide on a computer** (slices 4, 10): follows „no side padding”; place: the `close` variant of the shared button.
5. **The browser's own tap highlight on a clickable row after a tap on a phone** (slices 19, 20): a default of the browser on rows that were clickable before; no code of the game declares it.
6. **The state circle of a map row is 13 px wide in a 12 px column at 360 px** (slice 17, finding C; the fix of the review): no ink crosses the frame; place: the state circle of a row of the catalogue of maps.
7. **Dead rules for `.trip-editor`** in the stylesheet of the program panel still write the caption grey for headings and match no element (slice 12, return step).
8. **Uses of the caption grey that stood before the task** — „· {n} stopni”, „Wykonano {n}×”, the counts of a group header, the legend's percent and the rule number — are left as they are.
9. **Smaller notes from the walks:** „Przełącz postać na ten program” touches the row of „Nowy program” under it with no gap on the screen of a map run (slice 11); the gaps between the buttons of the open menu „Konto” are unequal, 12 px and 8 px (slice 17); the rows of accounts stand in one card with no line between them (slice 17); the card of Wiedza with one known thing is narrow (slice 17); the page keeps a second, hidden copy of the rule list that a tap by locator can reach (slice 23); a screenshot taken right after an icon section appears shows empty places until the files load (slice 12).

## Course of the cycle

- **Task and sources:** the task „wygląd wspólny” (the first task of the plan of the fourth project), accepted on 2026-12-11 at the version of its note whose fingerprint was `cb259ddc382b`; the approved definition of the project (fingerprint 1893ae08) and its plan; the base is the head of the main branch `a2d43a64`.
- **Process pin:** the process (the-way) at `c81d2fa3`, not moved by the task; no gate run on the pin or on the base.
- **Spec:** none; the task left no open design choice.
- **Route:** planned slices, since one agent could not hold the change; slice 8 came back from the smallest model as too large with no code and was split, and later slices were added or split as the reports gave reasons, 25 slices in all.
- **Plan:** the plan with its slices stands in the record.
- **Choices:** 26 other choices of the cycle, in the questions table of the record.
- **Blocking findings left:** none; the one blocking finding of each review was fixed and passed its review.
- **Record:** written after the record's copy is committed.
