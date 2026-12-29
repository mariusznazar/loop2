**State: draft** — the two full map measurements that prove the game did not change are still running.

## What you will see

A player sees no change. In the code, the files with the rules of the game no longer depend on each other in a circle: before the change 27 of them formed one such group, now none does. A new test fails as soon as a circle comes back and names the files and the connections that make it. The coding guidelines now say where the rules of a new mechanic go.

### Underneath

Six functions moved unchanged into three new files, and every place that used them now loads them from there.

## For you to decide

### Needed from you

none

### Fix or let through

1. Two small gaps in the written guidance stay, and whoever adds tests or mechanics next can feel them. The new test is not listed among the tests that read files. The rule on new mechanics stands under one heading with the ban on circles, so a passing test can be read as a check of the whole rule, although it checks the ban alone. A correction costs one short round with a review; undoing it, nothing. A task costs a later session; undoing it, nothing. Letting it through costs nothing today and can mislead a later review; undoing it, nothing. I recommend a task, since the first attempt to fix both added a new error and was taken back. Weak point: such a small task can wait for long. Fix it in this request, make a task of it, or let it through? (Minor findings, 1 and 2)
2. The comparison of the game before and after, which plays 63 ready programs on 500 starting points each, took about 21 minutes; how many other test runs went beside it was not counted. Each later rebuild of the game's rules pays this time. A task to speed it up, "Run the before-and-after comparison of the simulation in parallel", costs a later session; the two sides do not depend on each other, so they can likely run side by side, which was not tried. Letting it through costs the same 21 minutes each time; undoing either, nothing. I recommend a task. Weak point: such rebuilds are rare. Make a task of it? (Checks, 3)
3. Each of the two full map measurements on GitHub runs for more than an hour; how many other runs went beside them was not counted. Whoever waits for a proof of an unchanged game waits that long. A task "Speed up the full map measurement on GitHub" costs a later session and may find the measurement can be split across several machines, which is not known today. Letting it through costs the wait each time; undoing either, nothing. I recommend letting it through, since this proof is needed only for rebuilds. Weak point: the maps keep growing in number, and the wait with them. Make a task of it? (Checks, 4)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

4. A new lasting decision: no files with the rules of the game, the game's data included, depend on each other in a circle while the game runs; loading only a description of a data shape does not count. It comes from your task and the answers given for you in it.

## Cost

About one hour of work by the agents, and more waiting for the measurements. 28.7 million tokens, of which 27.6 million read from cache: 23.4 million on claude-sonnet-5-6 and 5.3 million on claude-opus-5-6. Two review rounds with one reverted fix, and one review of the closing step. Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing in this request waits for them, and you may remove them by hand. Table of stages: see the record linked below.

## How to merge

Merge with a merge commit, which keeps the commits; the link to the record survives only then.

<details>
<summary>Po polsku</summary>

**Stan: szkic** — dwa pełne pomiary map, które dowodzą, że gra się nie zmieniła, jeszcze się liczą.

## Co zobaczysz

Gracz nie widzi żadnej zmiany. W kodzie pliki z zasadami gry nie zależą już od siebie w kółko: przed zmianą 27 z nich tworzyło jedną taką grupę, teraz nie ma żadnej. Nowy test oblewa się, gdy tylko kółko wróci, i wymienia pliki oraz połączenia, które je tworzą. Wytyczne pisania kodu mówią teraz, gdzie trafiają zasady nowej mechaniki.

### Pod spodem

Sześć funkcji przeszło bez zmian do trzech nowych plików, a każde miejsce, które ich używało, bierze je stamtąd.

## Do Twojej decyzji

### Potrzebne od Ciebie

brak

### Poprawić czy przepuścić

1. Zostają dwie drobne luki w wytycznych i odczuje je ten, kto następny będzie dodawał testy albo mechaniki. Nowego testu nie ma na liście testów, które czytają pliki. Reguła o nowych mechanikach stoi pod jednym nagłówkiem z zakazem kółek, więc zielony test można wziąć za sprawdzenie całej reguły, choć sprawdza sam zakaz. Poprawka kosztuje jedną krótką rundę z przeglądem; cofnięcie nic. Zadanie kosztuje późniejszą sesję; cofnięcie nic. Przepuszczenie nic dziś nie kosztuje, a może zmylić późniejszy przegląd; cofnięcie nic. Rekomenduję zadanie, bo pierwsza próba poprawienia obu dodała nowy błąd i została wycofana. Słaby punkt: tak małe zadanie może długo czekać. Poprawić w tym PR, zrobić z tego zadanie czy przepuścić? (Minor findings, 1 i 2)
2. Porównanie gry przed i po, które rozgrywa 63 gotowe programy po 500 razy, trwało około 21 minut; ile innych testów szło obok, nie liczono. Każda następna przebudowa zasad gry płaci ten czas. Zadanie „Porównanie symulacji przed i po liczy się równolegle” kosztuje późniejszą sesję; obie strony od siebie nie zależą, więc zapewne mogą iść obok siebie, czego nie próbowano. Przepuszczenie kosztuje te same 21 minut za każdym razem; cofnięcie obu nic. Rekomenduję zadanie. Słaby punkt: takie przebudowy są rzadkie. Zrobić z tego zadanie? (Checks, 3)
3. Każdy z dwóch pełnych pomiarów map na GitHubie trwa ponad godzinę; ile innych przebiegów szło obok, nie liczono. Tyle czeka każdy, kto potrzebuje dowodu, że gra się nie zmieniła. Zadanie „Przyspieszyć pełny pomiar map na GitHubie” kosztuje późniejszą sesję i może wykazać, że pomiar da się rozłożyć na kilka maszyn, czego dziś nie wiadomo. Przepuszczenie kosztuje czekanie za każdym razem; cofnięcie obu nic. Rekomenduję przepuścić, bo ten dowód jest potrzebny tylko przy przebudowach. Słaby punkt: map przybywa, a z nimi czekania. Zrobić z tego zadanie? (Checks, 4)

