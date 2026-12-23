---
title: "Ruch osobno od rysunku — jeden opis ruchu porusza każdą postacią, a gra wygląda jak dotąd"
status: draft
created: 2026-12-23
updated: 2026-12-23
tags: [zadanie, loop2]
related: ["the project's note", "the project plan", "the project definition", "the note of the combat task"]
---

# Ruch osobno od rysunku — jeden opis ruchu porusza każdą postacią, a gra wygląda jak dotąd

Status: ready for cycle
Project relation: plan item: plan_projektu_5_loop2.md — ruch-osobno-od-rysunku
Defect introduced by: none

## Description

### Need

- Cel zadania w planie (wiersz 12): „Dane gry opisują ruch postaci i rzecz w jej ręce osobno od rysunku, jeden opis porusza dzisiejszym magiem i rzemieślnikiem i przejmie go nowa postać, a gra wygląda jak dotąd; na tym opisie stoją ruchy walki, zbierania i pozostałych czynności.”
- Dziś ruch postaci to gotowe klatki w pliku, osobne dla maga i dla rzemieślnika. Każdy nowy ruch trzeba by więc rysować dla każdej postaci od nowa, a postać nie może niczego wziąć do ręki.
- Zadania 6 (walka), 7 (zbieranie) i 8 (pozostałe czynności) mogą iść obok siebie dopiero wtedy, gdy ten sposób opisywania ruchu jest gotowy.

### To do

1. Ruch postaci jest opisany w danych gry osobno od rysunku.
   - Pierwszy krok cyklu, w osobnym commicie, zapisuje podział postaci na części: głowę, tułów, dwie ręce i dwie nogi, z punktem dłoni i punktem obrotu. Numer tego commita cykl od razu podaje sesji `loop2-mag-i-wilk-wdrozenie`, która prowadzi zadanie 4, żeby warianty maga od początku pasowały do opisu.
   - Jeden opis porusza i magiem, i rzemieślnikiem, a nowa postać go przejmuje bez pisania ruchu od nowa.
   - Opis pasuje i do postaci złożonej z części, jaką będzie własny mag z zadania 4, i do postaci z gotowych klatek, jaką jest dzisiejszy rzemieślnik.
   - Opis mówi też, w której ręce jest rzecz i jak rusza się z ręką. Rzecz jest osobnym obrazkiem, a ten, kto gra ruch, może podać inną: to samo uderzenie służy każdej broni.
   - Rytm ruchu i to, czy się powtarza, stoją w jego danych. Ten, kto gra ruch, może dać mu mniej czasu, na przykład w krótkiej turze walki: wtedy cały ruch idzie szybciej, a nie urywa się w połowie. Gdy czasu jest więcej, ruch nie zwalnia.
   - Ruch, który się nie powtarza, stoi po skończeniu na swoim ostatnim obrazie, dopóki czynność albo tura trwa.
   - Dane mówią, kiedy ruch gra: w drodze, na miejscu czy tu i tu. Bez takiego wskazania gra na miejscu, jak dzisiejsze schylanie. W drodze grają na przykład „Eksploruj”, „Wędruj” i „Idź”, bo dla nich droga jest czynnością. Przy „Obchodzie” droga i ruch na miejscu mogą iść na przemian.
   - Każdy ruch wskazuje jeden obraz, na którym stoi, gdy system ogranicza ruch.
   - Zwierzę przejmuje opisy tylko w części: to, co da się zrobić z klatek, które ma. Pozę, której nie ma w jego rysunku, na przykład unik, trzeba mu dorysować. To zadanie żadnej nie dorysowuje.
2. Dzisiejszy mag i dzisiejszy rzemieślnik mają po dwie ręce, a każda może coś trzymać.
   - Ręce powstają z rysunku tej samej postaci, w jej kolorach.
   - Widać je tylko w ruchu z opisu. W staniu, chodzeniu, schylaniu i upadku postać zostaje na dzisiejszych klatkach.
   - Dzisiejsze klatki mają już ręce albo rękaw namalowane na tułowiu. W ruchu z opisu nie widać ich drugi raz obok nowych.
   - Gdy własny mag z zadania 4 jest już w grze, praca dotyczy jego, a nie rysunku, który zastąpił. Wybranego rysunku cykl nie zmienia bez Mariusza; dorysować mu to, czego wymaga ruch, wolno bez pytania, a prośba o scalenie pokazuje to w ruchu.
