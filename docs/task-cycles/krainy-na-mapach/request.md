**State: ready** — one question waits for your answer under "Fix or let through", about a page no one has opened in the running game.

## What you will see

The three Dead Zone maps ("Martwa strefa", II and III) now stand in a region of their own, "Martwa strefa", below "Pustkowie": their own strip on the map screen, their own group with its own counter under "Postęp", and their map pages say "Martwa strefa". The strip and the top of each of those pages show a new picture: cracked ash earth and charred trunks under a violet sky, no snow. It is the version with the sky, which you chose. The order of the maps, what opens them, their numbers and the land each belongs to are unchanged, and the Zbocze maps still say "Zbocze".

![The strip "Martwa strefa" on the map screen, computer](https://github.com/mariusznazar/screenshots/blob/385de7b192cdfdcefbdb2fb9b2585cd397d5a717/loop2/krainy-na-mapach/pas-martwa-strefa-komputer.png?raw=true)

![The strip "Martwa strefa" on the map screen, phone](https://github.com/mariusznazar/screenshots/blob/385de7b192cdfdcefbdb2fb9b2585cd397d5a717/loop2/krainy-na-mapach/pas-martwa-strefa-telefon.png?raw=true)

![The top of the page of the map "Martwa strefa", computer](https://github.com/mariusznazar/screenshots/blob/385de7b192cdfdcefbdb2fb9b2585cd397d5a717/loop2/krainy-na-mapach/strona-mapy-komputer.png?raw=true)

![The top of the page of the map "Martwa strefa", phone](https://github.com/mariusznazar/screenshots/blob/385de7b192cdfdcefbdb2fb9b2585cd397d5a717/loop2/krainy-na-mapach/strona-mapy-telefon.png?raw=true)

### Underneath

One map's region changed in the game's data, one picture was added, and a test now fails if any map, a later one included, names a region that is not the land it belongs to.

## For you to decide

### Needed from you

none

### Fix or let through

1. The page of the third, hardest Dead Zone map was not looked at in the running game, because a map that is not yet open has no page and the check did not play far enough to open it. If it showed the wrong name or picture, a player would see it on first opening that map. Looking at it in this request costs playing through the second Dead Zone map in a test game and a short check, and undoing it costs nothing. Making a task of it costs a later session, and undoing it costs nothing. Letting it through costs nothing today; fixing a mistake later costs one small change. I recommend letting it through, since the page takes its name and picture from the same data as the two pages that were looked at, and an automatic test holds the name. Its weak point: nobody has seen that one page. Look at it in this request, make a task of it, or let it through?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

2. The project's decision about pictures now says that the Dead Zone picture is the game's own drawing, the one you chose, with its sky and the burnt forest on the horizon, and that a merge never waits for your choice of a drawing of this region. The writer added two examples you have not seen, one of what fits the decision and one of what breaks it (Foundation entries).
3. The same decision now lists three things no automatic test checks: that the Pustkowie picture shows dry ground, that the Dead Zone picture is the one you chose, and that a later choice replaces it. It also records why the version without the sky was not taken: its slabs of earth look a little like paving.
4. Automatic tests that guard written rules were changed to the four regions: the test of picture credits now expects one picture of the game's own, the test of the dimmed strips now covers the Dead Zone strip, and two tests of the decision about pictures quote its new wording (Foundation entries).

## Cost

About 34 minutes of work, 19 of them waiting for commands, and about 26 million tokens, most of them read from cache; one round of correction for one small finding. One balance check of the Dead Zone map ran on GitHub for 10 minutes and passed. Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing here waits for them and you may remove them by hand. The table of stages is in the record linked below.

## How to merge

Merge with a merge commit, not squash or rebase, so that the link to the record of this work keeps working.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — jedno pytanie czeka na odpowiedź w części „Poprawić czy przepuścić”: o stronę mapy, której nikt nie otworzył w działającej grze.

## Co zobaczysz

Trzy mapy Martwej strefy („Martwa strefa”, II i III) stoją teraz we własnym regionie „Martwa strefa”, pod Pustkowiem: mają własny pas na ekranie Mapy, własną grupę z licznikiem w „Postępie”, a ich strony mówią „Martwa strefa”. Pas i góra tych stron pokazują nowy obraz: spękaną popielatą ziemię i zwęglone pnie pod fioletowym niebem, bez śniegu. To wersja z niebem, którą wybrałeś. Kolejność map, warunki otwarcia, liczby i kraina każdej mapy zostały bez zmian, a mapy Zbocza dalej mówią „Zbocze”. Zrzuty z działającej gry są wyżej.

### Pod spodem

W danych gry zmienił się region jednej mapy, doszedł jeden obraz, a test czerwienieje, gdy któraś mapa (także dodana później) pokazuje nazwę niezgodną ze swoją krainą.

## Do Twojej decyzji

### Potrzebne od Ciebie

brak

### Poprawić czy przepuścić

1. Strony trzeciej, najtrudniejszej mapy Martwej strefy nikt nie obejrzał w działającej grze, bo mapa jeszcze zamknięta nie ma strony, a sprawdzenie nie doszło tak daleko, żeby ją otworzyć. Gdyby pokazywała złą nazwę albo obraz, gracz zobaczy to przy pierwszym otwarciu tej mapy. Obejrzenie jej w tym PR kosztuje przejście drugiej mapy Martwej strefy w grze testowej i krótkie sprawdzenie, a cofnięcie nic nie kosztuje. Zadanie na później kosztuje osobną sesję, cofnięcie nic. Przepuszczenie dziś nic nie kosztuje; późniejsza poprawka błędu to jedna mała zmiana. Polecam przepuścić, bo ta strona bierze nazwę i obraz z tych samych danych co dwie obejrzane, a nazwę pilnuje test. Słaby punkt: tej jednej strony nikt nie widział. Obejrzeć w tym PR, zrobić z tego zadanie czy przepuścić?

### Akceptujesz, scalając

Scalenie oznacza zgodę na te punkty; jeśli któryś nie pasuje, napisz który.

2. Zapisana decyzja projektu o obrazach mówi teraz, że obraz Martwej strefy jest własnym rysunkiem gry, tym wybranym przez Ciebie, z niebem i wypalonym lasem na horyzoncie, i że scalenie nigdy nie czeka na Twój wybór rysunku tego regionu. Autor dopisał dwa przykłady, których nie widziałeś: co spełnia tę decyzję i co ją łamie.
3. Ta sama decyzja wymienia teraz trzy rzeczy, których nie sprawdza żaden test: że obraz Pustkowia pokazuje suchą ziemię, że obraz Martwej strefy jest tym wybranym przez Ciebie i że późniejszy wybór go zastępuje. Zapisuje też, czemu odpadła wersja bez nieba: jej płyty ziemi wyglądają trochę jak bruk.
4. Testy pilnujące zapisanych reguł zmieniły się pod cztery regiony: test podpisów autorów obrazów oczekuje jednego własnego obrazu, test przyciemnionych pasów obejmuje pas Martwej strefy, a dwa testy decyzji o obrazach cytują jej nowe brzmienie.

## Koszt

Około 34 minut pracy, z tego 19 to czekanie na polecenia, i około 26 milionów tokenów, w większości z pamięci podręcznej; jedna runda poprawki jednego drobiazgu. Jedno sprawdzenie balansu mapy Martwej strefy na GitHubie trwało 10 minut i przeszło. Katalogi wcześniejszych zadań dalej leżą, bo skrypt nie mógł stwierdzić, że są niepotrzebne; nic na nie nie czeka i możesz je usunąć ręcznie. Tabela etapów jest w zapisie przebiegu, do którego prowadzi link niżej.

## Jak scalić

Scal zwykłym commitem scalającym, bez squash i rebase, żeby link do zapisu przebiegu dalej działał.

</details>

## Technical changes

- The change itself (`7a0ef11cc`): a fourth region "Martwa strefa" in the game data (`src/browser/sim/data/map-defs.ts`), the row of `deadZone` in `src/browser/sim/data/maps.ts`, the new picture `assets/sprites/region-martwa-strefa.png` (672 × 100, pixels alone), the list of graphics in `README.md`, decision D-271, and the tests that named three regions. No view module changed.
- The fix of the one Minor finding of the whole review (`715d0a68f`): a test header names the fourth region.
- The return step (`57545e4a9`): D-271 names its unchecked parts and one more cost of the rejected picture; two more test headers name all regions.
- The target branch was merged in (`72384af3a`); it shares no file with this change.

## Checks

- Final gate: the CI run on the last head of this request. Its result is written here when it ends; until then it has not run.
- Focused tests, lint of the changed files, the build, the foundation check and the instruction check passed for the author and the reviewers, each with exit code 0 after the author's first test run, which failed on old expectations of three regions (9 of 322) and passed once they were corrected.
- The new test of the names of lands was seen failing with the Dead Zone map left in "Pustkowie", and the reviewer saw it name two wrongly added maps.
- Walk in the running game (Chromium, computer and phone layouts): the strip, the counters, the group under "Postęp" and the pages of the first two Dead Zone maps behaved as required, with no console error; the page of the third was not seen. Not checked: another browser, a real phone, contrast by measurement as a rule (the reviewer measured it on the previews and found the texts readable).
- Own-work check of the author: every item of the task met.
- The short balance check of the changed map, on GitHub, commit `7a0ef11cc`: https://github.com/mariusznazar/loop2/actions/runs/52967940780, exit 0, 540 s.

| Map | Program | Solved (seeds 1-100) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Martwa strefa | P1 | 92 % | 540 | combat 8 | 0 |

| Map | Best share (seeds 1-100) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Martwa strefa | 92 % | yes | Las — jar | 100 % | 92 % | yes |

Every rule of the best program usable by the character built for its map: 1 map checked, none failed.

- Not run on this computer: the full `npm test` and `tests/quality`, left to CI.
- Directories of earlier tasks left standing: `reguly-bez-skakania` (`task/reguly-bez-skakania`: uncommitted changes, commits not on origin, not merged); `testy-karty-i-python` (`task/testy-karty-i-python`: uncommitted changes); `base` (detached: a base copy named for no task); `testy-zapisow-raz-na-grupe` (`task/testy-zapisow-raz-na-grupe`: no merge git could see at the start); `tusze-i-mieso` (`task/tusze-i-mieso`: not merged); `zakladka-mapa-na-telefonie` (`task/zakladka-mapa-na-telefonie`: uncommitted changes, commits not on origin, not merged).

## Foundation entries

- D-271, changed, rows 2 and 3 of the task's settlements, and `the cycle's` for its examples: the picture of the region Martwa strefa is the game's own drawing after its landscape, the one the human chose; a merge does not wait for the human's choice of a drawing of this region, and a later choice takes its place.
  - Complies: "the picture of the region Martwa strefa drawn for the game, with trunks, cracks, a sky and a far burnt forest like those of its landscape; a new drawing of it merged before the human looked at it, and changed later because the human chose another".
  - Violates: "the picture of the region Martwa strefa made of that of Pustkowie recoloured, composed of the pack's sprites or laid on snow".
- Row 1 of the settlements is in the game's data and has no entry. The sentence that every map of a land of the journeys names it by the word of the journey condition is left to the plan's task that adds that condition; the new test already holds it.
- Invariant test altered: the test of `sprite-credits` in `tests/view/icons.test.mjs` now expects one picture of the game's own among the region pictures.
- Tests with a `decision:` line altered: D-271 in `tests/view/icons.test.mjs` and `tests/view/camp-picture.test.mjs`; D-149 in `tests/view/strip-lines.test.mjs`.

## Minor findings

- A failure message of one search test lists the regions the search leaves out and does not name the new one; only whoever reads that failure is told one region too few. Reviewer of the return step, `tests/view/catalog-lines.test.mjs:375`: "the message of the search case says \"a region the search finds no map in does not stand, Zbocze and Pustkowie with their empty places too\". Since the change, Martwa strefa is a further region that the search leaves out with its empty places, and the message does not name it."

## Findings outside the task's scope

- Already fixed in this request, nothing to decide: two test headers named only the forest region as the source of values that come from every region (`tests/view/map-catalog.test.mjs`, `tests/view/catalog-lines.test.mjs`); reported by the review of the fix and corrected by the return step.

## Course of the cycle

- **Task and sources:** every map says which land it is in; a member of project 7's plan; the task accepted 2026-12-31, and your choice of the picture with the sky, passed on by the day adviser after it.
- **Process pin:** `05c7b2724b8d246d007518ad38d3e955c977fef8`, unmoved.
- **Spec:** none; the task left no open design choice.
- **Route:** one author without a plan, on the strongest class, since the change needs a drawing of its own.
- **Plan:** none.
- **Choices:** 3 rows in the record's questions table.
- **Blocking findings left:** none.
- **Record:** added after the request opens.
