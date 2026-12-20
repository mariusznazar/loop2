**State: ready** — corrected for your remarks; nothing waits for your answer, and what you accept by merging is below.

## What you will see

Nothing changes in how the game plays: the same simulation code now stands in more, smaller files, so that the next task that adds a mechanic "at completion" or "at discovery" has room to do it without cutting a file under pressure. The two long files of the game's logic (the game commands and the map run) shrank from about 780 lines of code each to about 630, well under the 800-line limit. Four new files were cut out along the parts that change apart: the clock of the resurrection, the readouts of the screen of a map run, the effects of a finished action on the campfire or the backpack, and the guard of a safe moment. No file passes another file's names on any more, and every file that used the old places now imports from the file where the name lives. Two fragile functions were rebuilt without changing what they compute: the span of game minutes now runs in named stages one after another on one state, and a minute of a map run keeps one value of what the action leaves instead of two copies. Five comments that an earlier trim had made poorer say again what they said. The full balance measurement came out byte for byte the same before and after the change, and again after your remarks were applied. After your remarks, the older file that listed the game's shared types no longer passes them on: every importer takes each type from the file where it lives, so the new rule has no exception; one older file now uses the same guard of a safe moment as the rest; the guideline for simulation files sends a change meant not to alter play to the rule of the identical measurement; and the table of simulation files has a row for the Wiedza file.

### Underneath

The change moves and restructures code with no change of behaviour; the proof is the identical full measurement of the balance instrument (29 maps, every program, seeds 1–500) on the same code twice before the change once after it and once more after your remarks, plus the tests, a mutation run before the cut that made the tests stronger where they let a change through, and a probe that played 8,342 games step by step on a build of the base and a build of the head with no difference.

## For you to decide

### Needed from you

none

### Fix or let through

none

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

1. The cycle added two files the task did not name and removed one more re-export than the task listed. The file for the guard of a safe moment exists because both the game commands and the clock of the resurrection use it, and leaving it in either would have made the two files depend on each other. The part of the completion settlement that touches the clock went to the clock file, because the settlement would otherwise have to read a function the task says the clock file must not expose. The re-export of the end-of-run check in the map-run file was also removed, since the task's rule covers it. The readouts of the screen are in a file named for what the screen reads out, because the glossary already gives "reading" another meaning. The other way for each would have kept a dependency both ways between two files or left a re-export standing.
2. Two rules were added to the coding guidelines with no decision behind them, as the task's settlements ask: a file near the limit is split along the parts that change apart and its importers are re-pointed in the same step; and no file of the simulation passes on another file's names. A third settlement, that a change meant not to alter play proves it by an identical full measurement before and after, was added to the balance skill in both its copies.
3. In answer to your remarks the cycle made two small choices of its own: the Wiedza file is marked `copy` in the table of simulation files, because it breaks no rule the product holds, which is the table's own test for that mark; and the comment of the shared guard of a safe moment no longer says the guard serves only the loading of a saved game, since the loop clock now uses it too. This correction only changed what your remarks asked for: the cycle judged that the task did not require any of it, since the task limited the removal of re-exports to the two long files and the files cut from them, and the rule about the guard was a settlement the task did not carry.


## Cost

The cycle ran in one session of the orchestrator with three agent turns on the strongest model (the one author, the review of the whole change, the return step) and the reviews of the two follow-up commits; working time was about 1 h 25 min of which about 36 min was waiting for tools, and the model-fixed agents used about 118 million tokens, nearly all of it cached input, the orchestrator about 9 million. The full measurement ran three times (about 12, 13 and 16 minutes) and the mutation run before the cut took 69 minutes. There was one review round with a fix (two comments) and one review of the return step; the table of stages stands in the committed record, https://github.com/mariusznazar/loop2/tree/09e47ff56107b1934c710ca85c5e04b29529b551/docs/task-cycles/podzial-game-i-run/stages.md. Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing in this request waits for them and you may remove them by hand; their names, branches and reasons stand in *Checks*.

## How to merge

