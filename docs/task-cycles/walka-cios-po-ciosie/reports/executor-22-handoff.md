# Handoff - executor of slice 22

The user who requested this cycle delegated intermediate choices to the orchestrator. Do not ask the human and do not seek approval.

- Worktree (work from its root): `the worktree`, branch `task/walka-cios-po-ciosie`.
- Your method: `.the-way/task-cycle/change/SKILL.md`, the variant "a slice, or the retry of a slice". Commit by path, message in English. Boundary: your slice; no review, no next slice.
- Report path: `docs/task-cycles/walka-cios-po-ciosie/reports/executor-22-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as a file, with the sections "Unread material" and "Searches not found or unclear" and each check with its command and exit code.
- Your directory for working copies: `.runs/executor-22/`.
- `cycle.md` and the other files of the record directory are not yours to read, save what this handoff names.
- The frozen task is `docs/task-cycles/walka-cios-po-ciosie/task.md` and the reviewed spec `spec.md` beside it; your section names the passages, copied below. The ranges of code in your section were taken before later commits: find the place by its heading or identifier where a range has moved.
- Memory of this computer is nearly full. Before any test or build at least 5 GB must be free; tests at most 2 processes at once (`--test-concurrency=2`). `npm run build` and `npm run typecheck` run in the background outside the shared queue, when at least 5 GB is free; this holds over the words of your section that send them through the queue. `tests/quality`, `npm ci`, stryker and larger batches of tests go through the queue: `python the shared queue script of the main checkout -- <command>`, which runs three commands at once in the order they arrived. Never the full gate `npm test` without a file. A browser: one at a time, headless, only with at least 6 GB free. Other worktrees are read-only.
- A wait for the queue is not the run of the check: the run starts when the queue prints `heavy: start`, and the limit of 30 minutes counts from there.
- Where you write into `src/browser/sim/`, run `python the shared queue script of the main checkout -- npm test -- tests/invariants/test_simulation_isolation.py` too: a name of a host global there, even as a type parameter, fails it.

## Your section of the plan, word for word

### Slice 22 — the end of a fight

- **Goal:** With a plan in the memory, a fight ends as D-316 now says (Foundation entries, row 8). The fall is in the last turn, so the effect of a fallen creature after the fight plays no more. A departure stays an effect of 300 ms at every pace in two forms: running off, and blown off where „Podmuch” ended the fight (the outcome `characterFled`), which looks different. At a stop at a discovery or a completion in the fight's own last minute a defeated creature lies on the last image of its fall from the first instant, also after a load and also where the fall had no time; it is gone when the moment ends, and a creature that departed is absent there. The creature lies at the kept place of the fight and the character stands where it fought, its next walk held at the start; with no kept place it lies beside the character as drawn. An archetype met in the same minute stands as beside a creature that attacks, so no figure lies under another. After the character's death, or a completion before the turns, the creature stands still beside it, and the death plays as today. The lasting signs are gone with the fight. Without a plan all is as today. No reading gives a plan yet; Slice 24 does and takes the walk for To do 4. A creature that departs runs, or is blown, off to the edge it came from, the left one where it stands on the left (record Q-10); the words of D-316 on departing say so. `scene-timeline.ts` is at the limit of 800 lines a file may have; where the part moved out by slice 21 leaves no room, move more out the same way. `scene-memory.ts` has 742 of the 800 lines a file may have: where this slice needs more, move the functions from `combatUnderWay` to `fightPartsAfter`, which change on their own, into a new file with its line in the table of `guidelines/coding-browser-module.md`.
- **Change:** `src/browser/view/scene-fight.ts` · `src/browser/view/scene-timeline.ts` · `src/browser/view/scene-memory.ts` · `src/browser/view/scene-archetype.ts` · `tests/view/scene-fight-end.test.mjs` · `foundations/decisions.md` · a new file of `src/browser/view/` for the part moved out of `scene-timeline.ts` · `guidelines/coding-browser-module.md` · a new file of `src/browser/view/` for the part moved out of `scene-memory.ts`, where one is needed · `guidelines/coding-browser-module.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `docs/task-cycles/walka-cios-po-ciosie/task.md:48-53` To do 4 · `docs/task-cycles/walka-cios-po-ciosie/spec.md:193-199` choice 10 · `src/browser/view/scene-moments.ts` · `tests/view/scene-timeline-fixture.mjs` · `foundations/decisions.md:13778-13867` D-316 · `foundations/decisions.md:14101-14172` D-322 · and, made by earlier slices of this change, each whole: src/browser/view/scene-fight-frame.ts, tests/view/scene-timeline-fight.test.mjs
- **Model:** same — the orchestrator of this cycle works on Sonnet, so a class below it would be Haiku, too weak for these slices and their reading
- **Risk:** none
- **Checks:** first the failing `tests/view/scene-fight-end.test.mjs`: a defeat, a departure and a creature blown off, each with no moment, at a discovery and at a completion; the same after a load; the next action leading elsewhere; a meeting of an archetype in that minute; the character's death; `python the shared queue script of the main checkout -- npm run typecheck`; `python the shared queue script of the main checkout -- npm run build`; `node --test --test-concurrency=2 tests/view/scene-fight-end.test.mjs tests/view/scene-timeline-effects.test.mjs tests/view/scene-timeline-moments.test.mjs tests/view/scene-archetype.test.mjs tests/view/scene-memory.test.mjs tests/view/scene-memory-fight.test.mjs tests/view/scene-picture.test.mjs`; `python the shared queue script of the main checkout -- npm test -- tests/quality/test_function_and_file_size.py`; `python -B .the-way/elements/common/foundation_check.py`. **Limits, for every command here:** before any test or build at least 5 GB of memory is free; tests run at most 2 processes at once; `tests/quality`, typecheck, build and `npm ci` always run in the background through the shared queue `python the shared queue script of the main checkout -- <command>`; the full gate, `npm test` with no file, is not run, since CI on the request is the gate; a browser runs one at a time, headless, only with at least 6 GB free, and a check left out for memory is reported as left out.
- **Depends on:** Slice 21 · Foundation entries, row 8