3. Scena wybiera ruch postaci w jednym miejscu, z danych.
   - Zadania 6, 7 i 8 dodają ruch czynności, zasobu albo tury walki samymi danymi. Żadne nie dopisuje do tego miejsca wyjątku dla swojej czynności.
   - Przez to miejsce przechodzą też dzisiejsze ruchy: stanie, chodzenie i schylanie. Czynność, której dane nie dają ruchu, wygląda tak jak dziś.
   - Postać w ruchu z opisu, razem z rękami i rzeczą, jest dla sceny jedną figurą. Cień pada od jej stóp, także cień uniesionej ręki i rzeczy. Poświata Otuliny leży pod całą figurą, także pod dalszą ręką. Plakietka stoi nad głową na dzisiejszej wysokości i nie skacze z ruchem.
4. Ruch próbny pokazuje, że opis działa.
   - Jest jeden, z rzeczą w ręce, i używa wszystkiego, co opis umie. Rzeczą jest prosty podłużny obrazek o dwóch różnych końcach, zrobiony do próby, bo po nim widać obrót i odbicie. Gra takiego nie ma: `sticks.png` to mały, płaski stosik. Ruch próbny nie udaje żadnej czynności gry.
   - Strona przeglądu rysunków (zadanie 2) pokazuje go w osobnym, podpisanym rzędzie przy magu i przy rzemieślniku, w obu wielkościach sceny. Przy wersji postaci, która nie ma rysunków potrzebnych do ruchu, stoi podpisana luka.
   - Prawdziwe ruchy, które potem wejdą do danych, strona pokazuje sama, bez zmiany jej kodu.
   - Ruchu próbnego i jego rzeczy nie ma w grze ani w plikach, które buduje `npm run build`. Usuwa go to z zadań 6, 7 i 8, które pierwsze da prawdziwy ruch obu postaciom.
5. Testy pilnują, że:
   - ten sam opis porusza magiem, rzemieślnikiem i postacią złożoną z części, zrobioną na potrzeby testu, a rzecz trzyma się ręki także wtedy, gdy postać jest zwrócona w lewo;
   - część opisu, którą da się wykonać z gotowych klatek, porusza też wilkiem;
   - ruch zapytany dwa razy o tę samą chwilę daje ten sam obraz, a przy ograniczonym ruchu stoi na swoim obrazie;
   - ruch w krótszym czasie idzie szybciej, w dłuższym nie zwalnia, a po skończeniu stoi na ostatnim obrazie;
   - ruch oznaczony jako „w drodze” gra, zanim postać dojdzie, a każdy inny dopiero na miejscu;
   - poświata Otuliny leży pod całą figurą, a cień uniesionej ręki pada od linii stóp;
   - ruch dodany samymi danymi jest w scenie wybierany, a czynność bez ruchu wygląda jak dziś.
6. Obie kopie skilla `loop2-scene-art` (`.claude/skills/` i `.agents/skills/`) mówią, jak dodać ruch, jak dać postaci rzecz do ręki i co musi mieć nowa postać, żeby przejąć ruchy. Lista plików obrazków w `README.md` obejmuje nowe pliki.

### Acceptance criteria

- Gra wygląda jak dotąd. Agent porównał obrazy sceny sprzed zmiany i po niej, w tej samej chwili, dla maga i dla rzemieślnika: stanie, chodzenie, schylanie zwrócone w obie strony, walkę, śmierć i Otulinę, w obu wielkościach sceny. Nie różnią się żadnym pikselem. Dzisiejsze testy sceny przechodzą bez zmiany oczekiwanych obrazów i miejsc.
- Agent obejrzał ruch próbny na stronie przeglądu, na obu postaciach, zwykły i przy ograniczonym ruchu, zwrócony w obie strony. Widać na nim, że rzecz jest w ręce, a piksele postaci i rzeczy są równe. Obrazy są w opisie prośby o scalenie.
- W zapisie cyklu stoi lista: każda czynność, którą cykl zastanie w danych gry, i to, z czego jej ruch da się złożyć tym opisem. Gdy którejś opis nie obejmie, cykl poprawia opis, zanim się skończy, bo zadania 6, 7 i 8 pracują potem obok siebie.

