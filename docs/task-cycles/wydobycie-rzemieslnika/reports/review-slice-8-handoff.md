# Handoff — reviewer of slice 8

The person who requested this task cycle has delegated intermediate choices to the orchestrator. You never ask a human; your questions come back to the orchestrator in your answer.

- **Worktree (your working root):** `the worktree's root`, branch `task/wydobycie-rzemieslnika`. `npm ci` has been run there.
- **Method:** `.the-way/task-cycle/review/SKILL.md`; you review a slice you did not make.
- **Stage and boundary:** review the range a15d4fec..2d1ef4c1 (slice 8 of the plan); read-only, no commit.
- **Task and spec** (read only the passages your section names): `.runs/task-cycles/wydobycie-rzemieslnika/task.md`, `.runs/task-cycles/wydobycie-rzemieslnika/spec.md`; the plan is `.runs/task-cycles/wydobycie-rzemieslnika/plan.md`.
- **Two questions at start:** trust boundary yes for the saved game and the asset folders (your section's *Risk* says whether it is yours); irreversible operation no.
- **Decision numbers** D-959 to D-969 are still free for this task.
- **Directory for working copies:** `.runs/review-slice-8/`.
- **Report path:** `.runs/task-cycles/wydobycie-rzemieslnika/reports/review-slice-8-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it as a file.

## What you get beside the slice

- The executor's report: `.runs/task-cycles/wydobycie-rzemieslnika/reports/executor-8-report.md`.
- The risk the slice carries: a trust boundary, program-check.ts, which reads programs from saved games; check crafted input at it.

## The slice's section of the plan, word for word

### Slice 8 — the actions „Odłup” and „Rozłup” are declared

- **Goal:** Names used in every slice: the material „ruda” is `ore`, the tool „kilof” is `pickaxe`, „osełka” is `whetstone`, „Odłup” is `chip`, „Rozłup” is `split`, the skill „Wydobycie” is `extraction`, the maps „Zbocze — żleb” and „Zbocze — żleb II” are `slopeGully` and `slopeGully2`. Two kinds of ordinary action, `chip` „Odłup” and `split` „Rozłup”, each with a resource as its target, stand in the types and in the data, in the group „Zbieranie”, right after „Obchód”. „Odłup” is revealed by the tile that holds ore; „Rozłup” enters with the tree „Wydobycie”, as „Obchód” enters with its own. Their targets are the resources whose item carries the property of extraction; the targets of „Zbierz” and „Obchód” become the resources whose item does not; „Idź”, „Wyczuj” and the condition „Tu leży mniej niż” take all. The program check accepts and refuses by these targets, so „Zbierz — ruda” is refused. The time of both is the one of the material (15), not a number of the action, less the branches that shorten it. Until slice 11 the refusal and the effect are missing: `worldRefusal` refuses both kinds with the words „w ręku: nic” in every case, so no program can start them. The table of nouns in `rule-fault-words.ts` names every kind, so it gets both here: „Odłupanie” and „Rozłupanie”. The descriptions follow the style of the neighbours and name no archetype. This slice only declares and writes no test; slices 9 and 11 test it. Tests left failing where they list every action: `tests/sim/data.test.mjs`, `tests/sim/former-names.test.mjs`, `tests/sim/program-closed-lists.test.mjs` until slice 9; `tests/view/icons.test.mjs` and, where it breaks, `tests/view/icon-credits.test.mjs` until slice 21; `tests/view/doing-movements.test.mjs` until slice 17; `tests/view/rule-picks.test.mjs`, `tests/view/rule-pick-view.test.mjs` until slice 19.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/data/actions.ts` · `src/browser/sim/action-targets.ts` · `src/browser/sim/program-check.ts` · `src/browser/sim/run.ts` · `src/browser/sim/program.ts` · `src/browser/view/rule-fault-words.ts`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-53` simulation · `guidelines/coding-content-data.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-35` browser-view · `foundations/decisions.md:11935-11976` D-290 · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:40-44` To do, item 2 · `.runs/task-cycles/wydobycie-rzemieslnika/spec.md:40-47` 1. How the data mark a material as taken by extraction alone · `src/browser/sim/program.ts:660-785` worldRefusal · `src/browser/sim/program.ts:30-84` the imports · `foundations/invariants.md:236-245` content-identifiers · `foundations/invariants.md:363-372` program-closed-lists · Foundation entries, rows 1 and 27
- **Model:** same — the compiler asks seven files at once
- **Risk:** trust boundary — `program-check.ts`, which reads the programs of a saved game
- **Checks:** `npm run build` · `npm test -- tests/sim/actions.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 1 and 6 · Foundation entries, rows 1 and 27

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — new: extraction — what takes ruda, with what, at which cost, chance and practice — D-953
- Foundation entries, row 27 — D-290 — the group and place of the two actions — D-290

## Current ranges of the foundation entries your section names (where they differ from the plan's, these hold)

- D-290: foundations/decisions.md:11847-11872
- content-identifiers: foundations/invariants.md:236-245
- program-closed-lists: foundations/invariants.md:363-372

Ranges of code and test files are as of the base commit; earlier slices may have moved them, so find a passage by the name the section gives.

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

## Rules of the human for this cycle

- Never remove `node_modules`, or any directory you did not make; never touch `.runs/worktrees/martwa-strefa-proba` or `.runs/worktrees/pakowanie-proba`.
- Before any test or build, at least 5 GB of memory must be free; at most 2 test processes at once; `tests/quality`, `npm ci` and larger test batches always in the background through `python .runs/heavy/heavy.py -- <command>`; no full gate locally.
- Do not read `cycle.md` or other agents' files in the record directory, save those this handoff names.
- Heavy runs of the balance instrument and of the cycle's trial script count as test batches: run them through the same queue, in the background, at most 2 worker processes at once per run.
- One browser at a time, headless, only with at least 6 GB of memory free.
