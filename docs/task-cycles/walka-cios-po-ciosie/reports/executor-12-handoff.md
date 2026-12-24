# Handoff - executor of slice 12

The user who requested this cycle delegated intermediate choices to the orchestrator. Do not ask the human and do not seek approval.

- Worktree (work from its root): `the worktree`, branch `task/walka-cios-po-ciosie`.
- Your method: `.the-way/task-cycle/change/SKILL.md`, the variant "a slice, or the retry of a slice". Commit by path, message in English. Boundary: your slice; no review, no next slice.
- Report path: `docs/task-cycles/walka-cios-po-ciosie/reports/executor-12-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as a file, with the sections "Unread material" and "Searches not found or unclear" and each check with its command and exit code.
- Your directory for working copies: `.runs/executor-12/`.
- `cycle.md` and the other files of the record directory are not yours to read, save what this handoff names.
- The frozen task is `docs/task-cycles/walka-cios-po-ciosie/task.md` and the reviewed spec `spec.md` beside it; your section names the passages, copied below. The ranges of code in your section were taken before later commits: find the place by its heading or identifier where a range has moved.
- Memory of this computer is nearly full. Before any test or build at least 5 GB must be free; tests at most 2 processes at once (`--test-concurrency=2`). `npm run build` and `npm run typecheck` run in the background outside the shared queue, when at least 5 GB is free; this holds over the words of your section that send them through the queue. `tests/quality`, `npm ci`, stryker and larger batches of tests go through the queue: `python the shared queue script of the main checkout -- <command>`, which runs three commands at once in the order they arrived. Never the full gate `npm test` without a file. A browser: one at a time, headless, only with at least 6 GB free. Other worktrees are read-only.
- A wait for the queue is not the run of the check: the run starts when the queue prints `heavy: start`, and the limit of 30 minutes counts from there.
- Where you write into `src/browser/sim/`, run `python the shared queue script of the main checkout -- npm test -- tests/invariants/test_simulation_isolation.py` too: a name of a host global there, even as a type parameter, fails it.

## Your section of the plan, word for word

### Slice 12 — what a turn shows

- **Goal:** The new pure file `src/browser/view/scene-turn-looks.ts` turns a result of a fight and the data into the **look** of each turn (Foundation entries, row 1): the list of its steps with the action, the thing used, whether health was taken, whether a weapon broke, the signs that stand, and, for the last turn, how the fight ended. It says too whether two turns look the same: exactly when their looks are. A step is one side's action with the other side's answer, in the order the fight took them. The fall is one last step of the last turn. Fire that takes health is no step and no hurt. Signs are counted from the turns, not kept. It knows no time and names no creature or action. Rule numbers and amounts of health are not in a look. Nothing calls it yet; the plan of Slice 13 and the drawing of Slice 15 read it. The new file gets its line in the table of `guidelines/coding-browser-module.md`.
- **Change:** `src/browser/view/scene-turn-looks.ts` · `tests/view/scene-turn-looks.test.mjs` · `guidelines/coding-browser-module.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `docs/task-cycles/walka-cios-po-ciosie/spec.md:60-78` choice 2 · `docs/task-cycles/walka-cios-po-ciosie/task.md:30-39` To do 2 · `docs/task-cycles/walka-cios-po-ciosie/task.md:40-47` To do 3 · `docs/task-cycles/walka-cios-po-ciosie/task.md:48-53` To do 4 · `src/browser/sim/types.ts:200-320` the types of a fight · `src/browser/sim/data/actions.ts:1-110` the effects of an action · `src/browser/sim/data/movements.ts` · `src/browser/sim/data/creatures.ts` · `foundations/decisions.md:7681-7753` D-140 · `foundations/decisions.md:8003-8061` D-147 · `foundations/decisions.md:8193-8207` D-582 · Foundation entries, row 1 · Foundation entries, row 4
- **Model:** same — the orchestrator of this cycle works on Sonnet, so a class below it would be Haiku, too weak for these slices and their reading
- **Risk:** none
- **Checks:** first the failing `tests/view/scene-turn-looks.test.mjs`, with results written by hand: each line of the table of steps, a turn with no action of the character, the character first, a defeat by fire with either side first, the first and the last turn of each sign, a weapon that breaks, and two turns that differ in a rule number or an amount of health alone and look the same; `python the shared queue script of the main checkout -- npm run typecheck`; `python the shared queue script of the main checkout -- npm run build`; `node --test --test-concurrency=2 tests/view/scene-turn-looks.test.mjs`; `python the shared queue script of the main checkout -- npm test -- tests/quality/test_function_and_file_size.py`; `python -B .the-way/elements/common/foundation_check.py`. **Limits, for every command here:** before any test or build at least 5 GB of memory is free; tests run at most 2 processes at once; `tests/quality`, typecheck, build and `npm ci` always run in the background through the shared queue `python the shared queue script of the main checkout -- <command>`; the full gate, `npm test` with no file, is not run, since CI on the request is the gate; a browser runs one at a time, headless, only with at least 6 GB free, and a check left out for memory is reported as left out.
- **Depends on:** Slice 1 · Foundation entries, row 1 · Foundation entries, row 4

## Current ranges of the foundation entries (these hold over the plan's)

- D-140: `foundations/decisions.md:7697-7770`
- D-147: `foundations/decisions.md:8019-8076`
- D-582: `foundations/decisions.md:8207-8222`

## Entries written for the plan's Foundation entries rows

- Foundation entries, row 1: D-830 (new) in `foundations/decisions.md`, read whole by its heading
- Foundation entries, row 4: D-833 (new) in `foundations/decisions.md`, read whole by its heading

## Passages of the task and the spec, word for word

### spec.md:60-78

### 2. What a turn shows: steps

A **step** is one side's action together with the other side's answer to it, on one clock. A turn is its steps in the order the fight took them: the creature then the character, or the reverse where the result says the character is first. A side that recorded no action has no step.

| Recorded | Acting side | Other side |
|---|---|---|
| a creature's strike that takes health | the bite that takes health | `hitTaken` |
| a creature's strike that takes none | the bite held off | `hitHeldOff` |
| a creature's dodge | the dodge | stands ready |
| a creature's lost turn | the lost turn | stands ready |
| a character's action that takes health | the movement of the action | the hurt |
| „Podmuch” | the movement of the action | the loss of balance |
| any other action of the character | the movement of the action | stands, or goes on losing its turn |

- The creature's defeat adds one last step to the last turn, the fall. Where fire beat the creature the fall follows the steps the turn has, so with „Rozbłysk” it comes after the character's action. Fire beating the creature is read from its health after the fire, not from a missing action.
- Fire that takes health has no step and is no hurt; the sign of the fire is what shows it.
- A character with no action in a turn stands as with no action, and does not play readiness during the creature's step.
- **Signs of lasting effects** are counted from the turns, not kept: stunned from the action that leaves it until the creature's last turn lost to it; burning and slowed from the action that leaves them until the end of the turn whose record says they end. A turn lost to slowing is told from one lost to a stun by the record of slowing. All signs end with the fight. Each of the three has a small moving picture on the creature.
- The **look** of a turn is the list of its steps with the action, the thing used, whether health was taken, whether a weapon broke, the signs that stand, and, for the last turn, how the fight ended. Rule numbers and amounts of health are not in it. Two turns are the same exactly when their looks are.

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