### Questions to settle

Odpowiedzi doradcy dnia to nie słowa Mariusza; *Source* mówi, co on sam potwierdził.

- Q1. Od kiedy nowa czynność z projektu 3 musi mieć własny obraz: od scalenia tego zadania czy od scalenia walki (zadanie 6)?
  - Answer: od scalenia walki. Gdy zadanie 7 albo 8 scali się przed walką, dla jego grupy czynności obowiązek zaczyna się razem z nim i ono przynosi test dla tej grupy, a zadanie 6 obejmuje testem całość. Koszt, przyjęty: czynność scalona wcześniej wejdzie bez własnego ruchu i dorobi go zadanie 6, 7 albo 8.
  - Not chosen:
    - b) od scalenia tego zadania — test przechodzi tutaj, a zadania projektu 3 scalane w tym czasie dorabiają ruch i rekwizyt, choć nie ma jeszcze ani jednego prawdziwego ruchu, na którym mogłyby się wzorować
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „1 a, zatwierdzam oba zdania w podanym brzmieniu”; o zadaniach 7 i 8, tego samego dnia: „Gdy zadanie tego projektu, które daje ruchy grupie czynności, wejdzie przed tą walką, dla tej grupy obowiązek zaczyna się razem z nim.” i „Test: jeśli 7 albo 8 wejdzie przed 6, przynosi test dla swojej grupy, a 6 obejmuje nim całość.”
- Q2. Co postać trzyma w ręce, gdy uderza? (pytanie zadania 6; tu wynika z niego, że ręka może trzymać dowolną rzecz)
  - Answer: tę rzecz, którą uderza, na czas ciosu. Ręce trzeba dorysować obu postaciom. Rysunki broni robi zadanie 6.
  - Not chosen:
    - b) zawsze patyk — cztery rysunki mniej, ale postać z włócznią uderza na obrazie patykiem
    - c) nic, sam ruch ręki — najtaniej, ale uderzenie trudno odróżnić od innych ruchów, a gdy broń się zużyje i pęknie, nie widać tego
  - Source: doradca dnia za Mariusza, 2026-12-23: „4 a”; że w ręce jest broń, potwierdził sam Mariusz, 2026-12-23: „4. a, chociaż nie rozumiem b”
- Q3. Czy ruchy czekają na wybór postaci w zadaniach 4 i 5? (pytanie zadania 6)
  - Answer: nie czekają. Koszt, przyjęty: przygotowanie dzisiejszych postaci przepada, gdy Mariusz wybierze własne. Opis ruchów zostaje.
  - Not chosen:
    - b) walka czeka na zadania 4 i 5 — nic nie przepada, ale walka, a za nią ruchy zbierania i pozostałych czynności, czekają na dwa wybory Mariusza
  - Source: doradca dnia za Mariusza, 2026-12-23: „5 a”; potwierdził sam Mariusz, 2026-12-23: „4. a, chociaż nie rozumiem b”, gdzie b znaczyło walkę dopiero po wyborze postaci
- Q4. Czy nowy mag i wilk składają się z części, czy z gotowych klatek? (pytanie zadania 4; tu wynika z niego, do czego opis ma pasować)
  - Answer: mag z części, wilk z gotowych klatek. Mag przejmuje wszystkie ruchy opisane osobno od rysunku; zwierzęta przejmują je tylko w części.
  - Not chosen:
    - oboje z części — zwierzę w biegu i skoku trudno tak złożyć, żeby wyglądało płynnie
    - oboje z gotowych klatek — każdy nowy ruch dokłada kolejne rysunki, a ruchy walki przeszłyby na postać tylko w części
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „6 c”

## Context

