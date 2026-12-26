# Removed sentences to check, part 3 of 4: entries 233 to 349 of 466


## Slice 5 — rules „No value in place of a design token”, „Visible focus”, „A fault of one screen is fixed in its component”, „Every value with its source”, „A stylesheet of its own for each screen and each shared part”
### No value in place of a design token

233. „ikona plakietki przedmiotu czyta token `--item-badge-icon-size`.” — tests/view/run-controls-look.test.mjs „the badge of an item stands on highlight with a frame in divider, in --radius-item-badge corners, its icon --item-badge-icon-size in the colour of its text”
234. „Geometria obozu w Siedzibie — rozmiary jego obrazków, odstępy i położenia — stoi w TypeScripcie (`src/browser/view/camp.tsx`, `src/browser/view/camp-picture.ts`) jako liczby pikseli obrazka razy rozmiar piksela obrazka, wpisane w style elementów, a jej liczby w danych gry, w `src/browser/sim/data/scene.ts`; arkusz stylów obozu nie wpisuje żadnej długości obrazka (D-349, D-389).” — shortened: the file names and the method of writing into element styles are state of the code; the requirement stays in one sentence with the next two
235. „Tak samo ludzik na ekranie Postać: rozmiar jego pola oraz rozmiar i położenie klatki w polu stoją w TypeScripcie (`src/browser/view/character-figure.tsx`) jako liczby pikseli obrazka razy rozmiar piksela obrazka, a pole w danych gry, w `src/browser/sim/data/scene.ts`; arkusz stylów ekranu nie wpisuje długości obrazka (D-445).” — shortened: the file names are state of the code; the requirement stays
236. „Ludzika w polu rysuje wspólna część, `src/browser/view/standing-figure.tsx`, z warstw na jednym płótnie, a jej arkusz, `src/browser/standing-figure.css`, układa pasek klatek w procentach pola i nie wpisuje żadnej długości obrazka.” — shortened: who draws the figure is state of the code; the percentages and the ban on lengths stay
237. „Geometria pasa krainy na ekranie Mapy — obraz krainy w dwukrotnym powiększeniu pikseli, 1344 × 200 px, nigdy w skali ułamkowej (D-389), i położenia kółek zygzaka na ścieżce, ich odstępy i wysokości, 36 % i 62 % wysokości pasa — stoi w TypeScripcie widoku pasa, nie w arkuszu: rozmiar obrazu jako liczby pikseli obrazka razy rozmiar piksela obrazka, położenia kółek jako liczby pikseli i procenty wysokości pasa, wpisane w style elementów; arkusz ekranu nie wpisuje żadnej długości obrazu krainy (reguła The screen Mapy, D-43, D-272).” — shortened: 1344 × 200 px at whole pixels stands in the rule „The screen Mapy” (bullet on the height of the strip) and in tests/view/region-strips.test.mjs „the picture of a strip is the file the data names at twice its pixels, 1344 by 200, …”; the heights 36 % and 62 % and the file names are state of the code; the requirement stays
238. „; na kafelku pole 40 px, pasek 240 × 60 px i przesunięcie −10 px i −20 px, jak rysuje je makieta, D-272” — state of the code (values of src/browser/tokens.css)
239. „(`--portrait-card-*`, `--portrait-head-*` i tokeny kafelka), każdy z nazwanym źródłem” — state of the code; invariant design-token-sources (each value names its source)
240. „obrazek rysuje wspólny ludzik, który nazwy plików warstw i ich klatkę 64 px bierze z danych gry, z `src/browser/sim/data/worn-things.ts`, a klatki stania z `src/browser/sim/data/scene.ts`;” — shortened: who draws, the 64 px and the data files are state of the code; that the names and frames come from the data of the game stays
241. „Ten przewodnik nie wymienia w liście wartości czasów ruchu sceny (klatek, dojścia maga, lotu ikony, kurzu, powrotu ciepła passy, efektów odkrycia, śmierci i rozwiązania, ruchu kamery i tur walki), czasu wypełniania paska w plakietce nad głową i paska „Teraz”, wiersza ciała (płynnej zmiany długości, pulsu, drgania i gaśnięcia napisu ciosu) i arkusza od dołu Siedziby ani dwóch szarości sceny, pauzy i martwego maga z wygasłym ogniskiem.” — D-43 (its definition of a value in place of a token counts no time and no filter amount)
242. „Czas klatki arkusza i czas krótkiego efektu zwykłego zdarzenia stoją w `src/browser/view/scene-thing.ts`, czasy plakietek odkrycia, drobinek rozwiązania i powrotu ciepła w `src/browser/view/scene-timeline.ts`, czas dojścia maga w `src/browser/view/scene-movement.ts`, czas ruchu kamery w `src/browser/view/scene-closer-view.ts`, czasy walki (wbiegania, najkrótszej tury i okna błysków) w `src/browser/view/scene-fight-plan.ts`, rytm ruchu z opisu postaci w jego danych w plikach `src/browser/sim/data/movements*.ts` (D-710), rytm ruchów zwierząt w `src/browser/sim/data/creature-movements.ts` (D-834), obrazów zaklęć i znaków skutków w `src/browser/sim/data/fight-effects.ts`, a ruch pogody w `src/browser/view/stage-weather.ts`; czasy pasków i wiersza ciała oraz szarość pauzy w regułach `src/browser/run-screen.css`, arkusz od dołu w `src/browser/over-screen.css`; szarość martwego maga i wygasłego ogniska w `src/browser/view/stage-things.ts`; grubość szronu w pikselach sceny liczy `src/browser/view/scene-picture.ts`, a okresy jego zębów i kryształków stoją w `src/browser/view/stage-overlay.ts`.” — state of the code
243. „Źródła są w komentarzach przy tych regułach i stałych.” — state of the code
244. „Światło i pogoda sceny mają kolory i siły w tokenach `--scene-*` (D-553), a geometrię w TypeScripcie.” — D-553; D-43
245. „D-43 ich też nie liczy; czy staną się tokenami, ten przewodnik nie rozstrzyga.” — D-43; state of the guidelines, no requirement

