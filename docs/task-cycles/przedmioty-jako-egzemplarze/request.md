**State: ready** — the final gate (CI) passed on the last head; three items below wait for your answer (a fight with a made club never played in the running game, the mutation run of most changed code, the reading of the review of the whole change).

## What you will see

The game now keeps each club as a piece of its own, with its own numbers. A club has two: how hard it hits and how many blows it takes before it breaks. Two clubs are no longer the same club. When a character makes a club, the numbers are drawn at random around the base ones (12 damage, 20 blows). The character's skill in making simple tools moves the draw up, one step for each level above the first. The skill „Mocne wiązanie” now adds its extra blows when the club is made, from the maker's ranks, and not when it strikes. Sticks, berries, stones, rope, moss, fibre and bandages stay a plain count.

- **Screen of a character.** Choosing what a hand or a pocket holds lists each club of the team's chest as a cell of its own, with its icon, its name and its numbers, in the order the clubs came to the chest. Above the open choice stand the numbers of the club the hand holds. The line under the tiles reads, for example, „Tłuk — 16 z 22 ciosów, 14 obrażeń” (blows left out of its own blows, then its damage).
- **Headquarters.** The chest list names every club on a line of its own, with its numbers.
- **Screen of a map run.** The line of the gear gives the club in the hand with its blows left and, beside them, its damage. The backpack line, the window at the end of a run and the trip lists still count clubs by kind, for example „tłuk 2”.
- **Rules of play.** A strike deals the damage of the club in the hand and wears that club. A worn club keeps its wear when it goes to the backpack or the chest. Repair gives blows back to the club in the hand. Where the game picks a club by itself — taking from the chest to a trip, filling an empty hand, „Załóż” — it takes the club that came first. A death that takes the gear takes the clubs the character carried; the clubs in the chest keep their wear.
- **Saved games.** The saved game has a new version, so a game saved by the earlier version is not read and a new game starts.
- **Balance.** The balance instrument carries pieces as the game does. The measurement of all maps (mode progression), taken before and after the change, gave identical tables: no map changed its place in the order of difficulty, and no map was tuned.

Screens, 1280 px wide and 360 px wide, with two clubs in the chest and one in the hand:

