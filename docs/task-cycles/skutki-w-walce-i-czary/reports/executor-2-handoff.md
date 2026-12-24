# Handoff — executor of slice 2

You make one slice of a task cycle of the-way. The user delegated intermediate choices to the cycle's orchestrator; you never ask the human.

- Worktree (work from its root, and only in it): `.runs/worktrees/skutki-w-walce-i-czary`.
- Method: `.the-way/task-cycle/change/SKILL.md` in the worktree, read whole; your variant: "a slice, or the retry of a slice".
- Stage: slice 2 of the plan and nothing beyond it. Commit your work by path.
- Frozen task: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/task.md`; plan: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/plan.md` (do not open the plan; your section is copied below).
- Orchestrator's answers: trust boundary of the cycle — the saved game and the carrying files of `simulation`; irreversible operation — none; no open design choice.
- Report: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/executor-2-report.md`. The report file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. The other files of the record directory are not yours to read.
- Your directory for working copies: `.runs/executor-2/`.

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

- Current ranges of the entries in `foundations/decisions.md` (the foundation entries of stage 1 are written, commit 6f5f50a5; where they differ from the plan's ranges, these hold): D-18 299-323, D-140 7600-7675, D-141 7677-7702, D-144 7757-7826, D-146 7899-7922, D-147 7924-7982, D-150 8001-8019, D-580 8084-8108 (row 1), D-193 8290-8311, D-440 14501-14550 (row 6), D-444 7547-7560 (row 7), D-498 8772-8785. Row 2 is D-140, row 3 D-144, row 5 D-147. Slice 1 (commit ac1f7e9e) changed `src/browser/sim/types.ts`, `data/actions.ts`, `combat.ts` and `combat-spells.ts`, so find a named place there by search, not by the line range.
- From the report of slice 1: `leftOn` in `combat-spells.ts` runs after `castInCombat`, once in `characterTurn` after any action; `Fight.lasting` holds at most one entry per kind with `turns` still to come, and slowing needs more than the turns left to know its first, third, fifth turn.
- Four quotations of the changed D-144 sentence in `tests/sim/weakening.test.mjs` (lines 112, 167, 182, 201) no longer follow the decision; your slice holds that file.
- Slice 3 is made at the same time in another worktree (the paragraph of a fight); you do not touch its files.
- `node_modules` is installed in the worktree. Run focused test files only, one at a time; never the full gate.

## Your section of the plan (word for word)

### Slice 2 — burning and slowing act in combat, and a weaker reduction replaces no stronger one

- **Goal:** Stage 1. The engine carries out every effect a combat action `leaves` (slice 1 brought that field of the data: kind, turns, damage a turn, `recast`), after a spell, a strike, a kick or a dodge alike. Burning takes its damage at the start of each of the creature's nearest turns, before the creature does anything, also in a turn it loses; health never falls below 0, and at 0 the fight ends as beaten, whichever side acts first, with no action of the creature and none of the character after it, so a fight won by fire gives the creature's whole health to the record of judgings (D-440). Slowing takes the first, third, fifth… of its turns; in the others the creature acts. A turn that a stun and slowing both take is one lost turn, and slowing counts it. A cast that `refreshes` sets the turns anew; the effects end with the fight. With „Rozbłysk” they act from the turn of the cast on. Each turn in which burning or slowing acted is written into `creatureEffects` of the exchange, as its type says: `takesTurn` true only where slowing alone took the turn, `ends` in the last turn of an effect and never where that part of the creature ended the fight; a turn with neither effect holds no such field. What a `refused` effect does to the rule that would cast it again comes in slice 6, in `src/browser/sim/program.ts`, which this stage does not touch. No spell carries burning or slowing yet, so the tests lay such an effect on an action of the data for the time of a case and take it off after it. Second rule of the engine (To do, point 10): a reduction of the next strike weaker than the one that waits changes nothing, and the waiting one stays with its source, so the dodge still gives its practice; a stronger one replaces a weaker; two equal ones do not differ; they never add up. In `tests/sim/weakening.test.mjs` the two tests „replaces the dodge's reduction” hold the opposite from now on, with a course in which the reduction still waits because „Zawierucha” takes the creature's turns; the other quotations of the changed sentence, the head of the file and the comment at `weakenedAfter` follow. Failing tests first: the new file for the effects, and those two.
- **Change:** `src/browser/sim/combat.ts` · `src/browser/sim/combat-spells.ts` · `tests/sim/combat-effects.test.mjs` · `tests/sim/weakening.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:282-563` from AI in tests to the end · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/skutki-w-walce-i-czary/task.md:31-37` To do, point 1 · `.runs/task-cycles/skutki-w-walce-i-czary/task.md:68-68` To do, point 5, the record · `.runs/task-cycles/skutki-w-walce-i-czary/task.md:102-106` To do, point 10 · `foundations/decisions.md:7600-7652` D-140 · `foundations/decisions.md:7654-7679` D-141 · `foundations/decisions.md:7734-7799` D-144 · `foundations/decisions.md:7872-7895` D-146 · `foundations/decisions.md:7950-7968` D-150 · `foundations/decisions.md:8213-8234` D-193 · `foundations/decisions.md:8695-8708` D-498 · Foundation entries, rows 1, 2, 3 and 6 · `foundations/invariants.md:1447-1455` function-and-file-size · `src/browser/sim/types.ts:195-285` the record of a turn · `src/browser/sim/data/actions.ts:1-90` CombatEffect · `tests/sim/combat-spells.test.mjs` · `tests/sim/rozblysk.test.mjs`
- **Model:** same — three effects meet in one turn, on both orders of the sides
- **Risk:** none
- **Checks:** `npm test -- tests/sim/combat-effects.test.mjs` · `npm test -- tests/sim/weakening.test.mjs` · `npm test -- tests/sim/combat.test.mjs` · `npm test -- tests/sim/combat-spells.test.mjs` · `npm test -- tests/sim/rozblysk.test.mjs` · `npm test -- tests/sim/counter.test.mjs` · `npm test -- tests/sim/judging.test.mjs` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 1 · Foundation entries, rows 1, 2, 3 and 6

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Skutki trwające przez kilka tur siedzą na stworzeniu i liczą jego tury od najbliższej po rzuceniu do końca walki: ogłuszenie odbiera najbliższe tury, podpalenie odbiera zdrowie na początku każdej tury stworzenia, przed jego czynnością, także w turze straconej, a spowolnienie odbiera pierwszą, trzecią, piątą… z jego tur; turę zabraną przez ogłuszenie i spowolnienie naraz liczy się jako jedną straconą, a spowolnienie ją odlicza. — D-140
- Settlements to record, row 10 — Słabsze osłabienie następnego ciosu stworzenia nie zastępuje silniejszego, które czeka; czekające zostaje razem ze swoim źródłem. — D-144

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. D-580 „How do the offensive spells of the mage differ?” — D-580
- Foundation entries, row 2 — 2. D-140: effects over turns — whose turns they count, burning, slowing, one turn taken by two — D-140
- Foundation entries, row 3 — 3. D-144: a weaker reduction replaces no stronger one; *Verification*; the reason in *Rejected* at „Ucisk” from the backpack — D-144
- Foundation entries, row 6 — 6. D-440, *Rationale* alone: the example that stops being true — D-440
