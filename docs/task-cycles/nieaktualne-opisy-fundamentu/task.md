---
title: "loop2: poprawić nieaktualne opisy w fundamencie"
status: draft
created: 2026-12-22
updated: 2027-01-01
tags: [zadanie]
related: "a note of the author's private notes"
---

## Po co to

- **Jak jest dziś:** część decyzji podaje powody i liczby, które przestały być prawdą.
- **Kto to odczuwa:** agenci, którzy na tych opisach opierają następne zmiany. Gracz niczego nie zauważy.
- **Co jeśli nic:** kolejna decyzja może stanąć na nieprawdziwym powodzie.

# loop2: poprawić nieaktualne opisy w fundamencie

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Część decyzji, niezmienników, faktów, przewodników i skilli mówi co innego niż gra na obecnym `main` albo podaje powód, który przestał być prawdą. Agenci, którzy na tych opisach opierają następne zmiany, dostają fałszywą podstawę. Gracz niczego nie zauważa.

### To do

Kody w nawiasach to pozycje przeglądu fundamentu i próśb o scalenie, wskazanych w „Context”. Zmiany decyzji stoją w całości w „Decisions in play”, każda przy swoim numerze.

1. Decyzje z „Decisions in play” dostają zmiany, które tam przy nich stoją. Linie `decision:` w testach, które cytują zmienione zdania, idą za nimi.
2. Człon `tests:` z pola *Verification* znika w decyzji, której zadanie zmienia zdania wiążące, samo *Verification* albo test, który trzyma jej zdanie, razem z jego linią `decision:`. Tak mówi szablon decyzji the way. Gdy zmienia się tylko uzasadnienie, *Rejected*, *Based on* albo *Relations*, człon zostaje. Zanim zniknie, autor sprawdza, czy każdą nazwaną w nim część trzyma test z linią `decision:`; część bez niej dostaje linię, a gdy testu nie ma, przechodzi do niesprawdzonych. Gdy nie zostaje niezmiennik ani niesprawdzona część, *Verification* to `none`.
3. Niezmienniki, `foundations/invariants.md`:
   - (F-58) `action-duration-minimum` zostaje wycofany, bo powtarza D-374 słowo w słowo. Obie linie `invariant:` w `tests/sim/skills.test.mjs` stają się liniami `decision: D-374`.
   - (F-41b) `account-client-outcomes` mówi tylko, skąd może pochodzić konto, które oddaje klient kont. Testy innych odpowiedzi niż konto trzyma sama linia `decision: D-117`.
