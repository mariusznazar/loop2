# Handoff — slice 7

You are dispatched by the task cycle of the-way; the user delegated intermediate choices to the orchestrator.

- Worktree (work only here): . — branch task/ruch-osobno-od-rysunku. Your slice's base: 16859adc. Merge commits of task/strona-przegladu-rysunkow on the branch are another task's work.
- Method: .the-way/task-cycle/change/SKILL.md, read whole; your variant: "a slice, or the retry of a slice" (it names task-cycle/change/slice.md).
- Below is your section of the plan, word for word, with today's ranges of the decisions. Read what its *Read* names. Task, spec and plan are in .runs/task-cycles/ruch-osobno-od-rysunku/ (task.md, spec.md, plan.md); do not read cycle.md or other files there beyond those named.
- Where the root AGENTS.md asks for the styleguide whole, your *Read* names the part meant; a guideline file not named there is not needed.
- Report path: .runs/task-cycles/ruch-osobno-od-rysunku/reports/slice-7-report.md
- Slice 6 (reports/slice-6-report.md, *Choices*): the timeline tells `chooseMovement` that every described movement is lacked (`() => true`) and casts the result to `SheetMovement`; your slice replaces both, the argument and the cast.
- Stage files by explicit paths, never `git add -A`.
- Your directory for working copies: .runs/executor-7/
- Memory on this machine is scarce: Node tests at most 3 processes at once (--test-concurrency=3), never the full gate (CI runs it); a command killed for lack of memory is not a test failure, rerun it later; a browser only where your Goal asks, one at a time, with at least 6 GB free, closed at once.

### Slice 7 — the scene plays a described movement

- **Goal:** Where the choice gives a described movement and the figure of the archetype lacks nothing for it, the scene shows the character as one thing of layers, and as today otherwise. `src/browser/view/scene-memory.ts` keeps the start, the arrival and the end of the present doing and no more than the time of the movement needs: for `way` and `both` the movement starts with the doing, for `place` with the arrival, the end of the last walk, or with the doing where the character already stands there. A movement that repeats goes on without a jump when the next doing plays the same one and no walk lies between; one that does not repeat starts again with each doing and gets the time left to the end of its doing, counted at the pace of the reading in which the doing began; one that repeats gets no time. At a stop the scene time holds it. Under reduced motion the character is at its place at once and stands on the still image. The badge and the glow stand where they stand for the sheets, whatever the layers and the shift do. The plays reach the scene as an argument that is the game's data unless a test gives its own; the fixture of the timeline's tests takes them too. The length of a walk stands where both the memory and the timeline can read it without importing each other. The modules `src/browser/view/scene-movement.ts` and `src/browser/view/scene-figure.ts` and the data `src/browser/sim/data/movements.ts` and `src/browser/sim/data/figures.ts`, all of earlier slices, are read too. No play of the game names a described movement, so the player sees no change, and what one looks like is left to Slice 13, which shows the trial on the drawings page.
- **Change:** `src/browser/view/scene-memory.ts` · `src/browser/view/scene-timeline.ts` · `src/browser/view/scene-picture.ts` · `src/browser/view/scene-movement.ts` · `tests/view/scene-described-movement.test.mjs` · `tests/view/scene-timeline-fixture.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:12-20` Words used below, in Intent · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:39-52` Constraints · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:55-70` 1. The scene composes a figure from several pictures · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:148-178` 5. One place picks the movement, from the data · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:304-308` 12. What is tested, and on what · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:339-346` Left to the maker · `.runs/task-cycles/ruch-osobno-od-rysunku/task.md:26-57` To do, items 1 to 5 · `foundations/decisions.md:13580-13714` D-316 · `foundations/decisions.md:13715-13811` D-317 · `foundations/decisions.md:13863-13898` D-319 · `foundations/decisions.md:443-459` D-532 · `foundations/decisions.md:13962-14037` D-322 · Foundation entries, rows 1, 2 and 4
- **Model:** strongest — the start, the arrival and the time left of a doing have to be designed over readings, walks, pauses and paces
- **Risk:** none
- **Checks:** first a failing `npm test -- tests/view/scene-described-movement.test.mjs`, on plays written in the test: a movement of the way before the arrival and every other only after it; way and place taking turns within one doing; the start on arrival; a repeating movement over two doings; one that plays once passing whole in a short doing at 16×, and standing on its last image; the same instant twice; a stop; the still image; a play for a target and one for a state; a figure that lacks a drawing shown as today; the badge and the glow not moving with the movement; the things standing in the order of today · `npm test -- tests/view/scene-memory.test.mjs`, unchanged · `npm test -- tests/view/scene-timeline.test.mjs`, unchanged · `npm test -- tests/view/scene-timeline-moments.test.mjs`, unchanged · `npm test -- tests/view/scene-timeline-effects.test.mjs`, unchanged · `npm test -- tests/view/scene-host.test.mjs` · `npx eslint` and `npx prettier --check` over the changed code files · `npm run typecheck` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 4 · Slice 5 · Slice 6 · Foundation entries, rows 1, 2 and 4

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Ruch postaci jest opisany w danych gry osobno od rysunku, więc jeden opis porusza każdą postacią, a nowa postać przejmuje go bez pisania ruchu od nowa. — D-710
- Settlements to record, row 3 — Opis każdego ruchu wskazuje obraz, na którym ruch stoi, gdy system ogranicza ruch. — D-317

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-710 — how a character's movement is described — D-710
- Foundation entries, row 2 — D-711 — how the scene draws a described movement — D-711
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