## Slice 5 — rules „No value in place of a design token”, „Visible focus”, „A fault of one screen is fixed in its component”, „Every value with its source”, „A stylesheet of its own for each screen and each shared part”
### Visible focus

246. „— ani klasą, ani atrybutem, ani komponentem.” — D-47 („the code marks none”)
247. „Przeglądarka liczy fokus przeniesiony ze skryptu po przeładowaniu albo po kliknięciu za widoczny, więc strona przenosi go z `focusVisible: false` (reguła Focus does not fall to the page), a reguła `:focus-visible` i jej selektor zostają bez zmiany.” — rule „Focus does not fall to the page”
248. „Kontrolka, która potrzebowałaby innej obwódki, wymaga zmiany D-47.” — D-47
249. „Reguła trzyma kryterium WCAG 2.2 2.4.7 Focus Visible, jedno z czterech, które interfejs przyjmuje (D-42).” — D-42

## Slice 5 — rules „No value in place of a design token”, „Visible focus”, „A fault of one screen is fixed in its component”, „Every value with its source”, „A stylesheet of its own for each screen and each shared part”
### A fault of one screen is fixed in its component

250. „Zmiana znaczenia roli to nowa albo zmieniona decyzja (D-39, D-40, D-41)” — rule „Each role in its meaning”

## Slice 5 — rules „No value in place of a design token”, „Visible focus”, „A fault of one screen is fixed in its component”, „Every value with its source”, „A stylesheet of its own for each screen and each shared part”
### Every value with its source

251. „Plik tokenów `src/browser/tokens.css` ma tylko jedną regułę `:root` z własnościami i reguły `@font-face`.” — invariant design-token-sources
252. „Każda deklaracja — własność albo deskryptor `@font-face` — biegnie od swojej nazwy do `;`, który ją kończy, przez tyle linii, ile da jej Prettier.” — invariant design-token-sources; how many lines Prettier gives is state of the code
253. „Zaraz po tym `;`, w tej samej linii, stoi komentarz zaczynający się od `Source:` z niepustą treścią.” — invariant design-token-sources
254. „, z ośmioma rodzajami dołożonymi później: grubością belki i linii zakładki (2026-11-02), wyglądem sceny (2026-11-11), kolorami trzech chwil sceny (2026-11-12), wartościami, których wybór przyjęty tekst zadania zostawił agentowi (2026-11-26), wartościami wybranymi przez obejrzenie zbudowanej gry (2026-11-30) oraz trzema z przeglądu makiet (2026-12-11): wartościami z makiet, wartościami, których żadna makieta nie rysuje, a przyjętymi z dokumentem zadania, i wartościami zmienionymi wobec makiety:” — the bullets of the same list name each kind; the dates of adding them are history (state)
255. „— dziś krycie rdzenia i krycie obrzeża poświaty Otulina, `--scene-otulina-glow-core-opacity` i `--scene-otulina-glow-rim-opacity` —” — state of the code
256. „kolory światła, efektów i szronu sceny, ale nie chłodną warstwę,” — D-415
257. „Test sprawdza, że wpis jest, nie czy jest prawdziwy;” — invariant design-token-sources

