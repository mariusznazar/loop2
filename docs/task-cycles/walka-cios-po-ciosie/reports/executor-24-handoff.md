# Handoff - executor of slice 24

The user who requested this cycle delegated intermediate choices to the orchestrator. Do not ask the human and do not seek approval.

- Worktree (work from its root): `the worktree`, branch `task/walka-cios-po-ciosie`.
- Your method: `.the-way/task-cycle/change/SKILL.md`, the variant "a slice, or the retry of a slice". Commit by path, message in English. Boundary: your slice; no review, no next slice.
- Report path: `docs/task-cycles/walka-cios-po-ciosie/reports/executor-24-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as a file, with the sections "Unread material" and "Searches not found or unclear" and each check with its command and exit code.
- Your directory for working copies: `.runs/executor-24/`.
- `cycle.md` and the other files of the record directory are not yours to read, save what this handoff names.
- The frozen task is `docs/task-cycles/walka-cios-po-ciosie/task.md` and the reviewed spec `spec.md` beside it; your section names the passages, copied below. The ranges of code in your section were taken before later commits: find the place by its heading or identifier where a range has moved.
- Memory of this computer is nearly full. Before any test or build at least 5 GB must be free; tests at most 2 processes at once (`--test-concurrency=2`). `npm run build` and `npm run typecheck` run in the background outside the shared queue, when at least 5 GB is free; this holds over the words of your section that send them through the queue. `tests/quality`, `npm ci`, stryker and larger batches of tests go through the queue: `python the shared queue script of the main checkout -- <command>`, which runs three commands at once in the order they arrived. Never the full gate `npm test` without a file. A browser: one at a time, headless, only with at least 6 GB free. Other worktrees are read-only.
- A wait for the queue is not the run of the check: the run starts when the queue prints `heavy: start`, and the limit of 30 minutes counts from there.
- Where you write into `src/browser/sim/`, run `python the shared queue script of the main checkout -- npm test -- tests/invariants/test_simulation_isolation.py` too: a name of a host global there, even as a type parameter, fails it.
- This slice alters what a user sees: walk through it in the running product as `.the-way/task-cycle/change/walkthrough.md` gives. The limits below hold back the full gate only, never the walk; a walk left out for lack of memory is reported as left out.

## Your section of the plan, word for word

### Slice 24 — the scene plays real fights

- **Goal:** At each reading, never at a frame, `src/browser/view/scene-host.ts` asks `encounterTurns` for the turns of the fight under way and hands them to `advanceMemory`; `createReadings` is the place, not `createSceneHost`, which stands near the limit of 200 lines. From here the game shows the turns one after another, the thing in the hand, the spells and signs, the closer camera and the end of the fight, each already written and waiting for the turns. The slice walks all of it in the built game, on the computer and at a page area 360 px wide, covering also the requirements that the slices before it left to it: To do 2, 3, 4, 7 and 8 of the task. It measures once what a reading in a fight costs, the passing of five minutes, and reports the number. A fault found in a unit made earlier is repaired there with a test, when it is small, and reported otherwise. Two things slice 20 left to the wiring (`reports/executor-20-report.md`, Concerns 1 and 2): after the scene ends what runs (the screen left, a covering window, a change of reduced motion) the host must take a reading again, also at a stop, where `take` in `scene-host.ts` returns early on the same state and events, or at the attack's own discovery „Wznów” plans the turns as for a fight already under way; and `advanceMemory` must be given `turns` at every reading of a map run, `noEncounter` included, or the fight is never dropped and the view never goes back. No test covers the rectangle that `scene-host.ts` passes to the stage (slice 23): assert it here. `scene-memory.ts` stands at 777 and `scene-host.ts` at 769 of the 800 lines a file may have: move a coherent part into a new file first where one of them needs more, with its line in `guidelines/coding-browser-module.md`.
- **Change:** `src/browser/view/scene-host.ts` · `tests/view/scene-host-fight.test.mjs` · `src/browser/view/scene-host.ts` · a new file of `src/browser/view/` where a file at the line limit needs a part moved out · `guidelines/coding-browser-module.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `docs/task-cycles/walka-cios-po-ciosie/task.md:30-39` To do 2 · `docs/task-cycles/walka-cios-po-ciosie/task.md:40-47` To do 3 · `docs/task-cycles/walka-cios-po-ciosie/task.md:48-53` To do 4 · `docs/task-cycles/walka-cios-po-ciosie/task.md:59-66` To do 7 · `docs/task-cycles/walka-cios-po-ciosie/task.md:67-67` To do 8 · `docs/task-cycles/walka-cios-po-ciosie/spec.md:181-191` choice 9 · `tests/view/scene-host.test.mjs:1-199` how a host is set up · `.claude/skills/loop2-play/SKILL.md:30-114` Start the game, Operate the game · `.claude/skills/loop2-play/SKILL.md:115-255` Check the phone layout · `.claude/skills/loop2-play/SKILL.md:390-479` Compose a game state, Read motion from a stream of frames · `.claude/skills/loop2-play/SKILL.md:750-767` End the check · `foundations/decisions.md:444-459` D-532 · Foundation entries, row 1
- **Model:** same — the orchestrator of this cycle works on Sonnet, so a class below it would be Haiku, too weak for these slices and their reading
- **Risk:** none
- **Checks:** first the failing `tests/view/scene-host-fight.test.mjs`: a real fight of the simulation is shown in the order of its result, a program changed in the pause shows the turn that changed, a scene out of sight comes back in the middle of a fight, and a loaded fight that ends very far away shows the threat and does not hang; `python the shared queue script of the main checkout -- npm run typecheck`; `python the shared queue script of the main checkout -- npm run build`; `node --test --test-concurrency=2 tests/view/scene-host-fight.test.mjs tests/view/scene-host.test.mjs tests/view/scene-host-failures.test.mjs tests/view/scene-host-page.test.mjs tests/view/scene-view.test.mjs tests/view/scene-timeline-fight.test.mjs tests/view/scene-fight-end.test.mjs`; `python the shared queue script of the main checkout -- npm test -- tests/quality/test_function_and_file_size.py`; `python -B .the-way/elements/common/foundation_check.py`; the walk in one headless browser, with what was seen for each To do named, compared with the chronicle. **Limits, for every command here:** before any test or build at least 5 GB of memory is free; tests run at most 2 processes at once; `tests/quality`, typecheck, build and `npm ci` always run in the background through the shared queue `python the shared queue script of the main checkout -- <command>`; the full gate, `npm test` with no file, is not run, since CI on the request is the gate; a browser runs one at a time, headless, only with at least 6 GB free, and a check left out for memory is reported as left out.
- **Depends on:** Slice 2 · Slice 23

