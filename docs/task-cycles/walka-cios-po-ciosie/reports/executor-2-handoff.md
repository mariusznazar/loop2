# Handoff - executor of slice 2

The user who requested this cycle delegated intermediate choices to the orchestrator. Do not ask the human and do not seek approval.

- Worktree (work from its root): `the worktree`, branch `task/walka-cios-po-ciosie`.
- Your method: `.the-way/task-cycle/change/SKILL.md`, the variant "a slice, or the retry of a slice". Commit by path, message in English. Boundary: your slice; no review, no next slice.
- Report path: `docs/task-cycles/walka-cios-po-ciosie/reports/executor-2-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as a file, with the sections "Unread material" and "Searches not found or unclear" and each check with its command and exit code.
- Your directory for working copies: `.runs/executor-2/`.
- `cycle.md` and the other files of the record directory are not yours to read, save what this handoff names.
- The frozen task is `docs/task-cycles/walka-cios-po-ciosie/task.md` and the reviewed spec `spec.md` beside it; your section names the passages, copied below. The ranges of code in your section were taken before later commits: find the place by its heading or identifier where a range has moved.
- Memory of this computer is nearly full. Before any test or build at least 5 GB must be free; tests at most 2 processes at once (`--test-concurrency=2`); `tests/quality`, typecheck, build and `npm ci` always in the background through the shared queue `python the shared queue script of the main checkout -- <command>`; never the full gate `npm test` without a file. A browser: one at a time, headless, only with at least 6 GB free. Other worktrees are read-only.
- The shared queue serves many sessions and a wait of half an hour or more is normal. Start a queued command in the background as early as your code allows and work on meanwhile. The wait for the queue is not the run of the check: the run starts when the queue prints `heavy: start`, and the limit of 30 minutes for a run counts from there. Do not stop a command that only waits.

## Your section of the plan, word for word

### Slice 2 — the count of the turns is bounded and remembered

- **Goal:** `encounterTurns` in `src/browser/sim/run-readouts.ts` answers with a kind of its own, *not yet*, where the end of the fight is farther away than a fight lasts (`BALANCE.combatMinutes`), and passes no minute then; any other answer passes at most that many minutes. The answer is remembered for the state object it was asked for, as the forecast of the next action in the same file is. A saved game changed by hand, whose fight ends at a very far minute, loads as it does today and hangs nothing; `src/browser/sim/saved-game.ts`, the rules of a fight, the draw and the form of the save do not change. No reader of the scene calls the function yet; Slice 24 makes the scene ask for it at each reading.
- **Change:** `src/browser/sim/run-readouts.ts` · `tests/sim/encounter-turns.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` · `foundations/part_map.md:38-55` simulation · `docs/task-cycles/walka-cios-po-ciosie/task.md:26-29` To do 1 · `docs/task-cycles/walka-cios-po-ciosie/spec.md:181-191` choice 9 · `src/browser/sim/types.ts:200-320` the types of a fight · `foundations/decisions.md:7755-7780` D-141 · `foundations/decisions.md:7978-8001` D-146 · `foundations/decisions.md:4478-4497` D-386 · `foundations/decisions.md:444-459` D-532 · `foundations/invariants.md:214-225` simulation-isolation · `foundations/invariants.md:226-235` simulation-inputs · `foundations/invariants.md:1417-1426` saved-game-reader
- **Model:** same — the orchestrator of this cycle works on Sonnet, so a class below it would be Haiku, too weak for these slices and their reading
- **Risk:** trust boundary — the saved game: the minute the fight ends at comes from a document read from outside
- **Checks:** first a failing case in `tests/sim/encounter-turns.test.mjs`: a loaded state whose fight ends at a very far minute gets the answer *not yet* and no minute passes; then the case that the same state object is counted once; `python the shared queue script of the main checkout -- npm run typecheck`; `python the shared queue script of the main checkout -- npm run build`; `node --test --test-concurrency=2 tests/sim/encounter-turns.test.mjs tests/sim/encounters.test.mjs tests/sim/saved-game.test.mjs`; `python the shared queue script of the main checkout -- npm test -- tests/invariants/test_simulation_isolation.py`; `python the shared queue script of the main checkout -- npm test -- tests/quality/test_function_and_file_size.py`; `python -B .the-way/elements/common/foundation_check.py`. **Limits, for every command here:** before any test or build at least 5 GB of memory is free; tests run at most 2 processes at once; `tests/quality`, typecheck, build and `npm ci` always run in the background through the shared queue `python the shared queue script of the main checkout -- <command>`; the full gate, `npm test` with no file, is not run, since CI on the request is the gate; a browser runs one at a time, headless, only with at least 6 GB free, and a check left out for memory is reported as left out.
- **Depends on:** none

## Current ranges of the foundation entries (these hold over the plan's)

- D-141: `foundations/decisions.md:7771-7797`
- D-146: `foundations/decisions.md:7994-8018`
- D-386: `foundations/decisions.md:4495-4515`
- D-532: `foundations/decisions.md:444-460`
- simulation-isolation: `foundations/invariants.md:214-225`
- simulation-inputs: `foundations/invariants.md:226-235`
- saved-game-reader: `foundations/invariants.md:1427-1436`

## Passages of the task and the spec, word for word

### task.md:26-29

1. Scena bierze tury walki z gotowej funkcji symulacji `encounterTurns` i nie pokazuje żadnego ciosu, czaru ani uniku, którego w nich nie ma.
   - Tury liczą się od nowa, gdy zmieni się coś, od czego zależą, na przykład program.
   - Ręcznie przerobiony zapis gry z bardzo odległą minutą końca walki nie zawiesza strony. Zapis, który dziś się wczytuje, wczytuje się dalej.
   - Zasady walki, chwila, w której działają jej skutki (D-141), losowanie i kształt zapisu gry się nie zmieniają.

### spec.md:181-191

### 9. The count of turns is bounded where it is counted

- `encounterTurns` answers with a kind of its own, *not yet*, where the fight's end is farther away than a fight lasts (`BALANCE.combatMinutes`), and passes no minute. Any other answer passes at most that many minutes. The scene shows the threat until the end is near enough; then the last five minutes are the fight. The reader of saved games does not change.
- The answer is remembered for the state object it was asked for, as the forecast of the next action in the same file is. The scene asks at a reading, never at a frame.

Rejected:

- *Refusing or shortening such a fight when a save is read.* A save that loads today would not, or would change (D-386).
- *Remembering by a list of what the turns depend on, such as the program and the seed.* It saves passing five minutes at each reading, but the list is written by hand, and the day something is missing from it the scene shows turns that are not the fight's.

If wrong: a reading in a fight costs the passing of five minutes. The forecast of the next action does the like at each reading already; the maker measures it once and says the number.

## Also

Slice 1 (commit 8c810904, quotations in tests) could not build, so its test files have not run. After your build, run them too and report the result apart: `node --test --test-concurrency=2 tests/view/scene-picture.test.mjs tests/view/scene-timeline-effects.test.mjs tests/view/scene-marks.test.mjs tests/view/scene-host.test.mjs tests/view/scene-figure.test.mjs`. A failure there that your slice did not cause goes into your report, not into your commit.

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