## Slice 5 — rules „No value in place of a design token”, „Visible focus”, „A fault of one screen is fixed in its component”, „Every value with its source”, „A stylesheet of its own for each screen and each shared part”
### A stylesheet of its own for each screen and each shared part

258. „Nowy ekran dodaje oba w tej samej zmianie, w której dodaje sam ekran (D-408); budowanie kopiuje plik tak jak inne pliki tego rodzaju, więc nie dokładasz żadnego kroku budowania.” — D-408; D-421
259. „a wartości wyglądu czyta z tokenów przez `var(--…)` (reguła No value in place of a design token).” — rule „No value in place of a design token”
260. „Tak ludzik stojący, którego rysują Siedziba, Postać i karta „Wyślij na wyprawę”, ma arkusz `src/browser/standing-figure.css`.” — state of the code
261. „Arkusz ekranu nie ustawia `outline` i nie powtarza reguły `:focus-visible` (reguła Visible focus).” — D-47; invariant browser-view-focus-outline
262. „tak jak arkusz strony wszystkich stanów (`src/browser/kitchen-sink/kitchen-sink.css`)” — D-421; state of the code
263. „, a arkusz nie ustawia `outline` ani nie powtarza `:focus-visible`.” — D-47; invariant browser-view-focus-outline
264. „`src/browser/styles.css` trzyma to, co wspólne: reguły podstawowe, jedyną regułę `:focus-visible`, pasek menu, wiersze zdań, wspólne kontrolki, kartę sekcji z jej stosem i nagłówki sekcji i grup (reguła Section headings, group headings and cards), wspólny układ ekranów (miejsce ekranów, czyli `.app-main`, `.screen` i `.screen-area`, oraz kolumny ekranu Programy z ich `@media`) i reguły tego, co strona wszystkich stanów rysuje poza kontrolkami.” — shortened: the list stands in D-421; that the shared stylesheet holds what is shared stays
265. „Trzyma też regułę, której potrzebują elementy kilku ekranów, której nie da się podzielić bez zmiany jej tekstu i która nie należy do żadnej części z własnym arkuszem — tak jak reguły treści autorów grafiki, które nazywają złożoną sekcję na karcie logowania i okno „Autorzy grafiki” na Siedzibie, należą do `src/browser/credits.css`: regułę, której lista selektorów nazywa klasy więcej niż jednego ekranu, i regułę zdania, które rysuje kilka ekranów.” — D-421
266. „Dziś to, poza wymienionymi kolumnami, zdanie `trip-warning` i animacja klatek ognia pasa obozu Siedziby z `@keyframes`, których używa też wspólny ludzik, `src/browser/standing-figure.css`.” — state of the code; D-421
267. „Taka reguła stoi w całości w `src/browser/styles.css`, nie w pliku własnym, a komentarz przy niej mówi, że stoi tam z tego powodu.” — shortened: D-421; the comment stays
268. „Reguły jednego ekranu tam nie stoją;” — this rule, „Reguły ekranu piszesz w arkuszu tego ekranu”
269. „Strona wszystkich stanów linkuje poza plikiem tokenów `src/browser/styles.css` i własny arkusz, `src/browser/kitchen-sink/kitchen-sink.css`, i nic więcej: żadnego arkusza ekranu.” — D-421
270. „Ekran Mapy zostawia we wspólnym arkuszu tylko to, co dzieli z innymi ekranami: miejsce ekranu (`.screen` i `.screen-area`).” — D-421
271. „Kolumn ekranu Mapy `src/browser/styles.css` nie ma: dwie kolumny strony mapy, lewa z „Cel”, „Teren”, „Co tu jest” i „Odbiera” i prawa z kartą „Wyślij na wyprawę”, wraz z ich układem telefonu stoją w arkuszu ekranu, `src/browser/maps-screen.css` (reguła The screen Mapy, D-282, D-396).” — shortened: the two columns and where they stand stay

## Slice 6 — rules „The kitchen-sink page”, „The drawings page”, „Two layouts and one threshold between them” to „A change is checked in both layouts” (from fa53b438; „Sections of screens” unchanged)
### The kitchen-sink page