## Current ranges of the foundation entries (these hold over the plan's)

- D-532: `foundations/decisions.md:444-460`

## Entries written for the plan's Foundation entries rows

- Foundation entries, row 1: D-830 (new) in `foundations/decisions.md`, read whole by its heading

## Passages of the task and the spec, word for word

### task.md:30-39

2. Scena pokazuje tury jedną po drugiej, w kolejności z walki: zaczyna zwierzę, a z gałęzią „Rozbłysk” postać.
   - Zwierzę najpierw wbiega, jak dziś, w czasie 300 ms podzielonym przez tempo. Tury dzielą między siebie po równo czas, który został, więc ostatnia kończy się razem z walką.
   - Im więcej tur, tym szybszy ruch. Gdy tur jest mało, ruch nie zwalnia poniżej własnego rytmu: każda tura zaczyna się wtedy groźbą obu stron, a kończy ciosem (Q7).
   - Zmiana tempa w trakcie walki nie cofa i nie przeskakuje tur. Cios, który się zaczął, kończy się w nowym tempie i nie gra drugi raz; zmienia się tylko wolny czas przed następnymi ciosami.
   - Tura za krótka, żeby ją było widać, jest pomijana i scena jej nie nadrabia, głównie przy 8× i 16×. Przez jej czas obie strony dalej grożą sobie, a gdy za krótkie są wszystkie tury, bo są równe, groźba trwa do końca walki (Q8). Ostatnia tura nie jest wyjątkiem, ale upadek postaci w chwili śmierci gra zawsze.
   - Gdy pierwszy atak jest odkryciem, tury zaczynają się po „Wznów”. W pauzie walka stoi.
   - Po powrocie na ekran albo wczytaniu gry w trakcie walki tury dzielą cały jej czas tak, jak w walce bez przerwy, po czasie na wbieganie; zwierzę stoi już wtedy na miejscu. Jest tak także, gdy gracz wcześniej zmienił program, a scena pokazuje tę, która wypada w tej chwili.
   - Gdy po zmianie programu czas rusza dalej, scena wraca do pierwszej tury, która się zmieniła, i od niej pokazuje resztę. Wraca, gdy czas tej tury już minął albo trwa, także gdy była za krótka, żeby ją pokazać. Gdy jej czas się nie zaczął, scena idzie dalej bez powrotu, a tura, która trwa, kończy się wtedy, kiedy miała. Tura się zmieniła, gdy zmieniło się to, co scena z niej pokazuje; inny numer reguły albo inna liczba obrażeń przy tym samym obrazie to nie zmiana. Tury, które zostały, dzielą po równo resztę czasu (Q1).
   - Gdy mapa rozwiąże się przed końcem walki, scena nie pokazuje żadnego ciosu: do tej chwili obie strony grożą sobie. Gdy gracz zmieni wtedy program, passa spada do zera i zaczynają się prawdziwe tury, w czasie, który został (Q2).
   - Groźba jest ta sama tutaj i przed ciosami krótkiej walki: zwierzę kołysze się z opuszczoną głową i szczerzy zęby, postać stoi w gotowości. Zwierzę, które traci turę, nie grozi w niej: przez całą turę widać, że ją traci (Q9).

