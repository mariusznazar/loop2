**State: ready** — corrected once for your answer; nothing below waits for your answer, and what stands under "You accept by merging" waits for nothing.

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

**Corrected for your answer.** After your answer to the findings, two faults were mended in this request: a screen opened by its address no longer draws a light frame round the whole screen (the screen still takes the keyboard focus, and a control reached by the keyboard keeps its ring), and the „✕” of a hint, of the end-of-run window and of the other blocks over the screen is now at least as wide as it is high, 40 × 40 px on a computer and 48 × 48 px on a phone. The places unseen in a browser, the gear tiles that reach into their card and the hint over „Kto idzie” were let through, as you answered.

### Underneath

The colours and sizes come from one file of design values with the source of every value, the buttons, the folding control, the switch and the bar of tabs are shared controls that every screen builds on, and the foundation, the style guide and the guidelines were brought to the new look.

## For you to decide

### Needed from you

none

### Fix or let through

1. One place of the same kind as the mended frame was not checked: after a row of the list of accounts is removed, and in a few other screens that move the focus to their container by their own code, a light frame may still show round the container, since the correction mended only the opening of a screen by its address. It was there before this change. Only the owner of the game sees the list of accounts, so whoever feels it is a keyboard user on that screen, and only after removing an account. Mending it here costs a correction with its review and a walk of each of those screens; undoing it costs a revert of one commit. Making a task of it costs a later task; undoing it, nothing. Letting it through leaves it as it was before; undoing it costs a later correction. I recommend making a task, since it first needs a look in a browser to know whether the frame really shows. Its weak point: until the task is done a frame may show. Make a task of it? (Findings outside the task's scope, 5)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

2. „Załóż” of the open „+ postać” tile and „Zapisz” of each name field of a program (rename, „Zmień nazwę”, „Zapisz jako nowy program”) are drawn as the main button. The task says that the button sending a form of a game screen is a main button, but no game screen has a form in the technical sense, so the cycle read the groups of a field and a sending button as the forms; „Zapisz” of the question „Zapisać, odrzucić, wrócić?” stays plain, since it is a question and no form. The other way, leaving them plain, would leave the task's words with nothing to apply to; undoing the choice costs one property on four buttons.
3. Some places the task does not name became cards or stayed as they were: the areas of the screen of a map run and the list and the panel on Programy are cards with the narrower spacing of the program column; the list of accounts is one card with its title (24 px, no bar) above it; the waiting screens („Sprawdzanie logowania…”) are not cards, since a card would flash at every reload of a signed-in player. The other way for the waiting screens was a card round the text; for the list of accounts, a title inside the card with a bar. Undoing any of these costs a class on one element.
4. The look of the main button under the pointer and while pressed was chosen by the cycle, as the task asks: the text is underlined and the fill stays under the pointer, and while pressed an inner frame in the dark text colour is drawn inside the fill; no new colour was added. An unchosen tab and an item of the menu bar that does not mark the place stand in the colour of explanations, not the grey of captions. The other ways were a lighter fill under the pointer, which makes the dark text hard to read, and the old caption grey. Undoing costs one style rule.
5. In the program editor every button that carries a word is the small one (32 px high, 13 px text), including „Usuń” of a rule, „Dodaj przedmiot” of the trip plan and the value buttons of the fields in the window of a rule; „Wznów” of the band of a discovery and the three answers of the question „Zapisać, odrzucić, wrócić?” take the narrower side padding at the normal height, since the task names neither. The other way was the normal 40 px button everywhere, which leaves two heights in one column. Undoing costs one property per button.
6. Headings that the task's list does not name were sorted: the name of a map on its card and the heading of a form on the login card are screen titles (24 px, no bar); „Zabierz”, „Wynieś”, the headings of the tiers on Postać, the names of the groups in the choice of an action and „od poziomu {n}” in Wiedza are headings of groups (plain strong text, no bar); „Plan wyprawy” has a heading and a bar but no card of its own, since it lies inside the program's card. The other way was a heading with a bar for each, which would put the amber bar on headings that are not sections. Undoing costs a class per heading.
7. The new words of the foundation: the rule about the colours of neutral parts (the longest one) had to be shortened from 711 to 599 words to stay within the limit of a decision, so its words are not those you approved; the meaning was compared with the approved text by the cycle and by a reviewer, who found two sentences that lost meaning and had them restored. The other way was to split the rule into two, which the cycle did not take, since two other decisions point to it. Undoing it costs a later edit of that one decision.
8. The cycle corrected older entries of the foundation that the new look made untrue, apart from those it was asked to write: the unfolding of a tree in Wiedza and of a rule group, the picture band over Siedziba, the list of what the shared stylesheet holds (split into two paragraphs for the word limit), the filter buttons of the chronicle (rounded pills on a computer, buttons of the touch height on a phone), and the tests that hold each sentence of the new entries are now named in them. The other way was to leave them to a later review of the foundation, which would leave entries that contradict the game.
9. Two tests that hold sentences of the foundation changed in plain words: the test of the pairs of colours was changed to the new pairs (amber and its dark text on the amber, the knob of a switch that is off against its track, no hint and no window frame colours), and the test of the credits now reads the folded row with its list kept hidden in place of the opened element. The foundation check lists nothing else.
10. The cause of the correction: it answered your answer to the item about findings the player may notice. You asked to fix two of its four faults in this request, the frame round a screen opened by its address and the width of the „✕”, and to let the others through; the cycle judged that neither the task nor the foundation required what the correction changed.

## Cost

About 6 hours 50 minutes of work by the agents and about 697 million tokens in all (about 622 million on the middle model, 60 million on the strongest and 15 million on the smallest, which was dropped for the slices after it returned one as too large). The work ran as 25 slices after a plan, a step that wrote the foundation entries, a review of the whole change that failed once on one stale test and passed after its fix, a return step whose review failed once on one decision and passed after its fix, and one correction for your answer with its review. The table of the stages stands in [the record of the cycle](https://github.com/mariusznazar/loop2/blob/6ac4827aa7fd1ccd5f41f1ddac8123c74772338f/docs/task-cycles/wyglad-wspolny/stages.md). A copy of one agent's check stayed in the ignored working directory of the task; nothing waits for it, and it is removed by hand or goes when the task's directory goes.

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

**Poprawione po twojej odpowiedzi.** Po twojej odpowiedzi do ustaleń poprawiono w tym PR-ze dwie usterki: ekran otwarty przez adres nie rysuje już jasnej ramki wokół całego ekranu (ekran nadal przejmuje fokus klawiatury, a kontrolka, do której dotarła klawiatura, zachowuje swoją obwódkę), a „✕” podpowiedzi, okna końca wyprawy i innych bloków nad ekranem ma teraz co najmniej tyle szerokości co wysokości, 40 × 40 px na komputerze i 48 × 48 px na telefonie. Miejsca niewidziane w przeglądarce, kafelki wyposażenia wchodzące w kartę i podpowiedź nad „Kto idzie” przepuszczono, jak odpowiedziałeś.

### Pod spodem

Kolory i rozmiary biorą się z jednego pliku wartości wyglądu ze źródłem każdej wartości, przyciski, kontrolka zwijania, przełącznik i pasek zakładek to wspólne kontrolki, na których budują wszystkie ekrany, a fundament, wytyczne stylu i pozostałe wytyczne dostosowano do nowego wyglądu.

## Do rozstrzygnięcia

### Potrzebne od ciebie

none

### Napraw albo przepuść

1. Jednego miejsca tego samego rodzaju co poprawiona ramka nie sprawdzono: po usunięciu wiersza z listy kont i w kilku innych ekranach, które przenoszą fokus na swój kontener własnym kodem, jasna ramka może nadal pokazać się wokół kontenera, bo poprawka objęła tylko otwieranie ekranu przez adres. Była tam przed tą zmianą. Listę kont widzi tylko właściciel gry, więc odczuje to użytkownik klawiatury na tym ekranie, i to dopiero po usunięciu konta. Naprawa tu kosztuje poprawkę z przeglądem i przejście każdego z tych ekranów; cofnięcie to wycofanie jednego commita. Zadanie z tego kosztuje późniejsze zadanie; cofnięcie nic. Przepuszczenie zostawia to jak było przed zmianą; cofnięcie kosztuje późniejszą poprawkę. Polecam zrobić zadanie, bo najpierw trzeba to obejrzeć w przeglądarce, żeby wiedzieć, czy ramka naprawdę się pokazuje. Słaby punkt: do czasu zadania ramka może się pokazywać. Zrobić z tego zadanie? (Findings outside the task's scope, 5)

### Przyjmujesz przez scalenie

Scalenie przyjmuje te pozycje; jeśli któraś ci nie odpowiada, powiedz która.

2. „Załóż” przy otwartym kafelku „+ postać” i „Zapisz” przy każdym polu nazwy programu (zmiana nazwy, „Zmień nazwę”, „Zapisz jako nowy program”) są rysowane jako przycisk główny. Zadanie mówi, że przycisk wysyłający formularz ekranu gry jest głównym, ale żaden ekran gry nie ma formularza w sensie technicznym, więc cykl odczytał jako formularze zestawy pola i przycisku wysyłającego; „Zapisz” przy pytaniu „Zapisać, odrzucić, wrócić?” zostaje zwykłe, bo to pytanie, nie formularz. Inna droga, zostawienie ich zwykłymi, zostawiłaby słowa zadania bez zastosowania; cofnięcie wyboru kosztuje jedną właściwość na czterech przyciskach.
3. Niektóre miejsca, których zadanie nie nazywa, stały się kartami albo zostały jak były: obszary ekranu wyprawy oraz lista i panel na Programach to karty z węższymi odstępami kolumny programu; lista kont to jedna karta z tytułem (24 px, bez belki) nad nią; ekrany oczekiwania („Sprawdzanie logowania…”) nie są kartami, bo karta migałaby przy każdym przeładowaniu zalogowanego gracza. Inną drogą dla ekranów oczekiwania była karta wokół tekstu, dla listy kont tytuł wewnątrz karty z belką. Cofnięcie któregokolwiek kosztuje klasę na jednym elemencie.
4. Wygląd przycisku głównego pod kursorem i wciśniętego wybrał cykl, jak prosi zadanie: tekst jest podkreślony, a wypełnienie zostaje pod kursorem, wciśnięty rysuje wewnątrz wypełnienia wewnętrzną ramkę w kolorze ciemnego tekstu; nie dodano żadnego nowego koloru. Niewybrana zakładka i pozycja paska menu, która nie znaczy miejsca, stoją w kolorze objaśnień, nie w szarości podpisów. Innymi drogami było jaśniejsze wypełnienie pod kursorem, przez które ciemny tekst słabo widać, i dawna szarość podpisów. Cofnięcie kosztuje jedną regułę stylu.
5. W edytorze programu każdy przycisk z napisem jest małym (32 px wysokości, tekst 13 px), także „Usuń” przy regule, „Dodaj przedmiot” w planie wyprawy i przyciski wartości pól w oknie reguły; „Wznów” w pasku odkrycia i trzy odpowiedzi na pytanie „Zapisać, odrzucić, wrócić?” mają węższy odstęp z boków przy zwykłej wysokości, bo zadanie nie nazywa żadnego z nich. Inną drogą był zwykły przycisk 40 px wszędzie, który zostawia dwie wysokości w jednej kolumnie. Cofnięcie kosztuje jedną właściwość na przycisk.
6. Nagłówki, których lista zadania nie nazywa, posortowano: nazwa mapy na jej karcie i nagłówek formularza na karcie logowania to tytuły ekranów (24 px, bez belki); „Zabierz”, „Wynieś”, nagłówki stopni na Postaci, nazwy grup w wyborze czynności i „od poziomu {n}” w Wiedzy to nagłówki grup (zwykły mocny tekst, bez belki); „Plan wyprawy” ma nagłówek z belką, ale nie ma własnej karty, bo leży wewnątrz karty programu. Inną drogą był nagłówek z belką dla każdego, który stawiałby bursztynową belkę na nagłówkach niebędących sekcjami. Cofnięcie kosztuje klasę na nagłówek.
7. Nowe słowa fundamentu: reguła o kolorach części neutralnych (najdłuższa) musiała zostać skrócona z 711 do 599 słów, by zmieścić się w limicie decyzji, więc jej słowa nie są tymi, które przyjąłeś; sens porównał z przyjętym tekstem cykl i recenzent, który znalazł dwa zdania z utraconym sensem i kazał je przywrócić. Inną drogą był podział reguły na dwie, czego cykl nie wybrał, bo wskazują na nią dwie inne decyzje. Cofnięcie kosztuje późniejszą edycję tej jednej decyzji.
8. Cykl poprawił starsze wpisy fundamentu, które nowy wygląd uczynił nieprawdziwymi, poza tymi, które miał zapisać: zwijanie drzewa w Wiedzy i grupy reguł, pasek obrazu nad Siedzibą, listę tego, co trzyma wspólny arkusz stylów (podzieloną na dwa akapity ze względu na limit słów), filtry kroniki (zaokrąglone pigułki na komputerze, przyciski o wysokości dotyku na telefonie), a testy, które trzymają każde zdanie nowych wpisów, są teraz w nich nazwane. Inną drogą było zostawienie ich późniejszemu przeglądowi fundamentu, co zostawiłoby wpisy sprzeczne z grą.
9. Dwa testy, które trzymają zdania fundamentu, zmieniły się prostymi słowami: test par kolorów zmieniono na nowe pary (bursztyn i jego ciemny tekst na bursztynie, gałka wyłączonego przełącznika wobec toru, bez kolorów podpowiedzi i ramki okna), a test autorów grafiki czyta teraz zwinięty wiersz z listą ukrytą zamiast otwieranego elementu. Sprawdzenie fundamentu nie wypisuje nic więcej.
10. Przyczyna poprawki: odpowiedziała na twoją odpowiedź do pozycji o ustaleniach, które gracz może zauważyć. Poprosiłeś o naprawę w tym PR-ze dwóch z jej czterech usterek, ramki wokół ekranu otwartego przez adres i szerokości „✕”, a pozostałe przepuściłeś; cykl uznał, że ani zadanie, ani fundament nie wymagały tego, co poprawka zmieniła.

## Koszt

Około 6 godzin 50 minut pracy agentów i około 697 milionów tokenów w sumie (około 622 miliony na średnim modelu, 60 milionów na najmocniejszym i 15 milionów na najmniejszym, który został porzucony przy kolejnych wycinkach po tym, jak zwrócił jeden jako za duży). Praca poszła jako 25 wycinków po planie, kroku zapisującym wpisy fundamentu, przeglądzie całej zmiany, który raz nie przeszedł z powodu jednego nieaktualnego testu i przeszedł po poprawce, kroku powrotnym, którego przegląd raz nie przeszedł z powodu jednej decyzji i przeszedł po poprawce, oraz jednej poprawce po twojej odpowiedzi z jej przeglądem. Tabela etapów stoi w [zapisie cyklu](https://github.com/mariusznazar/loop2/blob/6ac4827aa7fd1ccd5f41f1ddac8123c74772338f/docs/task-cycles/wyglad-wspolny/stages.md). Kopia sprawdzeń jednego agenta została w ignorowanym katalogu roboczym zadania; nic na nią nie czeka, a usuwa się ją ręcznie albo znika z katalogiem zadania.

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
- **Correction 1** (`9f59856b`, `db663fdb`, `27b921ab`): the container of a screen takes the focus with the browser told not to show a ring unless the keyboard moved the focus (the one rule for the ring is untouched); the „✕” without frame and side padding is at least as wide as it is high in both layouts; style-guide sentences for both, and a test for each.

## Checks

- **Final gate:** the CI run on the last head of this request; its result is written here after the run. The run on the head before the correction, `76ce27af`, was `tests`, success, 9 min 57 s ([the run](https://github.com/mariusznazar/loop2/actions/runs/48858530648/job/150242994745)).
- **Failing tests before the change:** none, from the CI result of the merged request 212 (head `c86d2baa`, whose tree the base `a2d43a64` holds); no gate was run on the base.
- **Own-work checks and focused checks:** every slice ran the test files and invariant tests it changed or that read its stylesheets, Prettier and ESLint on the changed files, and the foundation check; the whole-change reviewer ran every test file of the view directory one at a time (111 of 112 passed at the reviewed head, the one failure being the stale test the fix mended), the seven invariant tests of the browser view, the size test and the formatters, all with exit code 0 at the fixed head. The foundation check at the head: 0 errors, no listed invariant. The instruction check: 0 errors, 0 warnings. No gate was run on the cycle's own system; no check ran longer than 15 minutes.
- **User-interface states and screenshots:** every slice with a screen walked it in the running game in Chromium in both layouts; the last slice walked every screen and state in both layouts with a verdict per case (the places it left unwalked stand in item 1). The pictures above were pushed to the public screenshots repository by the slices; screenshots of Siedziba and Wiedza were looked at and not pushed.
- **Correction 1:** the author ran the focused tests of the files it touched, the four invariant tests of the browser view, Prettier, ESLint, the foundation check and the instruction check, all exit 0, and walked both points in Chromium in both layouts; its reviewer ran the six test files of the area, the invariants, the size test and the formatters, all exit 0, and saw in the running game that after an address change the container holds the focus with no frame and that Tab gives the first control its ring, and that the „✕” of the hints measures 40 × 40 px.
- **Not run:** Firefox and Edge, the places you let through (unseen in a browser: the form for a new password, the card after a fault, a solved-map count, the page of all states on a phone, the window of a group with several rows on a phone, a full chest), the phone layout of the correction in a browser by its reviewer (its author walked it), the full gate on the cycle's own system (CI is the final gate), a mutation run on the changed lines.
- **Form check and private paths on this description:** `python -B .the-way/task-cycle/request_check.py` and `python -B .the-way/task-cycle/private_paths_check.py`, exit 0 and 0, last run at the edit that added the record's link (5 runs each).
- **The record's copy:** written after the correction's record is committed.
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

The Minor findings no fix made (the five of the review of the whole change were fixed in its fix; these are the three of the review of the return step and the four of the review of correction 1, which the cycle's rule leaves unfixed):

1. **Some `tests:` clauses name parts that only tests carrying another decision's `decision:` line hold** — `foundations/decisions.md`, the clauses of D-500, D-396, D-501 and D-343. Reviewer's words: „Some parts named under `tests:` are held by tests that carry no `decision:` line of that decision, so a search by the decision's lines does not find them: the credits row starting with the collapser (D-500), the collapser 40 px on a phone with its row's touch (D-396), the switch in the roles of D-40 (D-501), and the pill shape and 12 px of the filters (D-343).” Each part is held by a test, so no break would pass unseen.
2. **D-311's new clause reads as if „Zakończ” were drawn as the main button** — `foundations/decisions.md`, D-311. Reviewer's words: „„… the warning of a cut trip plan after it and „Zakończ”, „Pauza” or „Wznów” drawn as the main button, …” can be read as a list of three buttons drawn as the main button; a semicolon after „Zakończ” would keep the order of the header apart from the levels.”
3. **D-44's list of the kinds of the button still lacks the collapser, which D-500 calls one of them** — `foundations/decisions.md`, D-44 and D-500. Reviewer's words: „D-500 names the collapser a kind of the shared button of D-44, but D-44's list of kinds does not name it, nor do its later paragraphs („Besides the kinds above …”), so a reader of D-44 alone does not learn the kind exists.” D-44 stands at 595 of 600 words.

4. **The keyboard branch of the new focus call does not fire on the game's keyboard paths to a screen** — `src/browser/view/screen-registry.ts`, the function that focuses a container, called from the entry of the maps screen after the screen is shown. Reviewer's words: „The sign of the keyboard is read from `document.activeElement` after `show()` has already disposed the screen whose control held the focus … so the active element is the body and `fromKeyboard` is false.” The effect: after Enter on „Wejdź” the container holds the focus with no frame; the remarks ask for no frame when the focus did not come from the keyboard and say nothing of one when it did, but a sentence of the style guide and a comment describe the branch as if it happened.
5. **`focusVisible: true` is not „the browser's own rule left as it is”** — `src/browser/view/screen-registry.ts`, the style guide's rule on focus, and the name of a test. Reviewer's words: „The HTML standard's `focusVisible: true` asks the browser to show the indication; leaving the browser's heuristic would be omitting the option. In Chromium the result is the same where the previous element matched `:focus-visible`, so no user sees a difference; the words describe a different mechanism from the code.”
6. **A line of the style guide reads as if a reload alone gave the container the focus** — `guidelines/styleguide-browser-view.md`, the Good line of the rule on visible focus. Reviewer's words: „After a reload the body holds the focus …; the container takes it at the address change that follows.”

## Findings outside the task's scope

1. **The gear tiles on Postać reach 7.8 px into the padding of their card at 1280 px** (slices 8, 21): inside the card's frame; let through at your answer, since the task that rebuilds Siedziba and Postać rebuilds the grid of the figure and of the tiles; place: the gear grid in the stylesheet of Postać.
2. **A light frame round the whole screen after a move by address** (slices 17, 20): mended by correction 1 (the container keeps its focus and draws no ring unless the keyboard moved the focus).
3. **The first hint of the tutorial overlaps the heading „Kto idzie” on a phone by 21 px, and covers the scene of a map run until it is closed** (slices 9, 22): let through at your answer, since „Kto idzie” goes with the task that rebuilds Mapy and the hints are rebuilt by the tutorial task.
4. **The „✕” of a block over the screen was about 12 px wide on a computer** (slices 4, 10): mended by correction 1 (at least as wide as high, 40 × 40 px and 48 × 48 px).
5. **Other screens move the focus to their container by their own code** (the list of accounts after a row is removed, and the other screens' own focus calls; correction 1, defects left uncorrected): the ring may still follow the browser's own rule there; not checked in a browser; item 1 of *For you to decide*; place: `src/browser/view/accounts-screen.tsx` and the entry files of the screens.
6. **The browser's own tap highlight on a clickable row after a tap on a phone** (slices 19, 20): a default of the browser on rows that were clickable before; no code of the game declares it.
7. **The state circle of a map row is 13 px wide in a 12 px column at 360 px** (slice 17, finding C; the fix of the review): no ink crosses the frame; place: the state circle of a row of the catalogue of maps.
8. **Dead rules for `.trip-editor`** in the stylesheet of the program panel still write the caption grey for headings and match no element (slice 12, return step).
9. **Uses of the caption grey that stood before the task** — „· {n} stopni”, „Wykonano {n}×”, the counts of a group header, the legend's percent and the rule number — are left as they are.
10. **Smaller notes from the walks:** „Przełącz postać na ten program” touches the row of „Nowy program” under it with no gap on the screen of a map run (slice 11); the gaps between the buttons of the open menu „Konto” are unequal, 12 px and 8 px (slice 17); the rows of accounts stand in one card with no line between them (slice 17); the card of Wiedza with one known thing is narrow (slice 17); the page keeps a second, hidden copy of the rule list that a tap by locator can reach (slice 23); a screenshot taken right after an icon section appears shows empty places until the files load (slice 12).


## Course of the cycle

- **Task and sources:** the task „wygląd wspólny” (the first task of the plan of the fourth project), accepted on 2026-12-11 at the version of its note whose fingerprint was `cb259ddc382b`; the approved definition of the project (fingerprint 1893ae08) and its plan; the base is the head of the main branch `a2d43a64`.
- **Process pin:** the process (the-way) at `c81d2fa3`, not moved by the task; no gate run on the pin or on the base.
- **Spec:** none; the task left no open design choice.
- **Route:** planned slices, since one agent could not hold the change; slice 8 came back from the smallest model as too large with no code and was split, and later slices were added or split as the reports gave reasons, 25 slices in all.
- **Plan:** the plan with its slices stands in the record.
- **Choices:** 26 other choices of the cycle, in the questions table of the record.
- **Corrections:** correction 1 for your comment of 2026-12-11 19:40 UTC (the file of the remarks stands in the record, `reports/correction-1-remarks.md`); no reset base, no discarded attempt.
- **Blocking findings left:** none; the one blocking finding of each review was fixed and passed its review.
- **Record:** [the record of the cycle](https://github.com/mariusznazar/loop2/blob/6ac4827aa7fd1ccd5f41f1ddac8123c74772338f/docs/task-cycles/wyglad-wspolny/cycle.md), by the SHA of the commit that adds it (`6ac4827a`).
