# Handoff — review of slice 9

You review one slice of a task cycle of the-way, read-only, as an agent that did not make it. The user delegated intermediate choices to the cycle's orchestrator; you never ask the human.

- Worktree (read from its root): `.runs/worktrees/skutki-w-walce-i-czary-fundament`, detached at 8e019e8c, with `node_modules` installed. Other agents change other worktrees of the task at the same time.
- Method: `.the-way/task-cycle/review/SKILL.md`, read whole. Range: `54d1999f..8e019e8c` (slice 9 alone).
- Trust boundary: `src/browser/sim/saved-game.ts` takes documents from outside; check crafted input at that boundary, and that every record the game itself writes is admitted.
- The executor's report: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/executor-9-report.md`. Its selection — the slice's section of the plan and what its *Read* names — stands below.
- Frozen task: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/task.md`, the ranges the section names.
- Report: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/review-slice-9-report.md`, written as a file. The other files of the record directory are not yours to read.
- Your directory for working copies: `.runs/review-slice-9/`.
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

### Slice 9 — a saved game keeps the turns of effects, and an older one brings the spells and the set

- **Goal:** Stage 2. `guidelines/coding-saved-game.md` („Wersja podnoszona razem z kształtem”) has the fields of every carried version checked one by one in `tests/sim/carried-fields.test.mjs`; slice 5 kept the document of version 27 in `tests/sim/carried-versions.test.mjs` with no such case, so this slice adds it, with what the reader does with the new field `creatureEffects`. The strict load reads the optional field `creatureEffects` of a turn (slice 1 brought it: `burn` with `damage`, `creatureHealth`, `ends`; `slow` with `takesTurn`, `ends`; each absent where the effect did not act) and gives it back whole; a save and a load of a fight with both effects change nothing. It checks the fields only against each other and reads no game data (D-213): the field holds at least one effect; a turn slowing took is a lost turn; a creature's part that is none stands only where today's rule lets it, or where the fire left 0 health, in the last turn of a fight the creature lost, with no `slow`, no `ends` and, where the creature acts first, no action of the character; a foreign or missing key is refused. A turn of an effect that today's data would not give loads. The version does not rise again: slice 5 raised it for the whole task. The full document of the current version gains a last fight with turns of both effects and their ends, a program with „Żar” and „Szron” and both new skills with bought branches. The reader of older saves needs no change: it reads no record of a fight, since every outing ends at a change of version, and the Understanding is completed by `src/browser/sim/completed-understanding.ts`, which slice 8 taught the set; the tests prove it on the document slice 5 kept, in three cases: with the bear alone known, without the wolf, the carried game holds both spells, the whole set, their trees, and each mage both new skills with practice 0; with the wolf alone and the set known it holds neither spell nor their trees and the set as it was; with no creature it gets neither. Failing test first: the fight with both effects saved and loaded.
- **Change:** `src/browser/sim/saved-game.ts` · `tests/sim/carried-fields.test.mjs` · `tests/sim/saved-game-fixture.mjs` · `tests/sim/saved-game-spells-cast.test.mjs` · `tests/sim/carried-combat-set.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:282-563` from AI in tests to the end · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `src/browser/AGENTS.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md:198-206` Trust boundaries, the saved game and its reader · `.runs/task-cycles/skutki-w-walce-i-czary/task.md:68-68` To do, point 5, the record · `.runs/task-cycles/skutki-w-walce-i-czary/task.md:107-112` To do, point 11 · `foundations/decisions.md:4033-4101` D-206 · `foundations/decisions.md:702-791` D-213 · Foundation entries, rows 2 and 19 · `foundations/invariants.md:1047-1055` save-version · `foundations/invariants.md:1387-1395` saved-game-reader · `src/browser/sim/types.ts:195-285` the record of a turn · `src/browser/sim/completed-understanding.ts` · `tests/sim/carried-versions.test.mjs`
- **Model:** same — the human accepts a higher cost for speed, and a failed slice costs a second dispatch
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`
- **Checks:** `npm test -- tests/sim/saved-game-spells-cast.test.mjs` · `npm test -- tests/sim/carried-combat-set.test.mjs` · `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/sim/saved-game-spells.test.mjs` · `npm test -- tests/sim/carried-fields.test.mjs` · `npm test -- tests/sim/carried-save.test.mjs` · `npm test -- tests/view/combat-line-spells.test.mjs`
- **Depends on:** Slice 7 · Slice 8