4. Mapa części, `foundations/part_map.md`:
   - (F-59) `assets/sprite-sources/**` wchodzi do *Trust boundary* części `browser-view`, a tabela granic w `guidelines/testing.md` dostaje wiersz o tym katalogu, który wskazuje testy odmowy w `tests/craftsman-sprites.test.mjs`. Skrypt sklejający te obrazki nie jest nową drogą wejścia do `assets/sprites/`, więc odroczenie testu z D-273 zostaje.
   - (F-59) `agent-workflow` dostaje w *Depends on* `browser-view`, bo `.claude/skills/loop2-scene-art/preview.mjs` czyta obrazek sceny.
   - (loop2#155-3) Zdanie o `agent-workflow`, które zaczyna się od „It holds as well the skill to measure the balance”, nie podaje już czytania programów wzorcowych jako powodu zależności od `balance-tools`. Zależność zostaje, bo skill uruchamia przyrząd balansu.
   - (loop2#89-1) W zdaniu o `build-tools` „for a test of the test gate that needs a Docker daemon” staje się „for a test the gate runs that needs a Docker daemon”.
5. (loop2#151-7) Hasło `reading` w `foundations/glossary.md` nazywa odczyt w fakcie o otoczeniu bez słów „the third form”.
6. Fakty o otoczeniu, `foundations/environment_facts.md`:
   - (F-14, F-78) `loop2-host-installed-copies-agree` i `loop2-app-log-file-names` zaczynają się od „On 2026-11-14”.
   - (F-77) `eslint-recommended-rules`, `typescript-eslint-typechecked-rules`, `ruff-default-rules` i `shellcheck-default-bash-checks` podają liczbę i miejsce reguł zamiast pełnych list, w brzmieniu z F-77.
   - (F-79, F-80) `claude-code-hook-exec-form` i `claude-code-session-start-hook-output` dostają cytaty ze strony, która się zmieniła, nową kopię w archiwum i datę odczytu. W pierwszym „the project root where the session started” staje się „the directory the session started in”.
   - (loop2#239, punkt 5) Dochodzi fakt: Cloudflare nie zachowuje we wspólnej pamięci podręcznej pliku, którego nagłówek `Cache-Control` ma `private`, dopóki reguła pamięci podręcznej z ustawieniem Edge Cache TTL nie nadpisuje nagłówków serwera. Opiera się na nim D-660. Fakt `cloudflare-origin-cache-control` zostaje, bo mówi o czym innym: że Cloudflare nie usuwa `private` z nagłówka. Źródła, czytane 2027-01-01:
     - https://raw.githubusercontent.com/cloudflare/cloudflare-docs/210b0049bf37704aa47e8f3b156f1bc121e2e11c/src/content/docs/cache/concepts/default-cache-behavior.mdx § Default cache behavior — „unless an [Edge Cache TTL cache rule](/cache/how-to/cache-rules/settings/#edge-ttl) overrides the headers.” · „Cloudflare **does not** cache the resource when:” · „The `Cache-Control` header is set to `private`, `no-store`, `no-cache`, or `max-age=0`.”
     - https://raw.githubusercontent.com/cloudflare/cloudflare-docs/210b0049bf37704aa47e8f3b156f1bc121e2e11c/src/content/docs/cache/how-to/cache-rules/settings.mdx § Edge TTL — „Completely ignore any cache-control header on the response and instead cache the response for a duration specified in the timing dropdown.”
7. (F-11) Podpowiedź przy pasku odkrycia w `src/browser/sim/data/hints.ts` mówi „Przy każdym odkryciu gra staje. Często można wtedy dopisać regułę z tym, co postać poznała.” zamiast zdania z „żeby można było dopisać regułę”. Reszta podpowiedzi zostaje.
8. Przewodnik wyglądu, `guidelines/styleguide-browser-view.md`:
   - (loop2#236, punkt 2) Rola `page` w tabeli ról obejmuje też pasek pod obwódką fokusu przełącznika tempa.
   - (loop2#236, punkt 3) Punkt, który zaczyna się od „Gdy długie zdanie o stracie zostawia oknu mniej miejsca”, mówi, że okno wyższe od ekranu przewija się w środku.
   - (loop2#219-13) „w telefonie każda ich część” nie obejmuje paska zakładek; to samo poprawia komentarz w `src/browser/view/run-screen.tsx`.
   - (loop2#213-8) Wiersz *Good* reguły o fokusie nie mówi, że kontener ma fokus po samym przeładowaniu; bierze go przy następnej zmianie adresu.
   - (loop2#207-2) Dochodzi reguła, że liczbę łączy z jednostką albo rzeczownikiem spacja nierozdzielająca. Kod tak robi (`src/browser/view/knowledge-card-facts.ts`), a dziś nie mówi tego żaden zapis.
   - (loop2#243, N1 i M5) Wiersz *Good* strony rysunków mówi, że wiersze idą za wyborem mapy, a zdania o jej układzie nie powołują się na D-396 jak na regułę tej strony.
9. Komentarze i nazwy w kodzie:
   - (loop2#236, punkt 4) Trzy komentarze o tym, co samouczek zabiera z zasięgu, w `tutorial-tracker.ts`, `page-places.ts` i `tutorial-layer.tsx` w `src/browser/view/`, wymieniają wyjątek „Zamknij”.
   - (loop2#237) Komentarz przy `--scene-sky` w `src/browser/tokens.css` nazywa prawdziwe źródło koloru, a długi wiersz opisu w `tests/invariants/test_application_build_output.py` jest złamany.
   - (loop2#172-7) Komentarz `.app-main` w `src/browser/styles.css` mówi o szerokości okna mniej margines strony, jak D-280.
   - (F-73) Komentarz w `tests/view/memory-limit.mjs` podaje największy plik na imitacji dokumentu po podziale, 644 MiB, jak D-268; idą za tym jego „about twice”, „24 files” i „2.9 GiB”.
   - (loop2#213-7) Komentarz `focusContainer` w `src/browser/view/screen-registry.ts` i nazwa testu „leaves the ring to the browser” w `tests/view/screen-focus.test.mjs` mówią, że kod prosi o obwódkę, gdy pokazywała ją poprzednia kontrolka.
   - (loop2#233, punkty 8–10) Typ `CarriedLoad` i jego rola mają nazwę, która obejmuje też „Zacznij od nowa”; test w `tests/sim/content-revision.test.mjs` nie opisuje usuniętego wciągania programów; komentarz przy przeniesieniu zapisu na miejsce poprzedniego w `src/server/saved-game-access.ts` wymienia przypadki tak jak D-210 i D-399.
   - (loop2#243, N6, M1 i M2) Napis „obecny” stoi w jednym miejscu, z którego biorą go skrypt i strona rysunków. Komentarz w `tests/view/drawings-motion.test.mjs` nie powołuje się na opis cyklu, a miejsca, które powołują się na D-600 w sprawie, o której ona nie mówi, przestają to robić.
10. (loop2#199-11) `.git-blame-ignore-revs` dostaje commity `acc52c903`, `479f426de` i `ff5ecc5db`, które tylko formatują.
11. Testy i skrypty:
    - (loop2#242) Test zakładek w `tests/browser/screen-acts.test.mjs` obiecuje w nazwie pasek na górze i zakładki w zasięgu dotknięcia, a nie każdą zakładkę na widoku. Nie przechodzi, gdy strony nie da się przewinąć palcem, bo jest zablokowana.
    - (loop2#243, N2, N4 i N5) Przypadki odmowy w `tests/png-check.test.mjs` sprawdzają powód, a nie samą nazwę pliku; dziś plik stoi w przepisie testów integracyjnych w `guidelines/testing.md`, choć jest testem jednostkowym, więc przechodzi do pola *Files* przepisu testu jednostkowego; odmowa katalogu o nazwie z końcówką `.png` ma test.
    - (loop2#246) Plik o nazwie z `#`, `?` albo `%` kopiuje się cały przy arkuszach stylów, krojach i ikonach w `scripts/static-files.mjs` i `scripts/kitchen-sink.mjs`. Obrazek o takiej nazwie nie przechodzi kontroli listy rysunków w `scripts/drawings.mjs`.
12. Skille, każdy w obu kopiach (`.claude/skills/` i `.agents/skills/`):
    - `loop2-play`: cały skill porównany z ekranami uruchomionej gry i poprawiony tam, gdzie mówi co innego; mówi też, że stałe testy w przeglądarce nie widzą paska przewijania (loop2#242).
    - `loop2-scene-art`: zdanie, że klatka nagrania ma kolor w połowie rozdzielczości, sprawdzone na prawdziwej klatce i w razie potrzeby poprawione; opis etykiety wariantu mówi, że `obecny` jest odrzucane (loop2#243, N3).
    - `loop2-deploy`, `references/setup_and_secrets.md`: lista limitów, na które uważa testujący, obejmuje pięć próśb o wiadomość z jednego adresu sieciowego („per client address”) w ciągu godziny (loop2#239, punkt 4).

13. (Sekcja G) Zdania z obu list „Sekcja G” na końcu „Decisions in play” dostają nowe brzmienie. D-146, D-216 i D-221 zostają bez zmian.
14. (loop2#213-6) Gra zostaje. Przewodnik wyglądu, tam gdzie mówi o „Spróbuj ponownie” jako o jedynym wyjątku, mówi, że ekran otwarty klawiszem nie pokazuje obwódki, gdy naciśnięty przycisk zniknął razem z poprzednim ekranem, na przykład „Wejdź” na ekranie Mapy. Tak samo mówi komentarz `focusContainer` z punktu 9.

### Acceptance criteria

- Poza zdaniem z punktu 7 gracz nie widzi żadnej zmiany.
- Każda zmieniona decyzja mieści się w 600 słowach zdań wiążących; D-40 ma ich dziś 598, D-340 596, D-310 573.

### Questions to settle

- 1. Czy niezmiennik `resurrection-renewal` podzielić na kilka? (loop2#166-4)
  - Answer: nie, zostaje jednym wpisem.
  - Not chosen: podzielić — 34 linie testów do przypisania na nowo, a pomyłka w przypisaniu jest cicha.
  - Source: doradca dnia za autora, 2027-01-01: „1 a”; niepotwierdzone przez autora.
- 2. Co zrobić z wyliczeniami miejsc w decyzjach o całym widoku (F-55), skoro D-508 czeka na los sekcji D?
  - Answer: poprawić teraz samą D-276, a D-508 zostawić.
  - Not chosen: odłożyć całe F-55 — nowa zakładka dalej wymaga zmiany dwóch decyzji. Zrobić całość teraz — D-508 może zaraz wypaść z dziennika i praca przepadnie.
  - Source: doradca dnia za autora, 2027-01-01: „2 b”; niepotwierdzone przez autora.
- 3. Czy uruchamiać sprawdzanie testów celowymi błędami na wczytywaniu zapisu? (loop2#227-2)
  - Answer: nie w tym zadaniu; uwagę trzyma doradca dnia na swojej liście.
  - Not chosen: zostawić w zadaniu — długi przebieg i możliwe nowe testy w zadaniu, które poprawia opisy.
  - Source: doradca dnia za autora, 2027-01-01: „3 a”; niepotwierdzone przez autora.
- 4. Czy to zadanie bierze „Sekcję G. Poprawki brzmienia” przeglądu?
  - Answer: tak, obie grupy poza D-146, D-216 i D-221. W D-309, D-337 i D-344, gdzie gra robi co innego niż decyzja, poprawia się decyzję według gry.
  - Not chosen: wziąć same słowa — kilkanaście zdań dalej mówi więcej albo mniej, niż robi gra. Nie brać — teksty dalej mylą agentów, a późniejsze zadanie otworzy te same decyzje drugi raz.
  - Source: autor, 2027-01-01, przekazane przez doradcę dnia: „1a 2a”, gdzie 1 to to pytanie.
- 5. Czy po wejściu na ekran klawiaturą gra ma pokazać obwódkę wokół ekranu? (loop2#213-6)
  - Answer: nie, gra zostaje, poprawia się przewodnik wyglądu.
  - Not chosen: pokazać obwódkę wokół całego ekranu — zmiana kodu i testu, a obwódka wskazuje coś, czego nie da się nacisnąć.
  - Source: autor, 2027-01-01, przekazane przez doradcę dnia: „1a 2a”, gdzie 2 to to pytanie.
- 6. Czy zdania D-417 o koszcie obrazka sceny i odczytu tekstu opierają się na pomiarze? (loop2#144-1)
  - Answer: nie, to wyliczenie i oszacowanie. Obraz ekranu 1280 × 800 to około 1334 tokeny, a wycinek sceny 400 × 240 około 135, oba z wzoru w dokumentacji modelu. Odczyt tekstu gry miał 5184 znaki, czyli około 1300 tokenów przy przyjętych czterech znakach na token.
  - Source: `a private note of the author`, „Koszt w tokenach”, 2026-11-01.

## Context

- Przegląd fundamentu, z pełnym uzasadnieniem każdej pozycji F i grupy R-4: `a private note of the author`. Numery wierszy w nim są sprzed projektów 3–7; miejsce znajduje się po cytacie.
- autor przyjął F-7, F-11, F-14, bloki F i G (F-49–F-75), F-77–F-80 i grupę R-4 według zaleceń przeglądu, 22.12.2026. Krytyka: a note of the author's private notes, punkt 11.
- Uwagi z próśb: „Minor findings” i „Findings outside the task's scope” w opisach https://github.com/mariusznazar/loop2/pull/233, 236, 237, 239, 241, 242, 243 i 246.
- Każdą pozycję sprawdzono 2027-01-01 na `main` 0b3b7d76a. Odpadły, bo `main` już je poprawił: F-38, F-39, F-40, F-63, F-66, F-74, F-75, loop2#155-4, #167-8, #183-5, #195-10, #213-4, #215-6, #219-11, #231-14, #231-18, D-322 i skrypt lasu z #237, oba punkty z #241, uwagi o próbnym ruchu i o D-711 z #246 oraz ikona karty przeglądarki.
- F-50, F-57, F-61, F-62, F-68 i F-69 niosły zadania projektu 3. F-76 czeka na zmianę szablonu w the way.
- Wdrożenie rusza po scaleniu zadania balans-projektu-6. Zmienia ono D-448, D-449, D-980, D-1023 i D-1030, z których to zadanie rusza tylko D-448 (*Rejected*, sekcja G), na tekście po tamtym scaleniu.
- Nowej decyzji zadanie nie przewiduje. Gdyby cykl jej potrzebował, najpierw pyta o zakres numerów.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

Cytat to słowa z `main` 0b3b7d76a, a po „→” stoi zmiana.

**Zdania wiążące**

- D-03 (F-52): „except a screen D-265 leaves in the browser's DOM APIs until a task moves it” → „except the panel that stands in place of a card React took down (D-265, D-323)”.
- D-04 i D-532 (F-51): „Besides the sources D-04 names, the browser view draws the game only from these memories, none of them in the game state or the save” → warunek zamiast zamkniętej listy: widok może rysować także z pamięci strony albo trwałej pamięci przeglądarki, jeżeli nie wchodzi ona do stanu gry ani do zapisu i nazywa ją decyzja tej rzeczy. Akapit D-532 o scenie zostaje. Zdanie D-04 „and from the memories that the decision D-532 names” idzie za tym. Stan jednego ekranu trzymany w jego własnym komponencie nazywa już D-407, więc nie wymaga dalszych dopisków. *Rejected* D-532 traci powód o niepełnej liście.
- D-518 (F-51): zyskuje zdanie, że trwający pokaz wyboru reguły jest pamięcią strony; D-502 tak samo mówi o wybranej zakładce Siedziby.
- D-40 (loop2#211-6): „`text-label` the name of a field, a date, or a word joining conditions” → „the name of a field, a date, a number or measure beside the content, or a word joining conditions”. Miejsce w limicie daje skrót bez zmiany sensu: w akapicie o pasku drugie „The button of a cell of the body row (D-44) takes” → „That button takes”. Wiersz `text-label` w tabeli ról przewodnika wyglądu mówi to samo.
- D-44 (loop2#213-5): lista rodzajów wspólnego przycisku „the button in its kinds (the plain button, …)” → wymienia też zwijak (D-500).
- D-275 (F-53): „„Nie pamiętam hasła”, „Wróć do logowania” and „Anuluj” of the login card” → dochodzi „Anuluj” pod polem nowej postaci na Siedzibie.
- D-276 (F-55): „Drużyna and Skrzynka of Siedziba, Wyposażenie and Umiejętności of Postać, Krainy, Co daje and Postęp of Mapy, Czynności, Przedmioty, Stworzenia and Umiejętności of Wiedza, Kronika and Teren under the world of a map run and, in the phone layout, Program, Kronika, Plecak and Teren of a map run” → znika; zdanie mówi, że zakładki ekranu nazywa decyzja tego ekranu. Zanim zniknie, autor sprawdza, że każdy z tych ekranów ma taką decyzję; zakładki, których nie nazywa żadna, zostają w D-276. Testy, które cytują wyliczenie, cytują decyzję ekranu.
- D-310 (F-49 i punkt 15 dawnego opisu): „the one of combat comes first, then the world and the backpack, then the nature energy, and a branch the character did not buy after them” → bez członu o gałęzi i z dodatkiem, że powód reguły spoza repertuaru stoi przed tymi trzema.
- D-338 (F-7): „A manual map run keeps a chronicle of what happened in it” → dodaje, że z walk stoi w niej opis ostatniej (D-147).
- D-340 (loop2#182-3): „The start of each action of the character gives an entry of the chronicle” → „The start of each action of the character outside an encounter”.
- D-414 (loop2#136-3, #136-6): „each time with both commits and the repair command” → „each time with the pinned commit, what `.the-way` stands on, and the repair command”; w *Rationale* „git missing or no submodule pinned” → „git missing, no repository, or no submodule pinned”.
- D-507 (F-54): lista „are destructive buttons (D-44)” → dochodzi osobne zdanie: przycisk, który potwierdza czynność przycisku niszczącego, jak „Tak, zablokuj”, też jest niszczący.
- D-526 (F-56): „One hint of the tutorial (D-482) stands at a time” → dochodzi zdanie, że na ekranie zakończonego przejścia mapy albo podróży nie stoi żadna podpowiedź, także przy otwartej tam edycji. Trzymający to test w `tests/view/tutorial-tracker.test.mjs` dostaje linię `decision: D-526`.
- D-600 (loop2#243, M3 i M4): „the frost, glow and specks of light it draws with no picture, are none of them” → „glow” nazywa poświatę Otuliny, a test strony rysunków dostaje linię `decision:` do tego zdania.

**Uzasadnienia, odrzucone drogi, powiązania i opisy sprawdzania**

- D-40 (F-65): „the dark bar has the same value as `highlight`, `divider` and `tile-edge` and is hardly visible on every row” → dzisiejszy stan: pasek bez progu kontrastu, widoczny około 2:1, a tła obu reguł to wybór z makiet.
- D-44 (F-67): „in the editor a red sign stands in every row” → znika, razem z „the earlier wording” i „two decisions changed” oraz odrzuconą drogą o przycisku w wierszu reguły.
- D-114 i D-408: bez zmiany, bo stoją w sekcji D przeglądu, której los nie jest rozstrzygnięty (loop2#239 punkt 3, loop2#134-11).
- D-128 (loop2#231-11): „What reveals an archetype stands in the data of the game map that places its figure” → mówi też, co trzyma pole `revealedBy` w danych archetypu: że nie jest on znany od początku gry.
- D-149 (loop2#215-14): „a circle on `panel` framed in `divider`” → bez zmiany; *Relations* dostaje „narrows D-40”.
- D-157 (loop2#239, punkt 2): „The sentence of a limit of D-105 also stands after a „Wyślij ponownie” that the limit of D-223 refuses” → bez zmiany; testy obu połówek tego zdania dostają linię `decision: D-157`.
- D-199 (loop2#212-7): „the three tiles of a tier standing side by side” → rząd, jaki gra ma dziś w danych.
- D-255 (F-70): „a solved map needs a tuned program that the repository does not hold”, „the repository holds no program that solves a map” i „a tuned program that the repository lacks” → znikają; dochodzi, że stan po rozwiązanej mapie daje też program wzorcowy z testów. Wybór zostaje.
- D-268 (F-73): „the largest file of tests, which peaked at 1076 MiB, would have only 1.4 times its peak as room” → odrzucenie opiera się na szczycie 1279 MiB sprzed podziału tego pliku. Limit zostaje.
- D-374 (F-58): „An action shortened by bought branches or by a tool lasts at least one game minute” → bez zmiany; *Verification* nie wymienia wycofanego niezmiennika.
- D-379 (loop2#212-8): „a bigger step for each rank of „Długi krok” in place of fewer ranks — no cost to the product known” → podaje koszt i drugą drogę, dwa stopnie po 3 minuty, z opisu https://github.com/mariusznazar/loop2/pull/212.
- D-386 (loop2#166-8): akapit o zużytych wskrzeszeniach → bez zmiany; *Relations* dostaje „derives from D-190”.
- D-405 (F-71): „the Node tests take about one minute” i „about 15 minutes” → liczby z F-71, z datą: etap Node 191–205 s, jego szczyt pamięci 5,1–5,7 GiB, bramka lokalnie 17–26 minut. Zdania, które z nich wynikają („nobody has measured that peak”, zysk około minuty, „the gate keeps that minute”), też się zmieniają; wybór zostaje.
- D-406 (F-72): „a run of the whole gate takes 23 to 31 minutes against 18 to 20 minutes” → mówi, że to pomiar wczesnej wersji bramki, i podaje późniejsze przebiegi z F-72: od 17 min 8 s do 26 minut, po naprawie z #228 około 19. To przebiegi równoległe, a nowego pomiaru po kolei nie ma, i zdanie to mówi.
- D-413 (loop2#135-2): „so a Linux machine is the one the tests of containers are made for” → „so a Linux machine runs the tests of containers without Docker Desktop”.
- D-417 (loop2#144-1): „A cropped picture of the scene costs far less than a picture of the whole screen, and a text read of the game is not cheaper than a screenshot of it” → „a text read of the game is not automatically cheaper”; zdanie mówi, że to ocena z wyliczenia, a nie pomiar, z liczbami z odpowiedzi 6, i że zapis tego wyliczenia nie jest dostępny dla czytelnika repozytorium.
- D-446 (F-64): „while the game has one archetype, the picture and the sign tell no character from another” → znika, jak i „once each has frames of its own”.
- D-480 (F-60): „the game has no action that throws a thing out of the backpack, so a player who writes no rule that uses the loot” → „so a player who writes no rule that uses the loot or throws it out (D-484)”.
- D-555 (loop2#237): „such as after its pictures have loaded, after a change of its size, after „Restart” and after a load” → bez zmiany; *Verification* nie pomija dwóch przypadków, których nie trzyma test, jeśli takie są.
- D-660 (loop2#239, punkt 5): „`private` keeps out of shared caches, the one in front of the server included” → bez zmiany; *Based on* dostaje nowy fakt z *To do* 6.
- D-476, przykład „the clubs of the game all made by „Wytwórz — tłuk”” (loop2#233, punkt 6): nazwa czynności pisana jak w grze.

**Sekcja G, lista pierwsza: zdania, których poprawka zmienia zasięg decyzji**

„Rozjazd” znaczy, że gra robi co innego, niż mówi decyzja, a poprawia się decyzję według gry, jak rozstrzygnął autor w pytaniu 4. „Luka” znaczy, że decyzja milczy o czymś, co gra robi.

| Decyzja | Dziś | Po zmianie | Co robi gra | Ocena |
|---|---|---|---|---|
| D-05 | „the `/api/` account and save routes” | „the `/api/` routes: account, save, the owner panel and the report of a browser failure” | Ten sam proces obsługuje też panel właściciela (`src/server/owner-routes.ts`) i zgłoszenie błędu przeglądarki (`/api/browser-failure`). | luka |
| D-24 | „attacking creatures with how often they attack, and resources stand in the map's data” | „attacking creatures with how often they attack, resources, the caps of what is carried in and out, the skills the map suppresses (D-120) and the figure of an archetype (D-541) stand in the map's data” | Dane mapy mają te pola, a także listę rzeczy, które na mapę nie wchodzą (`src/browser/sim/data/map-defs.ts`, typ `MapDef`); tę listę nazywa D-187. | luka |
| D-192 | „the predispositions of its archetype” | „the predispositions of its archetype and the resource its actions of a fight use up (D-1260)” | Dane archetypu mówią, czy w walce zużywa energię natury, czy wytrzymałość (`src/browser/sim/data/archetypes.ts`). Przegląd proponował samą energię natury, zanim doszła wytrzymałość. | luka |
| D-309 | „A rule with „Załóż” … is amber with neither reason” | „A rule with „Załóż” … never names either reason” | Reguła z „Załóż” nie podaje powodu „trwa walka” ani „tylko w walce”, ale gdy da się ją wykonać, nie jest bursztynowa. | **rozjazd** |
| D-331 | „the icon of the creature that attacks on it” | „the icon of the first attacker the map's data give” | Gra bierze pierwszego napastnika (`src/browser/view/strip-lines.ts`). Żadna mapa nie ma dziś dwóch, więc różnicy nie widać. | luka |
| D-337 | „while the backpack stays a line with no bar” | człon znika | Plecak stoi jako rząd plakietek pod nagłówkiem „Plecak {miejsca}/{limit}”. Tak mówi D-311, więc dwie decyzje sobie przeczą, a gra idzie za D-311. | **rozjazd** |
| D-338 | „in the area with the tabs under the world on the screen” | „in the area with the tabs under the world, and in the phone layout in its tab „Kronika” (D-515)” | W telefonie kronika ma własną zakładkę na pasku (`src/browser/view/run-screen.tsx`). | luka |
| D-344 | „„Las rozwiązany” or „Las — głębiej rozwiązany”” | „the completion text of the map from its data, such as „Las rozwiązany”” | Każda mapa ma własny tekst, na przykład „Zbocze — chata rozwiązana”. Decyzja dopuszcza tylko dwa. | **rozjazd** |
| D-407 | „the waiting screen and the rows of sentences” | „the waiting screen, the rows of sentences, the account card, the layer of the tutorial and the notice of a long catch-up (D-240)” | Karta konta, samouczek i komunikat „Przeliczam zdarzenia” mają własne korzenie Reacta. Przegląd nie wymieniał komunikatu. | luka |
| D-421 | „(`.section-heading`, `.group-heading`, `.group-heading-count`)” | dochodzi `.part-name` | Klasa stoi w `src/browser/styles.css` i używa jej kilka ekranów. | luka |
| D-439 | „the counts of blows the character holds (D-145) as they stand” | „the counts of blows the character holds outside a map run (D-145) as they stand” | W trakcie przejścia ocena bierze licznik postaci sprzed wejścia na mapę, nie z trwającego przejścia (`src/browser/sim/judging.ts`). | luka |
| D-528 | na zamknięcie menu „Konto” czeka tylko okno pierwszego nawiasu | dochodzi „as every window and every step that takes the screen out of reach does” | Czeka każde okno i każdy krok, który przyciemnia ekran (`src/browser/view/tutorial-tracker.ts`, `update`). | luka |
| D-529 | „where the menu „⋯” of the header of a map run (D-501) or a block over the screen that the player opened stands” | dochodzi „the menu „Konto” (D-285)” | Escape zamyka najpierw także menu „Konto” (`src/browser/view/controls/tutorial-reach.ts`, `OPENED_BLOCKS`). | luka |

Zostają bez zmian, jak radzi przegląd:

| Decyzja | Dziś | Co robi gra | Ocena |
|---|---|---|---|
| D-146 | Uzasadnienie mówi „A creature that the mage flees from”. | Kronika mówi „Wilk odleciał — starcie przerwane.”: ucieka stworzenie, nie mag. | **rozjazd** w słowach |
| D-216 | „wprawa z tego przejścia przepada” | Linia stoi też po śmierci na mapie, którą postać już rozwiązała, choć takie przejście nie daje wprawy (D-489). Po podróży gra mówi „z tej podróży”, czego decyzja nie wymienia. | **rozjazd** |
| D-221 | Mówi tylko o rozliczeniu śmierci. | Zwrot użycia wskrzeszenia po rozwiązaniu mapy gra rozlicza osobno (`settleCompletion` w `src/browser/sim/game.ts`). | luka |

D-164 `main` już poprawił, D-414 stoi wyżej w tym zadaniu, a D-408 należy do sekcji D i zostaje.

**Sekcja G, lista druga: same słowa, liczby i powody**

Stare i nowe brzmienie każdej pozycji daje przegląd, część „Same słowa”. `main` nie poprawił jeszcze:

- decyzji D-02, D-08, D-16, D-39, D-40, D-42, D-54, D-56, D-69, D-117, D-123, D-152, D-154, D-177, D-192, D-194, D-197, D-218, D-240, D-242, D-252, D-291, D-293, D-296, D-309 („the health of the mage”), D-317, D-320, D-337, D-349, D-355, D-363, D-367, D-397, D-398, D-411, D-446, D-448, D-454, D-466, D-491 i D-495, oraz linii `decision: D-267` w `tests/view/shared-controls.test.mjs`;
- hasła `wall` i niezmiennika `loop2-container-isolation`;
- faktów `openssh-authorized-keys-options`, `cc-by-3-adaptation-credit`, `cloudflared-image-identity`, `argon2-native-platform`, `express-session-store-contract` i `session-proxy-security`.

Z listy odpada dopisanie członu `tests:` do D-421, bo szablon decyzji już go nie zna; w D-421 zmienia się tylko linia `decision:` testu, jeśli cytuje zmienione zdanie. Z mapy części: `test-helpers` dostaje w *Depends on* `product-foundation`, a `build-tools` `deployment`. W `tests/flaky-tests.md` znikają numery linii 1234 i 1221 z opisu porażki w `tests/account-api.test.mjs`. Zdania z liczbami w D-207 i D-239 zmienia a note of the author's private notes, punkty 2 i 3, więc tych dwóch decyzji to zadanie nie rusza.

## Settlements to record

Candidates: 2 shown, 2 accepted — 2027-01-01

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Liczbę łączy z jednostką albo rzeczownikiem spacja nierozdzielająca. | guidelines: styleguide | „To do” 8, loop2#207-2; przyjął doradca dnia za autora 2027-01-01: „oba ustalenia tak”, niepotwierdzone przez autora | czy reguła obejmuje cały widok, czy tylko karty Wiedzy, których kod dziś jej używa |
| 2 | `private` nie pozwala Cloudflare zachować pliku we wspólnej pamięci podręcznej, dopóki reguła pamięci podręcznej nie nadpisuje nagłówka serwera. | environment fact | „To do” 6, loop2#239, punkt 5; przyjął doradca dnia za autora 2027-01-01, z warunkiem, niepotwierdzone przez autora | czy D-660 dostaje źródło i czy fakt podaje warunek |

## Out of scope

- Wpisy z sekcji D przeglądu („Wpisy dziennika, które nie są decyzjami”), dopóki nie zapadnie decyzja o ich losie.
- Masowe usuwanie opisów testów z decyzji, których to zadanie nie zmienia.
- Zachowanie gry, o które pyta grupa R-1 przeglądu, także przy D-242. Z drugiej listy sekcji G D-242 dostaje tylko powiązanie „derives from D-190”.
- Pomiary balansu.
- D-207, D-208, D-239, D-247, D-404 i niezmiennik `new-account-first-pass`: zmienia je zadanie o pomiarach po projektach 3, 6 i 7.

## Podjęcie

```text
/the-way-implement-task a private note of the author — zadanie: loop2: poprawić nieaktualne opisy w fundamencie
```
