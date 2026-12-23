# Handoff — slice 6

You are dispatched by the task cycle of the-way; the user delegated intermediate choices to the orchestrator.

- Worktree (work only here): . — branch task/ruch-osobno-od-rysunku. Your slice's base: 2173c9a8. Merge commits of task/strona-przegladu-rysunkow on the branch are another task's work.
- Method: .the-way/task-cycle/change/SKILL.md, read whole; your variant: "a slice, or the retry of a slice" (it names task-cycle/change/slice.md).
- Below is your section of the plan, word for word, with today's ranges of the decisions. Read what its *Read* names. Task, spec and plan are in .runs/task-cycles/ruch-osobno-od-rysunku/ (task.md, spec.md, plan.md); do not read cycle.md or other files there beyond those named.
- Where the root AGENTS.md asks for the styleguide whole, your *Read* names the part meant; a guideline file not named there is not needed.
- Report path: .runs/task-cycles/ruch-osobno-od-rysunku/reports/slice-6-report.md
- The plan measured your slice `fits by ranges of tests/view/scene-picture.test.mjs`: read that file by the ranges of your *Read*.
- Stage files by explicit paths, never `git add -A`.
- Your directory for working copies: .runs/executor-6/
- Memory on this machine is scarce: Node tests at most 3 processes at once (--test-concurrency=3), never the full gate (CI runs it); a command killed for lack of memory is not a test failure, rerun it later; a browser only where your Goal asks, one at a time, with at least 6 GB free, closed at once.

### Slice 6 — today's standing, walking and bending go through the one place

- **Goal:** The character's picture in the scene comes from the choice of `src/browser/view/scene-movement.ts` over the plays of `src/browser/sim/data/movements.ts`, two files of an earlier slice the agent reads too, and from nowhere else: walking on the way, the bend at the place for a doing whose play names it, turned to the prop of its target, and standing otherwise. The scene's drawing of a state carries the doing as its kind, its target and its end, null while waiting, in combat and after an end of the map run, where the fields `bending` and `bendFacing` of `mage` were; `bendingOf` and `bendFacingOf` go. The view names no kind of doing in this place. The three sheets go on counting from the start of the last walk or placing, so the craftsman's bend after a walk goes on from its fifth frame as today. The death stays in `fallenThing`. No picture, frame or place of the game changes. The cases of `tests/view/scene-picture.test.mjs` that asked `mage.bending` and `mage.bendFacing` ask the one place and expect the same; no other expected value of a test changes.
- **Change:** `src/browser/view/scene-picture.ts` · `src/browser/view/scene-gathering.ts` · `src/browser/view/scene-timeline.ts` · `src/browser/view/scene-movement.ts` · `tests/view/scene-picture.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:12-20` Words used below, in Intent · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:39-52` Constraints · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:148-178` 5. One place picks the movement, from the data · `tests/view/scene-picture.test.mjs:1-119` imports and fixtures · `tests/view/scene-picture.test.mjs:376-440` the badge and the bend of making and tending · `tests/view/scene-picture.test.mjs:630-703` the mage bends while it gathers · `tests/view/scene-picture.test.mjs:858-897` the bending mage faces its prop · `tests/view/scene-timeline-fixture.mjs` · `.runs/task-cycles/ruch-osobno-od-rysunku/task.md:41-44` To do, item 3 · `foundations/decisions.md:299-328` D-18 · `foundations/decisions.md:14038-14052` D-364 · `foundations/decisions.md:13863-13898` D-319 · `foundations/invariants.md:236-246` content-identifiers · Foundation entries, rows 1 and 3
- **Model:** same — it moves the choice through four modules of the view with nothing the player sees changed
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-picture.test.mjs`, the moved cases first seen red without the new choice · `npm test -- tests/view/scene-timeline.test.mjs`, unchanged · `npm test -- tests/view/scene-timeline-effects.test.mjs`, unchanged · `npm test -- tests/view/scene-timeline-moments.test.mjs`, unchanged · `npm test -- tests/view/scene-archetype.test.mjs` · `npm test -- tests/sim/content-identifiers.test.mjs` · `npx eslint` and `npx prettier --check` over the changed code files · `npm run typecheck` · `git grep -nE "bendingOf|bendFacing|\.bending" -- src tests` prints nothing
- **Depends on:** Slice 1 · Slice 5 · Foundation entries, rows 1 and 3

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Ruch postaci jest opisany w danych gry osobno od rysunku, więc jeden opis porusza każdą postacią, a nowa postać przejmuje go bez pisania ruchu od nowa. — D-710
- Settlements to record, row 2 — Nowy ruch postaci dochodzi samą zmianą danych, bez wyjątku dla jednej czynności w kodzie sceny. — D-18

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-710 — how a character's movement is described — D-710
- Foundation entries, row 3 — D-18 — D-18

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
