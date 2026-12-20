**State: ready** — two items of *Fix or let through* wait for your answer; the rest you accept by merging.

## What you will see

Nothing changes in how the game plays: the same simulation code now stands in more, smaller files, so that the next task that adds a mechanic "at completion" or "at discovery" has room to do it without cutting a file under pressure. The two long files of the game's logic (the game commands and the map run) shrank from about 780 lines of code each to about 630, well under the 800-line limit. Four new files were cut out along the parts that change apart: the clock of the resurrection, the readouts of the screen of a map run, the effects of a finished action on the campfire or the backpack, and the guard of a safe moment. No file passes another file's names on any more, and every file that used the old places now imports from the file where the name lives. Two fragile functions were rebuilt without changing what they compute: the span of game minutes now runs in named stages one after another on one state, and a minute of a map run keeps one value of what the action leaves instead of two copies. Five comments that an earlier trim had made poorer say again what they said. The full balance measurement came out byte for byte the same before and after the change.

### Underneath

The change moves and restructures code with no change of behaviour; the proof is the identical full measurement of the balance instrument (29 maps, every program, seeds 1–500) on the same code twice before the change and once after it, plus the tests, a mutation run before the cut that made the tests stronger where they let a change through, and a probe that played 8,342 games step by step on a build of the base and a build of the head with no difference.

## For you to decide

### Needed from you

none

### Fix or let through