- Zadanie wydzielono z zadania 6: „Zadania 11, 12, 14 i 15 przyjęte.” (doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza). Bierze z niego *To do* 6 i ręce obu postaci z *To do* 5.
- Definicja: `definicja_projektu_5_loop2.md`, sha256 b08713b34bcd, odcisk 6bef9e63. Kod czytany na `main` 80866e7c i na gałęzi `task/strona-przegladu-rysunkow` 26aa455e, a `stage-things.ts` i `motion.ts` także na fe5dce56.
- **Od czego cykl rusza:** od najnowszego commita gałęzi `task/strona-przegladu-rysunkow`, dziś fe5dce56, a gdy zadanie 2 jest już scalone, od `main`. Gałąź zmienia te same pliki: `scene-timeline.ts`, `stage-things.ts` i `scene-pictures.ts` w `src/browser/view/`, i dodaje listę rysunków strony w `src/browser/drawings/`. Cykl scala się dopiero po zadaniu 2.
- Samej strony na gałęzi jeszcze nie ma, są tylko jej lista rysunków i rytm klatek. Rząd z ruchem próbnym i jego obejrzenie robi się więc na końcu, gdy zadanie 2 ma już stronę.
- Nowe decyzje tego cyklu dostają numery od D-710 do D-719 (doradca dnia, 2026-12-23).
- Pliki wspólne z innymi zadaniami:
  - 3 (krajobrazy): `src/browser/sim/data/scene.ts`, `scene-timeline.ts`, `scene-picture.ts` i `drawings-list.ts`, w innych miejscach (światło, tło);
  - 4 (mag i wilk): `scene.ts` (`SCENE_MAGES`) i `stage-things.ts`;
  - 14 (rekwizyty zasobów): `scene.ts` (`SCENE_PROPS`) i `scene-picture.ts`;
  - 11 (tury walki): żadne.
  - Opisy ruchów w nowym pliku danych zmniejszają liczbę zderzeń.
- Cykl zadania 4 już pracuje, na tym samym fe5dce56 (gałąź `task/wlasny-mag-i-wilk`). Nie ma tam jeszcze żadnego własnego commita.
  - Jego mag składa się z głowy, tułowia, rąk i nóg (dokument zadania 4, *To do* 3), więc opis z tego zadania używa tych samych części. Podział na części ustala to zadanie, w pierwszym kroku, a zadanie 4 rysuje według niego; cykl nie czeka na gałąź zadania 4. Gdy części maga są tam potem narysowane, sprawdza opis na nich zamiast na postaci zrobionej do testu.
  - Najpewniej to zadanie scala się pierwsze, bo zadanie 4 czeka przed scaleniem na wybór Mariusza. Wtedy zadanie 4 sprawia, że wybrany mag przejmuje opis, i usuwa ręce dorysowane magowi z paczki.
  - Gdy zadanie 4 scali się pierwsze, to zadanie porusza opisem jego maga, a ręce dorysowuje tylko rzemieślnikowi.
  - Mag jest wtedy rysunkiem, który Mariusz wybrał, i obowiązuje uwaga z dziennika planu, 2026-12-23: „rysunku, który Mariusz wybrał, nie zmienia się bez niego, także wtedy, gdy jest słabo widoczny nocą; dorysować mu nowy ruch wolno bez pytania, a prośba o scalenie pokazuje go w ruchu” (doradca dnia za Mariusza, jeszcze niepotwierdzone przez Mariusza).
  - Źródło: „w zadaniach 4–8 ten, kto scala jako drugi, daje każdy ruch postaciom i zwierzętom, które są wtedy w grze, i sprawdza go na nich” (dziennik planu, 2026-12-23).
- Ruch postaci wybiera dziś `characterThing` w `src/browser/view/scene-timeline.ts`: chodzenie, schylanie albo stanie. Śmierć rysuje osobno `fallenThing`. Kiedy postać się schyla, mówi `bendingOf` w `scene-gathering.ts`.
- Postać jest dziś jednym obrazkiem, a scena na tym polega. Gdy złoży się ją z kilku, `src/browser/view/stage-things.ts` da zły wynik w dwóch miejscach:
  - `cardsOf` kładzie poświatę Otuliny tuż pod ostatnim obrazkiem z listy `CHARACTER_HREFS`, więc dalsza ręka znalazłaby się pod poświatą;
  - `setCard` uznaje obrazek, którego dolny brzeg jest nad linią ziemi, za stojący dalej, więc cień uniesionej ręki padałby ze złego miejsca.
