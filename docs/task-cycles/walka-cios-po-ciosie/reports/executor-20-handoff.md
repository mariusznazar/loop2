# Handoff - executor of slice 20

The user who requested this cycle delegated intermediate choices to the orchestrator. Do not ask the human and do not seek approval.

- Worktree (work from its root): `the worktree`, branch `task/walka-cios-po-ciosie`.
- Your method: `.the-way/task-cycle/change/SKILL.md`, the variant "a slice, or the retry of a slice". Commit by path, message in English. Boundary: your slice; no review, no next slice.
- Report path: `docs/task-cycles/walka-cios-po-ciosie/reports/executor-20-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as a file, with the sections "Unread material" and "Searches not found or unclear" and each check with its command and exit code.
- Your directory for working copies: `.runs/executor-20/`.
- `cycle.md` and the other files of the record directory are not yours to read, save what this handoff names.
- The frozen task is `docs/task-cycles/walka-cios-po-ciosie/task.md` and the reviewed spec `spec.md` beside it; your section names the passages, copied below. The ranges of code in your section were taken before later commits: find the place by its heading or identifier where a range has moved.
- Memory of this computer is nearly full. Before any test or build at least 5 GB must be free; tests at most 2 processes at once (`--test-concurrency=2`). `npm run build` and `npm run typecheck` run in the background outside the shared queue, when at least 5 GB is free; this holds over the words of your section that send them through the queue. `tests/quality`, `npm ci`, stryker and larger batches of tests go through the queue: `python the shared queue script of the main checkout -- <command>`, which runs three commands at once in the order they arrived. Never the full gate `npm test` without a file. A browser: one at a time, headless, only with at least 6 GB free. Other worktrees are read-only.
- A wait for the queue is not the run of the check: the run starts when the queue prints `heavy: start`, and the limit of 30 minutes counts from there.
- Where you write into `src/browser/sim/`, run `python the shared queue script of the main checkout -- npm test -- tests/invariants/test_simulation_isolation.py` too: a name of a host global there, even as a type parameter, fails it.

## Your section of the plan, word for word

### Slice 20 — the scene's memory keeps the fight

- **Goal:** `advanceMemory` in `src/browser/view/scene-memory.ts` takes, beside what it takes today, the answer of the simulation about the turns of the fight under way, and keeps three things (Foundation entries, row 12): the plan of the fight, made and remade only at a reading by `src/browser/view/scene-fight-plan.ts`; the place of the fight, where the character and the creature stood, from the first reading of the fight until the fight, or the moment that ends it, is over; and the move of the view, by `src/browser/view/scene-closer-view.ts`. The memory of flashes shown stays over fights. After a load or a return to the screen there is no plan and no place kept, and the plan is made as for that case. At the stop that is the attack's own discovery, a discovery standing in the very minute of the attack, the turns wait for „Wznów”, also after a load there. The run-in lasts 300 ms / pace. A scene told to end what runs ends the fight's parts too. As long as no turns are given the memory is as today, so the game does not change; Slice 24 gives them. Two things earlier slices left open: nothing gives the plan its `stepsMs` and `flashesAtMs` yet (the length of a step that fits `scene-fight-frame.ts` is the longer of the two movements of the step); and the signs a turn begins with are only derived, so a character who acts first and casts again the effect that has just ended shows its sign in the threat before the cast: let `scene-turn-looks.ts` tell the signs a turn begins with and the frame read them (`reports/executor-15-report.md`, Concerns).
- **Change:** `src/browser/view/scene-memory.ts` · `tests/view/scene-memory-fight.test.mjs` · `src/browser/view/scene-turn-looks.ts` · `src/browser/view/scene-fight-frame.ts` · `tests/view/scene-turn-looks.test.mjs` · `tests/view/scene-fight-frame.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `docs/task-cycles/walka-cios-po-ciosie/task.md:30-39` To do 2 · `docs/task-cycles/walka-cios-po-ciosie/task.md:59-66` To do 7 · `docs/task-cycles/walka-cios-po-ciosie/spec.md:80-110` choice 3 · `docs/task-cycles/walka-cios-po-ciosie/spec.md:148-166` choice 7 · `docs/task-cycles/walka-cios-po-ciosie/spec.md:193-199` choice 10 · `src/browser/view/scene-fight.ts` · `tests/view/scene-timeline-fixture.mjs` · `tests/view/scene-memory.test.mjs:1-75` how a reading is written · `foundations/decisions.md:444-459` D-532 · `foundations/decisions.md:14101-14172` D-322 · Foundation entries, row 2 · Foundation entries, row 6 · and, made by earlier slices of this change, each whole: src/browser/view/scene-fight-plan.ts, src/browser/view/scene-closer-view.ts
- **Model:** same — the orchestrator of this cycle works on Sonnet, so a class below it would be Haiku, too weak for these slices and their reading
- **Risk:** none
- **Checks:** first the failing `tests/view/scene-memory-fight.test.mjs`: the plan at an attack, at an attack that is a discovery and after „Wznów”, after a load in the fight and at its stop; the same plan object while nothing changes; several edits in one pause counted once; the place kept though the next action leads elsewhere; the view's move at each beginning and end; `python the shared queue script of the main checkout -- npm run typecheck`; `python the shared queue script of the main checkout -- npm run build`; `node --test --test-concurrency=2 tests/view/scene-memory-fight.test.mjs tests/view/scene-memory.test.mjs tests/view/scene-timeline.test.mjs tests/view/scene-timeline-effects.test.mjs tests/view/scene-host.test.mjs`; `python the shared queue script of the main checkout -- npm test -- tests/quality/test_function_and_file_size.py`; `python -B .the-way/elements/common/foundation_check.py`. **Limits, for every command here:** before any test or build at least 5 GB of memory is free; tests run at most 2 processes at once; `tests/quality`, typecheck, build and `npm ci` always run in the background through the shared queue `python the shared queue script of the main checkout -- <command>`; the full gate, `npm test` with no file, is not run, since CI on the request is the gate; a browser runs one at a time, headless, only with at least 6 GB free, and a check left out for memory is reported as left out.
- **Depends on:** Slice 14 · Slice 17 · Slice 16 · Foundation entries, row 12