Merge with a merge commit that keeps the commits, since the link to the record survives only then. The foundation has waited for a review through 114 merges since the tag `foundation-review/2026-11-13`; the review is the skill `the-way-review-foundation`, started in a session in this repository; nothing in this request waits for it, and the backlog already holds the line "Przegląd fundamentu loop2 (skill `the-way-review-foundation`)".

<details>
<summary>W języku zadania</summary>

**Stan: gotowe** — poprawione według Twoich uwag; nic nie czeka na Twoją odpowiedź, a to, co przyjmujesz scaleniem, jest niżej.

## Co zobaczysz

W grze nic się nie zmienia: ten sam kod symulacji stoi teraz w kilku mniejszych plikach, żeby następne zadanie, które dopisze mechanikę „przy ukończeniu” albo „przy odkryciu”, miało miejsce i nie musiało ciąć pliku pod presją. Dwa długie pliki logiki gry (komendy gry i przebieg mapy) skróciły się z około 780 linii kodu do około 630, dobrze poniżej limitu 800. Cztery nowe pliki wyszły po częściach, które zmieniają się osobno: zegar wskrzeszenia, odczyty ekranu przebiegu mapy, skutki zakończonej czynności na ognisku albo w plecaku i strażnik bezpiecznej chwili. Żaden plik nie wystawia już dalej nazw innego pliku, a każdy plik, który używał dawnych miejsc, importuje teraz z pliku, w którym nazwa leży. Dwie kruche funkcje przebudowano bez zmiany tego, co liczą: odcinek minut gry przebiega teraz w nazwanych etapach, jeden po drugim, na jednym stanie, a minuta przebiegu trzyma jedną wartość tego, co czynność zostawia, zamiast dwóch kopii. Pięć komentarzy, które wcześniejsze przycięcie ubożyło, znów mówi to, co mówiło. Pełny pomiar przyrządu balansu wyszedł przed zmianą i po niej bajt w bajt taki sam, także po naniesieniu Twoich uwag. Po Twoich uwagach starszy plik, który zbierał wspólne typy gry, nie przekazuje ich już dalej: każdy importujący bierze typ z pliku, w którym leży, więc nowa reguła nie ma wyjątku; jeden starszy plik używa teraz tego samego strażnika bezpiecznej chwili co reszta; wytyczne dla plików symulacji odsyłają zmianę, która nie ma zmieniać gry, do reguły o identycznym pomiarze; a tabela plików symulacji ma wiersz dla pliku z zadania Wiedza.

### Pod spodem

Zmiana przenosi i przebudowuje kod bez zmiany zachowania; dowodem jest identyczny pełny pomiar przyrządu balansu (29 map, wszystkie programy, ziarna 1–500) na tym samym kodzie dwa razy przed zmianą raz po niej i jeszcze raz po Twoich uwagach, do tego testy, przebieg testów mutacyjnych przed cięciem, który wzmocnił testy tam, gdzie przepuszczały zmianę, oraz sonda, która rozegrała 8342 gry krok po kroku na kompilacji bazy i głowy bez żadnej różnicy.

## Do rozstrzygnięcia

### Potrzebne od Ciebie

brak

### Do poprawienia albo przepuszczenia

brak

### Przyjmujesz scaleniem

Scalenie przyjmuje te pozycje; jeśli któraś Ci nie odpowiada, napisz którą.

