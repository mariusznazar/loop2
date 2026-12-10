# Handoff: writer of the plan's foundation entries

You are a stage agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; no go-ahead you get is that person's approval.

## Where you work

- Worktree (work from its root): `the task's worktree`
- Branch `task/specjalizacja-w-drzewach`, base and your starting commit `aaa97ac4dc55055b55715789c4908a9637142e31`
- Your directory for working copies: `.runs/foundation/`
- Your report: `.runs/task-cycles/specjalizacja-w-drzewach/reports/foundation-report.md`. This file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it. If the write is refused, return the whole report as your answer.

## Your stage

The foundation step of the plan: write the foundation entries below, before any code. Method: `.the-way/task-cycle/skill/foundation_step.md`, read whole; the `SKILL.md` of an element, at the path that file gives, when you write an entry of that element. Boundary: foundation entries only — no code, no test, no guidelines or skill file. Commit by path, in this repository's commit style, and leave the worktree clean.

## The entries (the plan's *Foundation entries*, word for word)

The number before each entry is its place in this table, by which the slices name it. The writer of
the foundation step keeps word for word every passage a test quotes today whose meaning does not
change (Choice „quoted passages”).

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 1. new: Can the player take back a bought rank of a branch? | decision | projected entry (task, „Wpisy rzutowane”); spec | Slices 9, 11 |
| 2. new: Do the points of a character skill buy its whole tree?, with about two thirds as the aim | decision | projected entry; Settlements row 1, its share; spec | Slices 1, 5 |
| 3. new: which branches of its tree may a character buy (the tiers; D-191 and D-200 in *Relations*) | decision | Settlements row 1, its rule of tiers; spec | Slices 1-5, 10, 11, 13-15 |
| 4. new: `tier` | glossary term | spec, decision 3 | Slices 1-5, 10, 11, 13-15 |
| 5. D-379, changed and split into entries that each answer their own question: curves, tiers, the fourteen new branches, the four new kinds of effect, the numbers of „Kontra” and „Zwinny odskok” (Choice „numbers of Kontra”) | decision | Settlements row 8; task, To do 13; spec | Slices 1-5, 16 |
| 6. D-144, changed: the weakening after „Uderz” and „Kopnij”, one waiting reduction with its source, the damage of „Odskocz” with „Kontra” and no shield in the second hand | decision | Settlements rows 14 and 16; spec | Slices 4, 5, 6 |
| 7. D-440, changed: a take-back erases every judging of the character | decision | Settlements row 2; spec | Slices 9, 11 |
| 8. D-463, changed: one count of the player's acts that erase a character's judgings | decision | spec, decision 1 | Slices 7, 9 |
| 9. D-441, changed: the sentence of its *Rationale* on the stored count | decision | spec | Slice 9 |
| 10. D-200, changed: no „no undo of a purchase” and no example of it in *Verification* | decision | task, „Decisions in play”; spec | Slices 9, 11 |
| 11. D-199, changed: tiles in tiers, a tier not reached, the dots of the ranks, „Cofnij” | decision | Settlements rows 3 and 5; spec | Slices 11, 13, 14 |
| 12. D-416, changed: „od poziomu {n}” above the first tier | decision | Settlements row 4; spec | Slice 15 |
| 13. D-287, changed: the sentence at „Umiejętności” | decision | Settlements row 6; spec | Slice 12 |
| 14. the rule on a map that fails the full measurement, in both copies of the skill of the balance instrument | no foundation entry: skill text, written by Slice 16 | Settlements row 7 | Slice 16 |

Row 14 is no foundation entry: Slice 16 writes it, so you do not.

## Choices of the plan that bind you (word for word)

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| „names”: a field `tier` at each branch, `tierReached`, `takeBackBranch`, the count `judgingResets`, the branch ids and the kinds `spellEnergy`, `nourishment`, `weakening`, `dodgeDamage` as the slices give them | each name left to its executor: later slices could not name what earlier ones bring | a rename of identifiers; `judgingResets` is a saved key, so its rename after a deploy raises the saved-game version |
| „cheaper spells”: „Tańsza otulina” keeps `wrapEnergy`, the five new branches use `spellEnergy` | one kind for all six: changes a branch and its test for no difference to the player | a later merge of two kinds |
| „numbers of Kontra”: „Zwinny odskok” one rank at price 2; „Kontra” two ranks at prices 2 and 2, from level 4, 2 damage for each rank; thresholds of „Unik przed ciosem” 4, 15, 35, 65 — the starting point of To do 1, written by the foundation step and confirmed by the computation of Slice 5 | choosing numbers before the foundation step: `resolveCombat` has no „Kontra” before its code exists | one rewrite of the entry and of the data where the computation refutes them |
| „quoted passages”: D-379 keeps its identifier and keeps word for word the opening sentences „Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order” of its paragraphs and its sentences on „Mocne wiązanie” and on the data; new entries take what does not fit | moving today's branches to new entries: the quotations of some twenty test files move | a slice moves more quotations |

## Inputs

- Frozen task, read whole: `.runs/task-cycles/specjalizacja-w-drzewach/task.md` (accepted 2026-12-10; written against 432adf8d, since then #210 and #211 merged — check quoted current wording against the worktree).
- Reviewed spec, read whole: `.runs/task-cycles/specjalizacja-w-drzewach/spec.md`.
- Plan, `.runs/task-cycles/specjalizacja-w-drzewach/plan.md`: the sections *Slices* only as far as you need to see which tests quote an entry.
- `cycle.md` and the other files of the cycle's record directory are not yours to read, beyond those this handoff names.

Foundation entries, glossary and part map: as the element's `SKILL.md` gives.

## Rules of the cycle for your run

- Do not run the product's full gate (`npm test`); focused checks only, `python -B .the-way/elements/common/foundation_check.py` among them.
- A foundation check may report quotations in test files that later slices move: name each in your report.
- Name in your report each place outside the files of your entries that still states what you altered (the plan's slices cannot see it).
- Your report holds each check with its command and exit code, the sections **Unread material** and **Searches not found or unclear** (each `none` where nothing), and what your method asks for. Return your status, your commits, a one-line check result and the report's path.

## Working copies (word for word from the cycle)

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
