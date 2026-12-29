**State: ready** — the change is complete and reviewed; the items under *Fix or let through* wait for your answer.

## What you will see

At a burning furnace the craftsman now makes two more things. The **iron pickaxe** (4 ore, a stick, a rope) takes ore as the stone pickaxe does and lasts 50 uses instead of 30. The **breastplate** (6 ore, 2 wolf hides) takes 2 off every blow, adds to the shield, wears by blows (40 of them) and warms only weakly; when it breaks, the chronicle says so. The mage and the cook can wear and hold them too, and they are drawn on all three figures in the variants you chose. The three branches of the furnace (faster forging, hardening, reforging) act on all three things made there, and the camp's „Wytwórz” leaves both new ones out, since they need a furnace.

Two new maps follow the first furnace map. „Zbocze — długi stok” asks for 2 swords, with the ore at least 3 tiles from the furnace, so a program has to plan the walk. „Zbocze — kuźnia pod granią” is cold, has wolves and asks for a sword and a breastplate; it has no ore, so the player brings 12 from home, which fills 12 of the craftsman's 15 backpack places.

The craftsman in the breastplate, and the breastplate on the mage:

![The craftsman's gear with the breastplate](https://github.com/mariusznazar/screenshots/blob/b66d9603dd7d40e736f3fda35baf29bfdbf76d3d/loop2/rzeczy-z-pieca/breastplate-craftsman-gear.png?raw=true)

![The mage in the breastplate on a map](https://github.com/mariusznazar/screenshots/blob/b66d9603dd7d40e736f3fda35baf29bfdbf76d3d/loop2/rzeczy-z-pieca/breastplate-mage-map-run.png?raw=true)

The cook in the breastplate with the iron pickaxe:

![The cook in the breastplate with the iron pickaxe](https://github.com/mariusznazar/screenshots/blob/5b20f80b9db53311d0183bdb0a03462b3ca5d4cc/loop2/rzeczy-z-pieca/cook-breastplate-iron-pickaxe.png?raw=true)

The explanation of temperature with only a breastplate worn:

![The explanation of temperature](https://github.com/mariusznazar/screenshots/blob/3bd3447f48d62a637cc2b3e83286aef74fe7d04e/loop2/rzeczy-z-pieca/breastplate-temperature-explanation.png?raw=true)

### Underneath

The saved game moves to version 39 and older saves load. The balance instrument now also gives the craftsman what a map asks to be brought from home.

## For you to decide

### Needed from you

none

### Fix or let through

1. In one still frame of the sharpening movement the head of the iron pickaxe covers part of the character's face; the other frame shows the face. Anyone who sharpens sees it, more on the mage and the craftsman than on the cook. Redrawing the pose costs a round of correction with its review; a task costs a later session; letting it through costs nothing and can be changed later at the same price. I recommend letting it through, since the movement alternates and the face shows every other frame; the weak point is that a player who looks at the still frame may read it as a fault. Fix it here, make a task of it, or let it through?
2. A craftsman of the fourth level makes an iron pickaxe with about 56 uses, and with such a pickaxe on „Zbocze — stary piec”, with the richer-vein branch bought, sharpening pays almost nothing (about 50 % of runs solved with it against 49 % without). A player there may see no reason to sharpen. No number of uses between 45 and 54 removes this; finding another lever costs a round of correction, a task costs a later session, letting it through costs nothing now and shows again at the measurement at the end of the project. I recommend letting it through, since sharpening never loses there; the weak point is that the decision on sharpening promises a gain that is barely there in this one case. Fix it here, make a task of it, or let it through?
3. The tool that deliberately breaks the code to test the tests was run on a chosen part of the simulation tests, not on all of them, and was not repeated after the last merges. A weak test could go unnoticed until something breaks in play. Running it whole costs a long session (its first pass alone took 16 minutes); a task costs a later session; letting it through costs nothing now. I recommend letting it through, since the chosen run found no real gap; the weak point is that survivors outside the changed lines were not all read. Run it here, make a task of it, or let it through?
4. The short measurement of changed maps runs long: up to 29 minutes, close to the 30 after which an agent loses the result; other runs beside it were not counted. No open task speeds it up. A task could be „Speed up the short check of new and changed maps”; whether it can run in parallel further is not known, since it already runs on two threads, so the task would start by finding out. Make a task of it?
5. The batch of focused tests of the whole change took 18 minutes, mostly the thirteen tests that carry old saved games forward; other runs beside it were not counted. No open task speeds it up. A task could be „Speed up the tests that carry former saved games”; they are separate files, so running them in parallel is possible, how much it gains is not known. Make a task of it?
6. The run of the code-breaking tool over all simulation tests was stopped after 16 minutes of its first pass; other work ran beside it. No open task speeds up this whole run (an earlier one sped up single files). A task could be „Speed up the run of the code-breaking tool over the whole simulation”; it already runs in parallel, so choosing the tests by the changed module is where to start. Make a task of it?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

7. „Zbocze — kuźnia pod granią” reads as solvable (57 % of runs), but with the character of the first furnace map it measures 39 % against that map's 35 %, so it is not harder than the map that opens it. I did not tune it; the measurement at the end of the project comes back to it. Tuning now would have been a guess on a short measurement.
8. „Zbocze — długi stok” was not tuned: a first reading of 63 % against 35 % compared unequal characters, and the short check reads 23 % against 35 %, so it is the harder map.
9. The balance instrument now brings the craftsman the ore a map asks from home; without it the second new map could not be measured. The other way was to merge with a map read as unsolvable.
10. That sharpening the iron pickaxe pays was measured with the middle number of the kind (50 uses), as the instrument takes any made thing.
11. The numbers and looks the task left open: the breastplate's 2 damage and 10 % warmth are fixed, its 40 blows and the pickaxe's 50 uses are drawn around those numbers; a blow goes through dodge, flame, shield, breastplate; the new maps' layouts, times of day and weather (noon and clear, dusk and light snow) and words; the description of the iron pickaxe („Żelazny kilof, który odłupuje rudę i długo wytrzymuje.”); the description of „Przekuj” now names all three things.
12. Sentences added to the record of decisions that you did not see in the task:
    - the breastplate's warmth counts under the same limit as clothing;
    - the breastplate wears by blows only, not by minutes;
    - a breaking iron pickaxe says „Żelazny kilof pękł” and has its own words of wear;
    - what holds for the pickaxe in the main hand holds for the iron one, and it is a tool sharpened the same way;
    - the breastplate is kept piece by piece;
    - making either thing teaches only work at the furnace (the old sentence on tools contradicted the code);
    - the figure wears the breastplate and holds the iron pickaxe, and the pictures of the pickaxe include it;
    - lighting a furnace brings both new things to the player's understanding, also to one who lit it before;
    - the instrument's rule on bringing ore covers the craftsman.
13. Two facts were added on the names of the two new icons on their source pages, and the test of icon credits rests on them.
14. Tests that hold sentences of decisions were added or changed, among them the tests of the balance instrument's ore rule, whose sentence now speaks of the measured character instead of the mage.

## Cost

About 13 hours of clock time. 310 million tokens, of which Sonnet 264 million and Opus 46 million, most of them read from cache. One review of one slice, one review of the whole change with one fix of its nine minor findings and a review of the fix, one review of the changes after the later merges, one review of the record update. The table of stages is in the committed record.

## How to merge

Merge with a merge commit, keeping the commits: the link to the record of the cycle survives only then.

<details>
<summary>Po polsku</summary>

**Stan: ready** — zmiana jest skończona i zrecenzowana; pozycje z „Poprawić czy przepuścić” czekają na Twoją odpowiedź.

## Co zobaczysz

Przy palącym się piecu rzemieślnik robi dwie nowe rzeczy. **Żelazny kilof** (4 rudy, patyk, sznur) odłupuje rudę jak kamienny i wytrzymuje 50 użyć zamiast 30. **Napierśnik** (6 rud, 2 skóry wilka) odejmuje 2 od każdego ciosu, dodaje się do tarczy, zużywa się od ciosów (40) i słabo grzeje; gdy pęknie, mówi to kronika. Mag i kucharz też mogą je nosić i trzymać, a wszystkie trzy postacie mają je narysowane w wybranych przez Ciebie wariantach. Trzy gałęzie pieca działają na wszystkie trzy rzeczy z pieca, a obozowe „Wytwórz” pomija obie nowe.

Dwie nowe mapy po pierwszej mapie z piecem. „Zbocze — długi stok” prosi o 2 miecze, a ruda leży co najmniej 3 kafelki od pieca. „Zbocze — kuźnia pod granią” jest zimna, z wilkami, prosi o miecz i napierśnik; rudy na niej nie ma, więc gracz przynosi 12 z domu, co zajmuje 12 z 15 miejsc w plecaku rzemieślnika.

Zrzuty są wyżej, w części angielskiej.

### Pod spodem

Zapis gry ma wersję 39, starsze zapisy się wczytują. Przyrząd do balansu daje teraz rzemieślnikowi to, co mapa każe przynieść z domu.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić czy przepuścić

1. W jednej nieruchomej klatce ostrzenia głowica żelaznego kilofa zasłania część twarzy; druga klatka ją pokazuje. Poprawka pozy to runda z recenzją, zadanie to późniejsza sesja, przepuszczenie nic nie kosztuje. Rekomenduję przepuścić, bo klatki się przeplatają; słaby punkt: patrzący na jedną klatkę może uznać to za błąd. Poprawić tutaj, zrobić zadanie czy przepuścić?
2. Rzemieślnik z 4. poziomem robi żelazny kilof o ok. 56 użyciach i z takim na „Zbocze — stary piec”, przy „Bogatej żyle”, ostrzenie prawie nic nie daje (ok. 50 % wobec 49 %). Żadna liczba użyć od 45 do 54 tego nie usuwa. Rekomenduję przepuścić, bo ostrzenie tam nie przegrywa; słaby punkt: decyzja o ostrzeniu obiecuje zysk, którego w tym przypadku prawie nie ma. Poprawić tutaj, zrobić zadanie czy przepuścić?
3. Narzędzie, które celowo psuje kod, żeby sprawdzić testy, poszło na wybranej części testów symulacji i nie zostało powtórzone po ostatnich scaleniach. Rekomenduję przepuścić, bo nie znalazło prawdziwej dziury; słaby punkt: nie wszystkie ocalałe zepsucia poza zmienionymi liniami zostały przejrzane. Uruchomić tutaj, zrobić zadanie czy przepuścić?
4. Krótki pomiar zmienionych map trwa do 29 minut, blisko 30, po których agent traci wynik. Żadne otwarte zadanie go nie przyspiesza. Propozycja: „Przyspieszyć krótki pomiar nowych i zmienionych map”; czy da się bardziej zrównoleglić, nie wiadomo. Zrobić z tego zadanie?
5. Paczka testów całej zmiany trwała 18 minut, głównie trzynaście testów przenoszenia starych zapisów. Propozycja: „Przyspieszyć testy przenoszenia starych zapisów”; to osobne pliki, więc równoległość jest możliwa, zysk nieznany. Zrobić z tego zadanie?
6. Przebieg narzędzia psującego kod na całej symulacji przerwano po 16 minutach pierwszego przejścia. Propozycja: „Przyspieszyć ten przebieg na całej symulacji”, zaczynając od doboru testów do zmienionego modułu. Zrobić z tego zadanie?

### Przyjmujesz, scalając

Scalenie przyjmuje te pozycje; jeśli któraś nie pasuje, napisz która.

7. „Kuźnia pod granią” jest rozwiązywalna (57 %), ale z postacią z pierwszej mapy z piecem wychodzi 39 % wobec 35 %, więc nie jest trudniejsza od mapy, która ją otwiera. Nie stroiłem; wróci przy pomiarze na końcu projektu.
8. „Długiego stoku” nie stroiłem: 63 % wobec 35 % porównywało nierówne postacie, a krótki pomiar daje 23 % wobec 35 %, więc to mapa trudniejsza.
9. Przyrząd do balansu daje teraz rzemieślnikowi rudę z domu; bez tego drugiej nowej mapy nie dało się zmierzyć.
10. Opłacalność ostrzenia żelaznego kilofa zmierzono na środkowej liczbie (50 użyć).
11. Liczby i wygląd, których zadanie nie ustalało: ochrona 2 i ciepło 10 % napierśnika są stałe, 40 ciosów i 50 użyć losowane wokół tych liczb; kolejność w ciosie: unik, płomyk, tarcza, napierśnik; układy, pora i pogoda nowych map; opisy kilofa i „Przekuj”.
12. Zdania dopisane do decyzji, których nie widziałeś w zadaniu: ciepło napierśnika liczy się pod tym samym limitem co ubrania; zużywa się tylko od ciosów; „Żelazny kilof pękł” i jego słowa zużycia; żelazny kilof to narzędzie jak zwykły; napierśnik liczony sztuka po sztuce; robienie obu rzeczy uczy tylko pracy przy piecu; postać nosi napierśnik i trzyma kilof; rozpalenie pieca wnosi obie rzeczy, także temu, kto rozpalił wcześniej; zasada przyrządu o rudzie obejmuje rzemieślnika.
13. Dopisane dwa fakty o nazwach ikon na ich stronach źródłowych.
14. Dodane i zmienione testy pilnujące zdań decyzji, w tym testy zasady o rudzie przyrządu.

## Koszt

Ok. 13 godzin zegarowych, 310 milionów tokenów (Sonnet 264, Opus 46), w większości z pamięci podręcznej.

## Jak scalić

Scal z zachowaniem commitów (merge commit), bo inaczej link do zapisu cyklu przepadnie.

</details>

## Technical changes

- The two things and their data: two items in the items' data (the breastplate with a new armour mark), recipes at the furnace, the tree of the furnace reaching both, breaking, wear, the card and the knowledge entry, icons and drawings of the breastplate for the three figures and the held iron pickaxe.
- The two maps: rows in the furnace maps' data with a new datum, a resource's least distance from the furnace; reference programs and their tests; landscapes, layouts, times and weathers.
- Saved game version 39, with former documents carried (versions 37 and 38 of main kept whole).
- The balance instrument brings out the ore for a craftsman too (D-956 rewritten).
- A test of the sharpening of the iron pickaxe on the older ore maps.
- The worn rows of main's clothing file keep a type check of their keys.
- Fix of the whole review's nine minor findings: commits f571b4f66, 014b32103, ef118d21c, c30800ae2, cc74f136a.
- Main was merged four times (PRs 284 to 289), with the decisions renumbered to D-1021.

## Checks

- The final gate is the CI run on the last head of this request; the cycle made no run of the whole gate of its own.
- Focused runs on the merged tree: `tests/sim` and `tests/view` 7961 of 7961, typecheck, build, the foundation and instruction checks, the size test, the icon and sprite invariants, Prettier and ESLint on changed files.
- Not run by the cycle: the rest of `tests/quality`, `tests/browser`, the container invariants. Mutation testing ran in a narrowed form before the last merges; its run over all of `tests/sim` was stopped after 16 min 11 s on commit ff1822fa3.
- Long runs: the short check of maps, `npm run --silent balance -- progression …`, 28 min 57 s (commit cf10ebb8 tree), later split into two runs of 16 min 1 s and 13 min 19 s (96f7d2f9e) and of 24 min 7 s and 18 min 41 s (05f679463); the reviewer's focused tests, 18 min 17 s (97110008c). Other gate runs beside them were not counted.
- Own-work checks: each new test of the breastplate and pickaxe was seen failing before the code, save those of the sharpening comparison and of the second merge, which were later seen failing with the rule broken on purpose.
- Walks in the running game: both things made at a furnace, worn and held, the two maps' grounds measured for contrast, the cook in both; the chronicle entry of a broken breastplate is held by a test alone.

- Record checks: `remarks_check.py --apply` on the original, exit 0; on the copy, `private_paths_check.py` exit 0 (cleaned first), `image_files_check.py` exit 0 (one screenshot kept out), `remarks_check.py` exit 0.

## Foundation entries

- D-1021 (row 6): how the breastplate protects, warms and wears.
- D-995 (row 1): the furnace branches act on every thing made at the furnace.
- D-959 (row 2): sharpening pays with the iron pickaxe too.
- D-24 (row 3): a furnace map may keep ore at a distance from the furnace.
- D-953 (row 4): the iron pickaxe extracts and is sharpened as the pickaxe.
- D-481 (row 5): the break of the breastplate has a chronicle entry.
- D-956 (the cycle's): the instrument brings out ore for a mage and a craftsman; D-477 gained a pointer to it (the cycle's).
- D-58, D-71, D-340, D-456, D-469, D-479, D-540, D-561, D-711, D-957, D-998 (the cycle's): one new sentence each, as item 12 above says.
- Environment facts `game-icons-breastplate-title` and `game-icons-war-pick-title`; the invariant `icon-credits` rests on them.
- Tests holding decisions gained `decision:` lines; D-956's quotations were updated to its new wording; D-376, D-450, D-953, D-1021 lost or narrowed their unchecked parts.

## Minor findings

The findings of the review of the record update (not fixed, documentation only):

- D-469 and D-456 *Verification* call some parts unchecked that tests hold (`foundations/decisions.md`).
- No decision gives the words of wear of the breastplate; D-467 covers the other kinds (`foundations/decisions.md`; the code is in `src/browser/view/gear-lines.ts`).
- In D-71, "in that step" no longer points at anything; "in the step of the body" would, with its quotation in `tests/sim/breastplate.test.mjs`.

## Findings outside the task's scope

none

## Course of the cycle

- **Task and sources:** the iron pickaxe, the breastplate and two further furnace maps; plan item `rzeczy-z-pieca` of project 3.
- **Process pin:** bc3ad67ededbeea53e6687c27bc387b96603abf7, not moved.
- **Spec:** none; the task settles its design choices.
- **Route:** planned slices, since the change does not fit one agent.
- **Plan:** 23 slices, the last two added during the cycle for the balance instrument and for the cook; the plan is in the record.
- **Choices:** 20 rows of the questions table, in the record.
- **Blocking findings left:** none.
- **Record:** https://github.com/mariusznazar/loop2/tree/b6d83a2b34404dfd48a73d2cf0883b3aa2e3faa1/docs/task-cycles/rzeczy-z-pieca