- Wysokość plakietki `badgePlace` w `scene-timeline.ts` liczy od wysokości obrazka postaci, dziś 64 px.
- „Eksploruj”, „Wędruj” i „Idź” prowadzą dziś postać do prawego brzegu (`goalOf` w `scene-actions.ts`), a definicja to zostawia (D-318) i każdej czynności daje własny ruch. Gdyby każdy ruch zaczynał się dopiero na miejscu, zadanie 8 potrzebowałoby dla nich wyjątku w kodzie.
- Mag ma w klatce 25 × 32 px i widać u niego jeden rękaw, bez dłoni. Rzemieślnik ma 15 × 30 px i obie dłonie namalowane przy tułowiu.
- W próbie three.js (`the three.js trial copy beside the repository`, `src/browser/view/stage-poses.ts` i `stage-puppet.ts`) opis poruszał z postaci tylko magiem, któremu dorysowano ręce; rzemieślnik brał gotowe klatki. To, że jeden opis porusza dwiema postaciami, pokaże więc dopiero to zadanie. Katalog nie jest zapisany w gicie: tylko czytać, nie usuwać.
- Każde scalenie do `main` od razu aktualizuje grę na serwerze (dziennik planu, 2026-12-23).
- Wytyczne do przeczytania: `guidelines/coding.md`, `coding-content-data.md` (nowy plik danych dostaje wiersz w jej tabeli), `coding-browser-module.md`, `testing.md` i `styleguide-browser-view.md` w tym samym katalogu, oraz `src/browser/AGENTS.md`.

## Questions carried to cycle

- Czy scena składa postać z kilku obrazków, czy łączy je przedtem w jeden. Wiąże *To do* 3: jedna figura dla cienia, poświaty i plakietki.
- Jak zapisać ruch w danych gry, żeby poruszał i dzisiejszą postacią z paczki, i nową: części poruszane opisem czy klatki. Wiąże *To do* 1.
- Jak obrócić rzecz w ręce, żeby jej piksele zostały równe (D-349).
- Czy nowe obrazki rąk gra wczytuje od razu, choć żaden jej ruch ich jeszcze nie używa, czy dopiero z pierwszym ruchem.

## Human actions

none

## Decisions in play

Obecne brzmienia są z `foundations/decisions.md` na `main` 80866e7c, D-600 z gałęzi 26aa455e, a brzmienia z definicji z *Projected foundation changes*, odcisk 6bef9e63.

### Co to zadanie wpisuje

#### D-271 — Where do the scene's pictures come from?

W części: ręce to pierwsza rzecz dorysowana postaci z paczki po to, żeby mogła się ruszać, więc zdanie z definicji staje się prawdą tutaj, jeśli nie wpisało go wcześniej zadanie 4:

> only a movement a kept figure of a pack lacks is drawn from that figure

Bez zmiany pierwszego zdania akapitu o rzemieślniku oba zdania by sobie przeczyły. Brzmienie przyjął doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza (R2). Wpisuje je to zadanie, które scala się pierwsze, a usuwa zadanie 5, gdy wchodzi własny rzemieślnik:

> Until the human chooses the craftsman's own drawing, the craftsman of the scene is the base character of Pixel Crawler in its sheets of standing, running, gathering and dying, with an outfit drawn by hand as a layer of its own over each frame, in colours of the palettes of the packs, the one exception to the rule that only a missing movement is drawn from a figure of a pack.

### Czego to zadanie się trzyma