1. Cykl dodał dwa pliki, których zadanie nie nazwało, i usunął jeden re-eksport więcej, niż zadanie wymieniło. Plik na strażnika bezpiecznej chwili istnieje, bo używają go i komendy gry, i zegar wskrzeszenia, a zostawienie go w którymś z nich uzależniłoby oba pliki od siebie nawzajem. Część rozliczenia ukończenia, która dotyka zegara, poszła do pliku zegara, bo inaczej rozliczenie musiałoby czytać funkcję, której plik zegara według zadania nie ma wystawiać. Re-eksport sprawdzenia końca przebiegu w pliku przebiegu mapy też usunięto, bo reguła zadania go obejmuje. Odczyty ekranu leżą w pliku nazwanym od tego, co ekran odczytuje, bo słownik daje słowu „reading” już inne znaczenie. Inna droga w każdym z tych przypadków zostawiłaby zależność w obie strony między dwoma plikami albo stojący re-eksport.
2. Do wytycznych kodowania dodano dwie reguły bez decyzji za nimi, jak chcą ustalenia zadania: plik bliski limitu dzieli się po częściach, które zmieniają się osobno, a jego importujących przepina się w tym samym kroku; żaden plik symulacji nie wystawia dalej nazw innego pliku. Trzecie ustalenie — zmiana, która ma nie zmienić gry, dowodzi tego identycznym pełnym pomiarem przed nią i po niej — dopisano do skilla balansu w obu jego kopiach.
3. W odpowiedzi na Twoje uwagi cykl podjął dwa małe wybory własne: plik z zadania Wiedza ma w tabeli plików symulacji znak `copy`, bo nie łamie żadnej reguły produktu, co jest własnym testem tabeli dla tego znaku; a komentarz wspólnego strażnika bezpiecznej chwili nie mówi już, że strażnik służy tylko wczytywaniu zapisu, bo używa go teraz także zegar pętli. Ta korekta zmieniła tylko to, o co prosiły Twoje uwagi: cykl uznał, że zadanie niczego z tego nie wymagało, bo ograniczało usunięcie re-eksportów do dwóch długich plików i plików z nich wyciętych, a reguła o strażniku była ustaleniem, którego zadanie nie niosło.

## Koszt

Cykl przebiegł w jednej sesji orkiestratora, z trzema turami agentów na najsilniejszym modelu (jeden autor, przegląd całej zmiany, krok powrotny) i przeglądami dwóch kolejnych commitów; czas pracy to około 1 h 25 min, z czego około 36 min to oczekiwanie na narzędzia, a agenci na ustalonym modelu zużyli około 118 mln tokenów, prawie wszystko to wejście z pamięci podręcznej, orkiestrator około 9 mln. Pełny pomiar poszedł trzy razy (około 12, 13 i 16 minut), a przebieg testów mutacyjnych przed cięciem trwał 69 minut. Była jedna runda przeglądu z poprawką (dwa komentarze) i jeden przegląd kroku powrotnego; tabela etapów stoi w zatwierdzonym zapisie cyklu. Katalogi wcześniejszych zadań nadal stoją, bo skrypt nie umiał ocenić, że są zbędne; nic w tej prośbie na nie nie czeka i możesz je usunąć ręcznie; ich nazwy, gałęzie i powody są w sekcji „Sprawdzenia”.

## Jak scalić

Scal commitem scalającym, który zachowuje commity, bo link do zapisu cyklu przeżywa tylko wtedy. Fundament czeka na przegląd od 114 scaleń od tagu `foundation-review/2026-11-13`; przegląd to skill `the-way-review-foundation`, uruchamiany w sesji w tym repozytorium; nic w tej prośbie na niego nie czeka, a w backlogu stoi już linia „Przegląd fundamentu loop2 (skill `the-way-review-foundation`)”.

</details>

## Technical changes

Six commits of the author, then one of the return step, on top of `0b061a54`:

