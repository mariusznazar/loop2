**State: ready** — every review passed; three questions under *Fix or let through* wait for your answer, and none blocks the merge.

## What you will see

One command builds a new page on your computer and opens it in the browser. The page shows everything the scene of the game draws: the character in each of its motions, the animals, the things, the campfire in its states, the cloud of dust and the forest. Every drawing moves, stands on the background of the map you choose, and shows in both sizes. A switch shows it with the streak the map asks for.

When drafts of a new look of a drawing are put in their place, each stands beside the present one under its own label, in step with it. A motion a draft lacks shows as an empty cell that says what is missing. You choose by looking; the game itself does not change until a later task brings the chosen draft in.

The page on a computer:

![The drawings page on a computer](https://github.com/mariusznazar/screenshots/blob/8ba7026afde92680c604e6441a74f17da2aa4a6a/loop2/strona-przegladu-rysunkow/rysunki-komputer.png?raw=true)

The page at the width of a phone:

![The drawings page at the width of a phone](https://github.com/mariusznazar/screenshots/blob/8ba7026afde92680c604e6441a74f17da2aa4a6a/loop2/strona-przegladu-rysunkow/rysunki-telefon.png?raw=true)

A copy of the page can be put on your lab to look at it on a phone; nothing does that until you ask.

### Underneath

The page draws with the same code as the game, so a draft looks there as it will look in the game. The game's build holds nothing of the page or of the drafts, and both builds now refuse a picture file that carries anything but the picture.

## For you to decide

### Needed from you

none

### Fix or let through

1. The page was checked only in Chromium on this computer, at a computer's width and at a phone's width. It was not opened on a real phone, in Firefox or in Edge. If it misbehaves there, you find out the first time you look at drafts in that browser. Checking Firefox and Edge in this request costs you five minutes, and any fix a round of correction with its review; undoing it, nothing. Making a task of it leaves them unchecked until then; undoing it, nothing. Letting it through costs nothing now; undoing it, a later correction. I recommend letting it through, since you will choose drafts in the browser you already use. Its weak point: a phone's graphics is weaker than this computer's, and speed there is unknown. Check in this request, make a task of it, or let it through?
   The steps of the check by hand, whose result you write down as a remark:
   1. In the folder of the game, run `npm run drawings`.
   2. Copy the address it prints into Firefox, then into Edge.
   3. You should see the drawings moving, and a change of the streak switch should recolour them.
   4. Narrow the window to a phone's width; the page should not scroll sideways, only a long row inside itself.

2. When the page opens, the browser notes in its hidden console that the page has no tab icon. You see nothing on the screen. Make a task of it?

3. The last review of the whole change read 18 of 404 project decisions that could bear on these parts of the game in full, and did not read the list of all the others; it named nine that bear on the change and were not read to the end. A rule broken by this change and written in one of them would be noticed only later, by whoever next works there. Having them read in this request costs one more review of about half an hour, during which the four tasks waiting on this branch wait; undoing it, nothing. A task for it costs a later session; undoing it, nothing. Letting it through costs nothing now; undoing it, a later correction. I recommend letting it through, since every part had its own review or the review of the whole, and the tests of the project hold the rules that matter most. Its weak point: a rule with no test is held by reading alone. Read them in this request, make a task of it, or let it through?

4. One set of the project's checks, the rules that must always hold, took 18 minutes in one run on this computer; runs beside it were not counted. Proposed task: "Speed up the run of the invariant tests". Whether they can run in parallel is not known: they were run one file after another, and the full gate already runs whole folders side by side; the task starts by finding out. Make a task of it?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

5. Choices the task did not fix, visible on the page: its text uses a system font, not the game's fonts; in one row a shorter motion waits on its last frame so that all drafts start each round together; the cloud of dust repeats at the tempo of a fight; a death plays, rests for a second and starts again; a long row scrolls sideways inside itself, the one place where something in the phone layout scrolls that way beside the two the game already has; the page also says in one sentence when the list of drafts cannot be read.
6. Choices the task did not fix, for whoever draws drafts: a draft is a folder with one picture for each motion or state and a short description of its frames; the command refuses a stray file, a wrong name, the label the page uses for the present drawing, and a picture with more than pixels, rather than skipping them; a label is not given twice while the choice is open, which no check holds.
7. The project's written rules gained or changed these sentences, which you have not seen in the task: the page shows all drawings of the scene, and the icons over it and the frost, glow and specks of light are not drawings; drafts wait outside the game's pictures until you choose, and leave when you say; both builds refuse a bad picture file, under a lasting test, which ends the earlier postponement of that test; the game's build holds nothing of the page; the page's server answers only on this computer. Where a sentence has no test yet, examples of keeping and breaking it were added for later agents.
8. New tests hold those rules, and three present tests that knew one helper page by name now know two; none was weakened.

## Cost

About six and a half hours of agent work, of which one comparison of the game before and after took an hour. About 236 million tokens, almost all read from a cache, and 1.4 million written. Designs and the largest pieces ran on the strongest model, most small pieces on the cheapest. Review rounds: one revision of the design and four rounds of fixes after code reviews. The [table of stages](https://github.com/mariusznazar/loop2/tree/ce7ae248e9d1a2ab8b0023f7ccba87e3d09f7a65/docs/task-cycles/strona-przegladu-rysunkow/stages.md) is in the record. Directories of three earlier tasks still stand because the script could not tell they were no longer needed; nothing in this request waits for them and you may remove them by hand.

## How to merge

An ordinary merge that keeps the commits, not a squash and not a rebase: four other branches already stand on commits of this one, and the link to the record survives only so. The review of the foundation has waited through 125 merges since its last tag; your list of tasks already holds it, as the monthly review of the foundation of loop2 (`the-way-review-foundation`), and nothing in this request waits for it.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — wszystkie przeglądy przeszły; w części *Naprawić czy przepuścić* czekają trzy pytania i żadne nie blokuje scalenia.

## Co zobaczysz

Jedno polecenie buduje na Twoim komputerze nową stronę i otwiera ją w przeglądarce. Strona pokazuje wszystko, co rysuje scena gry: postać w każdym ruchu, zwierzęta, rzeczy, ognisko w jego stanach, obłok kurzu i las. Każdy rysunek jest w ruchu, stoi na tle wybranej mapy i w obu wielkościach. Przełącznik pokazuje go z passą, której wymaga mapa.

Gdy szkice nowego wyglądu trafią na swoje miejsce, każdy stanie obok obecnego rysunku pod własną etykietą, w tym samym tempie. Ruch, którego szkicowi brakuje, to puste pole z informacją, czego brakuje. Wybierasz, patrząc; sama gra się nie zmienia, dopóki późniejsze zadanie nie wprowadzi wybranego szkicu.

Zrzuty ekranu są wyżej, w części angielskiej: strona na komputerze i w szerokości telefonu.

Kopię strony można wrzucić na Twój lab, żeby obejrzeć ją na telefonie; nic tego nie robi bez Twojej prośby.

### Pod spodem

Strona rysuje tym samym kodem co gra, więc szkic wygląda na niej tak, jak będzie wyglądał w grze. Budowanie gry nie zawiera niczego ze strony ani ze szkiców, a oba budowania odmawiają teraz pliku obrazka, który niesie coś poza samym obrazem.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Naprawić czy przepuścić

1. Stronę sprawdzono tylko w Chromium na tym komputerze, w szerokości komputera i telefonu. Nie otwierano jej na prawdziwym telefonie, w Firefoksie ani w Edge. Jeśli tam coś nie działa, zobaczysz to przy pierwszym oglądaniu szkiców w tej przeglądarce. Sprawdzenie Firefoksa i Edge w tym PR-ze kosztuje Cię pięć minut, a każda poprawka rundę korekty z przeglądem; cofnięcie nic. Zadanie na później zostawia je niesprawdzone; cofnięcie nic. Przepuszczenie dziś nic nie kosztuje; cofnięcie to późniejsza korekta. Polecam przepuścić, bo szkice będziesz wybierać w przeglądarce, której już używasz. Słaby punkt: telefon ma słabszą grafikę niż ten komputer i szybkość na nim jest nieznana. Sprawdzić w tym PR-ze, zrobić zadanie czy przepuścić?
   Kroki ręcznego sprawdzenia, którego wynik wpisujesz jako uwagę:
   1. W katalogu gry uruchom `npm run drawings`.
   2. Wklej wypisany adres do Firefoksa, potem do Edge.
   3. Powinny być widoczne ruszające się rysunki, a przełącznik passy powinien zmieniać ich barwę.
   4. Zwęź okno do szerokości telefonu; strona nie powinna przewijać się w bok, tylko długi wiersz w swoich granicach.

2. Po otwarciu strony przeglądarka zapisuje w ukrytej konsoli, że strona nie ma ikony karty. Na ekranie nic nie widać. Zrobić z tego zadanie?

3. Ostatni przegląd całej zmiany przeczytał w całości 18 z 404 decyzji projektu, które mogą dotyczyć tych części gry, i nie przeczytał spisu pozostałych; dziewięć wskazał jako dotyczące zmiany i nieprzeczytane do końca. Regułę z takiej decyzji, złamaną przez tę zmianę, ktoś zauważyłby dopiero później, przy następnej pracy w tym miejscu. Doczytanie w tym PR-ze to jeszcze jeden przegląd, około pół godziny, przez które czekają cztery zadania stojące na tej gałęzi; cofnięcie nic. Zadanie na później to osobna sesja; cofnięcie nic. Przepuszczenie dziś nic nie kosztuje; cofnięcie to późniejsza korekta. Polecam przepuścić, bo każda część miała własny przegląd albo przegląd całości, a najważniejszych reguł pilnują testy. Słaby punkt: reguły bez testu pilnuje samo czytanie. Doczytać w tym PR-ze, zrobić zadanie czy przepuścić?

4. Jeden zestaw sprawdzeń projektu, reguły, które mają zawsze obowiązywać, trwał na tym komputerze 18 minut w jednym przebiegu; przebiegów obok nie liczono. Proponowane zadanie: „Przyspieszyć przebieg testów niezmienników”. Czy da się je puścić równolegle, nie wiadomo: szły plik po pliku, a pełna bramka i tak puszcza całe katalogi obok siebie; zadanie zaczyna się od sprawdzenia tego. Zrobić z tego zadanie?

### Przyjmujesz, scalając

Scalenie przyjmuje te punkty; jeśli któryś Ci nie pasuje, powiedz który.

5. Wybory, których zadanie nie ustalało, widoczne na stronie: napisy mają czcionkę systemową, nie czcionki gry; w wierszu krótszy ruch czeka na ostatniej klatce, żeby wszystkie szkice zaczynały każdy obieg razem; obłok kurzu powtarza się w tempie walki; śmierć gra się, odpoczywa sekundę i zaczyna od nowa; długi wiersz przewija się w bok w swoich granicach, jako trzecie takie miejsce w układzie telefonu obok dwóch w grze; strona mówi też zdaniem, gdy nie da się wczytać listy szkiców.
6. Wybory dla tego, kto rysuje szkice: szkic to katalog z jednym obrazkiem na ruch albo stan i krótkim opisem klatek; polecenie odmawia, a nie pomija, przy zbędnym pliku, złej nazwie, etykiecie, której strona używa dla obecnego rysunku, i obrazku z czymś poza pikselami; etykiety nie daje się dwa razy, dopóki wybór jest otwarty, czego żadne sprawdzenie nie pilnuje.
7. Zapisane reguły projektu zyskały albo zmieniły zdania, których nie było w zadaniu: strona pokazuje wszystkie rysunki sceny, a ikony nad nią oraz szron, poświata i drobinki światła rysunkami nie są; szkice czekają poza obrazkami gry do Twojego wyboru i znikają, gdy tak powiesz; oba budowania odmawiają złego pliku obrazka pod stałym testem, co kończy wcześniejsze odłożenie tego testu; budowanie gry nie zawiera niczego ze strony; serwer strony odpowiada tylko na tym komputerze. Tam, gdzie zdania nie pilnuje test, dopisano przykłady jego dotrzymania i złamania dla kolejnych agentów.
8. Tych reguł pilnują nowe testy, a trzy dotychczasowe testy, które znały po nazwie jedną stronę pomocniczą, znają teraz dwie; żadnego nie osłabiono.

## Koszt

Około sześciu i pół godziny pracy agentów, w tym godzina jednego porównania gry przed i po. Około 236 milionów tokenów, prawie wszystkie odczytane z pamięci podręcznej, i 1,4 miliona zapisanych. Projekt i największe części robił najmocniejszy model, większość małych najtańszy. Rundy przeglądów: jedna poprawka projektu i cztery rundy poprawek po przeglądach kodu. Tabela etapów jest w zapisie cyklu podlinkowanym na końcu. Katalogi trzech wcześniejszych zadań wciąż stoją, bo skrypt nie mógł stwierdzić, że są niepotrzebne; nic w tym PR-ze na nie nie czeka i możesz je usunąć ręcznie.

## Jak scalić

Zwykłe scalenie zachowujące commity, nie squash ani rebase: cztery inne gałęzie stoją już na commitach tej, a link do zapisu cyklu przetrwa tylko tak. Przegląd fundamentu czeka już 125 scaleń od ostatniego znacznika; na Twojej liście zadań już jest, jako comiesięczny przegląd fundamentu loop2 (`the-way-review-foundation`), i nic w tym PR-ze na niego nie czeka.

</details>

## Technical changes

- **The page.** `src/browser/drawings/` (list of drawings, motion, drawing unit, rows, foot, page), `tsconfig.drawings.json`, `scripts/drawings.mjs` (`npm run drawings`, `--build-only`): builds `dist/drawings/`, serves it on 127.0.0.1 under `/rysunki/` and opens it. The drawing unit holds at most three WebGL contexts.
- **The scene's code.** The stage is told its landscape and a thing says that it is a flame or dust (`view/stage*.ts`, `scene-host.ts`, `scene-timeline.ts`, `sim/data/scene-landscape.ts`); a pixel comparison of the game before and after showed no difference, save one pixel by one blue unit in one run that did not come back.
- **Builds.** `scripts/png-check.mjs` refuses a picture with more than pixels in both builds; `scripts/build.mjs` stops where anything of the page or of a draft would reach the game.
- **Drafts.** `scripts/drawing-variants.mjs` reads `assets/sprite-variants/`; `assets/sprite-variants/README.md` and the skill `loop2-scene-art` (both copies) say how to add one.
- **One loader.** `loadPicture` is one function in `view/scene-pictures.ts` for the game and the page.
- **Docs.** The styleguide, `coding-browser-module.md`, `testing.md`, `README.md`.
- **Fixes after the review of the whole change:** `0fab9828`, `9cca6c84`, `b9a746a3`, `b23b6ac5`, `5ff13266`, `0d6adad8`, `eaee832c`, `421a741f`. **Return step:** `880d23d6`, `30fe571e`. **Merge of `main`:** `6f3f5dca`, one conflict in the part map, both sentences kept.

## Checks

- **A first CI run failed** on `5615d270` (https://github.com/mariusznazar/loop2/actions/runs/51397646986): one function of a test was three lines over the size limit; fixed in `17807d78`, reviewed, and `tests/quality` then passed on this computer (103 tests).
- **Final gate:** the CI run `tests` on the last head of this request; its result is added here.
- **Base:** no local gate on the base; the list of failing tests (none) comes from the `tests` check of merged request #237, commit `80866e7c`.
- **Full gate on this computer:** not run, as the start of the cycle set; CI runs it.
- **Focused runs on the head before the return step:** 430 Node tests of the page, the scene, the drafts, the PNG check and the server; five Python invariant files; the foundation and instruction checks with 0 errors; lint, formatting, types, Ruff. After the merge of `main`: 586 view and server tests and 32 browser tests passed. The whole of `tests/invariants` once, before later commits: 198 tests, 3 errors in the three container test files, which need Docker and are left to CI.
- **Long check:** `cd tests/invariants && python -B -m unittest`, 17.7 minutes on commit `305ce37a`; other runs beside it not counted.
- **Walk through the page:** Chromium at 1280 and 360 px with trial drafts, motion, reduced motion, loss and return of the graphics context. Not checked: a real phone, Firefox, Edge, keyboard scrolling in Firefox, the screen of the game itself after the move of the picture loader (its tests pass).
- **Screenshots:** two, of the page with no drafts, in `mariusznazar/screenshots`.
- **A command to report:** the agent of slice 14 once ran a `taskkill /F` by a window-title filter. Windows refuses that filter as unknown, and the programs with windows on the computer run on unbroken, so it very likely ended nothing; the later agents were told to stop processes by number only.
- **Remarks check:** exit 0 on the record. **Check of the form of the rounds:** exit 0. **On the copy of the record**, each exit 0, one run after the last cleaning: the check of private paths, the image check, the remarks check and the check of the form of the rounds. The form check and the check of private paths on this description: exit 0.
- **Directories of earlier tasks kept:** `testy-karty-i-python` (branch `task/testy-karty-i-python`, uncommitted changes); `base` (detached, a base copy named for no task); `wytwarzanie-rzemieslnika` (branch `task/wytwarzanie-rzemieslnika`, commits not on origin).
- **Working copies left:** none.

## Foundation entries

- **D-600** (row 1; the cycle's, for its pair and one added sentence): what the drawings page is, how a copy reaches the lab, what it shows and that it draws with the scene's code.
  - complies: a new landscape or a new state of a thing, drawn from pictures the page already shows, also put on the page; the command handing the page the stage that draws the scene of a map run; a change of the page that copies nothing to the lab
  - violates: a new landscape or a new state of a thing, drawn from pictures the page already shows, left off the page; a simpler stage written for the page alone and handed to it in place of the scene's; an agent putting a copy of the page on the lab that the human neither asked for nor consented to
- **D-601** (row 2; the cycle's, for its pair): where drafts wait and when they go.
  - complies: the change that brings the mage the human chose also removing the other variants of the mage; all variants of a creature kept while the human asks for further ones
  - violates: a draft of a drawing added to `assets/sprites/` before the human chose it; a variant not chosen kept in the repository and marked as rejected; the variants of a drawing removed while the human has neither chosen one nor said none is wanted
- **D-273** (row 3; the cycle's): both builds that take sprite files refuse a picture with more than pixels, under a permanent test.
  - complies: a new build that takes the pictures of the sprites checking each of them before it writes anything
  - violates: a third build copying the pictures of `assets/sprites/` with no such check
- **D-73** (row 4; the cycle's): D-273 is no longer a departure from the testing discipline.
- **D-76** (row 5; the cycle's): its rationale no longer points to the ended deferral.
- **sprite-file-content** (row 6; the cycle's): now held by a test; both builds, and the page's build also for drafts, stop at a picture with more than pixels.
- **application-build-drawings** (row 7; the cycle's, new): the game's build holds nothing of the page or of drafts.
- **drawings-server-access** (row 8; the cycle's, new): the page's server listens on 127.0.0.1 alone and serves only the built page.
- **Part map:** the new files, the trust boundary of the page's server, the drafts.
- **Invariant tests:** new `test_application_build_drawings.py` and `drawings-server.test.mjs`; `test_sprite_file_content.py` extended; `test_application_build_output.py`, `test_cross_part_imports.py` and `test_node_script_rules.py` widen a list for the new files and loosen nothing. Tests holding sentences of D-600 and D-273 carry lines `decision:`.

## Minor findings

None of these changes what you see on the page.

1. A structure remark, left: asking for frames, guarding a stage and listening to its context in `drawings/drawing-unit.ts` repeat in shape parts of `view/scene-host.ts:247-348`; merging them would change the game's host (review of the whole change, 7).
2. N1. `guidelines/styleguide-browser-view.md`, "The drawings page", *Good* line: it says the choice of map follows the rows, the wrong way round; the list below says it right.
3. N2. `tests/png-check.test.mjs`: the refusal cases assert only the file name, so 13 of 33 refusals can be removed with the test still passing.
4. N3. Both copies of the skill `loop2-scene-art`, the point on the label: it does not say that the label `obecny` is refused.
5. N4. `guidelines/testing.md`: `tests/png-check.test.mjs` stands in the integration recipe, though it is a unit test.
6. N5. `scripts/static-files.mjs`, `checkSpriteFiles`: the refusal of a folder named `*.png` has no permanent test.
7. N6. `scripts/drawing-variants.mjs:19` and `drawings/drawings-list.ts:141`: the label `obecny` is written twice with nothing that ties them.
8. M1. `tests/view/drawings-motion.test.mjs:2` still cites the spec of the cycle.
9. M2. `tests/invariants/test_application_build_drawings.py:191` and `drawings/drawings-list.ts:120` cite D-600 for facts it does not state.
10. M3. The unit test of the stage holds the sentence of D-600 on what is no drawing, and neither the entry nor a line `decision:` names it.
11. M4. D-600's "glow" can be read to take in the campfire's glow; the glow of Otulina is meant.
12. M5. The styleguide counts the page's rows as a third exception under D-396, which speaks of the game's screens.
13. `tests/png-check.test.mjs`: the three tests of refusals are cut mostly by position in the old table and only partly by subject, so it is harder to see where the next case belongs.

## Findings outside the task's scope

1. Declined to judge: only lower-case `.png` names are copied while the check takes any case, and pictures in subfolders are neither checked nor copied (older behaviour of D-273).
2. Declined to judge: the page's server does not check the `Host` header, as the kitchen-sink server does not; the page holds nothing private.
3. Declined to judge: `openInBrowser` repeats the one of the kitchen-sink script, which the design keeps unchanged.
4. Declined to judge: a Chromium warning after the graphics context is lost and given back, inside three.js.
5. Declined to judge: Safari, outside the browsers the game supports.
6. Found on the walk: `favicon.ico` answers 404, one error in the browser's console.

## Course of the cycle

- **Task and sources:** "loop2: strona przeglądu rysunków", task 2 of project 5 of loop2; definition approved 2026-12-23.
- **Process pin:** `49639a422dcbe4d2b8e4b1ed68c20b922b8250ad`, unchanged.
- **Spec:** written, the task left four design choices open; one revision after its review; kept in the record.
- **Route:** planned slices; the change spans the scene's code, a new page, a script and server, a check at a trust boundary in two builds, three invariants and two decisions.
- **Plan:** 18 slices, five of them with a review of their own.
- **Choices:** 13 rows in the record's table of questions and choices.
- **Blocking findings left:** none.
- **Record:** https://github.com/mariusznazar/loop2/tree/ce7ae248e9d1a2ab8b0023f7ccba87e3d09f7a65/docs/task-cycles/strona-przegladu-rysunkow