272. „Buduje ją i otwiera lokalnie osobna komenda `npm run kitchen-sink`; nic, co pisze `npm run build`, a to trafia na serwer testowy, jej nie zawiera (D-45).” — D-45; invariant application-build-kitchen-sink
273. „Strona pokazuje każdą wspólną kontrolkę w jej postaci React (D-269), w każdym stanie albo z powodem, dla którego stan nie dotyczy” — D-45; D-269 (shortened: the list of kinds and samples the page shows stays)
274. „na `highlight` z ramką w `divider` (D-501, D-130)” — tests/view/run-controls-look.test.mjs „the badge of an item stands on highlight with a frame in divider, in --radius-item-badge corners, its icon --item-badge-icon-size in the colour of its text”; D-40
275. „z ramką w `danger`” — D-44
276. „na `panel` z ramką w `accent`” — D-40
277. „(`text-strong`, rozmiar nagłówka sekcji, belka w `accent` po lewej)” — rule „Section headings, group headings and cards”
278. „(`text-strong`, rozmiar treści, bez belki, licznik w `text-secondary`)” — rule „Section headings, group headings and cards”
279. „formularze logowania i zakładania konta, „Nie pamiętam hasła” i „Ustaw nowe hasło” czekające na serwer i ze zdaniem odmowy pod nimi oraz formularz „Nie pamiętam hasła” ze zdaniem odpowiedzi na prośbę w `text` z belką (D-45, D-222),” — D-45; D-222
280. „(„Wysyłanie…”)” — D-514
281. „zbudowaną na stronie z postaci React wspólnych kontrolek (D-269)” — D-269
282. „każdą rolę z tabeli Roles, `accent`, `on-accent` i `running` też, i próbki wyglądu kafelków w każdym stanie, narysowane rolami — nigdy rysunek gry ze stanu gry (D-04, D-45).” — D-45
283. „Źródła strony stoją w `src/browser/kitchen-sink/`.” — D-45

## Slice 6 — rules „The kitchen-sink page”, „The drawings page”, „Two layouts and one threshold between them” to „A change is checked in both layouts” (from fa53b438; „Sections of screens” unchanged)
### The drawings page

284. „Strona rysunków (`src/browser/drawings/`, D-600) otwiera się na komputerze dewelopera osobną komendą `npm run drawings`; nic, co pisze `npm run build`, jej ani żadnego wariantu rysunku nie zawiera.” — D-600; invariant application-build-drawings
285. „za którym idą wszystkie wiersze poza tłami” — tests/view/drawings-page.test.mjs „the map gives its landscape and light to every row but the backgrounds, and the streak reaches all of them”
286. „na którym strona się otwiera, albo „wymagana”, z pełnym ciepłem wymaganej passy (D-620)” — tests/view/drawings-page.test.mjs „the map gives its landscape and light to every row but the backgrounds, and the streak reaches all of them” (the streak starts at 0 and „wymagana” gives the full warmth; shortened: the two values of the switch stay)
287. „„bez broni”, na którym strona się otwiera, albo jedna z broni” — tests/view/drawings-page.test.mjs „the choices of the outfit and of the weapon list those of the data and dress and arm the figures of the characters”
288. „„ubranie startowe”, na którym strona się otwiera, każda rzecz noszona sama i „komplet: {rzecz}” dla każdej rzeczy na tułów, z pierwszą rzeczą każdego innego miejsca” — tests/view/drawings-page.test.mjs „the choices of the outfit and of the weapon list those of the data and dress and arm the figures of the characters”; tests/view/drawings-list.test.mjs „the outfits are the starting clothes, each worn item with layers alone and one full outfit for each item of the torso”
289. „wiersz tła idzie za passą, nie za mapą: każda jego komórka to krajobraz jednej mapy w jej własnej porze dnia i pogodzie, a wariant krajobrazu bierze porę i pogodę pierwszej mapy swojego rodzaju;” — tests/view/drawings-page.test.mjs „the map gives its landscape and light to every row but the backgrounds, and the streak reaches all of them”; tests/view/drawings-list.test.mjs „the backgrounds of a kind have a cell for each of its maps in the order of the data, and the variants after them in the first one's layout”; tests/view/drawings-list.test.mjs „each background carries the hour of its own map, and a variant the one of the first map”
290. „na dole odnośnik do tekstu licencji three.js” — tests/view/drawings-page.test.mjs „the foot links the licence of three.js”
291. „Rysunki strony rysuje kod sceny (`openStage` z `src/browser/view/stage.ts`), więc wariant wygląda na stronie tak jak w grze.” — D-600; the file and the function are state of the code
292. „Gdy kontekstu rysowania nie da się uzyskać, stage nie może się otworzyć, zawodzi albo traci kontekst, albo obrazek się nie wczytuje, wszystkie rysunki znikają, a stoi jedno zdanie po polsku, że rysunków nie da się teraz pokazać; po odzyskaniu kontekstu wracają.” — tests/view/drawings-page.test.mjs „with no context the page gives one sentence in place of the drawings”; tests/view/drawings-page.test.mjs „a stage that cannot open gives one sentence in place of the drawings”; tests/view/drawings-page.test.mjs „a stage that fails gives one sentence in place of the drawings”; tests/view/drawings-page.test.mjs „a lost context gives one sentence, and the drawings come back once it is regained”; tests/view/drawings-page.test.mjs „a picture that does not load gives one sentence in place of the drawings”
293. „Zmiana, która wprowadza nowy rodzaj rysunku sceny, dokłada go na stronę w tej samej zmianie (D-600).” — D-600
294. „Warianty rysunku stoją w `assets/sprite-variants/`, poza `assets/sprites/`, aż człowiek wybierze (D-601);” — D-601
295. „strona pokazuje to, co stoi w grze, i wybory, które jeszcze są otwarte.” — D-600; tests/view/drawings-page.test.mjs „two variants of a character stand in one row after the present drawing”

