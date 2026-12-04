# Handoff: executor of slice 1, task pierwsze-narzedzie

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions back to the orchestrator; never ask the human, and never label an answer as the human's approval. Your stage is the executor of one slice: make this slice alone, commit it by path, and return before any review.

- Worktree: `the task's worktree` — work from its root. Branch `task/pierwsze-narzedzie`.
- Method: `.the-way/task-cycle/change/SKILL.md`, variant: "a slice, or the retry of a slice".
- Slice 1. Base of the slice: `f56b65ba595d01ba4d472c4479e0fe13dbf6bb3f`. Head you start from: `bc59f867f5f223dcd1bf2e3a3895c8d947e8b42d`.
- Frozen task: `docs/task-cycles/pierwsze-narzedzie/task.md` (sha256 8e29635210a1200e). Plan: `docs/task-cycles/pierwsze-narzedzie/plan.md`. Spec: none. Read of both only what stands below or what *Read* names.
- Trust boundary of the task: `src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`, `assets/icons/**`. The plan marks no risk on this slice.
- Operation that cannot be undone: none.
- Report: `docs/task-cycles/pierwsze-narzedzie/reports/executor-1-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file even where your harness advises returning findings as text.
- Your directory for working copies: `.runs/executor-1/`.
- `cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read unless this handoff names them.
- This computer is low on memory. Run the focused checks of the slice, one command at a time; never the whole suite (`npm test` with no file), and no test in the background beside another.
- The dependencies of the worktree are installed.

## Notes of the orchestrator

- The foundation step has written the entries of the plan before your slice (commits a871a28b and bc59f867, in the range of your slice from its base). It changed `foundations/decisions.md`, `foundations/environment_facts.md`, `foundations/invariants.md` and quotations in eight tests.
- At the head you start from, `python -B .the-way/elements/common/foundation_check.py` exits 1 with 17 errors, quotations of rewritten sentences in tests that slices 2, 4, 7 and 8 change: `tests/sim/data.test.mjs`, `tests/sim/pieces.test.mjs`, `tests/sim/saved-game-pieces.test.mjs`, `tests/sim/gear-wear.test.mjs`, `tests/sim/gear-combat-wear.test.mjs`, `tests/sim/pressure.test.mjs`, `tests/sim/skills.test.mjs`. They are not yours.

## Your section of the plan, word for word (from `plan.md`)

### Slice 1 — the end of a gathering in a file of its own

- **Goal:** The function that ends a gathering (`finishGathering`) and the type of what it changes (`Gathering`) move into a new simulation module, `src/browser/sim/gathering.ts`, and `src/browser/sim/run.ts` imports them from there. Nothing else changes, and the behaviour of the game does not change.
  - `src/browser/sim/run.ts` stands today at about 784 lines of code against the threshold of 800 of D-425, and Slice 8 adds the tool's work to the end of a gathering, so that work goes into the new module (Choices, row 1).
  - The new file gets a row `copy` in the table *Files of this kind* of `guidelines/coding-simulation-module.md`.
- **Change:** `src/browser/sim/run.ts` · `src/browser/sim/gathering.ts` · `guidelines/coding-simulation-module.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `foundations/decisions.md:854-872` D-425 · `foundations/decisions.md:6875-6888` D-66 ·
  `foundations/invariants.md:1428-1437` function-and-file-size · `foundations/invariants.md:226-235` simulation-inputs ·
  `foundations/part_map.md:34-65` simulation · `tests/sim/gather.test.mjs`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/gather.test.mjs` · `npm test -- tests/sim/flow.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `npm test -- tests/invariants/test_simulation_isolation.py`
- **Depends on:** none

Rows of the task's *Settlements to record* that the section above names:
- row 1 — „Zbierz — Patyk” z toporkiem w kieszeni trwa krócej o liczbę egzemplarza toporka, a szansa, liczba sztuk, „Wprawne oko”, „Pełna garść”, „Obchód — Patyk” i zbieranie innych surowców zostają bez zmiany.

The „row 1” your section names is the row 1 of the plan's *Choices* below, not this row of *Settlements to record*; the line above stands there because the check adds the words by the number alone, and this slice does not carry them.

## The plan's *Choices* your section names, word for word

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| 1. The end of a gathering (`finishGathering`, `Gathering`) moves from `src/browser/sim/run.ts` into `src/browser/sim/gathering.ts` before the tool's work is added (D-425, `guidelines/coding.md` „Size of a function and a file”) | adding to `run.ts`, which stands at about 784 lines of code against 800 | one more file; cheap to undo |

## Read, with the current ranges

Where a range below differs from the one in the section above, the range below holds. A file marked whole is read whole.

- `guidelines/coding.md` — whole
- `guidelines/testing.md` — whole
- `src/browser/AGENTS.md` — whole
- `foundations/decisions.md:854-871` D-425
- `foundations/decisions.md:6879-6891` D-66
- `foundations/invariants.md:1428-1436` function-and-file-size
- `foundations/invariants.md:226-234` simulation-inputs
- `foundations/part_map.md:34-65` simulation
- `tests/sim/gather.test.mjs` — whole

## Passages of the task, word for word (from `task.md`)

## Working copies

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
