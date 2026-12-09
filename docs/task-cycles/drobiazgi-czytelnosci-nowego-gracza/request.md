**State: ready** — the full test run (CI) passed on the last head; two items below wait for your answer.

## What you will see

Four small things that lose a new player now read better, and one that blocked typing is fixed.

- **The hints of the tutorial stand out.** A hint now lies on a block of its own deep fuchsia colour, a colour no other part of the game has, with lighter text and the same frame as before. Before, it was grey on grey and read as one more block of the game.
- **From the screen of a character to the maps.** Where the character stands in the camp, the frame that says what it does ends with the link "Wybierz mapę →", which opens the list of maps. It stands under the line of a stopped earning loop where there is one. It does not stand while the character is in a map run or in an earning loop, and the card of the character on the headquarters screen has none.
- **No button "Dodaj regułę z tym".** The band at a discovery and the window that ends a run no longer have the button, nor the sentence that explained why it was grey. The band keeps what was discovered, the sentence about the rule the game wrote, and "Wznów". The player adds a rule with "+ reguła", where they choose.
- **"Wytwórz" comes with the first piece of anything a recipe uses.** It used to come with the first moss, though a wolf's fang and skin or a stick could lie in the backpack long before. Now it comes with the first stick, berry, fibre, herb, stone, or the loot of a beaten creature that fits into the backpack. Loot lost for want of room does not bring it. The first moss still brings the bandage.
- **The name field of "Zapisz jako nowy program" is reachable.** The hint of the first change used to lie over the field, and the player could not type the name before closing the hint with "✕". Now the field stands before the hints, and the name can be typed with the hint still on the screen.

What the earlier "Wytwórz" changes in the course of the game, as measured on a program that picks up whatever lies around, over 300 starts of the same maps (the figures are of that program, not of every program): "Wytwórz" comes at the first stick, berry, fibre, herb, stone or wolf's loot instead of at the later of the first moss and the first piece of its own item. Together with it come the pairs that grow the crafting trees. With the first fibre: "Napraw", the tree of lighting a fire and the tree of simple tools. With the first stone or a wolf's loot: "Napraw" and the tree of simple tools. With the first herb: "Ucisk" and the tree of dressing small wounds. On the map Skraj lasu only the minute of "Wytwórz" changes (minute 30 instead of never on that map in the measured pass); no tree comes earlier or later there. On the map Las the tree of simple tools comes at a median of minute 30 instead of 150, and the tree of lighting a fire at 40 instead of 140. The tree of dressing small wounds stays at minute 100 but in 58 of 122 starts its discovery no longer holds "Wytwórz", which came earlier.

