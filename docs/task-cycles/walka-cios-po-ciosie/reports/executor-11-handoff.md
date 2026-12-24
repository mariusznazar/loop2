# Handoff - executor of slice 11

The user who requested this cycle delegated intermediate choices to the orchestrator. Do not ask the human and do not seek approval.

- Worktree (work from its root): `the worktree`, branch `task/walka-cios-po-ciosie`.
- Your method: `.the-way/task-cycle/change/SKILL.md`, the variant "a slice, or the retry of a slice". Commit by path, message in English. Boundary: your slice; no review, no next slice.
- Report path: `docs/task-cycles/walka-cios-po-ciosie/reports/executor-11-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as a file, with the sections "Unread material" and "Searches not found or unclear" and each check with its command and exit code.
- Your directory for working copies: `.runs/executor-11/`.
- `cycle.md` and the other files of the record directory are not yours to read, save what this handoff names.
- The frozen task is `docs/task-cycles/walka-cios-po-ciosie/task.md` and the reviewed spec `spec.md` beside it; your section names the passages, copied below. The ranges of code in your section were taken before later commits: find the place by its heading or identifier where a range has moved.
- Memory of this computer is nearly full. Before any test or build at least 5 GB must be free; tests at most 2 processes at once (`--test-concurrency=2`). `npm run build` and `npm run typecheck` run in the background outside the shared queue, when at least 5 GB is free; this holds over the words of your section that send them through the queue. `tests/quality`, `npm ci`, stryker and larger batches of tests go through the queue: `python the shared queue script of the main checkout -- <command>`, which runs three commands at once in the order they arrived. Never the full gate `npm test` without a file. A browser: one at a time, headless, only with at least 6 GB free. Other worktrees are read-only.
- A wait for the queue is not the run of the check: the run starts when the queue prints `heavy: start`, and the limit of 30 minutes counts from there.
- Where you write into `src/browser/sim/`, run `python the shared queue script of the main checkout -- npm test -- tests/invariants/test_simulation_isolation.py` too: a name of a host global there, even as a type parameter, fails it.
- This slice alters what a user sees: walk through it in the running product as `.the-way/task-cycle/change/walkthrough.md` gives. The limits below hold back the full gate only, never the walk; a walk left out for lack of memory is reported as left out.

## Your section of the plan, word for word

### Slice 11 — the drawings page and the loading know the fight's drawings

- **Goal:** The drawings page shows a row for each movement of each animal, each weapon in both drawings, each spell's two pictures and each sign, beside the rows of the character's movements it lists by itself (D-600, To do 10). The same function that lists what the page shows lists what the scene loads, so the new sheets of the animals, the pictures of the spells and the signs (from `src/browser/sim/data/creature-movements.ts` and `src/browser/sim/data/fight-effects.ts`) join the pictures the scene waits for (D-552). The page names no creature, spell or thing in its code, and a gap is labelled as today. A cell of an animal's movement moves by its description and stands on its still image under reduced motion. The page stays in Polish. The slice walks its change through the page itself. The places of a spell and a sign on a creature (fight-effects.ts, slice 9) are shares of its standing box, which no data hold: add it to the data of each creature (measured from its first idle frame, right and bottom edges not included: wolf x 1-63, y 0-32; bear x 2-62, y 11-60; fox x 7-63, y 17-48), with a test that each creature has it.
- **Change:** `src/browser/drawings/drawings-list.ts` · `src/browser/drawings/movement-rows.ts` · `src/browser/drawings/drawing-unit.ts` · `src/browser/drawings/motion.ts` · `src/browser/view/scene-pictures.ts` · `tests/view/drawings-list.test.mjs` · `tests/view/drawings-motion.test.mjs` · `tests/view/scene-pictures.test.mjs` · `src/browser/sim/data/creature-movements.ts` · `tests/view/creature-movements.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `docs/task-cycles/walka-cios-po-ciosie/task.md:74-74` To do 10 · `guidelines/styleguide-browser-view.md:844-886` The drawings page · `foundations/decisions.md:14321-14336` D-552 · `foundations/decisions.md:6126-6143` D-600 · `.claude/skills/loop2-play/SKILL.md:750-767` End the check · and, made by earlier slices of this change, each whole: src/browser/sim/data/creature-movements.ts, src/browser/sim/data/fight-effects.ts, src/browser/sim/data/held-things.ts, src/browser/sim/data/movements-fight.ts
- **Model:** same — the orchestrator of this cycle works on Sonnet, so a class below it would be Haiku, too weak for these slices and their reading
- **Risk:** none
- **Checks:** first failing cases in `tests/view/drawings-list.test.mjs`: an invented movement of an invented animal, an invented spell and an invented weapon in the data are rows, and every picture the scene loads is on the list; `python the shared queue script of the main checkout -- npm run typecheck`; `python the shared queue script of the main checkout -- npm run build`; `node --test --test-concurrency=2 tests/view/drawings-list.test.mjs tests/view/drawings-motion.test.mjs tests/view/drawings-page.test.mjs tests/view/drawings-unit.test.mjs tests/view/scene-pictures.test.mjs tests/view/scene-picture.test.mjs tests/view/scene-host.test.mjs`; `python the shared queue script of the main checkout -- npm test -- tests/invariants/test_application_build_drawings.py`; `python the shared queue script of the main checkout -- npm test -- tests/quality/test_function_and_file_size.py`; `python -B .the-way/elements/common/foundation_check.py`; `npm run drawings` in one headless browser: each new row looked at in both sizes, screenshots kept for the request. **Limits, for every command here:** before any test or build at least 5 GB of memory is free; tests run at most 2 processes at once; `tests/quality`, typecheck, build and `npm ci` always run in the background through the shared queue `python the shared queue script of the main checkout -- <command>`; the full gate, `npm test` with no file, is not run, since CI on the request is the gate; a browser runs one at a time, headless, only with at least 6 GB free, and a check left out for memory is reported as left out.
- **Depends on:** Slice 9 · Slice 10

## Current ranges of the foundation entries (these hold over the plan's)

- D-552: `foundations/decisions.md:14304-14320`
- D-600: `foundations/decisions.md:6142-6160`

## Passages of the task and the spec, word for word

### task.md:74-74

10. Strona przeglądu rysunków pokazuje każdy nowy ruch postaci i zwierząt oraz każdą broń (D-600).


## Since the merge of `main` (the gathering task): where your section no longer fits the code

- **Slice 11:** `movement-rows.ts` is smaller, with `presentCell` and `movementRows` without the trial. `scripts/drawings.mjs` refuses any picture the data name outside `/sprites/`.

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