- `d3113c99`, `eb2b6410` — tests first: new assertions for what StrykerJS found unguarded in the code the cut moves (a landing whose need is gone, a drop of a counted kind, Wyczuj on energy that just reaches its price, a death in the minute its action ends, a completion before the turns the load admits, no events from a settling, zero minutes that keep the tutorial mark, real time with no map run). No existing assertion was loosened.
- `f4bddf66` — the cut: `src/browser/sim/resurrection.ts` (the clock: `usesAt`, `momentAfter`, `resurrectionHasUse`, `resurrectionAt`, `teamAfterDeath`, `withUsesAt` — the part of `withSaveTime` that brings the uses up to date — and `teamAfterFirstCompletion`), `src/browser/sim/run-readings.ts` (later renamed, below), `src/browser/sim/landing.ts` (`landUse`, `finishUse`, `dropped`, `without`), `src/browser/sim/safe-moment.ts` (`requireSafeMoment`); the re-exports of `game.ts`, of `run.ts` (the two lines of `solving.ts` and `mapRunEnded`) are gone and 74 importers are re-pointed on their import lines only. `game.ts` 785 → 628 and `run.ts` 779 → 631 lines of code; no function over 200. The header of `now-next.ts` and the table of `guidelines/coding-simulation-module.md` are updated.
- `e473ddea` — the rebuild: `advanceMinutes` in named stages on one value of state (`passMinutes` 67 lines, `advanceMinutes` 26); `minuteBeforePick` returns one new value of what the activity leaves, Wyczuj paying at once (D-25).
- `430bf1a1` — the five comments of *To do* 6; `02271471` — rewrap of one line and the words "a rule group as a whole" in the comments over `setProgram` and `withCopyProgram` (the fix of the two Minor findings of the review of the whole change).
- `4b01f04d` — the two rules in `guidelines/coding.md` and the paragraph in `.claude/skills/loop2-balance/SKILL.md` and `.agents/skills/loop2-balance/SKILL.md`.
- `8e55e6c7` — the return step: `run-readings.ts` renamed `run-readouts.ts`, because the glossary gives "reading" another meaning; 19 importers, the header of `now-next.ts` and the table row follow.

- Correction 1 (your remarks), on top of the record's removal commit: `aacdd328` — `src/browser/sim/types.ts` no longer re-exports ten types, and 54 importers (24 in the simulation, 30 in the browser view) take each type from the file it lives in, on their import lines only; `a6339f4b` — `src/browser/sim/loop.ts` uses `requireSafeMoment` in place of `assertMoment` and of the check in `takeEnd`, which refused the same moments with the same message (names kept: `endLoopRun`, `loopSpan`, `catchUp`), and the comment of `requireSafeMoment` is corrected; `97c2b7d4` — one sentence in `guidelines/coding-simulation-module.md` and the row of `src/browser/sim/knowledge-seen.ts` (status `copy`); `216d1e2e` — the return step: the good example in `guidelines/coding-browser-module.md` imports `ResourceId` from the file where it lives.

Boundaries against the task's starting point: the same two groups as the task named, plus `teamAfterFirstCompletion` and `safe-moment.ts`, each justified in *You accept by merging*, item 3.

## Checks