## Slice 6 — rules „The kitchen-sink page”, „The drawings page”, „Two layouts and one threshold between them” to „A change is checked in both layouts” (from fa53b438; „Sections of screens” unchanged)
### Two layouts and one threshold between them

296. „Gra ma dwa układy i jeden próg między nimi (D-396). Okno, którego obszar strony ma 1280 px szerokości albo więcej, pokazuje układ komputera, a każde węższe okno, także okno komputera, pokazuje układ telefonu, projektowany pod telefon trzymany pionowo, z obszarem strony szerokim na 360 px.” — D-396
297. „Obszar strony to obszar strony wewnątrz okna przeglądarki, który podają `innerWidth` i `document.documentElement.clientWidth`; nie jest rozdzielczością ekranu.” — D-396 (shortened: the two properties that give the page area stay)
298. „Wąskie okno komputera jest telefonem, nie wąskim komputerem: nie ma trzeciego układu ani osobnego wyglądu dla okna węższego niż 1280 px, a szerszego niż telefon, i progi 720 px oraz 1074 px nie wyznaczają osobnego wyglądu.” — D-396
299. „: w arkuszu ekranu albo części, a dla wspólnych kontrolek i wspólnego układu w `src/browser/styles.css`” — rule „A stylesheet of its own for each screen and each shared part”; D-421
300. „a D-43 próg zwalnia” — D-43
301. „stoi tylko w skillu `loop2-play`, w tej regule i w” — state of the code (shortened: no game stylesheet holds 360 px, the sample box of the kitchen-sink page excepted)
302. „Treść ma szerokość okna pomniejszoną o boczny odstęp strony, a najwyżej 1344 px, jak w układzie komputera (D-280);” — D-280
303. „Układy różnią się wysokościami kontrolek (reguła Main button, secondary action and tab), nie pismem.” — rule „Main button, secondary action and tab”; the same sizes of text in both layouts stay in the bullet
304. „Ekran, którego obszary układ telefonu mógłby ułożyć tylko obok siebie, narusza D-282.” — D-282
305. „Usterkę układu telefonu naprawia się tam, gdzie pokazuje ją okno szerokości telefonu, wyższe niż szerokie: przy obszarze strony 360 px, a gdy usterka stoi przy innej szerokości, jak napisy komórek wyboru przy 1100 px, przy tej szerokości. Usterki w oknie węższym niż 360 px albo widocznej tylko w oknie szerszym niż wysokie, jak telefon obrócony bokiem, nie naprawia się, a usterki układu komputera w oknie niższym niż 720 px też nie, gdy żadna decyzja nie mówi, jak gra wygląda tam (D-396).” — D-396

## Slice 6 — rules „The kitchen-sink page”, „The drawings page”, „Two layouts and one threshold between them” to „A change is checked in both layouts” (from fa53b438; „Sections of screens” unchanged)
### Nothing scrolls to the side in the phone layout, and no text crosses its frame