![The screen of a character in the camp with the link "Wybierz mapę →"](https://github.com/mariusznazar/screenshots/blob/0093481f6b444466f8bd299bdf2100651fb35134/loop2/drobiazgi-czytelnosci-nowego-gracza/postac-camp-1280.png?raw=true)

![The same screen in the phone layout](https://github.com/mariusznazar/screenshots/blob/0093481f6b444466f8bd299bdf2100651fb35134/loop2/drobiazgi-czytelnosci-nowego-gracza/postac-camp-phone.png?raw=true)

![A hint on the card of a map, on its own background](https://github.com/mariusznazar/screenshots/blob/0093481f6b444466f8bd299bdf2100651fb35134/loop2/drobiazgi-czytelnosci-nowego-gracza/mapy-hint1-1280.png?raw=true)

![Two hints in a map run](https://github.com/mariusznazar/screenshots/blob/0093481f6b444466f8bd299bdf2100651fb35134/loop2/drobiazgi-czytelnosci-nowego-gracza/run-hints-1280.png?raw=true)

![The name field of "Zapisz jako nowy program" above the hint](https://github.com/mariusznazar/screenshots/blob/0093481f6b444466f8bd299bdf2100651fb35134/loop2/drobiazgi-czytelnosci-nowego-gracza/name-field-hint-1280.png?raw=true)

![The band of a discovery with "Wytwórz" at the first stick, and "Wznów" alone](https://github.com/mariusznazar/screenshots/blob/0093481f6b444466f8bd299bdf2100651fb35134/loop2/drobiazgi-czytelnosci-nowego-gracza/band-wytworz-1280.png?raw=true)

![A hint in the phone layout](https://github.com/mariusznazar/screenshots/blob/0093481f6b444466f8bd299bdf2100651fb35134/loop2/drobiazgi-czytelnosci-nowego-gracza/mapy-hint-phone.png?raw=true)

### Underneath

The hint colour is a new background colour of the game's palette, checked against the contrast rules, and "Wytwórz" is now revealed by a new kind of discovery event kept in the game's data beside it. The button, its disabled-reason text and the code that built a rule from a discovery are deleted.

## For you to decide

### Needed from you

none

### Fix or let through

1. Some cases of the walk through the running game were not checked in a browser: the screen of a character after a stopped earning loop (the link under its stop line), the window that ends a run (the discovery as text with no button), the loot of a wolf bringing "Wytwórz", the phone layout of the hints other than the first, and the order of the link on a keyboard. Each is held by an automatic test, and the rest of the walk passed in Chromium on a computer and on a phone layout. If one is wrong, the player meets it on that screen: the link missing or shown in the wrong place, a button that should be gone, or a hint over a field. Checking them now costs a session with the game running and a round of review where something is found; undoing it, nothing. Making a task of the check leaves them unchecked until someone looks; undoing it, nothing. Letting it through accepts that risk; undoing it, a correction after a player meets it. I recommend letting it through, since each case is held by a test of its own. Its weak point: tests read the page's text and structure, not how it looks, so a wrong place or colour would pass. Check them in this request, make a task of it, or let it through?
   The steps of the check by hand, whose result you write down as a remark:
   1. Start the game, make a character do an earning loop on a solved map, and stop it. Open the screen of that character. The line of the stop should be the last but one, and the link "Wybierz mapę →" should stand under it.
   2. Send a character into a map and let it die or finish the map. The window that ends the run should name what was discovered in the last minute as text, with no button "Dodaj regułę z tym".
   3. In a map run, change the program, press "Zapisz jako nowy program" and type a name while the hint is on the screen, once on a computer and once at the width of a phone. The field should not be under any hint.
   4. On the screen of a character, press Tab until the link "Wybierz mapę →" is reached. It should come after the lines of the frame and before the gear.

   (Checks, 3)
2. Two things found outside this task. In the field "Nazwa programu", Enter does not save the name; only "Zapisz" does, so a player who types the name and presses Enter sees nothing happen. And two texts that guide the agents disagree on whether an agent with no human present may choose the value of a colour the task leaves to it; this cycle did choose one (item 3). Make a task of them?  (Findings outside the task's scope, 1 and 2)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

3. The colour of the hint's background is my choice, as the task left it: a deep fuchsia, farthest from every signal colour of the game. A calmer deep indigo was tried first and dropped, because its hue lies only 8 degrees from the colour of a program change that the game already treats as a signal. The margins of the fuchsia are thin: the frame reaches 3.08 against the required 3, and the small label text 4.52 against 4.5; a lighter fuchsia would break the frame. If you prefer the indigo, it is one value and one word of the decision to change.
4. The name field now stands before the hints in the column of the program, so that no hint lies over it. Hiding the hint while the field is open was the other way; it would make the player lose the hint they have not read yet, so I did not take it. Where the field opens, the hints lie one field lower, over the first rows of the program.
5. Two smaller choices. The link "Wybierz mapę →" is written in the lighter body text, not in the dimmer colour of "← Siedziba", since it is an invitation beside the lines of the frame. And pieces that enter the backpack from the chest at the start of a map run bring no "Wytwórz", because the chest holds only what an earlier collection already revealed.
6. Entries of the foundation that you did not see at the task document, each in one sentence. One says that the signal colours and every text colour stand as text on the new hint background too, with the contrast the game already requires. One says that the link from the screen of a character leads to the list of maps and keeps the touch size of the other links. One says that the new kind of discovery event stands in the data beside "Wytwórz". One says that the contrast rule now covers six backgrounds. One keeps, under the decision about the neutral colours, a pair of examples that agents will compare later changes with: a hint of the tutorial on the hint background whose hue no signal colour has complies, and a hint on the grey panel, on a signal colour, or in the hue of one of them violates. Two older entries lost a clause that read as refusing the new link, and the decision about the neutral colours lost two clauses that other entries state too, to stay within its length.
7. One automatic test of the rules of colour was changed: the test of the contrast between the colours now covers the sixth background, and it fails when a colour is missing or too close. Besides, several tests that hold a sentence of a decision quote its new wording (the band of a discovery, the window that ends a run, the chronicle, the scene, the tests of crafting). The foundation check lists no rule for a corrected sentence, and none of these tests was weakened: the ones that held the removed button were deleted or turned into "no button".

## Cost

About 1 hour 18 minutes of work so far, of which 50 minutes without waiting for tools: the author 52 minutes, the reviews 20 minutes. The author worked on Sonnet 5.5 and the reviews on Opus 5.5. The tokens counted are about 157 million on Sonnet and 41 million on Opus, almost all read back from the cache. One round of review had Minor findings, which one fix removed, and its review passed. The table of stages is in the record of the cycle (https://github.com/mariusznazar/loop2/tree/de047cdc361a689fcb030c499a42f58856513a12/docs/task-cycles/drobiazgi-czytelnosci-nowego-gracza/stages.md).

## How to merge

Merge in a way that keeps the commits, since the link to the record of the cycle survives only then. The foundation has waited for a review through 90 merges since the tag of the last review (60 is the threshold). The review is the skill `the-way-review-foundation`, started in a session in this repository, and the line "Przegląd fundamentu loop2 (`the-way-review-foundation`)" already stands in the backlog. Nothing in this request waits for it.

<details>
<summary>Po polsku</summary>

**Stan: gotowe do recenzji** — pełny przebieg testów (CI) przeszedł na ostatniej głowie; dwie pozycje poniżej czekają na Twoją odpowiedź.

## Co zobaczysz

Cztery drobiazgi, które gubiły nowego gracza, czytają się lepiej, a jeden, który blokował wpisywanie, jest naprawiony.

- **Podpowiedzi samouczka rzucają się w oczy.** Podpowiedź leży teraz na bloku we własnym, głębokim kolorze fuksji, jakiego nie ma nic innego w grze, z jaśniejszym tekstem i tą samą ramką co dotąd. Wcześniej była szara na szarym i wyglądała jak jeszcze jeden blok gry.
- **Z ekranu postaci do map.** Gdy postać stoi w obozie, ramka mówiąca, co postać robi, kończy się odnośnikiem „Wybierz mapę →”, który otwiera listę map. Stoi pod linią zatrzymanej pętli zarobkowej, jeśli taka jest. Nie ma go, gdy postać jest w przejściu mapy albo w pętli zarobkowej, a karta postaci na ekranie Siedziby go nie ma.
- **Nie ma przycisku „Dodaj regułę z tym”.** Pasek przy odkryciu i okno końca przejścia nie mają już przycisku ani zdania, które tłumaczyło, czemu był szary. Pasek zostaje z tym, co odkryto, zdaniem o regule dopisanej przez grę i „Wznów”. Regułę gracz dopisuje przez „+ reguła”, tam, gdzie wybierze.
- **„Wytwórz” przychodzi z pierwszą sztuką czegokolwiek, czego używa przepis.** Dotąd przychodziło z pierwszym mchem, choć kieł i skóra wilka albo patyk mogły leżeć w plecaku długo przed nim. Teraz przychodzi z pierwszym patykiem, jagodą, włóknem, ziołami, kamieniem albo łupem z pokonanego stworzenia, który mieści się w plecaku. Łup, który przepadł z braku miejsca, go nie przynosi. Pierwszy mech nadal przynosi opatrunek.
- **Pole nazwy przy „Zapisz jako nowy program” jest osiągalne.** Podpowiedź pierwszej zmiany leżała nad polem i gracz nie mógł wpisać nazwy, dopóki nie zamknął jej przyciskiem „✕”. Teraz pole stoi przed podpowiedziami i nazwę da się wpisać przy podpowiedzi wciąż na ekranie.

Co wcześniejsze „Wytwórz” zmienia w przebiegu gry, na programie, który zbiera wszystko, co leży, w 300 startach tych samych map (liczby dotyczą tego programu, nie każdego): „Wytwórz” przychodzi przy pierwszym patyku, jagodzie, włóknie, ziołach, kamieniu albo łupie z wilka, zamiast przy późniejszym z dwóch odkryć: pierwszego mchu i pierwszej sztuki własnego przedmiotu. Razem z nim przychodzą pary, które rosną drzewa wytwarzania. Z pierwszym włóknem: „Napraw”, drzewo rozpalania ognia i drzewo prostych narzędzi. Z pierwszym kamieniem albo łupem z wilka: „Napraw” i drzewo prostych narzędzi. Z pierwszymi ziołami: „Ucisk” i drzewo opatrywania małych ran. Na mapie Skraj lasu zmienia się tylko minuta „Wytwórz” (minuta 30 zamiast nigdy na tej mapie w zmierzonym przebiegu); żadne drzewo nie przychodzi tam wcześniej ani później. Na mapie Las drzewo prostych narzędzi przychodzi w medianie w minucie 30 zamiast 150, a drzewo rozpalania ognia w minucie 40 zamiast 140. Drzewo opatrywania małych ran zostaje w minucie 100, ale w 58 z 122 startów jego odkrycie nie zawiera już „Wytwórz”, które przyszło wcześniej.

### Pod spodem

Kolor podpowiedzi to nowy kolor tła w palecie gry, sprawdzony przez reguły kontrastu, a „Wytwórz” odsłania teraz nowy rodzaj zdarzenia odkrycia, trzymany w danych gry przy nim. Przycisk, tekst jego wyłączenia i kod, który budował regułę z odkrycia, są usunięte.

## Do rozstrzygnięcia

### Potrzebne od Ciebie

none

### Napraw albo przepuść

1. Część przypadków przejścia przez działającą grę nie została sprawdzona w przeglądarce: ekran postaci po zatrzymanej pętli zarobkowej (odnośnik pod linią zatrzymania), okno końca przejścia (odkrycie jako tekst, bez przycisku), łup z wilka przynoszący „Wytwórz”, układ telefonu dla podpowiedzi innych niż pierwsza i kolejność odnośnika na klawiaturze. Każdy trzyma automatyczny test, a reszta przejścia przeszła w Chromium na komputerze i w układzie telefonu. Jeśli któryś jest zły, gracz trafi na to na tym ekranie: odnośnik brakuje albo stoi w złym miejscu, przycisk, który miał zniknąć, został, albo podpowiedź leży nad polem. Sprawdzenie ich teraz kosztuje sesję z działającą grą i rundę recenzji, gdy coś się znajdzie; cofnięcie nic. Zrobienie z tego zadania zostawia je niesprawdzone, aż ktoś spojrzy; cofnięcie nic. Przepuszczenie przyjmuje to ryzyko; cofnięcie to poprawka po tym, jak gracz na to trafi. Polecam przepuścić, bo każdy przypadek trzyma własny test. Słaby punkt: testy czytają tekst i budowę strony, nie wygląd, więc zły kolor albo miejsce by przeszły. Sprawdzić je w tym żądaniu, zrobić z tego zadanie czy przepuścić?
   Kroki sprawdzenia ręcznego, którego wynik zapiszesz jako uwagę:
   1. Uruchom grę, puść postać w pętli zarobkowej na rozwiązanej mapie i zatrzymaj ją. Otwórz ekran tej postaci. Linia zatrzymania ma być przedostatnia, a pod nią ma stać odnośnik „Wybierz mapę →”.
   2. Wyślij postać na mapę i pozwól jej zginąć albo skończyć mapę. Okno końca przejścia ma nazwać to, co odkryto w ostatniej minucie, jako tekst, bez przycisku „Dodaj regułę z tym”.
   3. W przejściu zmień program, naciśnij „Zapisz jako nowy program” i wpisz nazwę przy podpowiedzi na ekranie, raz na komputerze i raz w szerokości telefonu. Pole nie ma leżeć pod żadną podpowiedzią.
   4. Na ekranie postaci naciskaj Tab, aż dojdziesz do odnośnika „Wybierz mapę →”. Ma być po liniach ramki, a przed wyposażeniem.

   (Checks, 3)
2. Dwie rzeczy znalezione poza tym zadaniem. W polu „Nazwa programu” Enter nie zapisuje nazwy, robi to tylko „Zapisz”, więc gracz, który wpisze nazwę i naciśnie Enter, widzi, że nic się nie dzieje. Oraz dwa teksty prowadzące agentów mówią różnie, czy agent bez człowieka może wybrać wartość koloru, który zostawiło mu zadanie; ten cykl jeden wybrał (pozycja 3). Zrobić z tego zadanie? (Findings outside the task's scope, 1 i 2)

### Akceptujesz przez scalenie

Scalenie przyjmuje te pozycje; jeśli któraś Ci nie odpowiada, powiedz która.

3. Kolor tła podpowiedzi to mój wybór, bo zadanie go zostawiło: głęboka fuksja, najdalej od każdego koloru sygnałowego gry. Spokojniejszy głęboki indygo próbowałem pierwszy i odrzuciłem, bo jego odcień leży tylko 8 stopni od koloru zmiany w programie, który gra już traktuje jak sygnał. Marginesy fuksji są cienkie: ramka dochodzi do 3,08 przy wymaganych 3, a mały tekst etykiety do 4,52 przy 4,5; jaśniejsza fuksja złamałaby ramkę. Jeśli wolisz indygo, to jedna wartość i jedno słowo w decyzji.
4. Pole nazwy stoi teraz przed podpowiedziami w kolumnie programu, więc żadna podpowiedź nie leży nad nim. Drugą drogą było ukrycie podpowiedzi na czas pola; gracz traciłby podpowiedź, której jeszcze nie przeczytał, więc jej nie wybrałem. Gdzie pole się otwiera, podpowiedzi leżą o jedno pole niżej, nad pierwszymi wierszami programu.
5. Dwa mniejsze wybory. Odnośnik „Wybierz mapę →” jest pisany jaśniejszym tekstem podstawowym, nie przyciemnionym kolorem „← Siedziba”, bo to zaproszenie obok linii ramki. A sztuki, które wchodzą do plecaka ze skrzyni na początku przejścia, nie przynoszą „Wytwórz”, bo skrzynia trzyma tylko to, co wcześniejsze zebranie już odsłoniło.
6. Wpisy fundamentu, których nie widziałeś przy dokumencie zadania, każdy jednym zdaniem. Jeden mówi, że kolory sygnałowe i każdy kolor tekstu stoją jako tekst także na nowym tle podpowiedzi, z kontrastem, którego gra już wymaga. Jeden mówi, że odnośnik z ekranu postaci prowadzi do listy map i trzyma rozmiar dotyku innych odnośników. Jeden mówi, że nowy rodzaj zdarzenia odkrycia stoi w danych przy „Wytwórz”. Jeden mówi, że reguła kontrastu obejmuje teraz sześć teł. Jeden trzyma, przy decyzji o kolorach neutralnych, parę przykładów, z którą agenci będą porównywać późniejsze zmiany: podpowiedź samouczka na tle podpowiedzi, którego odcienia nie ma żaden kolor sygnałowy, jest zgodna, a podpowiedź na szarym panelu, na kolorze sygnałowym albo w odcieniu jednego z nich ją łamie. Dwa starsze wpisy straciły zdanie, które czytało się jak odmowa nowego odnośnika, a decyzja o kolorach neutralnych straciła dwa zdania, które stwierdzają też inne wpisy, żeby zmieścić się w długości.
7. Zmieniono jeden automatyczny test reguł koloru: test kontrastu między kolorami obejmuje teraz szóste tło i pada, gdy kolor brakuje albo jest za blisko. Poza tym kilka testów, które trzymają zdanie decyzji, cytuje jego nowe brzmienie (pasek odkrycia, okno końca przejścia, kronika, scena, testy wytwarzania). Kontrola fundamentu nie wypisuje żadnej reguły z poprawionym zdaniem, a żaden z tych testów nie został osłabiony: te, które trzymały usunięty przycisk, usunięto albo zamieniono na „brak przycisku”.

## Koszt

Około 1 godziny 18 minut pracy dotąd, z tego 50 minut bez czekania na narzędzia: autor 52 minuty, recenzje 20 minut. Autor pracował na Sonnet 5.5, a recenzje na Opus 5.5. Policzone tokeny to około 157 milionów na Sonnecie i 41 milionów na Opusie, prawie wszystkie odczytane z pamięci podręcznej. Jedna runda recenzji miała drobne uwagi, które usunęła jedna poprawka, a jej recenzja przeszła. Tabela etapów jest w rekordzie cyklu (https://github.com/mariusznazar/loop2/tree/de047cdc361a689fcb030c499a42f58856513a12/docs/task-cycles/drobiazgi-czytelnosci-nowego-gracza/stages.md).

## Jak scalić

Scal tak, żeby zachować commity, bo odnośnik do rekordu cyklu przetrwa tylko wtedy. Fundament czeka na przegląd przez 90 scaleń od znacznika ostatniego przeglądu (próg to 60). Przegląd to skill `the-way-review-foundation` uruchomiony w sesji w tym repozytorium, a linia „Przegląd fundamentu loop2 (`the-way-review-foundation`)” już stoi w backlogu. Nic w tym żądaniu na niego nie czeka.

</details>

## Technical changes

The change is nine commits of the one author, one fix, and one commit of the return step, from base `214ed124`:

- Button removed (`dfe982b5`): `src/browser/view/discovery-rule.ts`, `ADD_RULE_REASON` in `src/browser/sim/data/hints.ts`, the `describedBy` property of `ReactButton`, `addDiscoveredRule` and the `opening` request of the program panel, `onAddRule` of the screen of a map run, the band, the end-of-run window and its lines, two rules of `src/browser/run-screen.css`; the tests `tests/view/discovery-rule.test.mjs` and `tests/view/add-rule-reason.test.mjs` deleted, the rest turned into "no button". D-122 edited, D-313 withdrawn.
- "Wytwórz" (`de37c193`): `ACTIONS.craft.revealedBy` is `{ kind: "ingredientCollected" }`, a new member of `Revelation` in `src/browser/sim/data/revelations.ts`; `src/browser/sim/understanding.ts` raises it where a gathering or a patrol puts a piece of an item some recipe uses into the backpack (`usedByARecipe`) and where the `looted` event of a beaten creature lists such a piece in `taken`; a piece in `lost` brings nothing. D-121 and D-128 edited.
- Link to the maps (`eb65189b`, `9866301e`): `src/browser/view/character-screen.tsx` and `character-screen.css`, `inCamp` in `src/browser/view/character-status.ts`; D-447 and D-280 edited, the styleguide rule of the screen Postać too.
- Name field (`ecb0664c`): in `RunHead` of `src/browser/view/program-panel.tsx` the stack of hints stands after the block of the name field.
- Hint background (`7a2db61f`, `9c6ca73d`): the role `hint` (`--hint: #4b004f`, fuchsia-950 of Tailwind 4.3.3) in `src/browser/tokens.css`, `.hint` in `src/browser/styles.css`, the kitchen-sink page `src/browser/kitchen-sink/role-samples.tsx`, `tests/invariants/test_design_token_contrast.py`; D-39, D-40, D-42, the invariant `design-token-contrast` and the styleguide edited.
- A comment still naming the button (`5754a94b`); a test killing the mutant of the loot check (`f34b0d7a`).
- Fix of the Minor findings of the review of the whole change (`bd62ba37`, `5ec5741f`, `7dade0a9`): a test with a recipe row used only beside another item (the mutant `some` → `every` in `usedByARecipe` died), `statusLine` calls `inCamp`, a comment returned above its test, one clause in D-447's *Rejected* and D-280's *Rationale*, the pair of D-40 and one clause of the styleguide rule of the hints without the colour's name.
- Return step (`92d3215f`): the pair of D-40 keeps only the part no test holds.

What the earlier "Wytwórz" changes in the course of the game, with the table of the author's probe: the corrected *Before* column says that before the change the trees came at the later of the first moss and the first piece of their item. The probe and its output are in the record (`reports/author-probe_effect.mjs`, `reports/author-probe_effect.out`, and for the wolf `reports/author-probe_wolf.mjs`).

## Checks

1. **Final gate:** the CI run of `.github/workflows/tests.yml` on the last head of this request; the cycle ran no full test run on its own system and has no local time of it. Result on the last head `21b2ba7ad2c1fff174bee42fc9738b90f2d7a77d`: check `tests` — success, 7 min 12 s from its start to its end ([the run](https://github.com/mariusznazar/loop2/actions/runs/48277688167/job/148211812252)); no check failed or stayed unrun, and no check ran long.
2. **Failing before the change:** none; the list comes from the CI run on the merged request #205 (check `tests`, success in 9 min 56 s), read from its description, since the base is a merge commit with the tree of that branch's head.
3. **Not run:** the full `npm test` on the cycle's own system (the day advisor's start signal is required first, and CI is the final gate); the walk through the running game did not cover the cases of item 1 of *For you to decide*; StrykerJS ran on `src/browser/sim/understanding.ts` lines 417–505 (reviewer: 109 mutants, 105 killed, 4 survived, of which one — `understanding.ts:420` — was a real gap and is killed by `bd62ba37`: 9 killed, 0 survived on `usedByARecipe`; the other three are equivalent) and on no other file; the tests outside `tests/view`, `tests/sim` and `tests/balance` and the Python tests of the account server, the deployment and the agent workflow were run by no agent (the change touches none of their files); the table of roles of the kitchen-sink page was not looked at in a browser.
4. **Author's checks:** `npm run build` exit 0; `npm run typecheck` exit 0; ESLint and Prettier on the changed files exit 0; `node tests/quality/eslint-size-rules.mjs` exit 0; `node --test tests/view/*.test.mjs tests/sim/*.test.mjs tests/balance/*.test.mjs` exit 0, 4077 of 4077 at `9c6ca73d`; the invariant tests of the tokens (`test_design_token_contrast`, `test_design_token_sources`, `test_browser_view_token_values`, `test_application_build_kitchen_sink`) exit 0, 12 tests; `python -B .the-way/elements/common/foundation_check.py` exit 0, 0 errors; `python -B .the-way/instruction-files/check_instructions.py` exit 0, 0 errors, 0 warnings. The reviewer of the whole change: the same tests, 3882 pass.
5. **Own-work checks:** the author: lost loot does not reveal "Wytwórz" (a wolf test with a full backpack, and the mutant `every` for `some` of the loot check killed) and the name field is reachable with a hint standing (measured in Chromium: not `inert`, focus on the field, hint boxes under the field); the fix: the new test fails under the mutant and passes without it.
6. **Walk through the running game:** done by the author in Chromium at 1280 × 720 px with a mouse and at 360 × 740 px with touch; the link opens the list of maps with "Wybierz mapę z listy.", keeps the touch size (106.1 × 48 px) and starts where "W obozie" starts (corrected in `9866301e`), is absent in a map run going; a hint stands on `rgb(75, 0, 79)` with the text `rgb(212, 212, 216)`; the band at the first stick names "Wytwórz" with "Wznów" alone. Not checked: see *Not run* and item 1.
7. **Foundation check without `--skip-test-citations`:** `python -B .the-way/elements/common/foundation_check.py` exit 0, 0 errors, no `listed:` line.
8. **Records of the cycle:** the record is committed in `de047cdc361a689fcb030c499a42f58856513a12` and removed from the branch in the next commit (`21b2ba7a`). On the copy of the record: `python -B .the-way/task-cycle/private_paths_check.py docs/task-cycles/drobiazgi-czytelnosci-nowego-gracza` — 3 runs, the first exit 1 (17 places: the worktree path, the task note's path, two note links, paths outside the repository), the last exit 0; `python -B .the-way/task-cycle/image_files_check.py docs/task-cycles/drobiazgi-czytelnosci-nowego-gracza` — 3 runs, all exit 0; `python -B .the-way/task-cycle/remarks_check.py` — 3 runs on the original (the first exit 1, listing 6 items; the last exit 0) and 2 on the copy, both exit 0 (6 items other than none, 0 missing from the remarks); `python -B .the-way/task-cycle/record_form_check.py` — 2 runs on the original and 2 on the copy, all exit 0. On this description: `python -B .the-way/task-cycle/request_check.py` exit 0 and `python -B .the-way/task-cycle/private_paths_check.py` exit 0 (last runs).
9. **Working copies and directories left:** none; the script that removes finished tasks' worktrees (exit 0) removed the directory of the merged task `program-w-przejsciu-bez-kopii` and kept no directory of an earlier task for a decision.

## Foundation entries

- D-122 (edited, `row 1`): the band of a discovery holds "Wznów" alone and the end-of-run window names the discovery with no button; the *Rejected* keeps the button, the button with a place chosen by the player and the fixed sentence.
- D-313 (withdrawn, `row 1`): the button "Dodaj regułę z tym" is gone, because the game cannot know where in the player's program a rule made of the discovery belongs.
- D-306 (edited, `the cycle's`): the words "D-313 changed" removed from its *Rejected*, since a reference to a withdrawn number is refused by the foundation check.
- D-40 (edited, `row 2`, and `the cycle's` for the pair and for the *Rationale* sentences): a hint of the tutorial lies on the background `hint`, a hue no other background and no signal colour has, with its text in `text`; at 599 of 600 words, so the next change to it needs a split. The pair added: *complies* — "a hint of the tutorial on `hint`, whose hue no signal colour has"; *violates* — "a hint of the tutorial on `panel` or on a signal colour, or in the hue of one of them".
- D-42 (edited, `the cycle's`): every text role keeps 4.5:1 on `hint` too, and its frame 3:1.
- D-39 (edited, `the cycle's`): the signal colours stand as text on `hint` too.
- Invariant `design-token-contrast` (edited, `the cycle's`) and its test `tests/invariants/test_design_token_contrast.py`: six backgrounds, `hint` among them, hold every pair.
- D-447 (edited, `row 3`; *Rejected* clause in the fix, `the cycle's`): where the frame reads "W obozie", its last line is the link "Wybierz mapę →" to `#/mapy`, under the line of a stop; the card on Siedziba has none.
- D-280 (edited, `the cycle's`; *Rationale* clause in the fix): the link "Wybierz mapę →" leads from the screen Postać to `#/mapy` and holds the touch target.
- D-121 (edited, `row 4`): "Wytwórz" comes with the first piece of any item some recipe uses to enter a character's backpack, by "Zbierz", "Obchód" or as loot; lost loot brings nothing; the first moss brings the bandage.
- D-128 (its *Verification* edited, `the cycle's`): the new kind of revealing event stands in the data beside "Wytwórz".
- Tests that hold a sentence of a decision by a line `decision:` and were changed to quote its new wording: `tests/sim/discovery.test.mjs`, `tests/sim/craft-and-tend.test.mjs`, `tests/sim/tending.test.mjs`, `tests/view/chronicle.test.mjs`, `tests/view/end-question.test.mjs`, `tests/view/scene-picture.test.mjs`, `tests/view/scene.test.mjs`, `tests/view/end-window.test.mjs`, `tests/view/end-window-lines.test.mjs`, `tests/view/discovery-band.test.mjs`, `tests/view/run-screen.test.mjs`, `tests/view/item-verb-panel.test.mjs`, `tests/view/program-panel.test.mjs`. Rules of `guidelines/styleguide-browser-view.md` edited: the roles table, "Every background with its text", "Contrast of every pair", "States of shared controls", "Hints of the tutorial", "The screen Postać" and "The end-of-run window"; `guidelines/coding-browser-module.md` lost its row of `discovery-rule.ts`. No new topical section of the decision log, no new invariant, glossary term or environment fact.

## Minor findings

1. **Return step review** (`foundations/decisions.md`, D-40, line 5143): only the *complies* example of the hint was trimmed; the *violates* example still lists cases that the new hint test in `tests/view/shared-controls.test.mjs` (line 2308) already catches — a hint on `panel`, on a signal colour, framed in `divider` or in the colour of its text; the one case no test catches is a background with the hue of a signal colour. The entry still agrees with the code.

## Findings outside the task's scope

1. **Review of the whole change, outside the task** (`src/browser/AGENTS.md:9`): "without a human, name the missing or changed value in your report instead of choosing one." Read alone it forbids the value of `--hint` the author chose; read with the styleguide rule it points to (`guidelines/styleguide-browser-view.md:541-552` and `:569-571`, which let the task leave a value to the agent) it does not. The two texts should say the same in one place; this change is not the place.
2. **The walk of the author** (the field "Nazwa programu"): Enter does not save the name, only "Zapisz" does; the author did not touch that code and did not check it on the base, so it is not called a regression.
3. **Review of the whole change, declined to judge:** pieces of an ingredient that enter the backpack from the chest by the trip plan at the start of a map run bring no "Wytwórz" (the task names "Zbierz", the patrol and loot, and the chest holds only what a collection already revealed); an earning loop's map run discovers nothing, so ingredients it brings reveal nothing (untouched by the change).
4. **Task's own list of signal colours** names `selected` while the decision of the signal colours names `player-change` and not `selected`; the value of `hint` keeps clear of both.

## Course of the cycle

- **Task and sources:** task "drobiazgi czytelności dla nowego gracza", relation independent, refinement accepted 2026-12-08, point 5 added 2026-12-09; `main` at `214ed124`.
- **Process pin:** the-way at `1c4e3df4`; the task did not move it.
- **Spec:** none; the task leaves no open design choice (record, question Q-1).
- **Route:** one author without a plan, class `same` (Sonnet 5.5); the review of the whole change on the strongest class (Opus 5.5, fixed by a probe), one fix of the Minor findings and its review, the return step and its review.
- **Plan:** none.
- **Choices:** 8 of the author's choices and 2 of the orchestrator's, in the record's questions table and the author's report.
- **Blocking findings left:** none.
- **Record:** https://github.com/mariusznazar/loop2/tree/de047cdc361a689fcb030c499a42f58856513a12/docs/task-cycles/drobiazgi-czytelnosci-nowego-gracza
