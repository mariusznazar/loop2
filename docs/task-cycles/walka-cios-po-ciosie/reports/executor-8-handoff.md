# Handoff - executor of slice 8

The user who requested this cycle delegated intermediate choices to the orchestrator. Do not ask the human and do not seek approval.

- Worktree (work from its root): `the worktree`, branch `task/walka-cios-po-ciosie`.
- Your method: `.the-way/task-cycle/change/SKILL.md`, the variant "a slice, or the retry of a slice". Commit by path, message in English. Boundary: your slice; no review, no next slice.
- Report path: `docs/task-cycles/walka-cios-po-ciosie/reports/executor-8-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as a file, with the sections "Unread material" and "Searches not found or unclear" and each check with its command and exit code.
- Your directory for working copies: `.runs/executor-8/`.
- `cycle.md` and the other files of the record directory are not yours to read, save what this handoff names.
- The frozen task is `docs/task-cycles/walka-cios-po-ciosie/task.md` and the reviewed spec `spec.md` beside it; your section names the passages, copied below. The ranges of code in your section were taken before later commits: find the place by its heading or identifier where a range has moved.
- Memory of this computer is nearly full. Before any test or build at least 5 GB must be free; tests at most 2 processes at once (`--test-concurrency=2`). `npm run build` and `npm run typecheck` run in the background outside the shared queue, when at least 5 GB is free; this holds over the words of your section that send them through the queue. `tests/quality`, `npm ci`, stryker and larger batches of tests go through the queue: `python the shared queue script of the main checkout -- <command>`, which runs three commands at once in the order they arrived. Never the full gate `npm test` without a file. A browser: one at a time, headless, only with at least 6 GB free. Other worktrees are read-only.
- A wait for the queue is not the run of the check: the run starts when the queue prints `heavy: start`, and the limit of 30 minutes counts from there.
- Where you write into `src/browser/sim/`, run `python the shared queue script of the main checkout -- npm test -- tests/invariants/test_simulation_isolation.py` too: a name of a host global there, even as a type parameter, fails it.
- This slice alters what a user sees: walk through it in the running product as `.the-way/task-cycle/change/walkthrough.md` gives. The limits below hold back the full gate only, never the walk; a walk left out for lack of memory is reported as left out.

## Your section of the plan, word for word

### Slice 8 — the character's movements of a fight

- **Goal:** The new file `src/browser/sim/data/movements-fight.ts` holds the character's movements of a fight and their plays, joined to `MOVEMENTS` and `PLAYS` by one line each: „Uderz”, „Kopnij”, „Odskocz”, „Iskra”, „Podmuch”, „Zawierucha”, „Żar”, „Szron” and „Ucisk”, and the states of a blow taken, a blow held off and readiness. Each action is told from the others at 1× without reading, on the mage and on the craftsman. „Uderz” and „Ucisk” use the row field by which the hand holds the thing the action is done with. „Ucisk” has its own movement of the hands, which plays also with no picture of the thing; the order of hand, thing and head is set by the movement so that the face stays free. Starting length: about 400 ms for an action. „Załóż” gets no movement here: look whether `main` or the branch of task 8 holds the movement „Załóż” and the pictures of the dressing and the compress; take them unchanged where they exist, else through „Załóż” the character stands as with no action, and the report says so. A leap over the gap of 14 px is a shift of the movement, forward and back. The new data file gets its line in the table of `guidelines/coding-content-data.md`. The drawings page shows the rows by itself, so look at each movement there, at both characters; the game shows them from Slice 24, which takes the walk for To do 3.
- **Change:** `src/browser/sim/data/movements-fight.ts` · `src/browser/sim/data/movements.ts` · `tests/view/fight-movements.test.mjs` · `tests/view/scene-pictures.test.mjs` · `tests/view/drawings-list.test.mjs` · `guidelines/coding-content-data.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.claude/skills/loop2-scene-art/SKILL.md:196-297` Movements · `docs/task-cycles/walka-cios-po-ciosie/task.md:40-47` To do 3 · `docs/task-cycles/walka-cios-po-ciosie/spec.md:119-129` choice 5 · `src/browser/sim/data/actions.ts:318-456` the actions of a fight · `src/browser/sim/data/figure-parts.ts` · `foundations/decisions.md:14434-14451` D-710 · `foundations/decisions.md:14472-14483` D-720 · Foundation entries, row 3 · Foundation entries, row 4 · `.claude/skills/loop2-play/SKILL.md:750-767` End the check · and, made by earlier slices of this change, each whole: src/browser/sim/data/held-things.ts
- **Model:** strongest — twelve movements have to be designed out of the same part drawings so that each is known without reading
- **Risk:** none
- **Checks:** first the failing `tests/view/fight-movements.test.mjs`: every action with `combat` in the data has a play with a movement of its own no other shares, an action that strikes or heals says its hand holds the thing it is done with, and the three states have movements; the actions are read from the data, not from a list of names; `python the shared queue script of the main checkout -- npm run typecheck`; `python the shared queue script of the main checkout -- npm run build`; `node --test --test-concurrency=2 tests/view/fight-movements.test.mjs tests/view/scene-pictures.test.mjs tests/view/scene-movement.test.mjs tests/view/drawings-list.test.mjs tests/view/drawings-page.test.mjs tests/view/drawings-unit.test.mjs tests/view/drawings-motion.test.mjs tests/view/scene-described-movement.test.mjs`; `python the shared queue script of the main checkout -- npm test -- tests/quality/test_function_and_file_size.py`; `python -B .the-way/elements/common/foundation_check.py`; `npm run drawings` in one headless browser, each row looked at in one size at both characters. **Limits, for every command here:** before any test or build at least 5 GB of memory is free; tests run at most 2 processes at once; `tests/quality`, typecheck, build and `npm ci` always run in the background through the shared queue `python the shared queue script of the main checkout -- <command>`; the full gate, `npm test` with no file, is not run, since CI on the request is the gate; a browser runs one at a time, headless, only with at least 6 GB free, and a check left out for memory is reported as left out.
- **Depends on:** Slice 7 · Foundation entries, row 3 · Foundation entries, row 4

## Current ranges of the foundation entries (these hold over the plan's)

- D-710: `foundations/decisions.md:14417-14435`
- D-720: `foundations/decisions.md:14455-14475`

## Entries written for the plan's Foundation entries rows

- Foundation entries, row 3: D-832 (new) in `foundations/decisions.md`, read whole by its heading
- Foundation entries, row 4: D-833 (new) in `foundations/decisions.md`, read whole by its heading

## Passages of the task and the spec, word for word

### task.md:40-47

3. Każda czynność walki, którą cykl zastanie w danych gry, ma własny ruch, po którym widać ją bez czytania.
   - Dziś są to „Uderz”, „Kopnij”, „Odskocz”, „Iskra”, „Podmuch”, „Zawierucha”, „Żar”, „Szron” i „Ucisk”.
   - Przyjęty cios i cios, który nie zabiera zdrowia, mają u postaci osobne ruchy. Postać, która w turze nic nie robi, stoi.
   - Na czas uderzenia postać trzyma w ręce tę rzecz, którą uderza. Każda broń, dziś pięć, ma własny mały rysunek; zadanie 16 weźmie je do noszenia (Q4). Gdy broń pęka, na końcu ciosu jej rysunek rozpada się na dwa kawałki, które spadają, a ręka zostaje do końca tury pusta. Broń ani ręka nie zasłaniają twarzy.
   - Czar walki ma własny błysk albo smugę, a poznać go można też bez błysku, po ruchu i po rysunku, który nie błyska. Same ciosy nie błyskają (Q10). W turze „Podmuchu” zwierzę traci równowagę, a po walce odlatuje; wygląda to inaczej niż odbieganie.
   - Skutek, który trwa przez kilka tur, widać na zwierzęciu, dopóki trwa: tury stracone po „Zawierusze”, ogień „Żaru”, spowolnienie „Szronu”. Ogień, który zabiera zdrowie, to nie „oberwanie” z *To do* 4. Gdy zabija zwierzę, zwierzę pada od niego, a z gałęzią „Rozbłysk” dopiero po czynności postaci z tej samej tury. Znaki skutków znikają z końcem walki, więc na ostatnim obrazie zwierzę ich nie ma. Poświata Otuliny gaśnie po walce, razem ze stanem gry (D-316). Osłabienie następnego ciosu, na przykład po „Odskocz”, nie ma osobnego znaku.
   - Czynność walki, która nie używa żadnej rzeczy, jak „Kopnij” i „Odskocz”, ma sam ruch (Q6).
   - „Ucisk” pokazuje rzecz, której używa, dziś opatrunek albo okład. Rysunki obu i ruch „Załóż”, który gra raz i trwa najwyżej sekundę, robi zadanie 8; to zadanie bierze je bez zmian z `main` albo z jego gałęzi. Dopóki ich tam nie ma, stoją na tymczasowej liście testu (*To do* 9). „Ucisk” ma jednak od razu własny ruch, który gra też bez rysunku rzeczy. „Załóż” wygląda w walce tak samo dla każdej rzeczy, także broni: postać zapina pas, a broni w ręce nie trzyma. Bez ruchu z zadania 8 postać stoi.

### spec.md:119-129

### 5. What the character holds, and the fight's data

- Movements of a fight stand in a file of their own, joined to `MOVEMENTS` and `PLAYS` by one line each. The states get a third kind beside `hitTaken` and `hitHeldOff`: readiness.
- A row of a play may say that a hand is filled by **the thing the action is done with**. „Uderz” and „Ucisk” say so, and the things themselves are found by the item's identifier among the held things. A new weapon needs its picture and nothing in the plays.
- Each of the five weapons has a straight and a slanted picture with its grip. The order of hand, thing and head is set by the movement, so that the face stays free.
- A weapon that breaks falls apart into the two halves of its own picture at the end of the strike; the hand is empty until the turn ends. No second drawing is needed, and the break is part of the character's step.
- „Ucisk” has its own movement of the hands, which plays also with no picture of the thing. Until task 8 brings the pictures and „Załóż”, the hand is empty in „Ucisk”, and through an „Załóż” the character stands, as with no action, and not in readiness. „Załóż” takes the movement of task 8 with empty hands.

Rejected: *a row for each weapon in the play of „Uderz”*, the form the data have today: every weapon would be written in two places and the second forgotten.

The test of the fight reads from the data which actions a fight has (`combat` and `alsoInCombat`) and which use a thing (`strikes` and `heals`). The whole-game test beside it goes over every action and holds a temporary list, each entry with the task that owes it; an entry whose picture exists fails the test, so the list empties itself.

## From the review of the weapons

The review of slice 6 found: the spear held straight shows only about half its length, so held level it looks like a dart; the mage's hanging spear and club end 1 px below his boots. Mind this where you choose which drawing and which hand position a blow uses.

## Since the merge of `main` (the gathering task): where your section no longer fits the code

- **Slice 8:** the pattern to follow exists, `movements-gathering.ts` with `...GATHERING_MOVEMENTS` in `MOVEMENTS`. No movement of a fight may be a copy of a gathering one, or the new invariant test fails. In `tests/view/scene-pictures.test.mjs` the parts of the characters are in the set already; only the held things are new there.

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

