# Handoff - executor of slice 5

The user who requested this cycle delegated intermediate choices to the orchestrator. Do not ask the human and do not seek approval.

- Worktree (work from its root): `the worktree`, branch `task/walka-cios-po-ciosie`.
- Your method: `.the-way/task-cycle/change/SKILL.md`, the variant "a slice, or the retry of a slice". Commit by path, message in English. Boundary: your slice; no review, no next slice.
- Report path: `docs/task-cycles/walka-cios-po-ciosie/reports/executor-5-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as a file, with the sections "Unread material" and "Searches not found or unclear" and each check with its command and exit code.
- Your directory for working copies: `.runs/executor-5/`.
- `cycle.md` and the other files of the record directory are not yours to read, save what this handoff names.
- The frozen task is `docs/task-cycles/walka-cios-po-ciosie/task.md` and the reviewed spec `spec.md` beside it; your section names the passages, copied below. The ranges of code in your section were taken before later commits: find the place by its heading or identifier where a range has moved.
- Memory of this computer is nearly full. Before any test or build at least 5 GB must be free; tests at most 2 processes at once (`--test-concurrency=2`). `npm run build` and `npm run typecheck` run in the background outside the shared queue, when at least 5 GB is free; this holds over the words of your section that send them through the queue. `tests/quality`, `npm ci`, stryker and larger batches of tests go through the queue: `python the shared queue script of the main checkout -- <command>`, which runs three commands at once in the order they arrived. Never the full gate `npm test` without a file. A browser: one at a time, headless, only with at least 6 GB free. Other worktrees are read-only.
- A wait for the queue is not the run of the check: the run starts when the queue prints `heavy: start`, and the limit of 30 minutes counts from there.
- Where you write into `src/browser/sim/`, run `python the shared queue script of the main checkout -- npm test -- tests/invariants/test_simulation_isolation.py` too: a name of a host global there, even as a type parameter, fails it.

## Your section of the plan, word for word

### Slice 5 — the bear's and the fox's missing poses

- **Goal:** The bear and the fox each have a new sheet, `assets/sprites/bear-poses.png` and `assets/sprites/fox-poses.png`, as the wolf has `assets/sprites/wolf-poses.png`: the threat (head down, teeth bared, swaying), a bite held off told from a bite that takes health, a dodge, a hurt, a lost turn and a loss of balance. Each is drawn from that animal's own drawing, which does not change (D-415), in frames of 64 × 64 px whose feet stand as in its other sheets, 4 rows above the bottom for the bear and 16 for the fox. Both sheets are described in `src/browser/sim/data/creature-movements.ts` beside the wolf's, not in `SCENE_CREATURES`, and the rows of both animals name their frames; no row of a pose above is a stand-in from the old sheets any more. The dodge of the two is drawn though neither dodges in the data today. The files hold pixels alone, pass the three checks of the skill, and are named in point 2 of `README.md` and in `PACK_OF_SPRITE` of `tests/view/icons.test.mjs` as the game's own drawings. The game does not show them yet; Slice 24 takes the walk for To do 4, and the images go into the report for the request.
- **Change:** `assets/sprites/bear-poses.png` · `assets/sprites/fox-poses.png` · `src/browser/sim/data/creature-movements.ts` · `README.md` · `tests/view/icons.test.mjs` · `tests/view/creature-movements.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-content-data.md` · `.claude/skills/loop2-scene-art/SKILL.md:1-195` The order of steps, The three checks · `docs/task-cycles/walka-cios-po-ciosie/task.md:48-53` To do 4 · `docs/task-cycles/walka-cios-po-ciosie/spec.md:44-58` choice 1 · `guidelines/styleguide-browser-view.md:1616-1692` The style of the mage and of the wolf · `src/browser/sim/data/scene.ts:130-200` SCENE_CREATURES and SCENE_FIGHT · `foundations/decisions.md:14266-14285` D-415 · `foundations/invariants.md:1237-1246` sprite-file-content · `foundations/invariants.md:1337-1346` sprite-credits · `foundations/invariants.md:1247-1256` loop2-container-sprites · `assets/sprites/bear-idle.png` · `assets/sprites/fox-idle.png` · and, made by earlier slices of this change, each whole: src/browser/sim/data/creature-movements.ts
- **Model:** strongest — each pose has to be designed out of a chosen drawing so that it is told from the others at one pixel to a pixel
- **Risk:** trust boundary — `assets/sprites/`
- **Checks:** first the case of the wolf that any two rows show different images, now over every creature of the data, seen failing; `python the shared queue script of the main checkout -- npm run typecheck`; `python the shared queue script of the main checkout -- npm run build`; `node --test --test-concurrency=2 tests/view/creature-movements.test.mjs tests/view/icons.test.mjs`; `python the shared queue script of the main checkout -- npm test -- tests/invariants/test_sprite_file_content.py`; `python the shared queue script of the main checkout -- npm test -- tests/quality/test_function_and_file_size.py`; `python -B .the-way/elements/common/foundation_check.py`; the three checks of the skill, their numbers and pictures kept for the request. **Limits, for every command here:** before any test or build at least 5 GB of memory is free; tests run at most 2 processes at once; `tests/quality`, typecheck, build and `npm ci` always run in the background through the shared queue `python the shared queue script of the main checkout -- <command>`; the full gate, `npm test` with no file, is not run, since CI on the request is the gate; a browser runs one at a time, headless, only with at least 6 GB free, and a check left out for memory is reported as left out.
- **Depends on:** Slice 4

## Current ranges of the foundation entries (these hold over the plan's)

- D-415: `foundations/decisions.md:14249-14269`
- sprite-file-content: `foundations/invariants.md:1247-1256`
- sprite-credits: `foundations/invariants.md:1347-1356`
- loop2-container-sprites: `foundations/invariants.md:1257-1266`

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

## From the review of the wolf's poses

The review of slice 4 found one Minor: the first half of the wolf's loss of balance looks close to its held-off bite. Make the two clearly different for the bear and the fox from the first frame. The pictures for the request show the movements in motion (D-415): keep recordings or frame strips for it.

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