## Current ranges of the foundation entries (these hold over the plan's)

- D-532: `foundations/decisions.md:444-460`
- D-322: `foundations/decisions.md:14085-14156`

## Entries written for the plan's Foundation entries rows

- Foundation entries, row 2: D-831 (new) in `foundations/decisions.md`, read whole by its heading
- Foundation entries, row 6: D-835 (new) in `foundations/decisions.md`, read whole by its heading
- Foundation entries, row 12: D-532 in `foundations/decisions.md`, read whole by its heading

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

### task.md:59-66

7. Kamera podchodzi w walce bliżej, najwyżej 1,28 raza, i wraca, gdy walka się kończy.
   - Podchodzi i wraca płynnie, w tym samym czasie zegarowym przy każdym tempie. Gdy walka kończy się, zanim kamera dojdzie, zawraca z miejsca, w którym jest.
   - Zbliżając się, przesuwa się ku środkowi między obiema stronami walki, w granicach sceny.
   - Po wczytaniu gry albo powrocie na ekran w trakcie walki stoi od razu blisko.
   - Gdy atak jest odkryciem, rusza dopiero po „Wznów”.
   - Gdy walka kończy się śmiercią, odkryciem albo rozwiązaniem mapy, wraca razem z efektem tej chwili, a ostatni obraz jest ze zwykłej odległości (Q3). Tak samo, gdy taka chwila przychodzi tuż po walce i zastaje kamerę w drodze.
   - Obie strony walki mieszczą się w kadrze w całości, także przy obszarze strony szerokim na 360 px, i nic z krajobrazu ich nie zasłania, na żadnej mapie z napaściami.
   - Szron i plakietka nad głową nie ruszają się z kamerą. Obraz się nie trzęsie.

### spec.md:80-110

### 3. How time is divided

**The time of the turns.** At the reading that brings the attack, the time left to the end of the fight, or 200 ms where less is left, is what the scene has: no result can come before the next reading. The run-in takes 300 ms / pace of it, and the turns divide the rest equally. So one turn at 16× always has at least 181 ms, wherever in the fight the reading fell. After the last turn its last image stands until the reading of the result.

