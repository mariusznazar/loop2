# Handoff - executor of slice 21

The user who requested this cycle delegated intermediate choices to the orchestrator. Do not ask the human and do not seek approval.

- Worktree (work from its root): `the worktree`, branch `task/walka-cios-po-ciosie`.
- Your method: `.the-way/task-cycle/change/SKILL.md`, the variant "a slice, or the retry of a slice". Commit by path, message in English. Boundary: your slice; no review, no next slice.
- Report path: `docs/task-cycles/walka-cios-po-ciosie/reports/executor-21-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as a file, with the sections "Unread material" and "Searches not found or unclear" and each check with its command and exit code.
- Your directory for working copies: `.runs/executor-21/`.
- `cycle.md` and the other files of the record directory are not yours to read, save what this handoff names.
- The frozen task is `docs/task-cycles/walka-cios-po-ciosie/task.md` and the reviewed spec `spec.md` beside it; your section names the passages, copied below. The ranges of code in your section were taken before later commits: find the place by its heading or identifier where a range has moved.
- Memory of this computer is nearly full. Before any test or build at least 5 GB must be free; tests at most 2 processes at once (`--test-concurrency=2`). `npm run build` and `npm run typecheck` run in the background outside the shared queue, when at least 5 GB is free; this holds over the words of your section that send them through the queue. `tests/quality`, `npm ci`, stryker and larger batches of tests go through the queue: `python the shared queue script of the main checkout -- <command>`, which runs three commands at once in the order they arrived. Never the full gate `npm test` without a file. A browser: one at a time, headless, only with at least 6 GB free. Other worktrees are read-only.
- A wait for the queue is not the run of the check: the run starts when the queue prints `heavy: start`, and the limit of 30 minutes counts from there.
- Where you write into `src/browser/sim/`, run `python the shared queue script of the main checkout -- npm test -- tests/invariants/test_simulation_isolation.py` too: a name of a host global there, even as a type parameter, fails it.

## Your section of the plan, word for word

### Slice 21 — the timeline shows the turns

- **Goal:** Where the memory holds a plan of a fight, `src/browser/view/scene-timeline.ts` asks `src/browser/view/scene-fight-frame.ts` for the instant and puts its answer into what is shown: both sides in their movements, the thing in the hand, the signs, the spells and the halves of a broken weapon, no cloud and no loop of bites (Foundation entries, row 8). The creature runs in from the right edge in 300 ms divided by the pace (Foundation entries, row 9) and stands at the kept place of the fight. The character turns to the creature. The glow of Otulina, the shadow and the badge go with the character's figure as with any described movement. The order of the things keeps the face of the character free. Where the map is solved first both sides threaten to that minute. Without a plan it shows what it shows today, until Slice 25 removes that. No reading gives a plan yet, so the game does not change; Slice 24 makes it and takes the walk for To do 2 to 4. A creature that stands on the left of the character runs in from the left edge of the frame, not through the character; one on the right runs in from the right (the day's advisor for the human, 2026-12-24; record Q-10). Change the sentence of D-316 about where the attacker runs in from by `.the-way/elements/decisions/skill/SKILL.md`, and repair the test lines that quote it. D-316 also says the creature stands on the left only at the right edge of the scene, which slice 16 made untrue (it stands on the left at both places of the berry bush and at the far place of the mushroom too): change that sentence and its line of the verification with the same edit. `scene-timeline.ts` stands at 798 of the 800 lines a file may have (slice 19): before adding, move a coherent part of it into a new file of its own as a change of its own commit with no change of behaviour, give the file its line in the table of `guidelines/coding-browser-module.md`, and leave room for slices 22 and 23.
- **Change:** `src/browser/view/scene-timeline.ts` · `tests/view/scene-timeline-fight.test.mjs` · `foundations/decisions.md` · a new file of `src/browser/view/` for the part moved out of `scene-timeline.ts` · `guidelines/coding-browser-module.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `docs/task-cycles/walka-cios-po-ciosie/task.md:30-39` To do 2 · `docs/task-cycles/walka-cios-po-ciosie/spec.md:60-78` choice 2 · `src/browser/view/scene-memory.ts` · `src/browser/view/scene-fight.ts` · `src/browser/view/scene-movement.ts` · `tests/view/scene-timeline-fixture.mjs` · `foundations/decisions.md:13778-13867` D-316 · `foundations/decisions.md:13869-13961` D-317 · and, made by earlier slices of this change, each whole: src/browser/view/scene-fight-frame.ts, src/browser/view/scene-fight-plan.ts
- **Model:** same — the orchestrator of this cycle works on Sonnet, so a class below it would be Haiku, too weak for these slices and their reading
- **Risk:** none
- **Checks:** first the failing `tests/view/scene-timeline-fight.test.mjs`: each side's picture through a fight of three turns, no blow in a map solved first, the threat to the end where all turns are too short, the run-in at 1× and 8×, a turn after a change of the program, and stills under reduced motion; `python the shared queue script of the main checkout -- npm run typecheck`; `python the shared queue script of the main checkout -- npm run build`; `node --test --test-concurrency=2 tests/view/scene-timeline-fight.test.mjs tests/view/scene-timeline.test.mjs tests/view/scene-timeline-effects.test.mjs tests/view/scene-timeline-moments.test.mjs tests/view/scene-described-movement.test.mjs`; `python the shared queue script of the main checkout -- npm test -- tests/quality/test_function_and_file_size.py`; `python -B .the-way/elements/common/foundation_check.py`. **Limits, for every command here:** before any test or build at least 5 GB of memory is free; tests run at most 2 processes at once; `tests/quality`, typecheck, build and `npm ci` always run in the background through the shared queue `python the shared queue script of the main checkout -- <command>`; the full gate, `npm test` with no file, is not run, since CI on the request is the gate; a browser runs one at a time, headless, only with at least 6 GB free, and a check left out for memory is reported as left out.
- **Depends on:** Slice 20 · Slice 19 · Slice 15

## Current ranges of the foundation entries (these hold over the plan's)

- D-316: `foundations/decisions.md:13792-13856`
- D-317: `foundations/decisions.md:13857-13945`

## Entries written for the plan's Foundation entries rows

- Foundation entries, row 8: D-316 in `foundations/decisions.md`, read whole by its heading
- Foundation entries, row 9: D-317 in `foundations/decisions.md`, read whole by its heading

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


## Since the merge of `main` (the gathering task): where your section no longer fits the code

- **Slice 21:** the timeline works on the memory passed through `onRound`; the place of a fight can be a fraction of a pixel.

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