### Przyjmujesz scalając

Scalenie przyjmuje poniższe; jeśli któryś punkt Ci nie pasuje, napisz który.

4. Nowa trwała decyzja: żadne pliki z zasadami gry, razem z danymi gry, nie zależą od siebie w kółko w działającej grze; samo wczytanie opisu kształtu danych się nie liczy. Wynika z Twojego zadania i odpowiedzi udzielonych w nim za Ciebie.

## Koszt

Około godziny pracy agentów i dłuższe czekanie na pomiary. 28,7 mln tokenów, z czego 27,6 mln czytanych z pamięci podręcznej: 23,4 mln na claude-sonnet-5-6 i 5,3 mln na claude-opus-5-6. Dwie rundy przeglądu z jedną wycofaną poprawką i jeden przegląd kroku końcowego. Katalogi wcześniejszych zadań nadal stoją, bo skrypt nie umiał stwierdzić, że są niepotrzebne; nic w tym PR na nie nie czeka i możesz je usunąć ręcznie. Tabela etapów: w zapisie cyklu podlinkowanym niżej.

## Jak scalić

Scal commitem scalającym, który zachowuje commity; tylko wtedy link do zapisu przetrwa.

</details>

## Technical changes

The circle is gone from the simulation, a test holds it, and nothing a player sees changes.

- `9f0e87113`: `buyBranch`, `takeBackBranch` to `src/browser/sim/branch-ranks.ts`; `programById`, `sameData`, `isObject` to `program-lookup.ts`; `keptPieceByPiece` to `piece-keeping.ts`; imports re-pointed in the game, the screens, the balance instrument, the tests and the skill `loop2-play`.
- `d3693d99c`, `0aa61ca9f`: `tests/sim/import-cycles.test.mjs`, D-1040, the invariant `simulation-import-cycles`, the guideline rule.
- `fcf405144`, reverted by `957012280`: the fix of the two Minor findings failed its review.
- `2478be525`: the guideline says that an import of types alone closes no circle.

## Checks

The focused checks pass and the comparison of the game is identical; the full measurements and CI are not yet in.

1. Final gate: the CI run on the last head; its result is added here. No whole `npm test` ran locally.
2. Type check, build, ESLint, Prettier and the focused tests (575 and 75 by the author, 776 by the reviewer) exit 0; the new test fails on the base with the 27 files. `foundation_check.py` gives 0 errors after the merge of `main`, `check_instructions.py` 0 errors.
3. `sweep` on seeds 1-500, 63 programs, before (5758819d9) and after: `cmp` identical for all 63 (the reviewer repeated 4). About 21 minutes, run by `author-sweeps.mjs` of the record.
4. Full measurements (`progression --full`) on GitHub: before https://github.com/mariusznazar/loop2/actions/runs/52542844244, after https://github.com/mariusznazar/loop2/actions/runs/52549859050; both still running.
5. The moved functions with their comments are identical to the base (compared by their syntax tree, by the author and by the reviewer).
6. StrykerJS on the code before the move: 123 mutants killed, 15 survived; the gaps are of older tests, on the guard of `programById`, in `sameData` and `isObject` and in the events of buying a rank. It ran on a checkout of the base after the move had been made in the worktree.
7. Own-work check: a planted circle through `data/` by a re-export is caught.
8. Directories of earlier tasks still standing: `temperatury-a-snieg` (`task/temperatury-a-snieg`: uncommitted changes, not merged); `testy-karty-i-python` (`task/testy-karty-i-python`: uncommitted changes); `base` (detached: a base copy named for no task); `testy-po-przegladzie` (`task/testy-po-przegladzie`: commits not on origin, not merged).

## Foundation entries

- D-1040 (the cycle's): No files of the simulation, game data included, depend on each other in a circle through imports that stay in running code; imports of types alone do not count.
- Invariant `simulation-import-cycles` (row 1): No files of the simulation outside tests depend on each other in a circle through imports that stay in the running code.
- Guideline rule on where a new mechanic goes (row 2), in `guidelines/coding-simulation-module.md`.

## Minor findings

1. `guidelines/testing.md`, *Files* of `unit test` and `integration test`: "The two lists classify the new test wrongly" (`tests/sim/import-cycles.test.mjs` reads sources from disk).
2. `guidelines/coding-simulation-module.md`, rule `### Gdzie dochodzi nowa mechanika`: "the rule joins two things under one Decision and one Invariant"; the test holds only the ban on a circle.
3. Important, found by the review of the reverted fix: the new rule `### Importy bez kółek` restated D-1040 "and leaves out that imports of types do not count". The rule is gone with the revert; the same gap in the earlier sentence is closed by `2478be525`, which passed its review.

## Findings outside the task's scope

1. `tests/sim/content-identifiers.test.mjs`, `simulation-randomness.test.mjs` and `rules.test.mjs` "read sources and are not listed as integration tests" (`guidelines/testing.md`, the two *Files* lists).

## Course of the cycle

- **Task and sources:** break the circle of dependencies among the files of the simulation; an independent task, its document of 2026-12-29.
- **Process pin:** `bc3ad67e`; the merge of `main` brought `9614d4fd`.
- **Spec:** none: the task leaves no open design choice.
- **Route:** one author without a plan; the change is mechanical and fits one agent.
- **Plan:** none.
- **Choices:** names of the three new files and the way the test counts imports; see the author's report in the record.
- **Blocking findings left:** none.
- **Record:** added after the request opens.
