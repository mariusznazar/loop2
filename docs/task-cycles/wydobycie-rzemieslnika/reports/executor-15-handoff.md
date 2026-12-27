# Handoff — executor of slice 15

The person who requested this task cycle has delegated intermediate choices to the orchestrator. You never ask a human; your questions come back to the orchestrator in your answer.

- **Worktree (your working root):** `the worktree's root`, branch `task/wydobycie-rzemieslnika`. `npm ci` has been run there.
- **Method:** `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice".
- **Stage and boundary:** slice 15 of the plan and no other; commit your work; no review, no push.
- **Task and spec** (read only the passages your section names): `.runs/task-cycles/wydobycie-rzemieslnika/task.md`, `.runs/task-cycles/wydobycie-rzemieslnika/spec.md`; the plan is `.runs/task-cycles/wydobycie-rzemieslnika/plan.md`.
- **Two questions at start:** trust boundary yes for the saved game and the asset folders (your section's *Risk* says whether it is yours); irreversible operation no.
- **Decision numbers** D-959 to D-969 are still free for this task.
- **Directory for working copies:** `.runs/executor-15/`.
- **Report path:** `.runs/task-cycles/wydobycie-rzemieslnika/reports/executor-15-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it as a file.
- **Every new `tests/sim/*.test.mjs` file** goes into the list `tap.testFiles` of `stryker.config.json` in the same slice, which then holds that file beyond its *Change*; do not turn the list into a pattern.
- **node_modules:** do not install them in a working copy that you later remove (the human's rule: nobody deletes node_modules); where a base run needs such a copy, leave the copy and name it as left.

## Your section of the plan, word for word

### Slice 15 — the condition of extracted pieces solves a map and has words of its own, the rule panel’s included

- **Goal:** The solving requirements hold a kind of extracted pieces, after the made ones, met when the count of the map run reaches the number; `status-row.ts` names every kind, so both change together. The words: the bar in the header „Wydobyte tutaj: ruda {n}/{m}”; „Cel” on the page of a map the bar „Wydobyte tutaj: ruda” with „0 / {m}”, the icon of ore and the sentence of the same minute that an order has; the catalogue „{m} × Ruda do wydobycia” where an order says „do zrobienia”; the warning before a send „Mag nie wydobywa rudy, więc tej mapy nie rozwiąże.”, which follows from `couldEverExtract` and never from the name of the archetype, and which the craftsman does not see. An archetype’s word and the material’s genitive come from the data. No map of the game asks for ore yet, so slice 20 makes the walk of the catalogue, of „Cel”, of the warning and of the bar (task, To do, item 6). The styleguide’s rules of the screen Mapy get the words „do wydobycia” and „Wydobyte tutaj” beside those of an order. First failing test: a made-up map that asks for 2 ore is solved when the second one is counted and its streak stands. The rule panel says it too: on a map whose condition asks for extracted pieces the panel of the copy a map run carries out reads „Zmiana zeruje passę i licznik wydobycia.”, at the editing of a rule and of a group; an order keeps „Zmiana zeruje passę i licznik zamówienia.” and every other map its own sentence. Today `rule-panel.tsx` takes a map for an order wherever `askedItems` gives an item, and since slice 10 that function gives ore too, so the panel asks what the condition holds. Slice 20 makes the walk (spec, decision 6). The styleguide’s sentence on the two texts of the panel gets the third. The test of this sentence, on a made-up map that asks for ore, stands in `tests/view/extraction-words.test.mjs` too; `tests/view/rule-editing.test.mjs` keeps holding the sentences of the other maps, unchanged.
- **Change:** `src/browser/sim/solving.ts` · `src/browser/view/status-row.ts` · `src/browser/view/map-lines.ts` · `src/browser/view/catalog-lines.ts` · `src/browser/view/send-lines.ts` · `src/browser/sim/data/resources.ts` · `tests/view/extraction-words.test.mjs` · `guidelines/styleguide-browser-view.md` · `src/browser/view/rule-panel.tsx` · `src/browser/view/rule-editing.tsx`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-35` browser-view · `guidelines/testing.md` · `foundations/decisions.md:6583-6628` D-133 · `foundations/decisions.md:12406-12452` D-327 · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:73-73` To do, item 6 · `.runs/task-cycles/wydobycie-rzemieslnika/spec.md:86-93` 5. The count of extracted pieces extends the count of made pieces · `tests/sim/order-fixture.mjs` · `tests/view/order-header.test.mjs:1-60` how the tests lay an order · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-53` simulation · `guidelines/coding-content-data.md` · `src/browser/view/rule-panel.tsx:440-500` where the panel takes a map for an order · `foundations/decisions.md:12034-12049` D-302 · `.runs/task-cycles/wydobycie-rzemieslnika/spec.md:95-101` 6. What the rule panel says on a map with ore · Foundation entries, rows 12, 13 and 14
- **Model:** same — raised by the orchestrator at the plan's review: its reading stands near the size limit and it shapes data or saved state that later slices build on
- **Risk:** none
- **Checks:** `npm test -- tests/view/extraction-words.test.mjs` · `npm test -- tests/view/order-header.test.mjs` · `npm test -- tests/view/order-maker-warning.test.mjs` · `npm test -- tests/sim/completion.test.mjs` · `python -B .the-way/elements/common/foundation_check.py` · `npm test -- tests/view/rule-editing.test.mjs`
- **Depends on:** Slices 7, 10 and 11 · Foundation entries, rows 12, 13 and 14

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 12 — D-133 — the bar „Wydobyte tutaj” — D-133
- Foundation entries, row 13 — D-327 — „Cel” and the warning in the words of extraction — D-327
- Foundation entries, row 14 — D-302 — the sentence of the rule panel on a map with ore — D-302

## Current ranges of the foundation entries your section names (where they differ from the plan's, these hold)

- D-133: foundations/decisions.md:6571-6609
- D-327: foundations/decisions.md:12283-12304
- D-302: foundations/decisions.md:11930-11944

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
