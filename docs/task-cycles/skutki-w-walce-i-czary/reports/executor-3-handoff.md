# Handoff — executor of slice 3

You make one slice of a task cycle of the-way. The user delegated intermediate choices to the cycle's orchestrator; you never ask the human.

- Worktree (work from its root, and only in it): `.runs/worktrees/skutki-w-walce-i-czary-fundament`.
- Method: `.the-way/task-cycle/change/SKILL.md` in the worktree, read whole; your variant: "a slice, or the retry of a slice".
- Stage: slice 3 of the plan and nothing beyond it. Commit your work by path.
- Frozen task: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/task.md`; plan: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/plan.md` (do not open the plan; your section is copied below).
- Orchestrator's answers: trust boundary of the cycle — the saved game and the carrying files of `simulation`; irreversible operation — none; no open design choice.
- Report: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/executor-3-report.md`. The report file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. The other files of the record directory are not yours to read.
- Your directory for working copies: `.runs/executor-3/`.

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
- Your worktree is a side worktree of the task, on its own branch; slice 2 (the engine of burning and slowing) is made at the same time in the task's worktree, and the orchestrator brings your commits there. Do not expect `creatureEffects` to be written by the engine: your tests write their recorded turns by hand, as your *Goal* gives.
- The walk in a browser: one browser at a time on this computer, with at least 6 GB of memory free — check before you start it; other sessions work on this computer, so end your start of the game when the walk is done.
- `node_modules` is installed in the worktree. Run focused test files only, one at a time; never the full gate.

## Your section of the plan (word for word)

### Slice 3 — the paragraph of a fight tells the turns of effects and names the weapon of a blow

- **Goal:** Stage 1. The paragraph writes, from the recorded fight alone, what `creatureEffects` of a turn says (slice 1 brought that field: `burn` with `damage`, `creatureHealth` and `ends`; `slow` with `takesTurn`, true where slowing alone took the turn, and `ends`), in this order within the creature's part: „Niedźwiedź płonie: niedźwiedź 65/70”; then „Niedźwiedź grzęźnie w szronie” for a turn slowing alone took, „Niedźwiedź zbiera się z ziemi” alone for any other lost turn, or „Niedźwiedź brnie przez szron” before an action of a slowed creature; then „Niedźwiedź gaśnie”, then „Niedźwiedź otrząsa się ze szronu”. After a fire that beats the creature stands „Niedźwiedź pokonany.” with no sentence of an end. An ordinary blow names its weapon with the instrumental of the item's data: „Mag uderza włócznią: wilk 18/24”; a kick names none; a weapon that broke at the blow is still named. The condition „Mam co najmniej” in the creature's program gives the name of its item: „Mam co najmniej 3 szt. Patyk”; the test lays such a rule on a creature for the time of its case. All sentences stay in the role `text`; the word of the archetype comes from the words the paragraph already gets. The tests of effects write their recorded turns by hand, since no spell leaves an effect yet; one test holds the example of the first three turns of the task word for word, laying what it needs on the data for its case, and each of the five weapons has a case. In `tests/view/tabs-area.test.mjs` the comment „so the paragraph names no weapon (D-443)” goes. The walk of this slice in the running game covers the weapon in a blow, in both layouts; the sentences of effects do not show before the spells exist, so slice 7 takes over the walk of To do, point 5, from „Rzucenie — jak dziś przy czarach” to the end of effects. The comments in `src/browser/sim/data/items.ts` and `src/browser/sim/data/resources.ts` that say no sentence writes the instrumental are corrected by slice 4.
- **Change:** `src/browser/view/combat-line.ts` · `tests/view/combat-line.test.mjs` · `tests/view/combat-line-spells.test.mjs` · `tests/view/gear-words.test.mjs` · `tests/view/tabs-area.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:282-563` from AI in tests to the end · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md:1-104` styleguide, its opening rules · `guidelines/styleguide-browser-view.md:1715-1758` The screen of a map run · `.runs/task-cycles/skutki-w-walce-i-czary/task.md:61-74` To do, point 5 · `.runs/task-cycles/skutki-w-walce-i-czary/task.md:101-101` To do, point 9 · `foundations/decisions.md:7897-7931` D-147 · `foundations/decisions.md:7547-7560` D-444 · Foundation entries, rows 2, 5 and 7 · `src/browser/sim/types.ts:195-285` the record of a turn · `.claude/skills/loop2-play/SKILL.md` · `.the-way/task-cycle/change/ui_check.md`
- **Model:** same — the human accepts a higher cost for speed, and a failed slice costs a second dispatch
- **Risk:** none
- **Checks:** `npm test -- tests/view/combat-line.test.mjs` · `npm test -- tests/view/combat-line-spells.test.mjs` · `npm test -- tests/view/gear-words.test.mjs` · `npm test -- tests/view/tabs-area.test.mjs` · the walk · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 1 · Foundation entries, rows 2, 5 and 7

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Skutki trwające przez kilka tur siedzą na stworzeniu i liczą jego tury od najbliższej po rzuceniu do końca walki: ogłuszenie odbiera najbliższe tury, podpalenie odbiera zdrowie na początku każdej tury stworzenia, przed jego czynnością, także w turze straconej, a spowolnienie odbiera pierwszą, trzecią, piątą… z jego tur; turę zabraną przez ogłuszenie i spowolnienie naraz liczy się jako jedną straconą, a spowolnienie ją odlicza. — D-140
- Settlements to record, row 4 — Akapit walki podaje też każdą turę skutku i jego koniec, słowami z punktu 5 *To do*. — D-147
- Settlements to record, row 13 — Zwykły cios w opisie walki nazywa broń w narzędniku, jak „Mag uderza włócznią: wilk 18/24”. — D-147

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — 2. D-140: effects over turns — whose turns they count, burning, slowing, one turn taken by two — D-140
- Foundation entries, row 5 — 5. D-147: each turn of an effect and its end; the blow names its weapon — D-147
- Foundation entries, row 7 — 7. D-444, *Rationale* alone: a sentence now writes the instrumental — D-444