![Headquarters with two clubs in the chest list, 1280 px](https://github.com/mariusznazar/screenshots/blob/82446e42ff19e904e293cef5f50d8aba703968b9/loop2/przedmioty-jako-egzemplarze/slice13-desktop-siedziba.png?raw=true)
![Headquarters with two clubs in the chest list, 360 px](https://github.com/mariusznazar/screenshots/blob/82446e42ff19e904e293cef5f50d8aba703968b9/loop2/przedmioty-jako-egzemplarze/slice13-phone-siedziba.png?raw=true)
![Character screen with the choice for the main hand open, 1280 px](https://github.com/mariusznazar/screenshots/blob/82446e42ff19e904e293cef5f50d8aba703968b9/loop2/przedmioty-jako-egzemplarze/slice13-desktop-postac.png?raw=true)
![Character screen with the choice for the main hand open, 360 px](https://github.com/mariusznazar/screenshots/blob/82446e42ff19e904e293cef5f50d8aba703968b9/loop2/przedmioty-jako-egzemplarze/slice13-phone-postac-pick.png?raw=true)
![Screen of a map run with the line of the gear, 1280 px](https://github.com/mariusznazar/screenshots/blob/82446e42ff19e904e293cef5f50d8aba703968b9/loop2/przedmioty-jako-egzemplarze/slice13-desktop-run.png?raw=true)
![Screen of a map run with the line of the gear, 360 px](https://github.com/mariusznazar/screenshots/blob/82446e42ff19e904e293cef5f50d8aba703968b9/loop2/przedmioty-jako-egzemplarze/slice13-phone-run-gear.png?raw=true)

### Underneath

Each kind the game's data mark as kept piece by piece is held as a list of pieces next to the plain counts in the chest, the backpack and the gear, and the saved game checks every number of a piece and that the counts and the pieces agree.

## For you to decide

### Needed from you

none

### Fix or let through

1. A fight with a club the character made, and the repair of a worn club, were never played in the running game. The fight and the repair are held by unit tests that run the same rules, and the screens were opened with a composed state, but the one browser run that tried a fight ended before the wolf's first possible attack. If a piece is lost or mixed up between making and striking in the live game, a player finds out on the first club they make: a club that does not hit with its own damage, or a repair that reads another club's wear. Playing it now costs a session with the local game and a round of review; undoing it, nothing. Making a task of it leaves the live path unplayed until someone plays it; undoing it, nothing. Letting it through accepts that risk; undoing it, a correction after a player met it. I recommend making a task of it, since the rules are held by tests and a live play needs a made stone, a rope and a stick first. Its weak point: the unit tests build their own states, so they cannot show a mistake in how the real screens hand a club to the rules. Play it in this request, make a task of it, or let it through? (Checks, 4)
2. The mutation run (the tool that breaks the code on purpose to see whether the tests notice) was not run on most of the code this change adds. It ran on the piece rules (118 changes caught, 32 not, 4 untested, each judged harmless) and on the changed lines of the saved-game load by the review of one slice (57 of 65 caught, the rest harmless today), and not on the strike, the wear, the trip, the gear and the instrument. If a test is too weak there, a later change can break these rules without a red test. Running it now costs a long run and possibly a round of tests and review; undoing it, nothing. Making a task of it costs a later session; undoing it, nothing. Letting it through leaves the strike, wear, trip and gear rules held only by their ordinary tests; undoing it, a correction after a break goes unnoticed. I recommend making a task of it, since each rule has tests written first and every review passed. Its weak point: the ordinary tests failing first is no proof they fail for every wrong change. Run it in this request, make a task of it, or let it through? (Checks, 6)
3. The review of the whole change read the index of everything it selected, but opened 14 of the 436 decisions in it whole; the eight new ones and the ones this change rewrites it read through their changed parts, and the unchanged ones the task names through their binding sentences. The review was resumed once and then read every guideline file and every invariant it had left unread; only decisions stayed partly read. If a changed decision contradicts one it did not open, nobody sees it until a later change meets both. Having a fresh reviewer read the rest costs a long review; undoing it, nothing. Making a task of it costs a later session; letting it through accepts the gap. I recommend letting it through, since the foundation check, the check of the instruction files and two later reviews of the foundation entries all passed. Its weak point: those checks compare the wording of entries, not their meaning against decisions nobody opened. Have a fresh reviewer read it, make a task of it, or let it through? (Checks, 7)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

4. The numbers a new club starts from are mine, chosen by reckoning and not measured: damage is drawn in a span of 4 around 12 (10 to 14 for a maker at the first level) and moves up by 1 for each level above the first; blows are drawn in a span of 6 around 20 (17 to 23) and move up by 2 for each level above the first; each rank of „Mocne wiązanie” adds 5 blows after the draw. The task asked the cycle to choose them and show them. The measurement of all maps did not change, because no map's best program strikes with a club today, so the numbers have not met a real test yet. They live in the game's data and change in one place.
5. The pieces of the chest stand on the team beside the chest, not inside it, because that spared files outside the slice that introduced them. Another place would only be a move later, before any game is saved in the new version.
6. The saved-game load accepts any club whose numbers are whole numbers of a sensible size and whose wear is below its blows; it does not hold a club to the span the draw could give. So a hand-made saved game can hold a club stronger than any the game makes. It is the player's own save, and holding it to the draw's span would discard saved games whenever the span's numbers are tuned.
7. The chest list in the headquarters follows the data's order of kinds and, within a kind, the order clubs came to the chest. With one kind kept piece by piece the two orders coincide; the day a second kind is added, the order across kinds is a choice for that task.
8. The damage shows in two more places than the task named: the line under the tiles of the character screen and the header of the open choice, and the name a screen reader reads for the tile, use the same words as the line of the map run („Tłuk — 16 z 22 ciosów, 14 obrażeń”). One decision of the cycle's own (the one about the words of the weapon in the hand) was widened to say so after the review of the last step found its text and the code disagreed. It was marked the cycle's own because no row of the task carries it; the row about the line of the gear on the map-run screen stands split between two decisions, since one would have exceeded the word limit.
9. A saved game in the new version is checked for more than the plan listed: besides counts and pieces agreeing, a slot that names one kind must hold a piece of that kind, and a weapon counted in pieces (the stick) is refused at or above its limit. These checks come from the review of the first slice and were added in a later one.
10. The phrase „a holder built by hand with counts alone keeps working” from the plan was narrowed to „keeps working where the code reads counts”: a run character built by hand without its lists of pieces throws in combat and in „Załóż”. No game function builds one, the type forbids it and the load refuses it; a tolerant copy would hide a state the game must never reach.
11. No glossary entry was written for the word „piece”, although it now means two things in the code: one unit of any item, counted, and one piece of a kind kept piece by piece. Both are meanings a reader of games gives the word, and the glossary asks entries only for words that mean something else than the field's reader expects. The review of the last step agreed. The cost is that the two meanings are told apart by their qualifier, not by a term. The foundation entries that name pieces say „of a kind kept piece by piece”.
12. Tests that hold a sentence of a decision by a quoted line were touched: 18 such lines in seven older test files were shortened to the unchanged start of their sentence because the sentences they quote were changed, and three lines were added in the last step to tests that already held a sentence without naming it. No test that checks an invariant was changed.

## Cost

The cycle ran 5 hours 30 minutes of joined working time, 1 hour 56 minutes of it waiting for tools, and used about 477 million tokens (465 million of them read from cache): about 281 million on the middle model, 155 million on the strongest, 40 million on the cheapest. Four rounds of a fix and its review stood on code and entries (one blocking finding each in the review of the second slice and in the review of the last step, the Minor findings of the review of the whole change, and the formatting failure of the first CI run), with the review of the whole change resumed twice. The full gate ran once on the cycle's own system, on the base (20 minutes); the final gate is CI, whose first run on the last head was red and was repeated after the fix. The table of stages is in the committed record, linked below.

## How to merge

Merge with a merge commit, not a squash or a rebase, since the link to the record of this cycle survives only in the commits that carry it.

The foundation has waited for a review through 74 merges since the tag of the last one, and an open line of that review stands in your backlog (the one named „Przegląd fundamentu loop2”). The review is the skill `the-way-review-foundation`, started in a session in this repository. Nothing in this request waits for it.

<details>
<summary>In your language (Polish)</summary>

**Stan: gotowe** — bramka końcowa (CI) przeszła na ostatniej głowie; trzy punkty poniżej czekają na Twoją odpowiedź (walka z zrobionym tłukiem nigdy niezagrana w działającej grze, przebieg mutacyjny większości zmienionego kodu, zakres czytania przeglądu całej zmiany).

## Co zobaczysz

Gra trzyma teraz każdy tłuk jako osobny egzemplarz z własnymi liczbami: ile obrażeń zadaje i ile ciosów zniesie, zanim pęknie. Dwa tłuki nie są już takie same. Gdy postać robi tłuk, liczby są losowane wokół wartości podstawowych (12 obrażeń, 20 ciosów), a umiejętność wytwarzania prostych narzędzi przesuwa losowanie w górę o jeden krok za każdy poziom ponad pierwszy. Umiejętność „Mocne wiązanie” dodaje teraz swoje ciosy przy wytworzeniu tłuka, ze stopni wytwórcy, a nie przy uderzeniu. Patyki, jagody, kamienie, sznur, mech, włókno i opatrunki zostają liczone w sztukach.

- **Ekran postaci.** Wybór zawartości ręki albo kieszeni wymienia każdy tłuk ze skrzynki zespołu jako osobną komórkę z ikoną, nazwą i liczbami, w kolejności przybycia do skrzynki. Nad otwartym wyborem stoją liczby tłuka, który trzyma ręka. Wiersz pod kafelkami brzmi na przykład „Tłuk — 16 z 22 ciosów, 14 obrażeń”.
- **Siedziba.** Lista skrzynki wymienia każdy tłuk w osobnej linii z jego liczbami.
- **Ekran przejścia.** Wiersz wyposażenia podaje tłuk w ręku z pozostałymi ciosami i, obok nich, jego obrażeniami. Wiersz plecaka, okno końca przejścia i listy planu wyprawy dalej liczą tłuki po rodzaju, na przykład „tłuk 2”.
- **Reguły gry.** Cios zadaje obrażenia tłuka w ręku i zużywa właśnie ten tłuk. Zużyty tłuk zachowuje zużycie w plecaku i skrzynce. Naprawa daje ciosy z powrotem tłukowi w ręku. Gdy gra sama wybiera tłuk (zabranie ze skrzynki na wyprawę, uzupełnienie pustej ręki, „Załóż”), bierze ten, który przybył pierwszy. Śmierć zabierająca wyposażenie zabiera tłuki niesione przez postać; tłuki w skrzynce zachowują zużycie.
- **Zapisy gry.** Zapis ma nową wersję, więc zapis starszej wersji nie jest czytany i zaczyna się nowa gra.
- **Balans.** Przyrząd balansu niesie egzemplarze tak jak gra. Pomiar wszystkich map (tryb progression) przed zmianą i po niej dał identyczne tabele: żadna mapa nie zmieniła miejsca w kolejności trudności i żadnej nie stroiłem.

## Do rozstrzygnięcia

### Potrzebne od Ciebie

none

### Napraw albo przepuść

1. Walka z zrobionym tłukiem i naprawa zużytego tłuka nie były zagrane w działającej grze. Obie rzeczy trzymają testy jednostkowe, a ekrany otwarto ze złożonym stanem, ale jedyny przebieg w przeglądarce, który próbował walki, skończył się przed pierwszym możliwym atakiem wilka. Jeśli egzemplarz zgubi się albo pomyli między wytworzeniem a ciosem, gracz zobaczy to przy pierwszym tłuku, który zrobi. Zagranie tego teraz kosztuje sesję z lokalną grą i rundę przeglądu; cofnięcie nic. Zadanie na później zostawia tę drogę niezagraną; cofnięcie nic. Przepuszczenie przyjmuje ryzyko; cofnięcie to poprawka po tym, jak gracz na nie trafi. Polecam zadanie na później, bo reguły trzymają testy, a żywa gra wymaga najpierw kamienia, sznura i patyka. Słaby punkt: testy jednostkowe budują własne stany, więc nie pokażą błędu w tym, jak prawdziwe ekrany oddają tłuk regułom. Zagrać teraz, zrobić z tego zadanie, czy przepuścić? (Checks, 4)
2. Przebieg mutacyjny (narzędzie, które celowo psuje kod, żeby zobaczyć, czy testy to zauważą) nie objął większości kodu dodanego przez tę zmianę. Przeszedł przez reguły egzemplarzy (118 zmian wyłapanych, 32 nie, 4 bez testów, każda oceniona jako niegroźna) i przez zmienione linie wczytania zapisu w przeglądzie jednego slice'a (57 z 65 wyłapanych), a nie przez cios, zużycie, wyprawę, wyposażenie i przyrząd. Jeśli test jest tam za słaby, późniejsza zmiana może zepsuć te reguły bez czerwonego testu. Uruchomienie teraz kosztuje długi przebieg i być może rundę testów i przeglądu; cofnięcie nic. Zadanie na później kosztuje późniejszą sesję. Przepuszczenie zostawia reguły ciosu, zużycia, wyprawy i wyposażenia pod samymi zwykłymi testami. Polecam zadanie na później, bo każda reguła ma testy napisane najpierw i każdy przegląd przeszedł. Słaby punkt: test padający najpierw nie dowodzi, że padnie przy każdej złej zmianie. Uruchomić teraz, zrobić zadanie, czy przepuścić? (Checks, 6)
3. Przegląd całej zmiany przeczytał indeks wszystkiego, co wybrał, ale otworzył w całości 14 z 436 decyzji z tego indeksu; osiem nowych i te, które ta zmiana przepisuje, przeczytał przez zmienione części, a niezmienione, które nazywa zadanie, przez zdania wiążące. Przegląd wznowiono raz, a potem przeczytał wszystkie wytyczne i niezmienniki, które zostawił; niedoczytane zostały tylko decyzje. Jeśli zmieniona decyzja przeczy takiej, której nikt nie otworzył, nikt tego nie zobaczy, dopóki późniejsza zmiana nie spotka obu. Świeży recenzent, który przeczyta resztę, kosztuje długi przegląd; cofnięcie nic. Zadanie na później kosztuje późniejszą sesję; przepuszczenie przyjmuje lukę. Polecam przepuścić, bo kontrola fundamentu, kontrola plików instrukcji i dwa późniejsze przeglądy wpisów fundamentu przeszły. Słaby punkt: te kontrole porównują brzmienie wpisów, a nie ich sens z decyzjami, których nikt nie otworzył. Świeży recenzent, zadanie na później, czy przepuścić? (Checks, 7)

### Akceptujesz przez scalenie

Scalenie przyjmuje te punkty; jeśli któryś nie pasuje, napisz który.

4. Liczby startowe nowego tłuka są moje, wybrane na oko i nie zmierzone: obrażenia losowane w przedziale szerokości 4 wokół 12 (od 10 do 14 dla wytwórcy na pierwszym poziomie) i przesuwane o 1 za każdy poziom ponad pierwszy; ciosy w przedziale szerokości 6 wokół 20 (od 17 do 23), przesuwane o 2 za poziom; każdy stopień „Mocnego wiązania” dodaje 5 ciosów po losowaniu. Zadanie kazało cyklowi je wybrać i pokazać. Pomiar wszystkich map się nie zmienił, bo żaden program wzorcowy nie bije dziś tłukiem, więc liczby nie przeszły jeszcze prawdziwego testu. Stoją w danych gry i zmienia się je w jednym miejscu.
5. Egzemplarze skrzynki stoją na zespole obok skrzynki, a nie w niej, bo to oszczędziło plików poza slice'em, który je wprowadził. Inne miejsce to tylko późniejsze przeniesienie, jeszcze przed zapisem jakiejkolwiek gry w nowej wersji.
6. Wczytanie zapisu przyjmuje każdy tłuk, którego liczby są liczbami całkowitymi rozsądnej wielkości, a zużycie jest poniżej ciosów; nie trzyma tłuka w przedziale, który dałoby losowanie. Zapis zrobiony ręcznie może więc zawierać tłuk mocniejszy niż jakikolwiek z gry. To własny zapis gracza, a trzymanie go w przedziale losowania kasowałoby zapisy przy każdym strojeniu przedziału.
7. Lista skrzynki w Siedzibie idzie w kolejności rodzajów z danych, a w obrębie rodzaju w kolejności przybycia. Przy jednym rodzaju trzymanym egzemplarzami obie kolejności się pokrywają; gdy dojdzie drugi, kolejność między rodzajami to wybór tamtego zadania.
8. Obrażenia widać w dwóch miejscach więcej, niż nazwało zadanie: wiersz pod kafelkami ekranu postaci, nagłówek otwartego wyboru i nazwa kafelka czytana przez czytnik ekranu mają te same słowa co wiersz ekranu przejścia („Tłuk — 16 z 22 ciosów, 14 obrażeń”). Jedna decyzja cyklu (o słowach broni w ręku) została poszerzona, bo przegląd ostatniego kroku znalazł rozjazd tekstu z kodem. Jest decyzją cyklu, bo żaden wiersz zadania jej nie niesie; wiersz o linii wyposażenia stoi rozdzielony między dwie decyzje, bo jedna przekroczyłaby limit słów.
9. Zapis nowej wersji jest sprawdzany surowiej, niż wymieniał plan: oprócz zgodności liczników i egzemplarzy miejsce nazywające jeden rodzaj musi trzymać egzemplarz tego rodzaju, a broń liczona w sztukach (patyk) jest odrzucana na granicy i powyżej. Te kontrole wynikają z przeglądu pierwszego slice'a i weszły w późniejszym.
10. Zdanie planu „ręcznie zbudowany posiadacz z samymi licznikami dalej działa” zawężono do „dalej działa tam, gdzie kod czyta liczniki”: postać biegu zbudowana ręcznie bez list egzemplarzy rzuca wyjątek w walce i w „Załóż”. Żadna funkcja gry takiej nie buduje, typ tego zabrania, a wczytanie odrzuca; tolerancyjna kopia ukryłaby stan, do którego gra nie ma prawa dojść.
11. Nie napisano wpisu w glosariuszu dla słowa „sztuka/egzemplarz” (angielskie „piece”), choć w kodzie znaczy dwie rzeczy: jedną jednostkę dowolnego przedmiotu w liczniku i jeden egzemplarz rodzaju trzymanego egzemplarzami. Oba znaczenia są takie, jakie nadaje słowu czytelnik gier, a glosariusz żąda wpisów tylko dla słów, które znaczą co innego, niż spodziewa się czytelnik dziedziny. Przegląd ostatniego kroku się zgodził. Koszt: dwa znaczenia rozróżnia przydawka, a nie hasło.
12. Dotknięto testów, które trzymają zdanie decyzji przez cytowaną linię: skrócono 18 takich linii w siedmiu starszych plikach testów do niezmienionego początku zdania, bo zdania, które cytowały, zmieniono, a w ostatnim kroku dodano trzy linie do testów, które trzymały zdanie, nie nazywając go. Żaden test sprawdzający niezmiennik nie został zmieniony.

## Koszt

Cykl zajął 5 godzin 30 minut wspólnego czasu pracy, w tym 1 godzinę 56 minut oczekiwania na narzędzia, i zużył około 477 milionów tokenów (465 milionów z pamięci podręcznej): około 281 milionów na średnim modelu, 155 milionów na najmocniejszym, 40 milionów na najtańszym. Cztery rundy poprawki z jej przeglądem dotyczyły kodu i wpisów (po jednym blokującym znalezisku w przeglądzie drugiego slice'a i w przeglądzie ostatniego kroku, uwagi drobne przeglądu całej zmiany oraz błąd formatowania w pierwszym przebiegu CI); przegląd całej zmiany wznowiono dwa razy. Pełną bramkę uruchomiono lokalnie raz, na bazie (20 minut); bramką końcową jest CI, którego pierwszy przebieg na ostatniej głowie był czerwony i został powtórzony po poprawce. Tabela etapów jest w zatwierdzonym rekordzie, linkowanym niżej.

## Jak scalić

Scal commitem scalającym, a nie squashem ani rebase, bo link do rekordu tego cyklu przeżywa tylko w commitach, które go niosą.

Fundament czeka na przegląd przez 74 scalenia od znacznika ostatniego, a otwarta linia tego przeglądu stoi w Twoim backlogu („Przegląd fundamentu loop2”). Przegląd to skill `the-way-review-foundation`, uruchamiany w sesji w tym repozytorium. Nic w tej prośbie na niego nie czeka.

</details>

## Technical changes

Twenty-nine commits, by slice or step (each item names its commits). Each item opens with what it concerns in plain words.

- **Foundation (a3512c15, 9fa4002b, a132f1bf).** The decision log gets eight new decisions about items kept piece by piece (D-469 to D-476) in a new section „Items kept piece by piece”, thirteen decisions change (D-22, D-23, D-144, D-145, D-179, D-311, D-379, D-380, D-451, D-457, D-458, D-461, D-467), and the *Verification* of 21 decisions was rewritten by the return step to name the tests that hold them.
- **Slice 1 (34472dad).** A mark on each item row (`keeping`) and the new module `src/browser/sim/pieces.ts` with the draw of a piece's numbers (`drawPiece`), a sixth random stream (`piece`) and the starting numbers on the club's row.
- **Slice 2 (89770a37, fix a978acfb).** Pieces in the chest (`Team.chestPieces`), the gear (`gearPieces`), the run's backpack and the combat result, a generator state for the draw, and saved game version 14 with a strict load. The fix lists the new test files in the mutation configuration.
- **Slice 3 (930d715c).** The reader of previous programs reads version 14 (tests only).
- **Slice 4 (d371c8f8).** A club is made as a piece and put on and taken into the hand as the first piece of the backpack.
- **Slice 5 (a3fd3754).** Strike damage, wear, break and repair at the piece in the hand; „Mocne wiązanie” at the making only; the earning loop and the judging start with the gear's pieces.
- **Slice 6 (73b3a41b).** Pieces go through the start of a run, its ends, the chest, a death and a judging.
- **Slice 7 (4890491a).** The pick of a slot lists each piece; a put-on takes the chosen piece.
- **Slice 8 (c2aadfba).** Counts of blows only for weapons counted in pieces; the load refuses counts, slots and pieces that disagree.
- **Slice 9 (5fb265ad).** The balance instrument carries pieces; one measurement of the mode progression before and after (tables in the record).
- **Slices 10 to 12 (f8806e66, f65137d8, 70096f0f).** The three screens.
- **Slice 13 (7223de64, 4cff637a).** The styleguide follows the screens; the three screens were checked in the browser at 1280 px and 360 px.
- **Slice 14 (54e84d1a, b0f82275).** The testing and saved-game guidelines name the new refusals; a chronicle test that had broken from slice 5 is repaired.
- **Fix of the Minor findings of the whole-change review (56c35703 to 2a125608).** One rule for the limit of blows of a weapon counted in pieces (the data's blows), the `skills` argument dropped from six functions, the fixtures with a club count cleaned, two expected clubs written out, the saved-game test document filled, a precondition relaxed.
- **Return step (7d4046a3, 9fa4002b) and its fix (a132f1bf).** Three `decision:` lines added to tests, the *Verification* of 21 decisions, a row for `pieces.ts` in the simulation guidelines, one sentence in the saved-game guidelines, and one clause in the decision about the weapon's words.

## Checks

1. **Final gate:** the CI run on the last head of this branch, which is the final gate; the cycle has no local time of it. The first run, on the head c7cf42ad (https://github.com/mariusznazar/loop2/actions/runs/46424621007), was **red**: `718 tests in 4 directories; failed: tests/quality (exit code 1)`, the one failing test `test_prettier_source_format`, which listed the formatting of three view test files (`tests/view/gear-lines.test.mjs`, `tests/view/hand-piece-words.test.mjs`, `tests/view/world-area.test.mjs`); the other directories passed. The fix is the commit 7f13c61a (layout only, reviewed `PASS`). The run on the new head 95fcda62 (https://github.com/mariusznazar/loop2/actions/runs/46427252123): the check `tests` **passed** in 6 minutes 4 seconds; it is the final gate. The record of the cycle holds only the first run's result, since the run on the head that removes the copy comes after the copy.
2. **Gate on the base (3c608252), run on the cycle's own system:** `python -B .the-way/task-cycle/gate_times.py --output ../task-cycles/przedmioty-jako-egzemplarze/gate_times.md -- npm test` in a checkout of the base, exit 0 in 1192.5 seconds. No check fails on the base, so a red test in CI is the change's. The check of the instruction files in that run: 0 errors, 0 warnings.
3. **Foundation check on the head:** `python -B .the-way/elements/common/foundation_check.py`, exit 0, 0 errors, no listed sentence.
4. **Not run: a fight with a made club and the repair of a worn club in the running game.** The one browser run that tried a fight ended before the wolf's first possible attack; the rules are held by unit tests that run them in process (the agent's cases are in the record's reports).
5. **Layout lists at 360 px (slice 13):** `contentWiderThanItsBox` and `outsideTheWindow` are not empty (scene, camp and figure pictures; the world-area box overshoots by 4 px at 1280 and 12 px at 360); the base gives the same two lists, so this is no fault of the change. The list of touch targets smaller than 48 px is empty and nothing scrolls sideways. Not measured in the browser: the worst case of the line of the gear (a club with three filled pockets and three-digit numbers) and the backpack line „tłuk 2”.
6. **Not run: the mutation run on the strike, wear, trip, gear and instrument code.** The tool ran on the piece rules (118 caught, 32 survived, 4 uncovered, each judged harmless) and, in the review of slice 8, on the changed lines of the load (57 of 65 caught).
7. **Reading of the review of the whole change:** it read the index of its selection and opened 14 of the 436 decisions in it whole; it read every guideline file the handoff named and 17 invariants whole after it was resumed once.
8. **Screenshots:** six, in the screenshots repository (the place the foundation settles), shown above.
9. **Own-work checks:** each slice's report names the requirement it judged weakest and the check made (the record's weakest-point checks); the progression tables before and after are in the record's reports.
10. **Working copies left:** logs of the executors of slice 9 and slice 14 in their own directories under `.runs/` of the task's worktree (ignored), and the check logs of slice 10 in the orchestrating session's scratch directory outside the repository. Nothing waits for them.
11. **Directories of earlier tasks kept:** none.
12. **Checks on the copy of the record (commit 1239b251), last runs:** `python -B .the-way/task-cycle/private_paths_check.py docs/task-cycles/przedmioty-jako-egzemplarze` exit 0 (2 runs; the first listed three paths in logs of a review, cleaned); `python -B .the-way/task-cycle/image_files_check.py docs/task-cycles/przedmioty-jako-egzemplarze` exit 0 (1 run); `python -B .the-way/task-cycle/remarks_check.py docs/task-cycles/przedmioty-jako-egzemplarze` exit 0 (1 run on the copy; 3 runs on the original, the last exit 0 after 36 items were copied word for word); `python -B .the-way/task-cycle/record_form_check.py docs/task-cycles/przedmioty-jako-egzemplarze` exit 0 (1 run on the copy; 2 on the original).
13. **This description:** form check `python -B .the-way/task-cycle/request_check.py … --task …` exit 0 (3 runs); private paths check on the description exit 0 (1 run).
## Foundation entries

- D-469 `projected`: the game's data say of each kind of item whether it is counted or kept piece by piece; a piece of the latter carries numbers of its own.
- D-470 `projected`: the numbers of a piece come from its maker and from chance at the moment it is made or won.
- D-471 `row 2`: every number the data give a kind kept piece by piece is a number of the piece, and the wear counts at the piece.
- D-472 `row 3`: the kind's number is the centre of an interval whose width is in the data; chance draws inside it; each skill level above the first moves it up by a bonus from the data.
- D-473 `row 4`: a branch of the tree the making grows that raises a number acts at the making, for good, from the maker; combat branches act at the blow.
- D-474 `row 5`: the chest and the backpack keep pieces in the order they came and the game takes the first.
- D-475 `row 7`: the chest list names each piece with its numbers in order of arrival; the end-of-run window and the trip lists count by kind.
- D-476 `row 9`: the game gives pieces by making only; one chance mechanism serves a made and a won piece.
- New section of the decision log: „Items kept piece by piece” (the decisions above sit in it; no existing section covers items kept piece by piece).
- Changed: D-22 `the plan's row` (the draw of a piece's numbers is a kind of draw of its own); D-23 (first that came); D-144 (damage of the piece in the hand); D-145 (wear counts at the piece, repair, the count stays for the stick); D-179 („Zabierz” and „Wynieś”); D-311 `row 8` (damage beside wear on the line of the gear, backpack by kind); D-379 („Mocne wiązanie” at the making); D-380 (the wear in the refusal of repair); D-451 (relation only); D-457 and D-458 (the piece that came first); D-461 `row 6` (a cell per piece, the numbers above the choice).
- D-467 `the cycle's`: the words of the weapon in the hand carry the piece's own limit and, for a piece kept piece by piece, its damage beside its wear, on the line of the gear of a map run and on the character screen (line under the tiles, header of the choice, name of the tile). No row carries it; it widens the earlier sentence after the review of the return step found the entry and the code disagreed.
- Row 1 (the mark in the data) has no entry: it is the `keeping` mark of each item row.
- Invariants: none written or changed. Surfaces and *Violated* marks: none.

## Minor findings

Findings that no fix made, with the reviewer's words and place (the earlier ones were fixed and are not repeated):

1. Review of the fix of the whole-change review — „A test claims to catch what it cannot.” `tests/sim/weapon-wear.test.mjs:184-200`: the comment says the case catches a bonus of „Mocne wiązanie” added to the limit of a weapon counted in pieces, but the case uses the stick, which carries no mark of binding; if the bonus were added back the case would stay green.
2. Same review — one sentence of the styleguide repeats its limit clumsily: `guidelines/styleguide-browser-view.md:1723-1724`, the clause about the counted weapon now reads „czytane z liczb przejścia, czyli z ciosów, które postać w tym przejściu straciła tym rodzajem broni, i z ciosów broni z danych”; unlike the character-screen sentence it no longer says the ranks add nothing.
3. Review of the return step — several clauses `tests:` name parts held only by tests that carry another decision's line `decision:` (D-470 `decisions.md:13210`, D-471 `:13223`, D-474 `:13262`, D-469 `:13195`, D-145 `:7175`, D-458 `:13088`); each part is held by a test that fails when the behaviour breaks, only the link by which an agent changing those decisions finds the tests is missing.
4. Same review — the row of `src/browser/sim/pieces.ts` in the table of the simulation guidelines (`guidelines/coding-simulation-module.md:26`) goes against the coding-guidelines template, which gives a file added after the audit no row until the guidelines are refreshed; the orchestrator's handoff asked for the row.
5. Same review, beyond the return step's range, within the task — `tests/view/character-gear.test.mjs:311-314`: the name and comment say the stick's limit follows the character's skills, while the assertion reads „Patyk — 5 z 8 ciosów”, the data's limit.
6. Review of the fix of the return step — the new sentence of the weapon's words writes the damage noun as a fixed „{d} obrażeń” while the game declines it („1 obrażenie”, „3 obrażenia”); every damage a club can draw today takes „obrażeń”.
7. Same review — the example of the first sentence of the same decision still reads „Tłuk — 14 z 20 ciosów”, words no club shows any more; the third sentence corrects it for every piece.
8. Review of the whole change, finding 7 — „The word „piece” has two meanings in the code, and no glossary entry tells them apart” (`Chest.pieces`, a record of counts, stands next to `Team.chestPieces`, a list of pieces with numbers). Left by decision (see item 11 above).

## Findings outside the task's scope

- Review of the whole change: whether the chest list of the headquarters, once a second kind is kept piece by piece, should order the pieces of all kinds by one arrival order rather than by kind in the data's order and arrival within a kind — no second kind exists in this task, and the decision binds the order within one kind.
- Review of the return step: the formatting tool's report on the decision log and one guideline, which concerns Markdown the formatter rule does not cover and stands at the base too; and a finding of the whole-change review that is not the return step's commits (already fixed).
- The simulation guidelines table lacks rows for `gear.ts`, `wear.ts`, `judging.ts` and `judging-record.ts`, added by earlier tasks; the guidelines' own refresh would add them.

## Course of the cycle

- **Task and sources:** one task of the second project plan of loop2 (items as pieces with numbers from the maker's skill and from chance, wear as a number of the piece); source: the task document accepted on 29 November 2026 (frozen copy in the record), the approved project definition and plan as the task quotes them.
- **Process pin:** unchanged at the commit the repository pins (45802dc2); the task does not move it.
- **Spec:** none; no open design choice at the start.
- **Route:** planned slices (fourteen), because the change crosses the simulation, the saved game, three screens, the balance instrument, the foundation entries and the styleguide; every slice had a mechanical check, three slices with a trust boundary (2, 3, 8) had a review of their own, the rest were judged by the review of the whole change.
- **Plan:** `plan.md` and `plan-size.md` in the record: fourteen slices, changed during the cycle by the orchestrator in the model class of slices 1, 4, 5 and 13, in the risk mark of slices 1 and 9, and in the owner of one test that broke from slice 5 on (given to slice 14).
- **Choices:** the cycle's other choices are listed in the questions table of the record; items 4 to 12 above are those the human may feel.
- **Blocking findings left:** none.
- **Record:** https://github.com/mariusznazar/loop2/tree/1239b251ebfcfecfbe0900e5800de7cb52c76276/docs/task-cycles/przedmioty-jako-egzemplarze (the commit 1239b251ebfcfecfbe0900e5800de7cb52c76276 adds it; the next commit removes it from the branch, so the request shows only the change; the table of stages is its stages.md)
