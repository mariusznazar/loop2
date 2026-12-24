# Handoff - executor of slice 6

The user who requested this cycle delegated intermediate choices to the orchestrator. Do not ask the human and do not seek approval.

- Worktree (work from its root): `the worktree`, branch `task/walka-cios-po-ciosie`.
- Your method: `.the-way/task-cycle/change/SKILL.md`, the variant "a slice, or the retry of a slice". Commit by path, message in English. Boundary: your slice; no review, no next slice.
- Report path: `docs/task-cycles/walka-cios-po-ciosie/reports/executor-6-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as a file, with the sections "Unread material" and "Searches not found or unclear" and each check with its command and exit code.
- Your directory for working copies: `.runs/executor-6/`.
- `cycle.md` and the other files of the record directory are not yours to read, save what this handoff names.
- The frozen task is `docs/task-cycles/walka-cios-po-ciosie/task.md` and the reviewed spec `spec.md` beside it; your section names the passages, copied below. The ranges of code in your section were taken before later commits: find the place by its heading or identifier where a range has moved.
- Memory of this computer is nearly full. Before any test or build at least 5 GB must be free; tests at most 2 processes at once (`--test-concurrency=2`). `npm run build` and `npm run typecheck` run in the background outside the shared queue, when at least 5 GB is free; this holds over the words of your section that send them through the queue. `tests/quality`, `npm ci`, stryker and larger batches of tests go through the queue: `python the shared queue script of the main checkout -- <command>`, which runs three commands at once in the order they arrived. Never the full gate `npm test` without a file. A browser: one at a time, headless, only with at least 6 GB free. Other worktrees are read-only.
- A wait for the queue is not the run of the check: the run starts when the queue prints `heavy: start`, and the limit of 30 minutes counts from there.
- Where you write into `src/browser/sim/`, run `python the shared queue script of the main checkout -- npm test -- tests/invariants/test_simulation_isolation.py` too: a name of a host global there, even as a type parameter, fails it.

## Your section of the plan, word for word

### Slice 6 — five weapons to hold

- **Goal:** `THINGS`, the pictures of what a hand can hold, leaves `src/browser/sim/data/figures.ts` for its own file, `src/browser/sim/data/held-things.ts`, which takes the types it needs, `Things` and `HeldThing` among them, from `src/browser/sim/data/figures.ts`; `figures.ts` uses nothing of it and re-exports nothing. If the merge of `main` already brought things there (task 7 fills it), they move unchanged. Each weapon of the game's items, today five, has a row by the item's identifier with a straight and a slanted drawing and its grip; all stand as cells of one sheet, `assets/sprites/held-weapons.png`, and no two weapons share a cell. A weapon is small beside a mage of 34 px and does not hide the face when held at a hand. The files hold pixels alone, pass the three checks of the skill, and are named in point 2 of `README.md` and in `PACK_OF_SPRITE` of `tests/view/icons.test.mjs` as the game's own drawings. The new data file gets its line in the table of `guidelines/coding-content-data.md`. No play holds them yet; Slice 7 and Slice 8 put them into hands and Slice 24 takes the walk.
- **Change:** `assets/sprites/held-weapons.png` · `src/browser/sim/data/held-things.ts` · `src/browser/sim/data/figures.ts` · `src/browser/view/scene-movement.ts` · `tests/view/scene-figure.test.mjs` · `tests/view/held-things.test.mjs` · `README.md` · `tests/view/icons.test.mjs` · `guidelines/coding-content-data.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `.claude/skills/loop2-scene-art/SKILL.md:36-102` The order of steps · `.claude/skills/loop2-scene-art/SKILL.md:228-246` A thing in a hand · `docs/task-cycles/walka-cios-po-ciosie/task.md:40-47` To do 3 · `docs/task-cycles/walka-cios-po-ciosie/spec.md:119-126` choice 5 · `src/browser/sim/data/items.ts:280-350` the items that strike · `foundations/decisions.md:14453-14470` D-711 · `foundations/invariants.md:1237-1246` sprite-file-content
- **Model:** same — the orchestrator of this cycle works on Sonnet, so a class below it would be Haiku, too weak for these slices and their reading
- **Risk:** trust boundary — `assets/sprites/`
- **Checks:** first the failing `tests/view/held-things.test.mjs`: every item of the data that can strike has a row, both drawings lie inside the sheet, the grip lies on a filled pixel, and no two things name the same cell; `python the shared queue script of the main checkout -- npm run typecheck`; `python the shared queue script of the main checkout -- npm run build`; `node --test --test-concurrency=2 tests/view/held-things.test.mjs tests/view/scene-figure.test.mjs tests/view/scene-movement.test.mjs tests/view/icons.test.mjs`; `python the shared queue script of the main checkout -- npm test -- tests/invariants/test_sprite_file_content.py`; `python the shared queue script of the main checkout -- npm test -- tests/quality/test_function_and_file_size.py`; `python -B .the-way/elements/common/foundation_check.py`. **Limits, for every command here:** before any test or build at least 5 GB of memory is free; tests run at most 2 processes at once; `tests/quality`, typecheck, build and `npm ci` always run in the background through the shared queue `python the shared queue script of the main checkout -- <command>`; the full gate, `npm test` with no file, is not run, since CI on the request is the gate; a browser runs one at a time, headless, only with at least 6 GB free, and a check left out for memory is reported as left out.
- **Depends on:** Slice 5

## Current ranges of the foundation entries (these hold over the plan's)

- D-711: `foundations/decisions.md:14436-14454`
- sprite-file-content: `foundations/invariants.md:1247-1256`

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

### spec.md:119-126

### 5. What the character holds, and the fight's data

- Movements of a fight stand in a file of their own, joined to `MOVEMENTS` and `PLAYS` by one line each. The states get a third kind beside `hitTaken` and `hitHeldOff`: readiness.
- A row of a play may say that a hand is filled by **the thing the action is done with**. „Uderz” and „Ucisk” say so, and the things themselves are found by the item's identifier among the held things. A new weapon needs its picture and nothing in the plays.
- Each of the five weapons has a straight and a slanted picture with its grip. The order of hand, thing and head is set by the movement, so that the face stays free.
- A weapon that breaks falls apart into the two halves of its own picture at the end of the strike; the hand is empty until the turn ends. No second drawing is needed, and the break is part of the character's step.
- „Ucisk” has its own movement of the hands, which plays also with no picture of the thing. Until task 8 brings the pictures and „Załóż”, the hand is empty in „Ucisk”, and through an „Załóż” the character stands, as with no action, and not in readiness. „Załóż” takes the movement of task 8 with empty hands.



## Since the merge of `main` (the gathering task): where your section no longer fits the code

- **Slice 6:** its condition "if the merge already brought things there" did not come true: `THINGS` moves with no row of the gathering task. The section "A thing in a hand" of the skill is at lines 245-262, not 228-246.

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