306. „W układzie telefonu każdy ekran mieści się w szerokości okna i nic nie przewija się w bok: ani strona, ani ramka, w której stoi tabela, lista albo okno (D-396).” — D-396
307. „Wyjątki są trzy, a trzeci, tylko dla strony rysunków, stoi niżej: pasek zakładek szerszy od swojej ramki i pas krainy na ekranie Mapy, dłuższy od swojego obszaru: każdy przewija się w bok w swojej ramce, a strona zachowuje szerokość okna (D-276, D-331, D-396; reguły States of shared controls i The screen Mapy).” — D-396; D-276; D-331 (the third exception, of the drawings page, stays)
308. „Żaden napis nie wychodzi poza ramkę, w której stoi.” — D-396
309. „Tekst, który wpisał gracz, łamie się w swoim wierszu (reguła A name typed by the player breaks in its row).” — rule „A name typed by the player breaks in its row”
310. „i są zgodne z regułą, o ile przewijają się w swojej ramce, a strona zachowuje szerokość okna” — D-396
311. „Stałe testy z `tests/browser/` czytają ten pomiar na każdym ekranie z każdą jego zakładką, w jednym stanie gry (D-691);” — tests/browser/screen-layout.test.mjs „every kind of screen the game knows has a screen measured here”; tests/browser/screen-layout.test.mjs „${kind} fits the ${layout} layout under each of its tabs”; D-691

## Slice 6 — rules „The kitchen-sink page”, „The drawings page”, „Two layouts and one threshold between them” to „A change is checked in both layouts” (from fa53b438; „Sections of screens” unchanged)
### Everything is done by touch, and every control holds the touch target

312. „W układzie telefonu wszystko, co gra oferuje, robi się dotykiem (D-396): logowanie, pisanie i zmiana programu, puszczenie przejścia i pętli, odczyt raportu z powrotu, odbiór wprawy i kupno gałęzi.” — D-396
313. „Żadna czynność nie ma za jedyną drogę najechania kursorem ani przeciągania myszą.” — D-396
314. „rysunek mapy: najechanie kursorem na kafelek zaznacza jego wiersz w tabeli odkrytych kafelków, a dotknięcie kafelka palcem zaznacza ten wiersz i trzyma zaznaczenie, aż dotknięcie gdzie indziej je zdejmie; kliknięcie myszą w kafelek niczego nie zmienia (D-19);” — D-19
315. „reguły i grupy reguł: przenosi je przeciągnięcie całego wiersza albo nagłówka, myszą i, na ekranie dotykowym, palcem po przytrzymaniu, więc mysz nie jest jedyną drogą (D-288);” — D-288
316. „Każda kontrolka układu telefonu — przycisk w każdym rodzaju, strzałka, „✕”, komórka wyboru, lista wyboru, pole liczby i pole tekstowe, pozycja paska menu, odnośnik menu „Konto”, wiersz listy, który jest odnośnikiem do ekranu — ma cel dotyku wysoki i szeroki na co najmniej `--touch-target-min` (D-396).” — D-396
317. „Kontrolką jest to, co reguła Visible focus nazywa kontrolką: każdy element, na który klawiatura wchodzi, odnośniki też.” — D-47
318. „a reguły układu komputera zostają takie, jakie są” — rule „Two layouts and one threshold between them” (the phone block does not touch the rules of the computer layout)
319. „Wspólna kontrolka, którą makieta rysuje niżej niż 48 px, ma w układzie telefonu 48 px wysokości (reguła Main button, secondary action and tab).” — rule „Main button, secondary action and tab”
320. „a dotknięcie w nim tylko rozwija wyjaśnienie i niczego nie zmienia” — D-306; D-288
321. „Wiersz reguły nie ma przycisku poza znakiem wyjaśnienia (D-305)” — D-288
322. „przesuwanie i usuwanie stoją w edycji” — D-288; D-296

## Slice 6 — rules „The kitchen-sink page”, „The drawings page”, „Two layouts and one threshold between them” to „A change is checked in both layouts” (from fa53b438; „Sections of screens” unchanged)
### A change is checked in both layouts