**An attack that is a discovery** has no run-in and no share for it. At the stop the creature stands still beside the character. The turns begin at „Wznów” and divide equally all the time that is left there. The rule holds for the stop itself, however the scene came to it: also where the game is loaded, or the screen returned to, at that stop. It is known by a discovery standing in the very minute of the attack. A game loaded, or a screen returned to, after „Wznów” falls under *No plan is kept* below, with the run-in's share.

**Inside a turn.**

- Every step has a length of its own, the longer of its two movements. Starting values: about 400 ms for an action, about 350 ms for a fall.
- A turn longer than its steps begins with the threat of both sides and ends with the steps, at their own length.
- A shorter one has no threat and all its steps go faster by one share, so each side keeps its proportion and no action is cut off. The two sides therefore get equal time only where their movements are equally long.
- In a turn the creature loses, the lost turn fills the whole of the turn, repeating if need be; outside its own step the character stands ready, and the creature does not threaten at any time of the turn. With „Rozbłysk” the action that stuns or slows may come in the same turn; the lost turn then begins with that action, and before it the creature stands still, so that nothing is seen before its cause.

**Too short to show.** A turn that would last less than **160 ms of real time**, whatever its number of steps, is passed over. Starting value: about 80 ms, five frames, for a side. The reading that brings the attack may come up to 200 ms late, so with it all turns are shown of a fight of up to 2–3 turns at 8×, 6–7 at 4×, 13–14 at 2× and 28–29 at 1×; at 16× only a single turn. The longest fight measured has 15 turns and is shown at 1×; one of all 40, which no measured fight reached, is a threat at every pace. While it is passed over, both sides threaten. Since the turns that share a time are equal, they are shown or passed over together. The threat runs on without starting again from turn to turn.

*How the starting values are judged:* in the built game, one agent watches fights of each action at 160, 120 and 200 ms a turn and names the actions without the chronicle; the shortest at which every action is named stands. The lengths of the movements are judged at 1× the same way, with stills or recordings in the merge request.

**A plan in the memory.** The scene's memory holds a plan of the fight: the looks, and for each turn the scene time it begins and ends at. Scene time stands still at a pause and at a stop, so the fight does too. A frame only looks an instant up in the plan. The plan is made anew only at a reading, in these cases:

- **The pace changed.** A turn that has begun its steps keeps how far they are, and the rest of them plays in what is left of its slot at the new pace, going no slower than its own length. Where the slot is longer, what remains of it shows the threat, with two exceptions: in the last turn the last image of its steps stands, the fallen creature lying, until the reading of the result; and in a turn the creature loses, the lost turn goes on and the character stands ready. In a last turn that is also lost, the last image stands. A turn still in its threat, and every later one, takes its new length; only the threat before the steps gets longer or shorter. Nothing plays twice or is skipped, but turns that are now too short are passed over, and turns not begun that are now long enough are shown.
- **The looks changed**, compared at the first reading at which time goes on, so several edits during a pause count as one. The first turn whose look differs is found. Where its time has begun or passed, shown or not, the turns from it on divide the time left from now. Where it has not, the turn under way ends when it was to and the later ones divide what is left after it.
- **The map is now solved first.** The threat stands to the end. Where a change of the program takes the scene out of this, all turns are new and divide the time left.
- **No plan is kept**, after a load or a return to the screen, save at the stop of the attack itself (above). The turns divide the whole time of the fight after the run-in's share, by the game's own minutes, and the scene enters at the place the clock is at; the creature already stands. The whole time counts at most the last five minutes before the fight's end.

Rejected for the division:

- *The whole fight by the game's minutes also at the attack's own reading.* Simplest, one rule for both cases, but at 4× and faster a late reading would eat the first turn or two of a fight the player is watching from its start.
- *Half of a turn for each side.* Easy to say, but a lost turn or a missing action would leave half of a turn empty, and a fall would need a third rule.
- *Turns counted from the time alone, no plan.* It cannot hold what Q1 and the change of pace ask: which turns have had their time.