- **Final gate:** the CI run on the last head of this request, written below once it ends. The run on the head before your remarks, `a16485fc`, https://github.com/mariusznazar/loop2/actions/runs/50685947714, was `tests`: success, 7 min 11 s. The cycle ran no full gate of its own; the tree of the base, `0b061a54`, is the tree of the head of an earlier request whose full `npm test` ended with exit code 0 locally and whose CI passed, so the list of tests failing on the base is empty (taken from that request's local log and CI run, not from a record of a cycle).
- **Identical measurement:** `npm run --silent balance -- progression` on the code of the base twice (exit 0 both, 732 s and 807 s, byte-identical, SHA-256 `f1c5f9dba721228fa0917e9226e10c14ad8b19ba0cab3ae2a54ba5831a19cc4b`) once on the head `8e55e6c7` (exit 0, 985 s, byte-identical) and once on the head `216d1e2e`, after your remarks (exit 0, 991 s, byte-identical): 29 maps, none failed. No non-determinism, so nothing in the instrument was changed.
- **StrykerJS before the cut** (`--mutate src/browser/sim/game.ts,src/browser/sim/run.ts`, the Node tests of `tests/sim/`, exit 0, 69 min 8 s — a long check): 1036 killed, 7 timeout, 89 survived, 1 without coverage (game.ts 88.85 %, run.ts 95.79 %). Of the survivors in code this task moves or rebuilds, each real gap got an assertion before the cut, and two limited re-runs after it killed them; the survivors left are classed equivalent. The six survivors of `requireSafeMoment` (the text of its refusal) are in code this task moved and are classed "not worth a test", since the testing guidelines keep the exact text of a refusal out of tests. The survivors in `programOf`, `countStarts`, `send`, `createCharacter` and a few more lie outside the moved code and were not touched; the full list with lines is in the record's `reports/stryker-survivors.md`.
- **The reviewer's probe:** 8,342 games played step by step on a build of the base and a build of the head: 0 differences; against a deliberately broken build: 3,109 (before your remarks; the review of correction 1 compared every changed code line outside three files with its base by a script that found 0 differences and found all 10 of 10 changes in a control).
- Focused checks of the author and the reviewers, all exit 0: typecheck, build, ESLint and Prettier on the changed files, the size rule (0 over a threshold), `node --test tests/sim/*.test.mjs` (2,062 of 2,062 at the last commit), the three Python invariant and size tests, `foundation_check.py` and `check_instructions.py` (0 errors, 0 warnings).
- Not run on the cycle's own system: the full `npm test`.
- Directories of earlier tasks kept: `testy-karty-i-python`, branch `task/testy-karty-i-python`, uncommitted changes in a tracked file or a file git does not ignore; `base`, detached, a base copy named for no task that goes with the directory that holds it.
- On the copy of the record (commit `09e47ff5`): `python -B .the-way/task-cycle/private_paths_check.py docs/task-cycles/podzial-game-i-run` exit 0 (3 runs); `python -B .the-way/task-cycle/image_files_check.py docs/task-cycles/podzial-game-i-run` exit 0 (1 run); `python -B .the-way/task-cycle/remarks_check.py` exit 0 on the original (2 runs) and on the copy (1 run); `python -B .the-way/task-cycle/record_form_check.py` exit 0 on the original (2 runs) and on the copy (1 run). On this description: `request_check.py` exit 0 (2 runs), `private_paths_check.py` exit 0.

## Foundation entries

none — the change writes no decision, invariant, glossary term, environment fact or part-map entry; the three settlements went to the places their rows name: rows 1 and 2 as two guideline rules in `guidelines/coding.md` ("Splitting a file along its parts", "No re-export in the simulation"), each with `Decision: none`; row 3 as a paragraph in the balance skill.

## Minor findings

none — both Minor findings of the review of the whole change that lay inside the task (an unwrapped comment line over `settleCompletion`, and the comment over `setProgram` leaving out that a changed name of a rule group also makes a copy differ) were fixed in `02271471` and that fix passed its review.

## Findings outside the task's scope

1. `src/browser/sim/pick-reading.ts` and the comment at `src/browser/sim/run.ts:313` use "reading" in a sense other than the glossary's; both predate this task. A few comment lines of 101–122 characters remain in `game.ts` and `programs.ts`. You let both through with no task. The four other findings the reviewers had listed here — the re-export in `types.ts`, the rule reaching only balance work, the two copies of the guard in `loop.ts` and the missing row of the Wiedza file — are fixed in correction 1 and no longer stand.

## Course of the cycle

- **Task and sources:** an independent task, "split `game.ts` and `run.ts` along the parts that change apart" (group C of the quality audit of 2026-12-13); the base is `main` at `0b061a54`, which holds the Wiedza task and groups A and B.
- **Process pin:** `52807c1d`, not moved by this task.
- **Spec:** none — the task settles the split rule, the starting boundaries, the rebuilds and the exemplar; the choices it leaves are how to make what it settles.
- **Route:** one author without a plan, on the strongest class (opus); it did not return for size.
- **Plan:** none.
- **Choices:** 3 beyond the task's content, in item 3 of *You accept by merging*; the questions table is in the committed record.
- **Blocking findings left:** none.
- **Corrections:** correction 1, for your remarks of the comment on this request (remarks in the record's `reports/correction-1-remarks.md`); the branch was not reset and `origin/main` had not moved, so nothing was merged or renumbered; its review passed with no finding.
- **Record:** https://github.com/mariusznazar/loop2/tree/09e47ff56107b1934c710ca85c5e04b29529b551/docs/task-cycles/podzial-game-i-run
