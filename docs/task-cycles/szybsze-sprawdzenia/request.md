**State: ready** — the change is made, reviewed and measured; CI is green on the last head.

## What you will see

Tests wait less. On GitHub the whole run took 6 min 36 s, against 11 min 30 s before the task. On your computer the tests of the rules that must always hold run in four processes: 1180 s before, 425 s after, 2.8 times shorter. The map measurement gives the same result files to the byte and uses 22 % less processor time, but it did not get shorter on the clock: 55 min 17 s before, 55 min 44 s after, at 4 threads. The previews of the craftsman's trees of tools and of clothing now have tests. The tool that breaks code on purpose to check the tests starts again with the project's settings. Nothing changes in the game.

This is the second of two requests of the task; the first one is merged.

### Underneath

The tool that breaks code did not start because it gives its first run of all tests five minutes, and that run takes about thirteen on a busy computer.

## For you to decide

### Needed from you

none

### Fix or let through

none

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

1. The map measurement did not get shorter on the clock, although the task asked for at least 20 % (it lets the request go on with both times). The change is kept for its 22 % less processor time. Other sessions worked beside both runs with a changing load, so the pair does not show what the change gives on the clock; without it about 100 lines of code would go. The default number of threads, 19, was not measured.
2. The number of processes of the invariant tests is changed by an environment setting, not by an argument of the command; four is the default. A session short of memory sets a lower number.
3. The tests that need Docker are recognised by the words they use to ask for it and stay together in one process.
4. The longest test file is named by hand so that it starts first. If another file becomes the longest, the name has to be changed; the run prints the time of each file.
5. The tool that breaks code now waits up to sixty minutes for its first run, so a run that hangs is noticed late.
6. Foundation changes that you have not seen: every group of Python tests is run by the project's own runner of the tests; the groups still start all at once; one group may have more than one process; the previews of the craftsman's trees are held by tests; the limit of the mutation tool's first run and its source.

## Cost

About nine hours from the start to a ready request, much of it spent waiting for a free computer for the measurements, on Claude Opus 5.6 for the author and the reviewers and Claude Sonnet 5.6 for the lead, about 48 million tokens, most of them read from a cache. One blocking review finding, a test that failed at random on Windows, fixed in one round. The table of stages comes with the record.

## How to merge

Merge with a merge commit, which keeps the commits; the link to the record of the cycle survives only then.

The foundation waits for a review; the task of that review already stands in the backlog under the name "Przegląd fundamentu loop2 (skill `the-way-review-foundation`)". Nothing in this request waits for it.

<details>
<summary>Po polsku</summary>

**Stan: gotowe do przeglądu** — zmiana zrobiona, przejrzana i zmierzona; CI zielone na ostatnim commicie.

## Co zobaczysz

Testy czekają krócej. Na GitHubie cały przebieg trwał 6 min 36 s wobec 11 min 30 s przed zadaniem. Na komputerze testy zasad, które zawsze muszą obowiązywać, idą w czterech procesach: przed zmianą 1180 s, po zmianie 425 s, 2,8 razy krócej. Pomiar map daje pliki wyników identyczne co do bajta i zużywa o 22% mniej czasu procesora, ale na zegarze się nie skrócił: przed 55 min 17 s, po 55 min 44 s, na 4 wątkach. Podglądy drzew narzędzi i ubrań rzemieślnika mają teraz testy. Narzędzie, które celowo psuje kod, żeby sprawdzić testy, znów rusza z ustawieniami projektu. W grze nic się nie zmienia.

To druga z dwóch próśb zadania; pierwsza jest scalona.

### Pod spodem

Narzędzie psujące kod nie ruszało, bo na pierwszy przebieg wszystkich testów daje sobie pięć minut, a ten przebieg trwa na zajętym komputerze około trzynastu.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Naprawić albo przepuścić

none

### Przyjmujesz, scalając

Scalając, przyjmujesz te punkty; jeśli któryś Ci nie pasuje, napisz który.

1. Pomiar map nie skrócił się na zegarze, choć zadanie prosiło o co najmniej 20% (pozwala wtedy podać oba czasy). Zmiana zostaje dla 22% mniejszego czasu procesora. Obok obu przebiegów pracowały inne sesje ze zmiennym obciążeniem, więc ta para nie pokazuje, co zmiana daje na zegarze; bez niej ubyłoby około 100 linii kodu. Domyślnej liczby wątków, 19, nie mierzyłem.
2. Liczbę procesów testów niezmienników zmienia zmienna środowiskowa, nie argument polecenia; domyślnie cztery. Sesja, której brakuje pamięci, ustawia mniej.
3. Testy, które potrzebują Dockera, rozpoznaje się po tym, jak o niego proszą, i zostają razem w jednym procesie.
4. Najdłuższy plik testów jest wpisany z nazwy, żeby startował pierwszy. Gdy najdłuższy stanie się inny, trzeba zmienić nazwę; przebieg wypisuje czas każdego pliku.
5. Narzędzie psujące kod czeka teraz na pierwszy przebieg do sześćdziesięciu minut, więc zawieszony przebieg zauważysz późno.
6. Zmiany fundamentu, których nie widziałeś: każdą grupę testów Pythona uruchamia skrypt testów projektu; grupy nadal ruszają naraz; jedna grupa może mieć więcej niż jeden proces; podglądy drzew rzemieślnika trzymają testy; limit pierwszego przebiegu narzędzia i jego źródło.