1. The new rule "no file of the simulation passes on another file's names" is already broken by one older file that lists the game's shared types and re-exports ten of them from their own files, and about a hundred files import from it. The table of the guidelines still names that file as a pattern to copy, so an agent that copies it copies the breach. Today this costs nothing in play; a month from now it costs a copied breach in a new file. Re-pointing the hundred imports in this request would add about a hundred files of one-line changes to a review already large and run the full tests again; making a task of it costs one task later and the breach stays in one file meanwhile; letting it through leaves the rule and its first exception side by side with nothing saying so. I recommend making a task of it, since the change is mechanical and separate from this one. Its weak point: until it is done the rule has an exception that an agent may take for the rule. Make a task of it, fix it in this request, or let it through? (Findings outside the task's scope, 1)
2. The reviewers found four smaller things outside this task's scope: the rule about proving an unchanged game with an identical measurement stands only in the balance skill, which the instructions send an agent to only when it measures balance, so an agent that rebuilds the simulation without meaning to change play may never read it; one older file holds two copies of the guard of a safe moment that the new file now holds once; the table of the simulation files has no row for the file the Wiedza task added; and two older names use "reading" in another sense than the project's glossary gives it. None of them changes the game today; each costs a little confusion later. Making a task of them costs one small task; letting them through costs nothing today. I recommend one small task for the first and let the other three through. Its weak point: without the first, the rule meant for the next simulation refactor may stay unread. Make a task of them, fix them in this request, or let them through? (Findings outside the task's scope, 2–5)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

3. The cycle added two files the task did not name and removed one more re-export than the task listed. The file for the guard of a safe moment exists because both the game commands and the clock of the resurrection use it, and leaving it in either would have made the two files depend on each other. The part of the completion settlement that touches the clock went to the clock file, because the settlement would otherwise have to read a function the task says the clock file must not expose. The re-export of the end-of-run check in the map-run file was also removed, since the task's rule covers it. The readouts of the screen are in a file named for what the screen reads out, because the glossary already gives "reading" another meaning. The other way for each would have kept a dependency both ways between two files or left a re-export standing.
4. Two rules were added to the coding guidelines with no decision behind them, as the task's settlements ask: a file near the limit is split along the parts that change apart and its importers are re-pointed in the same step; and no file of the simulation passes on another file's names. A third settlement, that a change meant not to alter play proves it by an identical full measurement before and after, was added to the balance skill in both its copies.


## Cost

The cycle ran in one session of the orchestrator with three agent turns on the strongest model (the one author, the review of the whole change, the return step) and the reviews of the two follow-up commits; working time was about 1 h 25 min of which about 36 min was waiting for tools, and the model-fixed agents used about 118 million tokens, nearly all of it cached input, the orchestrator about 9 million. The full measurement ran three times (about 12, 13 and 16 minutes) and the mutation run before the cut took 69 minutes. There was one review round with a fix (two comments) and one review of the return step; the table of stages stands in the committed record, `docs/task-cycles/podzial-game-i-run/stages.md`. Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing in this request waits for them and you may remove them by hand; their names, branches and reasons stand in *Checks*.

## How to merge

Merge with a merge commit that keeps the commits, since the link to the record survives only then. The foundation has waited for a review through 114 merges since the tag `foundation-review/2026-11-13`; the review is the skill `the-way-review-foundation`, started in a session in this repository; nothing in this request waits for it, and the backlog already holds the line "Przegląd fundamentu loop2 (skill `the-way-review-foundation`)".

<details>
<summary>W języku zadania</summary>

**Stan: gotowe** — dwie pozycje z „Do poprawienia albo przepuszczenia” czekają na Twoją odpowiedź; resztę przyjmujesz scaleniem.

## Co zobaczysz

W grze nic się nie zmienia: ten sam kod symulacji stoi teraz w kilku mniejszych plikach, żeby następne zadanie, które dopisze mechanikę „przy ukończeniu” albo „przy odkryciu”, miało miejsce i nie musiało ciąć pliku pod presją. Dwa długie pliki logiki gry (komendy gry i przebieg mapy) skróciły się z około 780 linii kodu do około 630, dobrze poniżej limitu 800. Cztery nowe pliki wyszły po częściach, które zmieniają się osobno: zegar wskrzeszenia, odczyty ekranu przebiegu mapy, skutki zakończonej czynności na ognisku albo w plecaku i strażnik bezpiecznej chwili. Żaden plik nie wystawia już dalej nazw innego pliku, a każdy plik, który używał dawnych miejsc, importuje teraz z pliku, w którym nazwa leży. Dwie kruche funkcje przebudowano bez zmiany tego, co liczą: odcinek minut gry przebiega teraz w nazwanych etapach, jeden po drugim, na jednym stanie, a minuta przebiegu trzyma jedną wartość tego, co czynność zostawia, zamiast dwóch kopii. Pięć komentarzy, które wcześniejsze przycięcie ubożyło, znów mówi to, co mówiło. Pełny pomiar przyrządu balansu wyszedł przed zmianą i po niej bajt w bajt taki sam.

### Pod spodem

Zmiana przenosi i przebudowuje kod bez zmiany zachowania; dowodem jest identyczny pełny pomiar przyrządu balansu (29 map, wszystkie programy, ziarna 1–500) na tym samym kodzie dwa razy przed zmianą i raz po niej, do tego testy, przebieg testów mutacyjnych przed cięciem, który wzmocnił testy tam, gdzie przepuszczały zmianę, oraz sonda, która rozegrała 8342 gry krok po kroku na kompilacji bazy i głowy bez żadnej różnicy.

## Do rozstrzygnięcia

### Potrzebne od Ciebie

brak

### Do poprawienia albo przepuszczenia

1. Nowa reguła „żaden plik symulacji nie wystawia dalej nazw innego pliku” jest już złamana przez jeden starszy plik, który zbiera wspólne typy gry i re-eksportuje dziesięć z nich z ich własnych plików; importuje z niego około stu plików. Tabela wytycznych nadal wskazuje ten plik jako wzór do kopiowania, więc agent, który go skopiuje, skopiuje naruszenie. Dziś nic to nie kosztuje w grze; za miesiąc kosztuje skopiowane naruszenie w nowym pliku. Przepięcie stu importów w tym zadaniu dołożyłoby około stu plików jednolinijkowych zmian do i tak dużego przeglądu i kolejny pełny przebieg testów; zadanie na później kosztuje jedno zadanie, a naruszenie na ten czas zostaje w jednym pliku; przepuszczenie zostawia regułę i jej pierwszy wyjątek obok siebie bez żadnej wzmianki. Rekomenduję zadanie na później, bo zmiana jest mechaniczna i oddzielna od tej. Słaby punkt: do czasu zrobienia reguła ma wyjątek, który agent może wziąć za regułę. Zrobić z tego zadanie, poprawić w tej prośbie, czy przepuścić? (Znaleziska poza zakresem zadania, 1)
2. Recenzenci znaleźli cztery mniejsze rzeczy poza zakresem zadania: reguła o dowodzeniu niezmienionej gry identycznym pomiarem stoi tylko w skillu balansu, do którego instrukcje odsyłają agenta wyłącznie przy pomiarze balansu, więc agent przebudowujący symulację bez zamiaru zmiany gry może jej nie przeczytać; jeden starszy plik trzyma dwie kopie strażnika bezpiecznej chwili, który nowy plik trzyma teraz raz; tabela plików symulacji nie ma wiersza dla pliku dodanego przez zadanie Wiedza; dwie starsze nazwy używają słowa „reading” w innym sensie niż daje mu słownik projektu. Żadna nie zmienia dziś gry; każda kosztuje trochę zamieszania później. Zadanie na później kosztuje jedno małe zadanie; przepuszczenie nic dziś nie kosztuje. Rekomenduję jedno małe zadanie dla pierwszej, a pozostałe trzy przepuścić. Słaby punkt: bez pierwszej reguła przeznaczona na następną przebudowę symulacji może zostać nieprzeczytana. Zrobić z tego zadanie, poprawić w tej prośbie, czy przepuścić? (Znaleziska poza zakresem zadania, 2–5)

### Przyjmujesz scaleniem

Scalenie przyjmuje te pozycje; jeśli któraś Ci nie odpowiada, napisz którą.

3. Cykl dodał dwa pliki, których zadanie nie nazwało, i usunął jeden re-eksport więcej, niż zadanie wymieniło. Plik na strażnika bezpiecznej chwili istnieje, bo używają go i komendy gry, i zegar wskrzeszenia, a zostawienie go w którymś z nich uzależniłoby oba pliki od siebie nawzajem. Część rozliczenia ukończenia, która dotyka zegara, poszła do pliku zegara, bo inaczej rozliczenie musiałoby czytać funkcję, której plik zegara według zadania nie ma wystawiać. Re-eksport sprawdzenia końca przebiegu w pliku przebiegu mapy też usunięto, bo reguła zadania go obejmuje. Odczyty ekranu leżą w pliku nazwanym od tego, co ekran odczytuje, bo słownik daje słowu „reading” już inne znaczenie. Inna droga w każdym z tych przypadków zostawiłaby zależność w obie strony między dwoma plikami albo stojący re-eksport.
4. Do wytycznych kodowania dodano dwie reguły bez decyzji za nimi, jak chcą ustalenia zadania: plik bliski limitu dzieli się po częściach, które zmieniają się osobno, a jego importujących przepina się w tym samym kroku; żaden plik symulacji nie wystawia dalej nazw innego pliku. Trzecie ustalenie — zmiana, która ma nie zmienić gry, dowodzi tego identycznym pełnym pomiarem przed nią i po niej — dopisano do skilla balansu w obu jego kopiach.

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

Boundaries against the task's starting point: the same two groups as the task named, plus `teamAfterFirstCompletion` and `safe-moment.ts`, each justified in *You accept by merging*, item 3.

## Checks

- **Final gate:** the CI run on the last head of this request; its result is written below once it ends. The cycle ran no full gate of its own; the tree of the base, `0b061a54`, is the tree of the head of an earlier request whose full `npm test` ended with exit code 0 locally and whose CI passed, so the list of tests failing on the base is empty (taken from that request's local log and CI run, not from a record of a cycle).
- **Identical measurement:** `npm run --silent balance -- progression` on the code of the base twice (exit 0 both, 732 s and 807 s, byte-identical, SHA-256 `f1c5f9dba721228fa0917e9226e10c14ad8b19ba0cab3ae2a54ba5831a19cc4b`) and once on the head `8e55e6c7` (exit 0, 985 s, byte-identical): 29 maps, none failed. No non-determinism, so nothing in the instrument was changed.
- **StrykerJS before the cut** (`--mutate src/browser/sim/game.ts,src/browser/sim/run.ts`, the Node tests of `tests/sim/`, exit 0, 69 min 8 s — a long check): 1036 killed, 7 timeout, 89 survived, 1 without coverage (game.ts 88.85 %, run.ts 95.79 %). Of the survivors in code this task moves or rebuilds, each real gap got an assertion before the cut, and two limited re-runs after it killed them; the survivors left are classed equivalent. The six survivors of `requireSafeMoment` (the text of its refusal) are in code this task moved and are classed "not worth a test", since the testing guidelines keep the exact text of a refusal out of tests. The survivors in `programOf`, `countStarts`, `send`, `createCharacter` and a few more lie outside the moved code and were not touched; the full list with lines is in the record's `reports/stryker-survivors.md`.
- **The reviewer's probe:** 8,342 games played step by step on a build of the base and a build of the head: 0 differences; against a deliberately broken build: 3,109.
- Focused checks of the author and the reviewers, all exit 0: typecheck, build, ESLint and Prettier on the changed files, the size rule (0 over a threshold), `node --test tests/sim/*.test.mjs` (2,062 of 2,062 at the last commit), the three Python invariant and size tests, `foundation_check.py` and `check_instructions.py` (0 errors, 0 warnings).
- Not run on the cycle's own system: the full `npm test`.
- Directories of earlier tasks kept: `testy-karty-i-python`, branch `task/testy-karty-i-python`, uncommitted changes in a tracked file or a file git does not ignore; `base`, detached, a base copy named for no task that goes with the directory that holds it.
- The form check, the check of private paths on this description and on the copy of the record, the image check and the remarks checks: last runs are in the record (*Request handoff*).

## Foundation entries

none — the change writes no decision, invariant, glossary term, environment fact or part-map entry; the three settlements went to the places their rows name: rows 1 and 2 as two guideline rules in `guidelines/coding.md` ("Splitting a file along its parts", "No re-export in the simulation"), each with `Decision: none`; row 3 as a paragraph in the balance skill.

## Minor findings

none — both Minor findings of the review of the whole change that lay inside the task (an unwrapped comment line over `settleCompletion`, and the comment over `setProgram` leaving out that a changed name of a rule group also makes a copy differ) were fixed in `02271471` and that fix passed its review.

## Findings outside the task's scope

1. `src/browser/sim/types.ts:23` re-exports ten types of `data/*.ts` and `pieces.ts`, which the new rule forbids; about 100 files import from `types.js`, and `guidelines/coding-simulation-module.md` keeps `types.ts` as `copy`. The reviewer: "Re-pointing about 100 importers of `types.js` is a task of its own."
2. The rule of row 3 stands in the balance skill, which `AGENTS.md` sends an agent to only to measure balance; "An agent that rebuilds the simulation without meaning to change how it plays is not sent there" (`.claude/skills/loop2-balance/SKILL.md`, the new paragraph).
3. `src/browser/sim/loop.ts` keeps two copies of the guard of a safe moment (`assertMoment` and the check in `takeEnd`), the same code as `requireSafeMoment` now in `src/browser/sim/safe-moment.ts`.
4. `guidelines/coding-simulation-module.md`, table "Files of this kind", has no row for `src/browser/sim/knowledge-seen.ts`, added by the task Wiedza.
5. `src/browser/sim/pick-reading.ts` and the comment at `src/browser/sim/run.ts:313` use "reading" in a sense other than the glossary's; both predate this task. A few comment lines of 101–122 characters remain in `game.ts` and `programs.ts`, outside the findings.

## Course of the cycle

- **Task and sources:** an independent task, "split `game.ts` and `run.ts` along the parts that change apart" (group C of the quality audit of 2026-12-13); the base is `main` at `0b061a54`, which holds the Wiedza task and groups A and B.
- **Process pin:** `52807c1d`, not moved by this task.
- **Spec:** none — the task settles the split rule, the starting boundaries, the rebuilds and the exemplar; the choices it leaves are how to make what it settles.
- **Route:** one author without a plan, on the strongest class (opus); it did not return for size.
- **Plan:** none.
- **Choices:** 3 beyond the task's content, in item 3 of *You accept by merging*; the questions table is in the committed record.
- **Blocking findings left:** none.
- **Record:** written below once the commit that adds it exists.