### task.md:40-47

3. Każda czynność walki, którą cykl zastanie w danych gry, ma własny ruch, po którym widać ją bez czytania.
   - Dziś są to „Uderz”, „Kopnij”, „Odskocz”, „Iskra”, „Podmuch”, „Zawierucha”, „Żar”, „Szron” i „Ucisk”.
   - Przyjęty cios i cios, który nie zabiera zdrowia, mają u postaci osobne ruchy. Postać, która w turze nic nie robi, stoi.
   - Na czas uderzenia postać trzyma w ręce tę rzecz, którą uderza. Każda broń, dziś pięć, ma własny mały rysunek; zadanie 16 weźmie je do noszenia (Q4). Gdy broń pęka, na końcu ciosu jej rysunek rozpada się na dwa kawałki, które spadają, a ręka zostaje do końca tury pusta. Broń ani ręka nie zasłaniają twarzy.
   - Czar walki ma własny błysk albo smugę, a poznać go można też bez błysku, po ruchu i po rysunku, który nie błyska. Same ciosy nie błyskają (Q10). W turze „Podmuchu” zwierzę traci równowagę, a po walce odlatuje; wygląda to inaczej niż odbieganie.
   - Skutek, który trwa przez kilka tur, widać na zwierzęciu, dopóki trwa: tury stracone po „Zawierusze”, ogień „Żaru”, spowolnienie „Szronu”. Ogień, który zabiera zdrowie, to nie „oberwanie” z *To do* 4. Gdy zabija zwierzę, zwierzę pada od niego, a z gałęzią „Rozbłysk” dopiero po czynności postaci z tej samej tury. Znaki skutków znikają z końcem walki, więc na ostatnim obrazie zwierzę ich nie ma. Poświata Otuliny gaśnie po walce, razem ze stanem gry (D-316). Osłabienie następnego ciosu, na przykład po „Odskocz”, nie ma osobnego znaku.
   - Czynność walki, która nie używa żadnej rzeczy, jak „Kopnij” i „Odskocz”, ma sam ruch (Q6).
   - „Ucisk” pokazuje rzecz, której używa, dziś opatrunek albo okład. Rysunki obu i ruch „Załóż”, który gra raz i trwa najwyżej sekundę, robi zadanie 8; to zadanie bierze je bez zmian z `main` albo z jego gałęzi. Dopóki ich tam nie ma, stoją na tymczasowej liście testu (*To do* 9). „Ucisk” ma jednak od razu własny ruch, który gra też bez rysunku rzeczy. „Załóż” wygląda w walce tak samo dla każdej rzeczy, także broni: postać zapina pas, a broni w ręce nie trzyma. Bez ruchu z zadania 8 postać stoi.

