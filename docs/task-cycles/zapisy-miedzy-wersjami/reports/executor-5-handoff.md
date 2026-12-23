# Handoff — executor of slice 5

You are the executor of one slice of a planned change. The person who requested this cycle has delegated intermediate choices to the orchestrator; send questions to the orchestrator, never to the human.

- Worktree (work from its root): `the worktree of the task`, branch `task/zapisy-miedzy-wersjami`.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant is "a slice, or the retry of a slice".
- Frozen task: `.runs/task-cycles/zapisy-miedzy-wersjami/task.md` (the passages your slice needs are copied below; you do not open the plan).
- Report path: `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-5-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-5/`
- Commit by path on the branch, messages in English in the manner of `git log`. Do not push.
- Node tests run one run at a time: never start two test commands at once, and run your focused checks only, never the whole gate (`npm test` with no file) and no full `progression` measurement.
- Trust boundary: yes for the load of a saved game state, the reader and `src/server/**`. No operation that cannot be undone.
- The other files of the record directory are not yours to read.

## Your slice, copied from the plan

### Slice 5 — the words of a program's element composed in the simulation

- **Goal:** The simulation can compose the name of an action or a condition as the player reads it, from pieces:
  a label, a number with its unit, a target. The reader of Slice 12 needs that for an element the data
  no longer hold whole, and the simulation may import nothing of the view. A new
  `src/browser/sim/element-words.ts` holds `targetName` and `tenths`, moved from
  `item-target-pick.ts` and `body-row.ts`, and one function for an action and one for a condition
  that put the pieces together; `rule-sentence.ts` builds its sentences with them. Behaviour does not
  change, neither file re-exports what moved, and every import points at the new place. A case written
  first: „Zapas poniżej 8 szt. · Patyk”, „Wytwórz — Opatrunek”, „Puste — Głowa” and a number with a
  decimal comma come out of the pieces, and a piece left out leaves no separator behind. The user sees
  nothing change.
- **Change:** `src/browser/sim/element-words.ts` · `src/browser/view/item-target-pick.ts` · `src/browser/view/body-row.ts` · `src/browser/view/rule-sentence.ts` · `src/browser/view/rule-picks.ts` · `src/browser/view/knowledge-facts.ts` · `tests/sim/element-words.test.mjs` · `stryker.config.json`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `guidelines/coding-simulation-module.md` · `src/browser/sim/data/conditions.ts` · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:80-86` When the reader makes one
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/element-words.test.mjs` · `npm test -- tests/view/program-editor.test.mjs` · `npm test -- tests/view/rule-editor.test.mjs` · `npm test -- tests/view/rule-picks.test.mjs` · `npm test -- tests/view/body-row.test.mjs` · `npm test -- tests/view/knowledge-facts.test.mjs` · `npm run typecheck`
- **Depends on:** Slice 4

## Current ranges of the foundation entries

These hold where they differ from the ranges in the copied section. Read each whole.



## Passages the slice's Read names

### From `spec.md`, lines 80-86

When the reader makes one:

- An action, or a condition that is no list, whose `kind` is a text and which the check of a stored element refuses — the kind is gone, its target is gone, the verb no longer takes that target, or its number is unreadable — becomes a gone part.
- Its name is composed as the player reads that element today: label, number and target. A piece the data no longer hold takes the name of its former row, and with no row its raw identifier. An unreadable number or target is left out.
- An element renamed in the data, target included, is translated to its new identifier and works on; no gone part is made.
- What has no text `kind`, is no list, is nested deeper than the bound or would have a name over 100 characters cannot be named. Its program is lost and named in „Przepadło”.
- A trip position whose item is gone or unknown and whose count is good becomes a gone part; two of one name in one list become one with the counts added (see *Numbers*). A position with no readable item text or a bad count costs its program.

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