- „(new) — How does the scene show what the character does?”, z definicji: „The game's data name the movement of each action and the prop of each action that has one […]”. To zadanie daje sposób, ale żadnego ruchu czynności, więc wpisu nie zaczyna; robi to zadanie 6.
- D-18: „The game's content — game maps, items, creatures, character skills and their numbers — stands in data files. A game map, an item or a creature of a kind the simulation already handles is added by a change of data alone.”
- D-316: „The scene is drawn anew frame by frame while time goes on, its movements at a beat of their own that does not follow the pace, and it stands still where D-322 says.”
- D-317: „The scene follows the system's setting for reduced motion: the frames stand still, every move from place to place and every change of its state shows its end at once […]”
- D-318, z definicji (wpisuje zadanie 7): „The character walks to the place its current action leads it to: […] with „Eksploruj”, „Wędruj”, „Idź” and „Idź — ognisko” to the right edge of the scene […]”
- D-319: „The walk of the mage to its place lasts 640 ms and the frames of its sprite change every 160 ms, at every pace […]”
- D-349: „[…] the characters, the creatures, the campfire and the props keep equal pixels.”
- D-364: „While the mage gathers, with „Zbierz” or „Obchód”, fibre included, it bends in a loop through the whole action, from the moment it stands at the place of the action to its end, at the fixed beat of the scene's frames.”
- D-364, z definicji (wpisuje zadanie 7): „[…] with „Obchód” it walks between the repeats to another spot around the prop”.
- D-415: „A picture of a pack — of a character, a creature, a thing or the forest — gives way only to a drawing the human chose (D-271).” Ręce niczego nie zastępują, a ich wygląd dobiera wykonawca.
- D-540: „The scene shows the character of the map run by the frames of its archetype, which the game's data name for each archetype.”
- D-600: „The page shows everything the game's data give the scene to draw, and a change that brings a new kind of drawing of the scene adds it to the page. The page draws with the scene's own code, so a variant of a drawing looks on it as it looks in the game.”
- D-87: „Whole screens are not preserved by pixel-by-pixel image comparison […]”. Porównanie obrazów z *Acceptance criteria* robi się raz, w cyklu, i nie zostaje jako test.

## Settlements to record

Candidates: 7 shown, 4 accepted — 2026-12-23

Wiersze 1–3 to propozycje agenta, które przyjął doradca dnia za Mariusza, 2026-12-23: „S1, S2 i S3 przyjęte.” Wiersz 4 przyjął wcześniej, przy zadaniach 4 i 6. Mariusz nie potwierdził jeszcze żadnego.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Ruch postaci jest opisany w danych gry osobno od rysunku, więc jeden opis porusza każdą postacią, a nowa postać przejmuje go bez pisania ruchu od nowa. | decision | To do 1; cel zadania w planie | Zapisałby ruch osobno dla maga i dla rzemieślnika, a każda następna postać wymagałaby wszystkich ruchów od nowa. |
| 2 | Nowy ruch postaci dochodzi samą zmianą danych, bez wyjątku dla jednej czynności w kodzie sceny. | sentence of D-18 | To do 3 | Dopisałby w kodzie warunek dla każdej czynności, a zadania 6, 7 i 8 zderzałyby się w tym samym miejscu. |
| 3 | Opis każdego ruchu wskazuje obraz, na którym ruch stoi, gdy system ogranicza ruch. | sentence of D-317 | To do 1 | Brałby zawsze pierwszą klatkę, na której postać często dopiero stoi i nie widać, co robi. |
| 4 | Dopóki w grze stoi obecny rzemieślnik, jego ręcznie dorysowany strój jest jedynym wyjątkiem od reguły, że do postaci z paczki dorysowuje się tylko brakujący ruch. | sentence of D-271 | *Decisions in play*, D-271; propozycja R2, doradca dnia za Mariusza, 2026-12-23: „Propozycje W1–W6, M1–M5 i R1–R5 oraz cytat z dokumentu zadania 2 przyjęte.” | Zostawiłby w jednej decyzji dwa zdania, które sobie przeczą. |

## Out of scope

- Ruchy walki i rysunki broni: zadanie 6. Ruchy zbierania: zadanie 7. Ruchy pozostałych czynności: zadanie 8.
- Nowe pozy zwierząt: zadanie 6. Własne rysunki postaci: zadania 4 i 5. Rzeczy noszone na stałe: zadanie 9.
- Test, który zatrzymuje nową czynność bez obrazu: zadanie 6, a dla swojej grupy zadanie 7 albo 8, gdy scali się przed nim (Q1).