### task.md:48-53

4. Każde zwierzę, które cykl zastanie w grze, ma ruch dla każdej rzeczy, którą robi w walce albo która je w niej spotyka: ugryzienie, unik, oberwanie, stracona tura, groźba, upadek, odejście.
   - Ugryzienie, które nie zabiera zdrowia, wygląda inaczej niż to, które zabiera.
   - Brakującą pozę dorysowuje wykonawca z rysunku tego samego zwierzęcia. Wybranych przez Mariusza rysunków zwierząt i postaci nie zmienia; prośba o scalenie pokazuje nowe ruchy w ruchu (D-415).
   - Pokonane zwierzę pada tam, gdzie stało, w ostatniej turze, i znika razem z końcem walki. Tylko gdy w tej samej minucie wypada odkrycie albo rozwiązanie mapy, leży na ostatnim obrazie tej chwili, także gdy na sam upadek zabrakło czasu, i znika, gdy chwila się kończy. Upadek kończy się przed efektem tej chwili.
   - Odejście zwierzęcia, także odpędzonego czarem, zostaje efektem po walce, 300 ms przy każdym tempie. Gdy w tej minucie wypada odkrycie albo rozwiązanie mapy, zwierzęcia od razu nie ma.
   - Śmierć postaci w walce wygląda jak dotąd: ostatnia tura pokazuje cios, a postać upada w chwili śmierci (D-322).

### task.md:59-66

7. Kamera podchodzi w walce bliżej, najwyżej 1,28 raza, i wraca, gdy walka się kończy.
   - Podchodzi i wraca płynnie, w tym samym czasie zegarowym przy każdym tempie. Gdy walka kończy się, zanim kamera dojdzie, zawraca z miejsca, w którym jest.
   - Zbliżając się, przesuwa się ku środkowi między obiema stronami walki, w granicach sceny.
   - Po wczytaniu gry albo powrocie na ekran w trakcie walki stoi od razu blisko.
   - Gdy atak jest odkryciem, rusza dopiero po „Wznów”.
   - Gdy walka kończy się śmiercią, odkryciem albo rozwiązaniem mapy, wraca razem z efektem tej chwili, a ostatni obraz jest ze zwykłej odległości (Q3). Tak samo, gdy taka chwila przychodzi tuż po walce i zastaje kamerę w drodze.
   - Obie strony walki mieszczą się w kadrze w całości, także przy obszarze strony szerokim na 360 px, i nic z krajobrazu ich nie zasłania, na żadnej mapie z napaściami.
   - Szron i plakietka nad głową nie ruszają się z kamerą. Obraz się nie trzęsie.

### task.md:67-67

8. Ciosy i czary błyskają łącznie najwyżej trzy razy na sekundę, przy każdym tempie i każdej liczbie tur, a błysk nigdy nie obejmuje całej sceny. Błysk, który byłby czwarty w ciągu sekundy, wypada, a ruch i sam czar grają. Gdy system ogranicza ruch, tury zmieniają się jako nieruchome obrazy, po jednym na czynność, w kolejności tury i bez osobnego obrazu groźby przed nimi, a kamera stoi (D-317, D-349).

### spec.md:181-191

### 9. The count of turns is bounded where it is counted

- `encounterTurns` answers with a kind of its own, *not yet*, where the fight's end is farther away than a fight lasts (`BALANCE.combatMinutes`), and passes no minute. Any other answer passes at most that many minutes. The scene shows the threat until the end is near enough; then the last five minutes are the fight. The reader of saved games does not change.
- The answer is remembered for the state object it was asked for, as the forecast of the next action in the same file is. The scene asks at a reading, never at a frame.

Rejected:

- *Refusing or shortening such a fight when a save is read.* A save that loads today would not, or would change (D-386).
- *Remembering by a list of what the turns depend on, such as the program and the seed.* It saves passing five minutes at each reading, but the list is written by hand, and the day something is missing from it the scene shows turns that are not the fight's.

If wrong: a reading in a fight costs the passing of five minutes. The forecast of the next action does the like at each reading already; the maker measures it once and says the number.


## Working copies (copied from the cycle's rules)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.