If wrong: the lengths are numbers in the data and in one constant. The plan is one unit, so another division changes it alone.

### spec.md:148-166

### 7. The camera shows a part of the frame, larger

The closer view is a rectangle of the scene drawn on the whole canvas: 1/1.28 of the width and height, about 262.5 × 118.75 px, its lower edge on the scene's lower edge, its middle on the middle between the two sides and moved no farther than the scene's edges allow. The camera itself does not move; it draws a smaller part of the same view. Everything in the scene, near or far, grows by the same share.

Rejected:

- *The camera really coming nearer, as in the trial.* It has more depth, the landscape sliding behind the figures. But it shows edges of the landscapes that no rule of D-622 was checked for, on twelve landscapes with no measure of what is right, and every page element would need the depth of its place. Task 3 is still adding landscapes.
- *Enlarging the finished picture.* It enlarges the frost, which must not move, and blurs the pixels.

If wrong: the rectangle is the only thing the rest knows, so a nearer camera can replace it inside the stage.

**When.** One rule: the view is close while a fight is under way and time is going or the player's pause holds it; else it is the usual one. From this follow the approach at „Wznów” after an attack that is a discovery, the return with the effect of a discovery, a death or a completion, also one just after a fight, and a discovery in the middle of a fight, at which it goes back and comes again.

**How fast.** Every move of the view takes **400 ms of real time** at every pace, starting and ending slowly. It begins from the rectangle that is seen at that moment, so a fight that ends early, or another that begins elsewhere before the return ends, makes no jump. Starting value; judged in the built game at 1× and 16× beside 300 and 600 ms, by whether the eye keeps the two figures.

- A move runs on scene time while time goes, stands in the player's pause, and runs on the time of the moment at a stop. A stop's effect lasts at least as long as the return, also at a discovery with no plaque. „Wznów” before the return ends lets it go on from where it is; where a fight is under way it turns round there.
- After a load or a return to the screen in a fight the view is close at once. Where a stop is drawn again at its last image, and under reduced motion, it is the usual one.

**What follows the view.** The landscape, the figures, the light, the shadows, the grains and the bands of the weather are in the scene and follow it by themselves. Two things count in lines of the canvas and are told the view: the line above which the picture is blurred, which would otherwise reach the figures' heads, and the line and the edges by which heat bends the landscape. The frost and the specks are drawn on the finished picture and stay. Figures are set on whole pixels of the canvas through the view. Where the scene cannot be drawn and the still picture stands, the view is the usual one.

### spec.md:193-199

### 10. The end of a fight

- The fall is in the last turn, so the effect of a fallen creature after the fight goes. The effect of a departure stays, 300 ms at every pace, and has two forms: running off, and blown off where the fight ended by „Podmuch” (the outcome `characterFled`).
- At a stop at a discovery or a completion in the fight's own last minute, a defeated creature lies in its place on the last image of its fall, from the first instant of the moment, also after a load. That it lies is read from the last fight in the state: beaten, and in the minute that is standing. A creature that departed is absent there.
- **Where it lies.** The scene's memory keeps the place of the fight, where the character and the creature stood in it, from the first reading of the fight until the fight, or the moment that ends it, is over. The creature lies at that place, and not beside the place a next action leads the character to; the character stands where it fought, its next walk held at the start. After a load, or a return to the screen, the memory has no such place; the creature then lies beside the character as it is drawn, on the side and with the gap of choice 6. An archetype met in the same minute stands as beside a creature that attacks (D-316), so no figure lies under another. The camera's middle in the fight and in the return is taken from the same kept place.
- After the death of the character, or a completion before the turns, the creature stands still beside the character as today. The death itself plays as today.
- The cloud and the loop of the scuffle go, with their number in the data. The dust of a failed gathering keeps its file and its place.


## Since the merge of `main` (the gathering task): where your section no longer fits the code

- **Slice 20:** `SceneMemory` has `round`. The kept place of the fight has to be taken from the place reached, as `mageDrawn` in `scene-memory.ts` does, not from `memory.shown.x`.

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

