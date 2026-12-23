# Handoff — slice 1

You are dispatched by the task cycle of the-way; the user delegated intermediate choices to the orchestrator.

- Worktree (work only here): . — branch task/ruch-osobno-od-rysunku. Your slice's base: 3f2c62c4. Merge commits of task/strona-przegladu-rysunkow on the branch are another task's work.
- Method: .the-way/task-cycle/change/SKILL.md, read whole; your variant: "a slice, or the retry of a slice" (it names task-cycle/change/slice.md).
- Below is your section of the plan, word for word, with today's ranges of the decisions. Read what its *Read* names. Task, spec and plan are in .runs/task-cycles/ruch-osobno-od-rysunku/ (task.md, spec.md, plan.md); do not read cycle.md or other files there beyond those named.
- Where the root AGENTS.md asks for the styleguide whole, your *Read* names the part meant; a guideline file not named there is not needed.
- Report path: .runs/task-cycles/ruch-osobno-od-rysunku/reports/slice-1-report.md
- Your directory for working copies: .runs/executor-1/
- Memory on this machine is scarce: Node tests at most 3 processes at once (--test-concurrency=3), never the full gate (CI runs it); a command killed for lack of memory is not a test failure, rerun it later; a browser only where your Goal asks, one at a time, with at least 6 GB free, closed at once.

### Slice 1 — a movement, its time and its choice stand apart from any drawing

- **Goal:** `src/browser/sim/data/movements.ts` holds the form of a described movement with every field of the table of decision 2 of the spec, the second kind of movement that names a sheet of the character (standing, running, bending), the kinds of a doing (every kind of action of `ACTIONS` and the two states, a hit taken and a hit held off, each with an identifier and a name for people), and the plays, with two rows, `gather` and `patrol`: the bend, turned to the prop. A movement and a play name a held thing by its identifier; the table of things comes in the next slice and is passed as an argument. A new pure module of the view, `src/browser/view/scene-movement.ts`, holds three things: the image of a movement for the time passed and the time given, with a share for less time and none for more; the choice of the movement for a doing, its target and its phase (on the way, at the place), with the run and the standing sheet where no play names one or where the caller says that the figure lacks a drawing; and the one function that lists each described movement of the plays together with what its hands hold, which decisions 7 and 9 both use. All three take the movements and the plays as arguments, so that a test gives its own. The view names no kind of doing. Nothing in the game uses the module yet; Slice 6 brings today's sheets through it and Slice 7 the described movements. Both new files get their rows in the two tables of the guidelines.
- **Change:** `src/browser/sim/data/movements.ts` · `src/browser/view/scene-movement.ts` · `tests/view/scene-movement.test.mjs` · `guidelines/coding-content-data.md` · `guidelines/coding-browser-module.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:12-20` Words used below, in Intent · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:39-52` Constraints · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:71-103` 2. A described movement is a list of images that name part drawings · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:148-178` 5. One place picks the movement, from the data · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:198-205` 7. The game loads part pictures only when a movement of its data needs them · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:259-303` 11. Checked list · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:304-311` 12. What is tested, and on what · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:339-346` Left to the maker · `.runs/task-cycles/ruch-osobno-od-rysunku/task.md:24-57` To do, items 1 to 5 · `src/browser/sim/data/figure-parts.ts` · `src/browser/sim/data/resources.ts` · `src/browser/sim/data/actions.ts` · `src/browser/sim/data/scene.ts:68-100` SCENE_MAGES · `foundations/decisions.md:299-328` D-18 · `foundations/decisions.md:13715-13811` D-317 · `foundations/decisions.md:14038-14052` D-364 · `foundations/invariants.md:214-225` simulation-isolation · `foundations/invariants.md:236-246` content-identifiers · `foundations/part_map.md:37-54` simulation · Foundation entries, rows 1, 3 and 4
- **Model:** same — the form of the data and of the choice is what tasks 6, 7 and 8 and every later slice build on
- **Risk:** none
- **Checks:** first a failing `npm test -- tests/view/scene-movement.test.mjs`, on data written in the test: less time, more time, no time, after the end, the same instant twice, the still image, the choice by phase for `way`, `place` and `both`, a row of a target that changes only what it names, a play added by data for an action and for a state, a doing with no play, and the list of movements with their things, a thing every play replaces left out · `npm test -- tests/sim/content-identifiers.test.mjs` · `npm test -- tests/invariants/test_simulation_isolation.py` · `npx eslint` and `npx prettier --check` over the changed code files · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Foundation entries, rows 1, 3 and 4

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Ruch postaci jest opisany w danych gry osobno od rysunku, więc jeden opis porusza każdą postacią, a nowa postać przejmuje go bez pisania ruchu od nowa. — D-710
- Settlements to record, row 2 — Nowy ruch postaci dochodzi samą zmianą danych, bez wyjątku dla jednej czynności w kodzie sceny. — D-18
- Settlements to record, row 3 — Opis każdego ruchu wskazuje obraz, na którym ruch stoi, gdy system ogranicza ruch. — D-317

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-710 — how a character's movement is described — D-710
- Foundation entries, row 3 — D-18 — D-18
- Foundation entries, row 4 — D-317 — D-317

## Working copies (word for word from the cycle's rules)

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
