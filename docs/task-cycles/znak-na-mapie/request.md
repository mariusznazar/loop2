**State: ready** — the change is made and reviewed; merging it is safe once CI is green, and items 1 to 4 under *Fix or let through* wait for your answer.

## What you will see

On the tab with the regions, the circle of a map where somebody you have not met is waiting carries a small light badge with a bust. The page of that map says „Ktoś tu jest” beside the state of the map, without saying who. When such a map is out of view on its strip, a small light sign with an arrow and the same bust stands at that edge; a click or a tap scrolls to it. All three disappear once you meet the character.

The pickaxe in the hand now has the drawing you chose. Because its head is much wider, it got poses of its own in several movements too (gathering mushrooms, wandering, the frost cast, being hit, the bell, the paw kick, standing, walking and dying), not only while chipping and splitting: with the old poses it went into the face or under the ground. The chipping, the splitting, the pickaxe and the whetstone got new icons.

![Map strips with the badge](https://github.com/mariusznazar/screenshots/blob/c3331de200d4678d9fb75c2786b5b1b69f3432f6/loop2/znak-na-mapie/maps.png?raw=true)
![The sign at the edge of a strip](https://github.com/mariusznazar/screenshots/blob/c3331de200d4678d9fb75c2786b5b1b69f3432f6/loop2/znak-na-mapie/pill.png?raw=true)
![The page of the map](https://github.com/mariusznazar/screenshots/blob/c3331de200d4678d9fb75c2786b5b1b69f3432f6/loop2/znak-na-mapie/page.png?raw=true)
![The badge on a phone](https://github.com/mariusznazar/screenshots/blob/c3331de200d4678d9fb75c2786b5b1b69f3432f6/loop2/znak-na-mapie/phone-maps.png?raw=true)
![The sign on a phone](https://github.com/mariusznazar/screenshots/blob/c3331de200d4678d9fb75c2786b5b1b69f3432f6/loop2/znak-na-mapie/phone-pill.png?raw=true)
![The page on a phone](https://github.com/mariusznazar/screenshots/blob/c3331de200d4678d9fb75c2786b5b1b69f3432f6/loop2/znak-na-mapie/phone-page.png?raw=true)
![Chipping, raised and struck frames](https://github.com/mariusznazar/screenshots/blob/c3331de200d4678d9fb75c2786b5b1b69f3432f6/loop2/znak-na-mapie/grid-chip.png?raw=true)
![Every frame where the pickaxe has its own pose; frames 13 to 16 of the craftsman falling are in the first row](https://github.com/mariusznazar/screenshots/blob/81ef8151120437c847299cbe69d1902d208a8aab/loop2/znak-na-mapie/kilof-pozy-2.png?raw=true)

### Underneath

The signs follow from the figure written in the map's data and from whom you already know, so a later character gets them with no change of this code.

## For you to decide

### Needed from you

none

### Fix or let through

1. The sign at the right edge of a strip was never seen in the running game. With today's maps the only map with somebody stands first on its strip, so the right edge cannot show it; it will matter when a character stands further on. Tests hold it. Building a trial map to look at it now costs a short session and a round of review; making a task of it leaves it for the character that needs it; letting it through accepts that a look there may be off; undoing each costs nothing. I recommend letting it through, because the same code draws both edges. Its weak point: nobody has looked at the arrow pointing right. Check it now, make a task of it, or let it through? (Checks, 2)
2. The signs returning after „Zacznij od nowa” with cleared discoveries were never tried in the running game. If it is wrong, a player who starts again would not be told somebody is there. Tests hold that the signs read only the discoveries. Trying it in this request costs a short session; a task costs a later one; letting it through costs nothing today; undoing each costs nothing. I recommend letting it through, since the signs have no memory of their own. Its weak point: the restart path was not walked. Try it now, make a task of it, or let it through? The steps by hand:
   1. In a game where you have met the craftsman, choose „Zacznij od nowa” and clear the discoveries.
   2. Play until the second region opens and open the tab with the regions.
   3. The badge should be on the circle again, and the page of the map should say „Ktoś tu jest”.
3. The new poses of the pickaxe (items 5 and 6) were looked at only in frames put together from the pictures, never in motion in the game, and the new icon of the whetstone was never seen in the game. A pose that looks fine still can jump when it moves, and whoever plays would see it. Watching it now costs a session in the browser; a task costs a later one; letting it through accepts a possible jerk in an animation; undoing each costs nothing. I recommend letting it through and watching it while you play. Its weak point: a short movement is easy to miss. Watch it now, make a task of it, or let it through? The steps by hand:
   1. Play a map as the craftsman with a pickaxe in hand.
   2. Watch gathering mushrooms, a hit taken and a death.
   3. The pickaxe should stay in the hand, clear of the face, and should not jump.
4. The reviewer of the whole change read three decisions that touch the edge of the change only in part or by heading (how the content names things and two on wording). If one of them is broken, it shows as a naming or wording slip, not as a fault in play. Having a fresh reviewer read them costs a few minutes and undoing costs nothing; a task or letting it through costs nothing today. I recommend letting it through, since the author compared two of the three in a later step. Its weak point: the third was read only in part. Read them now, make a task of it, or let it through? (Course of the cycle)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

5. The pickaxe got its own poses in movements beyond chipping and splitting, although the task named only those two. The reason: the chosen wide head reached the face or the ground with the old poses. Moving the shared poses would have moved every weapon, and redrawing the chosen picture was ruled out.
6. While the craftsman falls, the pickaxe stays at the back and is drawn under the head, so it covers no face. The first version looked dropped beside them. The advisor of the day asked for this attempt on your behalf; you have not confirmed it yourself.
7. The sign at the edge does not change under the pointer, unlike other controls: the usual highlight would hide the dark arrow and bust on it.
8. One correction went past the limit of rounds the process allows: a review of the fixes found that two copies of one instruction file differed, which would have failed CI. The advisor of the day allowed this one extra round on your behalf; you have not confirmed it yourself.
9. The sentence about „Ktoś tu jest” stands in a new decision of its own, because the older decision about the top of the page was at its limit of length.
10. A decision about shared controls gained one sentence naming the sign at the edge as a shared control, written by the cycle.
11. Tests changed: the one that checks credits for icons now leaves out the two icons you drew, and several tests were tied to the sentences of decisions they check.

## Cost

About 1 h 45 min of work of agents and orchestrator, of which about 1 h 10 min waiting on tools. About 80 million tokens, mostly cached: Claude Sonnet 68 million, Claude Opus 11.5 million. Reviews: the whole change with one fix and one extra round, and the step that brought the records up to date with one fix. The table of stages stands in the committed record. Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing here waits for them.

## How to merge

Merge with a merge commit that keeps the commits, since the link to the record lives only then.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — zmiana jest zrobiona i przejrzana; scalenie jest bezpieczne, gdy CI będzie zielone, a punkty 1–4 w *Poprawić czy przepuścić* czekają na Twoją odpowiedź.

## Co zobaczysz

W zakładce z krainami kółko mapy, na której czeka ktoś, kogo jeszcze nie znasz, ma mały jasny znaczek z popiersiem. Strona tej mapy mówi obok stanu mapy „Ktoś tu jest”, nie zdradzając kto. Gdy taka mapa leży poza widokiem pasa, przy tej krawędzi stoi mała jasna pigułka ze strzałką i tym samym popiersiem; kliknięcie albo dotknięcie przewija do mapy. Wszystkie trzy znaki znikają, gdy spotkasz tę postać.

Kilof w ręce ma wybrany przez Ciebie rysunek. Jego grot jest dużo szerszy, więc dostał własne pozy także w innych ruchach (zbieranie grzybów, włóczenie się, zaklęcie mrozu, oberwanie, dzwonek, kopnięcie łapy, stanie, chód i umieranie), nie tylko przy „Odłup” i „Rozłup”: przy dawnych pozach wchodził w twarz albo pod ziemię. „Odłup”, „Rozłup”, kilof i osełka mają nowe ikony. Zrzuty ekranu są wyżej; ostatni pokazuje wszystkie klatki z własną pozą kilofa, w pierwszym wierszu klatki 13–16 upadku rzemieślnika.

### Pod spodem

Znaki wynikają z postaci zapisanej w danych mapy i z tego, kogo już znasz, więc kolejna postać dostanie je bez zmiany tego kodu.

## Do Twojej decyzji

### Potrzebne od Ciebie

brak

### Poprawić czy przepuścić

1. Pigułki przy prawej krawędzi pasa nikt nie widział w działającej grze. Na dzisiejszych mapach jedyna mapa z postacią stoi na początku pasa, więc prawa krawędź nie może jej pokazać; zacznie to mieć znaczenie, gdy postać stanie dalej. Pilnują tego testy. Zbudowanie próbnej mapy teraz to krótka sesja i runda przeglądu; zadanie odkłada to do chwili, gdy taka postać się pojawi; przepuszczenie przyjmuje, że wygląd może tam być lekko nie taki; cofnięcie każdej z dróg nic nie kosztuje. Polecam przepuścić, bo obie krawędzie rysuje ten sam kod. Słaby punkt: strzałki w prawo nikt nie oglądał. Sprawdzić teraz, zrobić zadanie czy przepuścić?
2. Powrotu znaków po „Zacznij od nowa” z wyczyszczonymi odkryciami nie przeszedł nikt w działającej grze. Gdyby to nie działało, gracz zaczynający od nowa nie dowiedziałby się, że ktoś tam jest. Testy pilnują, że znaki czytają tylko odkrycia. Próba w tym PR to krótka sesja; zadanie to późniejsza; przepuszczenie dziś nic nie kosztuje; cofnięcie nic nie kosztuje. Polecam przepuścić, bo znaki nie mają własnej pamięci. Słaby punkt: tej ścieżki nikt nie przeszedł. Spróbować teraz, zrobić zadanie czy przepuścić? Kroki ręczne:
   1. W grze, w której spotkałeś już rzemieślnika, wybierz „Zacznij od nowa” i wyczyść odkrycia.
   2. Graj, aż otworzy się druga kraina, i otwórz zakładkę z krainami.
   3. Znaczek powinien wrócić na kółko, a strona mapy powinna mówić „Ktoś tu jest”.
3. Nowe pozy kilofa (punkty 5 i 6) obejrzano tylko na klatkach złożonych z rysunków, nigdy w ruchu w grze, a nowej ikony osełki nikt nie widział w grze. Poza dobra na klatce może w ruchu podskakiwać i gracz to zobaczy. Obejrzenie teraz to sesja w przeglądarce; zadanie to późniejsza; przepuszczenie przyjmuje możliwe szarpnięcie w animacji; cofnięcie nic nie kosztuje. Polecam przepuścić i oglądać przy graniu. Słaby punkt: krótki ruch łatwo przeoczyć. Obejrzeć teraz, zrobić zadanie czy przepuścić? Kroki ręczne:
   1. Zagraj mapę rzemieślnikiem z kilofem w ręce.
   2. Obejrzyj zbieranie grzybów, oberwanie i śmierć.
   3. Kilof powinien zostać w ręce, nie zasłaniać twarzy i nie podskakiwać.
4. Recenzent całej zmiany przeczytał tylko w części albo po samym nagłówku trzy decyzje leżące na skraju zmiany (o nazywaniu rzeczy w treści i dwie o słowach). Jeśli któraś jest naruszona, wyjdzie to jako potknięcie w nazwie albo słowie, nie jako błąd w grze. Doczytanie przez świeżego recenzenta to kilka minut; zadanie albo przepuszczenie dziś nic nie kosztuje; cofnięcie nic nie kosztuje. Polecam przepuścić, bo autor porównał potem dwie z tych trzech. Słaby punkt: trzecią przeczytano tylko w części. Doczytać teraz, zrobić zadanie czy przepuścić?

### Przyjmujesz, scalając

Scalenie przyjmuje te punkty; jeśli któryś Ci nie pasuje, powiedz który.

5. Kilof ma własne pozy także w ruchach innych niż „Odłup” i „Rozłup”, choć zadanie mówiło tylko o tych dwóch. Powód: wybrany szeroki grot wchodził w twarz albo pod ziemię. Przesunięcie wspólnych póz ruszyłoby każdą broń, a przerysowanie rysunku było wykluczone.
6. Gdy rzemieślnik pada, kilof zostaje przy plecach i jest rysowany pod głową, więc nie zasłania twarzy. Pierwsza wersja wyglądała, jakby upadł obok. O tę próbę poprosił doradca dnia w Twoim imieniu; Ty jej nie potwierdziłeś.
7. Pigułka przy krawędzi nie zmienia się pod wskaźnikiem, inaczej niż inne kontrolki: zwykłe podświetlenie ukryłoby na niej ciemną strzałkę i popiersie.
8. Jedna poprawka poszła ponad limit rund procesu: przegląd poprawek wykrył, że dwie kopie jednego pliku z instrukcją się różnią, co wywaliłoby CI. Na tę jedną dodatkową rundę zgodził się doradca dnia w Twoim imieniu; Ty jej nie potwierdziłeś.
9. Zdanie o „Ktoś tu jest” stoi w nowej, osobnej decyzji, bo starsza decyzja o górze strony była na granicy długości.
10. Decyzja o wspólnych kontrolkach zyskała jedno zdanie o pigułce przy krawędzi, napisane przez cykl.
11. Zmienione testy: test podziękowań za ikony pomija dwie Twoje ikony, a kilka testów powiązano ze zdaniami decyzji, które sprawdzają.

## Koszt

Około 1 h 45 min pracy agentów i orkiestratora, z czego ok. 1 h 10 min czekania na narzędzia. Ok. 80 mln tokenów, w większości z cache: Claude Sonnet 68 mln, Claude Opus 11,5 mln. Przeglądy: cała zmiana z jedną poprawką i jedną rundą ponad limit, krok doprowadzający zapisy do stanu kodu z jedną poprawką. Tabela etapów leży w zapisie cyklu w repozytorium. Katalogi wcześniejszych zadań nadal stoją, bo skrypt nie mógł stwierdzić, że są zbędne; nic tu na nie nie czeka.

## Jak scalić

Scal commitem łączącym, który zachowuje commity, bo tylko wtedy odnośnik do zapisu przetrwa.

</details>

## Technical changes

- `4139884d` (the drawing and the poses of the pickaxe): the chosen variant B as `assets/sprites/held-pickaxe.png`; the variants of the pickaxe and of the ore removed; poses of its own in `ready-hands.ts` and a new `own` on a movement image.
- `0040daa6` (the marks): the badge, the sign at an edge (`edge-sign` of the shared button), the sentence on the page; the four icons, their credits, the foundation entries and tests.
- `83e3fc5a` and `87b85348` (fixes of the review of the whole change, its Minor findings included, and the craftsman's dying frames 14 and 15 with `behindHead`).
- `bc1af3da` the two copies of the scene-art skill identical again (the round past the limit).
- `3de1610f` and `4fb6f380` (the return step and the fix of its review): D-44, verification lines, comment in `worn-layers.ts`, tests tied to sentences.

## Checks

- The final gate is the CI run on the request's last head; no full `npm test` was run on the cycle's own system (the requester's machine rule). Its result is written here once it ends.
- The sign at the right edge and the return after „Zacznij od nowa” were not walked in the running game; the new poses were looked at in composed frames only; the whetstone icon was not seen in the game. Held by tests: the poses of `tests/ready-hands.test.mjs` and `tests/view/weapon-hand.test.mjs`, the signs in `strip-lines` and `region-strips`.
- Own-work checks: the `icon-credits` test failed once with `SOMEBODY_ICON` taken out of the built list and passed again; the hand tests failed with the chosen drawing before the new poses.
- UI walk (headless, made-up account): the badge at 22 px and 20 px, the sentence on the page, the sign at the left edge by keyboard and by tap with a 48 px touch area, meeting the craftsman in a running map removing all three, „Odłup” and „Rozłup” frames drawn by the graphics card. No uncaught, save-load or scene error in the console.
- The check of the record and of the description: see the runs below once the record is committed.
- Directories of earlier tasks left standing: `testy-karty-i-python` (branch `task/testy-karty-i-python`, uncommitted changes); `base` (detached, a base copy named for no task, which goes only with the directory that holds it). Working copies left by this cycle: none.

## Foundation entries

- D-331 — the circle of an open map with an unmet figure carries a light badge with a bust, read as „ktoś tu jest” (row 1); a sign at the edge scrolls to such a circle out of view, the strip opening as before (row 2).
- D-986 — the page of such a map says „Ktoś tu jest” and names neither figure nor archetype (row 3, the cycle's: split from D-327, which stands at its length limit).
- D-272 — „Ktoś tu jest” joins the short labels allowed on a picture (row 3).
- D-328 — the page shows all the map holds save an unmet figure (row 3).
- D-27 — an icon comes from game-icons.net or is an own drawing a human chose; only the former is credited (row 4).
- `icon-credits` — every icon file but `split-rock.svg` and `whetstone.svg` has a credit (row 4).
- Environment facts `game-icons-edge-crack-title` and `game-icons-character-title` added (projected); those of `stone-block`, `chisel` and `hammer-break` withdrawn (projected).
- D-44 — the sign at the edge of a strip is one of the shared controls (the cycle's).
- D-134, D-149, D-291 — descriptions of tests in their verification lines removed, unchecked parts named.
- Invariant tests altered: `icon-credits` (own drawings without a credit). Tests with `decision:` lines added or altered: D-44, D-134, D-291, D-331 (the `unmetFigure` test). No surface altered, no violated mark set or cleared.

## Minor findings

- F3 of the review of the return step: D-44's *Rejected* lacks the line saying that what was weighed for the new sentence is unknown (`foundations/decisions.md`, D-44).
- F4 of the same review: D-331's *Verification* still lists the colours of the sign at an edge as untested, though its light background now has a test under D-44.
- F2 of the review of the first fix (the comment over `readyFrame`) was corrected in the return step.

## Findings outside the task's scope

- The styleguide of the screen Mapy says a screen reader reads „Otwarta” at a waiting circle, while the code says „Czeka” (older; `guidelines/styleguide-browser-view.md`).
- `tests/sim/completed-understanding.test.mjs` passes `"mage"` as an archetype, which the game calls `elementalMage` (older).
- `tests/view/shared-controls.test.mjs` has no case for the kinds `tile`, `item-tile`, `explain`, `thing-tile` and `collapser` (older).

## Course of the cycle

- **Task and sources:** the task „loop2: znak na mapie, na której czeka niespotkana postać”, independent; its note in the author's backlog as of 2026-12-27.
- **Process pin:** `bc3ad67ededbeea53e6687c27bc387b96603abf7`, unchanged.
- **Spec:** none; the task's answers settle look, place, behaviour and icons.
- **Route:** one author without a plan, on the class of the orchestrator, since one agent can hold one screen part, its map page, four icons, one drawing and four settled entries.
- **Plan:** none.
- **Choices:** six rows in the questions table of the record.
- **Blocking findings left:** none.
- **Record:** linked after it is committed.
