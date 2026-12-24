# Handoff — review of slice 8

You review one slice of a task cycle of the-way, read-only, as an agent that did not make it. The user delegated intermediate choices to the cycle's orchestrator; you never ask the human.

- Worktree (read from its root): `.runs/worktrees/skutki-w-walce-i-czary-fundament`, detached at 54d1999f, with `node_modules` installed. Other agents change other worktrees of the task at the same time.
- Method: `.the-way/task-cycle/review/SKILL.md`, read whole. Range: `8c9b6514..54d1999f` (slice 8 alone).
- Trust boundary: `src/browser/sim/completed-understanding.ts` completes a game read from a saved document, which comes from outside.
- The executor's report: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/executor-8-report.md`. Its selection — the slice's section of the plan and what its *Read* names — stands below. The plan assigns: the tests that list content by hand to slices 11 and 12, icons to slice 13, stale *Verification* lines of the foundation to the cycle's return step. Judge them as your method gives.
- Frozen task: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/task.md`, the ranges the section names.
- Report: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/review-slice-8-report.md`, written as a file. The other files of the record directory are not yours to read.
- Your directory for working copies: `.runs/review-slice-8/`.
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

### Slice 8 — the first attack of any creature brings the set of combat, each creature itself

- **Goal:** Stage 2. The kinds of revealing event gain „an attack of any creature”, `attackedByAny`, with no name of a creature. It stands in the data in place of the wolf's attack at „Uderz”, „Kopnij”, „Odskocz”, „Załóż”, „Iskra”, „Podmuch” and at the conditions „Zdrowie poniżej”, „Przeciwnik ma poniżej” and „Puste”; the wolf, the fox and the bear stay with their own attack, and so do „Żar” and „Szron” with the bear's (slice 6 put them there). `happened` in `src/browser/sim/understanding.ts` reports at every attack both kinds. Trees follow their actions and „Zawierucha” the tree of „Podmuch”, as today. A saved game carried from an older version gets the whole set where its Understanding holds any creature: `revealedByHeld` in `src/browser/sim/completed-understanding.ts` takes a held creature as the proof; with no creature held it adds nothing, and with the set held it adds nothing twice. Failing tests first, in a new file: on Pustkowie — legowisko, in a manual map run of a player who knows no creature and nothing of the set, the first attack of the bear brings in its minute exactly the set with its trees, „Zawierucha”, the bear, „Żar” and „Szron” with their trees, the game pauses before the first turn and the program gets no rule; then the wolf's first attack brings the wolf alone; the fox's first attack brings the set and the fox to one who lacks the set, the fox alone to one who has it; an attack of a known creature with the set known does not pause. A map run of an earning loop still discovers nothing. What beating a creature gives does not change. `tests/sim/data.test.mjs` and `tests/sim/spells-data.test.mjs`, which hold the revealing events of the data by hand, stay red until slice 11 repairs them. The walk: the band of the discovery at a first attack of the bear, on both layouts.
- **Change:** `src/browser/sim/data/revelations.ts` · `src/browser/sim/data/actions.ts` · `src/browser/sim/data/conditions.ts` · `src/browser/sim/understanding.ts` · `src/browser/sim/completed-understanding.ts` · `tests/sim/combat-discovery.test.mjs` · `tests/sim/fox.test.mjs` · `tests/sim/encounters.test.mjs` · `tests/sim/spells-discovery.test.mjs` · `tests/sim/completed-understanding.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:282-563` from AI in tests to the end · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `src/browser/AGENTS.md` · `guidelines/coding-content-data.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md:206-206` Trust boundaries, src/browser/sim/completed-understanding.ts · `.runs/task-cycles/skutki-w-walce-i-czary/task.md:110-110` To do, point 11, the set of combat · `.runs/task-cycles/skutki-w-walce-i-czary/task.md:113-121` To do, point 12 · `foundations/decisions.md:8862-8975` D-121 · `foundations/decisions.md:9145-9201` D-128 · `foundations/decisions.md:7709-7732` D-143 · `foundations/decisions.md:8254-8266` D-195 · `foundations/decisions.md:10838-10864` D-249 · `foundations/decisions.md:4580-4594` D-548 · Foundation entries, rows 16, 17, 18 and 19 · `foundations/invariants.md:1187-1195` understanding-order · `foundations/glossary.md:123-129` Understanding · `.claude/skills/loop2-play/SKILL.md` · `.the-way/task-cycle/change/ui_check.md`
- **Model:** same — the human accepts a higher cost for speed, and a failed slice costs a second dispatch
- **Risk:** trust boundary — `src/browser/sim/completed-understanding.ts`, a carrying file of the part `simulation`
- **Checks:** `npm test -- tests/sim/combat-discovery.test.mjs` · `npm test -- tests/sim/fox.test.mjs` · `npm test -- tests/sim/encounters.test.mjs` · `npm test -- tests/sim/spells-discovery.test.mjs` · `npm test -- tests/sim/completed-understanding.test.mjs` · `npm test -- tests/sim/understanding-order.test.mjs` · `npm run typecheck` · the walk · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 6 · Foundation entries, rows 16, 17, 18 and 19
