# Handoff - executor of slice 26

The user who requested this cycle delegated intermediate choices to the orchestrator. Do not ask the human and do not seek approval.

- Worktree (work from its root): `the worktree`, branch `task/walka-cios-po-ciosie`.
- Your method: `.the-way/task-cycle/change/SKILL.md`, the variant "a slice, or the retry of a slice". Commit by path, message in English. Boundary: your slice; no review, no next slice.
- Report path: `docs/task-cycles/walka-cios-po-ciosie/reports/executor-26-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as a file, with the sections "Unread material" and "Searches not found or unclear" and each check with its command and exit code.
- Your directory for working copies: `.runs/executor-26/`.
- `cycle.md` and the other files of the record directory are not yours to read, save what this handoff names.
- The frozen task is `docs/task-cycles/walka-cios-po-ciosie/task.md` and the reviewed spec `spec.md` beside it; your section names the passages, copied below. The ranges of code in your section were taken before later commits: find the place by its heading or identifier where a range has moved.
- Memory of this computer is nearly full. Before any test or build at least 5 GB must be free; tests at most 2 processes at once (`--test-concurrency=2`). `npm run build` and `npm run typecheck` run in the background outside the shared queue, when at least 5 GB is free; this holds over the words of your section that send them through the queue. `tests/quality`, `npm ci`, stryker and larger batches of tests go through the queue: `python the shared queue script of the main checkout -- <command>`, which runs three commands at once in the order they arrived. Never the full gate `npm test` without a file. A browser: one at a time, headless, only with at least 6 GB free. Other worktrees are read-only.
- A wait for the queue is not the run of the check: the run starts when the queue prints `heavy: start`, and the limit of 30 minutes counts from there.
- Where you write into `src/browser/sim/`, run `python the shared queue script of the main checkout -- npm test -- tests/invariants/test_simulation_isolation.py` too: a name of a host global there, even as a type parameter, fails it.

## Your section of the plan, word for word

### Slice 26 — the scuffle leaves the data and the fight's drawing

- **Goal:** `scuffling`, `cloud` and `scuffleCloud` go from `src/browser/view/scene-fight.ts` and `src/browser/view/scene-picture.ts`, and `cloudUp` from `SCENE_FIGHT` in `src/browser/sim/data/scene.ts`. The dust of the drawings page stood 3 px above the ground line by that number; it keeps that place by a number of its own. The comments on the dust in `src/browser/sim/data/scene.ts` and `src/browser/view/credits.ts` speak of the failed gathering alone; the file and the credit of the pack Smoke & Fire stay. Nothing seen changes. Since the second merge of `main`: nothing of its *Goal* is done. Line numbers in `src/browser/sim/data/scene.ts` moved. Also what slice 25 left that still names the scuffle (`reports/executor-25-report.md`, the list of other places): the credit „Kurz i obłok walki” a player reads in `src/browser/view/credits.ts` with its comment and the lines of `tests/view/icons.test.mjs` (the dust is all that is left), line 32 of `README.md`, lines 1865 and 1874 of `guidelines/styleguide-browser-view.md`, the name of the dust's place in `src/browser/drawings/drawings-list.ts` and the comment in `scene-picture.ts`.
- **Change:** `src/browser/view/scene-fight.ts` · `src/browser/view/scene-picture.ts` · `src/browser/sim/data/scene.ts` · `src/browser/drawings/drawings-list.ts` · `src/browser/view/credits.ts` · `tests/view/scene-picture.test.mjs` · `src/browser/view/credits.ts` · `tests/view/icons.test.mjs` · `README.md` · `guidelines/styleguide-browser-view.md` · `src/browser/drawings/drawings-list.ts` · `src/browser/view/scene-picture.ts` · `tests/view/scene-picture.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `docs/task-cycles/walka-cios-po-ciosie/task.md:58-58` To do 6 · `tests/view/scene-picture.test.mjs:1-145` the setting up · `tests/view/scene-picture.test.mjs:1664-1935` the tests of the creature
- **Model:** same — the orchestrator of this cycle works on Sonnet, so a class below it would be Haiku, too weak for these slices and their reading
- **Risk:** none
- **Checks:** first `git ls-files -z -- src tests | xargs -0 rg -n "scuffl|cloudUp"` lists what is left; at the end it prints nothing; `python the shared queue script of the main checkout -- npm run typecheck`; `python the shared queue script of the main checkout -- npm run build`; `node --test --test-concurrency=2 tests/view/scene-picture.test.mjs tests/view/drawings-list.test.mjs tests/view/icon-credits.test.mjs tests/view/scene-timeline-fight.test.mjs tests/view/scene-fight-end.test.mjs tests/view/scene-fight-places.test.mjs tests/view/scene-host.test.mjs`; `python the shared queue script of the main checkout -- npm test -- tests/quality/test_function_and_file_size.py`; `python -B .the-way/elements/common/foundation_check.py`. **Limits, for every command here:** before any test or build at least 5 GB of memory is free; tests run at most 2 processes at once; `tests/quality`, typecheck, build and `npm ci` always run in the background through the shared queue `python the shared queue script of the main checkout -- <command>`; the full gate, `npm test` with no file, is not run, since CI on the request is the gate; a browser runs one at a time, headless, only with at least 6 GB free, and a check left out for memory is reported as left out.
- **Depends on:** Slice 25 · Slice 11

## Passages of the task and the spec, word for word

### task.md:58-58

6. Obłok szamotaniny i pętla szarpaniny znikają z gry. Kurz po nieudanym zbieraniu zostaje, a z nim plik `dust.png`, z którego był też obłok, i paczka Smoke & Fire; usuwa je dopiero zadanie 15. Znika też ruch próbny ze strony przeglądu rysunków, jeśli nie usunęło go wcześniej zadanie 7 albo 8.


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