## Current ranges of the foundation entries (these hold over the plan's)

- D-316: `foundations/decisions.md:13792-13856`
- D-322: `foundations/decisions.md:14085-14156`

## Entries written for the plan's Foundation entries rows

- Foundation entries, row 8: D-316 in `foundations/decisions.md`, read whole by its heading

## Passages of the task and the spec, word for word

### task.md:48-53

4. Każde zwierzę, które cykl zastanie w grze, ma ruch dla każdej rzeczy, którą robi w walce albo która je w niej spotyka: ugryzienie, unik, oberwanie, stracona tura, groźba, upadek, odejście.
   - Ugryzienie, które nie zabiera zdrowia, wygląda inaczej niż to, które zabiera.
   - Brakującą pozę dorysowuje wykonawca z rysunku tego samego zwierzęcia. Wybranych przez Mariusza rysunków zwierząt i postaci nie zmienia; prośba o scalenie pokazuje nowe ruchy w ruchu (D-415).
   - Pokonane zwierzę pada tam, gdzie stało, w ostatniej turze, i znika razem z końcem walki. Tylko gdy w tej samej minucie wypada odkrycie albo rozwiązanie mapy, leży na ostatnim obrazie tej chwili, także gdy na sam upadek zabrakło czasu, i znika, gdy chwila się kończy. Upadek kończy się przed efektem tej chwili.
   - Odejście zwierzęcia, także odpędzonego czarem, zostaje efektem po walce, 300 ms przy każdym tempie. Gdy w tej minucie wypada odkrycie albo rozwiązanie mapy, zwierzęcia od razu nie ma.
   - Śmierć postaci w walce wygląda jak dotąd: ostatnia tura pokazuje cios, a postać upada w chwili śmierci (D-322).

### spec.md:193-199

### 10. The end of a fight

- The fall is in the last turn, so the effect of a fallen creature after the fight goes. The effect of a departure stays, 300 ms at every pace, and has two forms: running off, and blown off where the fight ended by „Podmuch” (the outcome `characterFled`).
- At a stop at a discovery or a completion in the fight's own last minute, a defeated creature lies in its place on the last image of its fall, from the first instant of the moment, also after a load. That it lies is read from the last fight in the state: beaten, and in the minute that is standing. A creature that departed is absent there.
- **Where it lies.** The scene's memory keeps the place of the fight, where the character and the creature stood in it, from the first reading of the fight until the fight, or the moment that ends it, is over. The creature lies at that place, and not beside the place a next action leads the character to; the character stands where it fought, its next walk held at the start. After a load, or a return to the screen, the memory has no such place; the creature then lies beside the character as it is drawn, on the side and with the gap of choice 6. An archetype met in the same minute stands as beside a creature that attacks (D-316), so no figure lies under another. The camera's middle in the fight and in the return is taken from the same kept place.
- After the death of the character, or a completion before the turns, the creature stands still beside the character as today. The death itself plays as today.
- The cloud and the loop of the scuffle go, with their number in the data. The dust of a failed gathering keeps its file and its place.


## Since the merge of `main` (the gathering task): where your section no longer fits the code

- **Slice 22:** a character whose „Obchód” goes on after the fight walks back to the first place and begins a new round. "Its next walk held at the start" has to hold with `round` set as well.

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

