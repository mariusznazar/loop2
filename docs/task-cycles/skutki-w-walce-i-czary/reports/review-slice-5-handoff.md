# Handoff — review of slice 5

You review one slice of a task cycle of the-way, read-only, as an agent that did not make it. The user delegated intermediate choices to the cycle's orchestrator; you never ask the human.

- Worktree (read from its root): `.runs/worktrees/skutki-w-walce-i-czary-fundament`, detached at a9e5d137, with `node_modules` installed. Another agent changes the task's main worktree at the same time; leave that one alone.
- Method: `.the-way/task-cycle/review/SKILL.md`, read whole. Range: `eab91645..a9e5d137` (slice 5 alone).
- Trust boundary: `src/browser/sim/saved-game.ts` takes documents from outside; check crafted input at that boundary.
- The executor's report: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/executor-5-report.md`. Its selection — the slice's section of the plan and what its *Read* names — stands below. The missing field-by-field case for version 27 in `tests/sim/carried-fields.test.mjs` is assigned by the plan to slice 9 of this cycle; judge it as your method gives.
- Frozen task: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/task.md`, the ranges the section names.
- Report: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/review-slice-5-report.md`, written as a file. The other files of the record directory are not yours to read.
- Your directory for working copies: `.runs/review-slice-5/`.
- Memory: Node tests with at most 3 processes; 6 GB free before a whole test directory or a browser.

## Working copies (copied word for word)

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

## The slice's section of the plan (word for word)

### Slice 5 — the version of the saved game rises by one, and the document of the version before is kept in a test

- **Goal:** Stage 2; waits for the merge of part 31 of `wytwarzanie-rzemieslnika` into this branch. `SAVED_GAME_VERSION` is one more than the branch holds after that merge (27 at the plan's base, so 28), before any shape of this task changes; the slices after it change the shape under that one version, which no saved game outside the branch holds. The full document of the version that stops being current, taken from `tests/sim/saved-game-fixture.mjs` as it stands and written out whole, not built from it, joins the documents of the older versions in `tests/sim/carried-documents.mjs`, and `tests/sim/carried-versions.test.mjs` shows it carried with its characters, programs and skills and nothing named as lost that the older ones do not explain. The literals of the version in the tests follow. No rule „old name → new name” is added: the task removes and renames nothing.
- **Change:** `src/browser/sim/saved-game.ts` · `tests/sim/saved-game-fixture.mjs` · `tests/sim/carried-documents.mjs` · `tests/sim/carried-versions.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/saved-game-spells.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:282-563` from AI in tests to the end · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `src/browser/AGENTS.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md:198-198` Trust boundaries, src/browser/sim/saved-game.ts · `.runs/task-cycles/skutki-w-walce-i-czary/task.md:107-112` To do, point 11 · `foundations/decisions.md:4033-4101` D-206 · `foundations/invariants.md:1047-1055` save-version · `foundations/invariants.md:1387-1395` saved-game-reader · `tests/sim/carried-documents.mjs:1-60` the head of the documents · `tests/sim/carried-documents.mjs:3055-3110` the head of the newest document
- **Model:** same — the human accepts a higher cost for speed, and a failed slice costs a second dispatch
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`
- **Checks:** `npm test -- tests/sim/carried-versions.test.mjs` · `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/sim/saved-game-pieces.test.mjs` · `npm test -- tests/sim/saved-game-spells.test.mjs`
- **Depends on:** Slice 3 · the merge of part 31 of `wytwarzanie-rzemieslnika`
