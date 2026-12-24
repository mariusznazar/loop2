# Handoff — executor of slice 1

You make one slice of a task cycle of the-way. The user delegated intermediate choices to the cycle's orchestrator; you never ask the human.

- Worktree (work from its root, and only in it): `.runs/worktrees/skutki-w-walce-i-czary`.
- Method: `.the-way/task-cycle/change/SKILL.md` in the worktree, read whole; your variant: "a slice, or the retry of a slice".
- Stage: slice 1 of the plan and nothing beyond it. Commit your work by path.
- Frozen task: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/task.md`; plan: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/plan.md` (do not open the plan; your section is copied below).
- Orchestrator's answers: trust boundary of the cycle — the saved game and the carrying files of `simulation`; irreversible operation — none; no open design choice.
- Report: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/executor-1-report.md`. The report file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. The other files of the record directory are not yours to read.
- Your directory for working copies: `.runs/executor-1/`.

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

## Notes of the orchestrator

- The foundation entries of rows 1 and 2 of the plan's table are written at the same time by another agent in another worktree, so they have no identifier yet. The task's passages your *Read* names settle what they will say; the decision to be written for row 1 is D-580. You write no foundation entry.
- `node_modules` is installed in the worktree. Run focused test files only, one at a time; never the full gate.

## Your section of the plan (word for word)

### Slice 1 — „Zawierucha” stands on the shared mechanism of effects, and the record can hold their turns

- **Goal:** Stage 1. The types hold effects over turns, and „Zawierucha” uses them with no change in play. (1) Every effect of a combat action (`CombatEffect` in `src/browser/sim/data/actions.ts`) can carry, beside what it does at once or alone, a field `leaves`: the lasting effect the action leaves on the creature. It holds `kind` — `stun`, `burn` or `slow` —, `turns`, for a burn also `damage` a turn, and `recast` — `refreshes` or `refused` —, the mark of what a second cast does while the effect lasts. „Zawierucha” carries a `stun` of 2 turns that `refreshes`; `losesTurns` is gone. (2) `Fight` in `src/browser/sim/combat-spells.ts` holds the lasting effects on the creature in one field in place of `lostTurns`; the stun is set to the number of the data, never added to what waits. (3) `CombatExchange` in `src/browser/sim/types.ts` gets an optional field `creatureEffects`, present only for a turn in which burning or slowing acted on the creature. It holds `burn` — `damage`, the health the fire took, `creatureHealth` after it, `ends` — and `slow` — `takesTurn`, true where slowing alone took the turn, `ends` —, each absent where that effect did not act. `ends` is true in the effect's last turn, and never where that part of the creature ended the fight. A turn lost to a stun keeps today's record, `{ kind: "lost" }`, with no `creatureEffects` of its own; a creature's part that is none may from now on also be that of a creature the fire beat before its action. No code writes `creatureEffects` yet: slice 2 does. The field is optional so that `src/browser/sim/saved-game.ts` compiles untouched; slice 9 teaches it the field, and until the spells come no game can hold one. `tests/sim/spells-data.test.mjs` changes because it holds the data of „Zawierucha”; the failing test is its case of that spell. No spell, price, tree or description changes.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/data/actions.ts` · `src/browser/sim/combat.ts` · `src/browser/sim/combat-spells.ts` · `tests/sim/spells-data.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:282-563` from AI in tests to the end · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `src/browser/AGENTS.md` · `guidelines/coding-content-data.md` · `.runs/task-cycles/skutki-w-walce-i-czary/task.md:31-37` To do, point 1 · `.runs/task-cycles/skutki-w-walce-i-czary/task.md:68-68` To do, point 5, the record · `foundations/decisions.md:7600-7652` D-140 · `foundations/decisions.md:7897-7931` D-147 · `foundations/decisions.md:299-323` D-18 · Foundation entries, rows 1 and 2 · `foundations/invariants.md:1447-1455` function-and-file-size · `foundations/glossary.md:175-179` combat turn · `tests/sim/combat-spells.test.mjs`
- **Model:** same — the shape of the effect and of the record is what every later slice stands on
- **Risk:** none
- **Checks:** `npm test -- tests/sim/spells-data.test.mjs` · `npm test -- tests/sim/combat-spells.test.mjs` · `npm test -- tests/sim/rozblysk.test.mjs` · `npm test -- tests/sim/saved-game-spells-cast.test.mjs` · `npm test -- tests/view/combat-line-spells.test.mjs` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** none · Foundation entries, rows 1 and 2

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Skutki trwające przez kilka tur siedzą na stworzeniu i liczą jego tury od najbliższej po rzuceniu do końca walki: ogłuszenie odbiera najbliższe tury, podpalenie odbiera zdrowie na początku każdej tury stworzenia, przed jego czynnością, także w turze straconej, a spowolnienie odbiera pierwszą, trzecią, piątą… z jego tur; turę zabraną przez ogłuszenie i spowolnienie naraz liczy się jako jedną straconą, a spowolnienie ją odlicza. — no entry

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. D-580 „How do the offensive spells of the mage differ?” — D-580
- Foundation entries, row 2 — 2. D-140: effects over turns — whose turns they count, burning, slowing, one turn taken by two — D-140
