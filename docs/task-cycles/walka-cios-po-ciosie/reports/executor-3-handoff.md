# Handoff - executor of slice 3

The user who requested this cycle delegated intermediate choices to the orchestrator. Do not ask the human and do not seek approval.

- Worktree (work from its root): `the worktree`, branch `task/walka-cios-po-ciosie`.
- Your method: `.the-way/task-cycle/change/SKILL.md`, the variant "a slice, or the retry of a slice". Commit by path, message in English. Boundary: your slice; no review, no next slice.
- Report path: `docs/task-cycles/walka-cios-po-ciosie/reports/executor-3-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as a file, with the sections "Unread material" and "Searches not found or unclear" and each check with its command and exit code.
- Your directory for working copies: `.runs/executor-3/`.
- `cycle.md` and the other files of the record directory are not yours to read, save what this handoff names.
- The frozen task is `docs/task-cycles/walka-cios-po-ciosie/task.md` and the reviewed spec `spec.md` beside it; your section names the passages, copied below. The ranges of code in your section were taken before later commits: find the place by its heading or identifier where a range has moved.
- Memory of this computer is nearly full. Before any test or build at least 5 GB must be free; tests at most 2 processes at once (`--test-concurrency=2`). `npm run build` and `npm run typecheck` run in the background outside the shared queue, when at least 5 GB is free; this holds over the words of your section that send them through the queue. `tests/quality`, `npm ci`, stryker and larger batches of tests go through the queue: `python the shared queue script of the main checkout -- <command>`, which runs three commands at once in the order they arrived. Never the full gate `npm test` without a file. A browser: one at a time, headless, only with at least 6 GB free. Other worktrees are read-only.
- A wait for the queue is not the run of the check: the run starts when the queue prints `heavy: start`, and the limit of 30 minutes counts from there.

## Your section of the plan, word for word

### Slice 3 — an animal has a table of its movements

- **Goal:** The data hold a table typed by creature and by thing done in a fight (Foundation entries, row 5), in the new file `src/browser/sim/data/creature-movements.ts`. Its eleven things are: a bite that takes health, a bite held off, a dodge, a hurt, a lost turn, a threat, a loss of balance, a fall, running in, running off and being blown off. A row is a list of images with beats, a beat length, whether it repeats and the still image for reduced motion; an image names one frame of one picture of that animal's own and a shift in whole pixels. The frame a character's described movement has already (D-710) is shared by both kinds: `movementLength` and the function that picks an image by time read only what is shared. A creature or a row left out does not compile, and a test reads the table too. All rows are filled now from the four sheets each animal has, idle, run, bite and death; Slice 4 and Slice 5 give the rows that lack a pose one from a new sheet. Starting lengths: about 400 ms for an action, about 350 ms for a fall. `CREATURE_FIGURES` in `src/browser/sim/data/figures.ts` goes with its tests in `tests/view/scene-figure.test.mjs`, since nothing but them reads it. The new data file gets its line in the table of `guidelines/coding-content-data.md`. The game does not show the rows yet; Slice 24 shows them and takes the walk for To do 4.
- **Change:** `src/browser/sim/data/creature-movements.ts` · `src/browser/sim/data/movements.ts` · `src/browser/sim/data/figures.ts` · `src/browser/view/scene-movement.ts` · `tests/view/scene-figure.test.mjs` · `tests/view/creature-movements.test.mjs` · `guidelines/coding-content-data.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/coding-content-data.md` · `guidelines/coding-simulation-module.md` · `docs/task-cycles/walka-cios-po-ciosie/task.md:48-53` To do 4 · `docs/task-cycles/walka-cios-po-ciosie/spec.md:44-58` choice 1 · `src/browser/sim/data/scene.ts:130-200` SCENE_CREATURES and SCENE_FIGHT · `foundations/decisions.md:299-328` D-18 · `foundations/decisions.md:14434-14451` D-710 · `foundations/decisions.md:14453-14470` D-711 · Foundation entries, row 5
- **Model:** same — the orchestrator of this cycle works on Sonnet, so a class below it would be Haiku, too weak for these slices and their reading
- **Risk:** none
- **Checks:** first the failing `tests/view/creature-movements.test.mjs`: each creature of the data has each of the eleven rows, every frame a row names exists in its sheet, and the image and the length at a time follow the shared rule; `python the shared queue script of the main checkout -- npm run typecheck`; `python the shared queue script of the main checkout -- npm run build`; `node --test --test-concurrency=2 tests/view/creature-movements.test.mjs tests/view/scene-figure.test.mjs tests/view/scene-movement.test.mjs tests/view/scene-described-movement.test.mjs`; `python the shared queue script of the main checkout -- npm test -- tests/quality/test_function_and_file_size.py`; `python -B .the-way/elements/common/foundation_check.py`. **Limits, for every command here:** before any test or build at least 5 GB of memory is free; tests run at most 2 processes at once; `tests/quality`, typecheck, build and `npm ci` always run in the background through the shared queue `python the shared queue script of the main checkout -- <command>`; the full gate, `npm test` with no file, is not run, since CI on the request is the gate; a browser runs one at a time, headless, only with at least 6 GB free, and a check left out for memory is reported as left out.
- **Depends on:** Slice 1 · Foundation entries, row 5

## Current ranges of the foundation entries (these hold over the plan's)

- D-18: `foundations/decisions.md:299-329`
- D-710: `foundations/decisions.md:14417-14435`
- D-711: `foundations/decisions.md:14436-14454`

## Entries written for the plan's Foundation entries rows

- Foundation entries, row 5: D-834 (new) in `foundations/decisions.md`, read whole by its heading

## Passages of the task and the spec, word for word

### task.md:48-53

4. Każde zwierzę, które cykl zastanie w grze, ma ruch dla każdej rzeczy, którą robi w walce albo która je w niej spotyka: ugryzienie, unik, oberwanie, stracona tura, groźba, upadek, odejście.
   - Ugryzienie, które nie zabiera zdrowia, wygląda inaczej niż to, które zabiera.
   - Brakującą pozę dorysowuje wykonawca z rysunku tego samego zwierzęcia. Wybranych przez Mariusza rysunków zwierząt i postaci nie zmienia; prośba o scalenie pokazuje nowe ruchy w ruchu (D-415).
   - Pokonane zwierzę pada tam, gdzie stało, w ostatniej turze, i znika razem z końcem walki. Tylko gdy w tej samej minucie wypada odkrycie albo rozwiązanie mapy, leży na ostatnim obrazie tej chwili, także gdy na sam upadek zabrakło czasu, i znika, gdy chwila się kończy. Upadek kończy się przed efektem tej chwili.
   - Odejście zwierzęcia, także odpędzonego czarem, zostaje efektem po walce, 300 ms przy każdym tempie. Gdy w tej minucie wypada odkrycie albo rozwiązanie mapy, zwierzęcia od razu nie ma.
   - Śmierć postaci w walce wygląda jak dotąd: ostatnia tura pokazuje cios, a postać upada w chwili śmierci (D-322).

### spec.md:44-58

### 1. An animal has its own description, with the timing it shares with the character's

For each creature the data hold one row for each thing it does or meets in a fight: a bite that takes health, a bite held off, a dodge, a hurt, a lost turn, a threat, a loss of balance (the turn of „Podmuch”), a fall, running in, running off, being blown off. A row is a movement: a list of images with beats, a beat length, whether it repeats, and the still image for reduced motion. That frame is the one the character's movements already have (D-710). Only the content of an image differs: here it names one frame of one of that animal's own sheets and a shift in whole pixels, not parts.

- The table is typed by creature and by thing done, so a creature or a row left out does not compile, and a test reads it too. An animal that dodges in no data today still has the row.
- Poses missing from the four present sheets stand on one new sheet for each animal, drawn from its own drawing.
- The function that picks an image by time, and the length of a movement, read only the shared frame, so both kinds use them.
- `CREATURE_FIGURES` goes, with its test: nothing but the test reads it, only the wolf is in it, and the description above does its work.

Rejected:

- *The character's description with a frame put in place of the parts, for one type of both.* Every reader of parts, held things and turns would have to ask which kind it holds, and an animal could be given an arm or a turn that means nothing.
- *The wolf's way for all: cut each animal into parts.* The three drawings are one shape of fur each; cutting them opens gaps, and D-415 forbids repainting them.

If wrong: the rows are rewritten once, about eleven for each of three animals; no code outside the picture of a creature reads them.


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