## Koszt

Około dziewięciu godzin od startu do gotowej prośby, z czego dużo to czekanie na wolny komputer pod pomiary; Claude Opus 5.6 dla autora i recenzentów, Claude Sonnet 5.6 dla prowadzącego; około 48 milionów tokenów, w większości z pamięci podręcznej. Jedna blokująca uwaga z przeglądu, test padający losowo na Windows, poprawiona w jednej rundzie. Tabela etapów dojdzie z zapisem cyklu.

## Jak scalić

Scal commitem scalającym, który zachowuje commity; tylko wtedy przetrwa odnośnik do zapisu cyklu.

Fundament czeka na przegląd; zadanie tego przeglądu stoi już w backlogu pod nazwą „Przegląd fundamentu loop2 (skill `the-way-review-foundation`)”. Nic w tej prośbie na niego nie czeka.

</details>

## Technical changes

- `scripts/test.py` runs `tests/invariants` in several processes; `LOOP2_INVARIANT_PROCESSES` sets the number; the longest file starts first; the closing line counts expected failures (c7e5ff54, a8d2f45c, 2ffb6c08).
- `balance/best-share.mjs`, new, and `balance/progression.mjs`: the measurement with the opener's character stops counting a program that can no longer have the best share (d010d267).
- `tests/view/character-skills.test.mjs`: the previews of the numerical branches of the trees of tools and of clothing (85c1542c).
- `stryker.config.json`: `dryRunTimeoutMinutes` 60 (33dd17a3). The cause was confirmed by a run: "Initial test run timed out!" at 5 min 1 s with the old settings; with the new ones StrykerJS ran `src/browser/sim/map-card.ts:29-31` to the end, 3 of 3 mutants killed.
- Foundation, guidelines, README and both copies of the balance skill, with the measured times in "Timing" (b4bca9eb, a4485859, 0eedfad9, 78e6d5dc, c6d0bbd4, 298505b6).
- `main` merged twice (c34fcb2a, 558f8f1f), without conflicts.

## Checks

- The final gate is the run of CI on the last head. On 558f8f1f: success, https://github.com/mariusznazar/loop2/actions/runs/51571106287. `part (1)` success 4m18s, `part (2)` success 4m30s, `part (3)` success 6m31s, `part (4)` success 3m59s, `tests` success 2s; 6 min 36 s from the first start to the end of `tests`.
- Invariant tests on the computer, `npm test -- --part 1`, with Docker: 1180 s on 9f486ffc, 681 s with the processes alone, 425 s with the longest file first (0eedfad9 with 2ffb6c08); 209 tests and 2 expected failures before and after.
- Full `progression`, every map, seeds 1-500, `--jobs 4`, one run each: result files identical; 3317 s then 3344 s on the clock; 11983 s then 9382 s of processor time of the whole process tree.
- No full gate ran on the computer, at your request.
- Failing tests before the change: none; the base is the merge of pull request 250, whose CI passed.
- Focused checks of the author and the reviewers passed after the fixes, with the foundation check and the check of the instruction files.
- The preview tests were never seen failing: the game already behaved so.
- Mutation testing and screenshots: not called for, the change touches no simulation and no screen.

## Foundation entries

- D-951, row 3: the gate runs the invariant tests in 4 processes unless a setting gives another number; those that need Docker stay in one.
- D-83, D-406, D-390, D-562, D-94, the cycle's: as item 4 above.
- Environment fact `stryker-initial-test-run`, the cycle's.

## Minor findings

none left unfixed

## Findings outside the task's scope

- The first run of the mutation tool repeats all its test files whatever range it is given, 13 minutes here for 3 mutants.

## Course of the cycle

- **Task and sources:** shorter checks before a merge, the second of two requests; an independent task, from the task document of 2026-12-24.
- **Process pin:** `49639a42`, unchanged.
- **Spec:** none.
- **Route:** one author without a plan.
- **Plan:** none.
- **Choices:** in the record.
- **Blocking findings left:** none.
- **Record:** added when the measurements are in.