323. „nie przy rozdzielczości ekranu 1280 × 720 px, bo obszar strony jest wtedy mniejszy” — D-396
324. „paskiem zakładek i pasem krainy ekranu Mapy, które przewijają się w swojej ramce, a strona zachowuje szerokość okna (reguła Nothing scrolls to the side in the phone layout, and no text crosses its frame)” — rule „Nothing scrolls to the side in the phone layout, and no text crosses its frame”; D-396 (shortened: the measure and the pointer to the exceptions stay)
325. „Test w jsdom nie sprawdza układu telefonu (reguła Two layouts and one threshold between them), więc zielony test nie zastępuje tego sprawdzenia.” — rule „Two layouts and one threshold between them”

## Slice 7 — rules „Main button, secondary action and tab” to „Focus does not fall to the page” (from 61261b2b; „The menu bar stays in sight …” unchanged)
### Main button, secondary action and tab

326. „Przycisk ma trzy poziomy (D-274).” — D-274
327. „Główny jest wypełniony `accent`, z tekstem w `on-accent`.” — D-274
328. „Akcja sekcji ma tekst i ramkę w `accent`, bez wypełnienia.” — D-274
329. „Każde inne działanie to zwykły przycisk albo inny rodzaj, który daje mu D-44.” — D-274; D-44
330. „Wyłączony przycisk główny i wyłączona akcja sekcji tracą akcent.” — D-274
331. „Główny wygląd, akcja sekcji, akcja poboczna, zakładka, zwijak, przycisk w `positive` i przycisk przerywany to wyglądy wspólnego przycisku, każdy na swoim miejscu, które podaje ta reguła; ich stany podaje reguła States of shared controls.” — D-44; D-500; rule „States of shared controls” (the states); state of the code (the list of looks)
332. „Przyciskiem głównym jest przycisk, który wysyła formularz, jeden na formularz (karta logowania, „Nie pamiętam hasła”, „Ustaw nowe hasło”, formularze ekranów gry), „Pauza” albo „Wznów” w nagłówku ekranu przejścia, „Zapisz w programie” niezapisanych zmian kopii, „Gotowe” edycji reguły i grupy (D-288), „Wybierz mapę →” w karcie nagłówka ekranu Postać i na karcie każdej postaci w obozie w Siedzibie, które jest odnośnikiem do katalogu map (D-447, D-330), „Wejdź jako {imię} →” w karcie „Wyślij na wyprawę” strony mapy, jedno na kartę, i, w układzie telefonu, „Wejdź →” w pasku przypiętym do dołu ekranu, które robi to samo (D-274, D-329).” — D-274; D-447; D-330; D-329; D-288
333. „Siedziba ma więc tyle przycisków głównych, ile postaci stoi w obozie (D-274).” — D-447 (one on the card of each character at the camp); D-274
334. „Tak jest z przyciskami, które wysyłają formularz ekranu gry, bo żaden z nich nie stoi w elemencie `form`: „Załóż” otwartego kafelka „+ nowa postać” Siedziby (formularzem są pole imienia, „Załóż” z Enterem i „Anuluj”) i „Zapisz” każdego pola nazwy programu: tego, które otwiera „Zmień nazwę” na liście programów, i tego, które otwierają „Zmień nazwę” i „Zapisz jako nowy program” panelu programu (w panelu jako mały przycisk główny).” — D-274; tests/view/headquarters-screen.test.mjs „„Załóż” of the open tile is the main button of its form, and „Anuluj” stays secondary”; tests/view/program-list.test.mjs „Zapisz of the name field is the main button of its form”; tests/view/program-panel.test.mjs „Zapisz of the name field is the small main button of its form, for „Zmień nazwę” and for „Zapisz jako nowy program””; state of the code (no `form` element)
335. „„Wejdź jako {imię} →” i „Wejdź →” karty i paska są przyciskami głównymi, choć żaden nie wysyła formularza: wysyłają gracza dalej (D-274).” — D-274; D-329
336. „Gdy ręczne przejście czeka albo się skończyło i gdy karta nie ma wyboru, stoją nieaktywne i tracą główny wygląd (D-287, D-329).” — D-287; D-329; D-274 (a disabled main button)
337. „Akcją sekcji są „Kup” gałęzi, „+ reguła”, „+ grupa” (D-304) oraz „Oceń na 12 ziarnach” (D-329) i „Puść w pętlę”, także jako „Puść mimo to” po pierwszym kliknięciu (D-243), w karcie „Wyślij na wyprawę”; obie stoją pod „Wejdź jako {imię} →”, nie w głównym wyglądzie.” — D-274; D-304; D-329 (shortened: „Puść w pętlę”, also as „Puść mimo to”, is an action of a section stays)
338. „„Restart” i każde inne działanie zostaje przy przycisku, który daje mu D-44.” — D-274; D-44; D-311; tests/view/run-header.test.mjs „„Pauza” and „Wznów” are the main button, „Zakończ” destructive and the rest plain, each of a dense place, the paces at their own size in their switch”
339. „to zwykły przycisk z tekstem w `positive`;” — D-44 (shortened: who takes the kind stays)
340. „który wypłaca czekającą wprawę” — D-246 (shortened: who takes the kind stays)
341. „Przycisk przerywany (`kind: "dashed"`) to zamknięte „+ nowa postać”, które po kartach postaci kończy zakładkę „Drużyna” Siedziby i otwiera w swoim miejscu pole imienia (D-44; reguła The screen Siedziba).” — D-502; D-44; tests/view/headquarters-screen.test.mjs „„+ nowa postać” at the end of the cards opens in its place the field of a name, „Załóż” and „Anuluj”, and the focus moves to the field”
342. „Akcją poboczną (`kind: "secondary"`) jest działanie, które otwiera albo opuszcza stan formularza i stoi pod tym formularzem — dziś „Nie pamiętam hasła”, „Wróć do logowania” i „Anuluj” karty logowania oraz „Anuluj” pod polem otwartego kafelka „+ nowa postać”.” — D-275; tests/view/headquarters-screen.test.mjs „„Załóż” of the open tile is the main button of its form, and „Anuluj” stays secondary”; state of the code („dziś”)
343. „Drugim rodzajem akcji pobocznej jest odnośnik „Autorzy grafiki”, który stoi sam jako ostatnia rzecz Siedziby, pod treścią zakładki, i otwiera okno nad ekranem z treścią sekcji autorów grafiki, w tekście w rozmiarze drobnym (D-275, D-27; reguła The screen Siedziba).” — D-275; D-27
344. „Akcja poboczna zostaje przyciskiem, bo zmienia stan ekranu i nie ma adresu, nigdy odnośnikiem.” — D-275
345. „Rozmiar miejsca dają klasy i warianty wspólnych kontrolek w `src/browser/styles.css` (D-265), nie reguły arkusza ekranu.” — D-265
346. „Zakładki jednego paska nie zostają przy szerokości swoich nazw, tylko dzielą szerokość paska na równe części, bez odstępu między nimi, jak makiety rysują dwie zakładki na połówki; żadna nie jest węższa niż jej własny tekst, więc pasek, którego zakładki się nie mieszczą, nadal się przewija.” — tests/view/shared-controls.test.mjs „a tab takes the side padding its place gives the bar, 16 px where it gives none, and in the phone layout the tabs share the bar in equal parts that never shrink below a tab's own text”; tests/view/shared-controls.test.mjs „the stylesheets keep the bar at the top of the window on the surface it stands on, and scroll its tabs sideways, whole, with no scrollbar”
347. „Zakładka (`kind: "tab"`) to przycisk wybrany w grupie narysowany bez ramki — dziś przełącznik „Zaloguj się” i „Załóż konto” karty logowania (D-276), „Drużyna” i „Skrzynka” Siedziby, „Wyposażenie” i „Umiejętności” ekranu Postać oraz „Krainy”, „Co daje” i „Postęp” ekranu Mapy (D-276) oraz dwa przyciski „Kronika” i „Teren” nad treścią obszaru pod światem na ekranie przejścia, a w układzie telefonu „Program”, „Kronika” i „Plecak” nad treścią (D-311, D-276); edycja reguły stoi w zakładce „Program” i ich nie zastępuje (D-311, D-288).” — D-276; D-311; D-515 (the editing replaces the list inside the tab „Program”); state of the code („dziś”)
348. „„Zakładka” znaczy w wytycznych wygląd: element, atrybut `aria-pressed` i klawiatura zostają jak przy przycisku wybranym w grupie — Tab przechodzi przez każdą, Enter albo Spacja przełącza — bez strzałek i bez ról zakładek (`role="tab"`).” — D-276
349. „Grupa zaznacza wybraną zakładkę jak wybrany przycisk (`selected` przycisku `ReactButton`), a zakładki stoją w pasku zakładek, który zostaje u góry okna, gdy treść się przewija, a gdy się nie mieści, przewija się w bok.” — D-276; tests/view/shared-controls.test.mjs „a tab selected in its group is a button with the classes tab and selected and aria-pressed true”