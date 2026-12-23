# Handoff: executor of slice 13

The person who requested this task cycle has delegated intermediate choices to the orchestrator.

- Worktree (work from its root): the worktree's root, base of your slice: 46a81f11
- Method: `.the-way/task-cycle/change/SKILL.md` — read it whole; your variant is "a slice, or the retry of a slice".
- Your section of the plan stands below, word for word; its *Read* is your selection. Line ranges of code, tests and guidelines in it were measured before earlier slices: where they moved, find the passage by the name given. The current ranges of the foundation entries stand below and hold over the plan's.
- The frozen task, the spec and the plan lie in `docs/task-cycles/mechanizm-zamowien/` (`task.md`, `spec.md`, `plan.md`); read the passages your *Read* names, copied below.
- Write your report to `docs/task-cycles/mechanizm-zamowien/reports/executor-13-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file; only if the write is refused, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-13/`
- `cycle.md` and the other files of the record directory are not yours to read unless named here.
- Limits on running checks, set by the person who started the cycle: do not run the full gate (`npm test` with no argument). One test file is `npm test -- <path>`. Run one test run at a time and at most 3 test processes (`--test-concurrency=3` where you call `node --test` yourself); run long commands in the background. No `progression` measurement. A browser only one at a time, headless, with at least 6 GB of memory free. Never run anything that opens a window on the screen.
- `node_modules` is installed in the worktree. Commit your work by path, in English, in the form of the repository's history.
- Other agents and sessions work in other worktrees: write only in yours.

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

## Your slice

### Slice 13 — on an order the rule panel says that a change ends the count too

- **Goal:** The bottom of the editing of a rule or a group of the copy a map run carries out reads „Zmiana zeruje passę i licznik zamówienia.” on an order (a map whose solving condition has the field `madeHere`, which the function of `src/browser/sim/made-here.ts` that lists the items a map asks for tells), and „Zmiana zeruje passę tego przejścia.” on any other map, as today; a saved program still has neither. `RuleEditingBottom` in `src/browser/view/rule-editing.tsx` gets, beside the fact that the program is a copy, whether the map of the run is an order; `src/browser/view/rule-panel.tsx` reads it from the map of the run. The styleguide's point on that sentence in the section „Program editor and the editing of a rule” names both. `tests/view/rule-editing.test.mjs` gets the cases on a laid map (helper `tests/sim/laid-map.mjs` of slice 1), for a rule and for a group, which start red; the case of a map that is no order stays. No map of the game is an order, so the running game shows nothing new and there is nothing to walk through.
- **Change:** `src/browser/view/rule-editing.tsx` · `src/browser/view/rule-panel.tsx` · `guidelines/styleguide-browser-view.md` · `tests/view/rule-editing.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Behaviour, not implementation · `guidelines/testing.md:282-563` AI in tests to the end · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md:1-104` the opening, Roles and the first rules · `guidelines/styleguide-browser-view.md:1517-1542` Program editor and the editing of a rule · `docs/task-cycles/mechanizm-zamowien/task.md:42-42` To do, point 4, the rule panel · `docs/task-cycles/mechanizm-zamowien/task.md:343-343` Settlements to record, the rule panel · `docs/task-cycles/mechanizm-zamowien/spec.md:166-166` Decision 12, the rule panel · `foundations/decisions.md:11447-11462` D-302 · src/browser/sim/made-here.ts, whole, which slice 5 creates · tests/sim/laid-map.mjs, whole, which slice 1 creates
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/rule-editing.test.mjs` · `npm test -- tests/view/rule-editor.test.mjs` · `npm test -- tests/view/program-panel.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 1, 5 and 11 · Foundation entries, rows 7 and 17

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 7 — D-302: the sentence of the rule panel on an order — D-302
- Foundation entries, row 17 — glossary term „zamówienie”, the order — order map

The plan's measure gave this slice `fits by ranges of guidelines/styleguide-browser-view.md`: read that file by the ranges named, not whole.

## Current ranges of the foundation entries

- D-302: `foundations/decisions.md:11467-11483`

## Passages of the task and the spec your *Read* names

### docs/task-cycles/mechanizm-zamowien/task.md:42-42 — To do, point 4, the rule panel

   - Uwaga w panelu reguły brzmi na mapie z zamówieniem „Zmiana zeruje passę i licznik zamówienia.” (D-302), a na innych mapach jak dziś. Światło sceny, najdłuższa passa w oknie końca i wpis kroniki o przerwanej passie zostają jak dziś (D-316, D-135, D-368, D-341), bo każde zamówienie ma passę (Q6 b).
### docs/task-cycles/mechanizm-zamowien/task.md:343-343 — Settlements to record, the rule panel

| 6 (7) | Uwaga w panelu reguły brzmi na mapie z zamówieniem „Zmiana zeruje passę i licznik zamówienia.” Wybór człowieka. | sentence of D-302 | Q7 (a) i Q11 (11.5), z *Not chosen* | dzisiejszą uwagę o samej passie |
### docs/task-cycles/mechanizm-zamowien/spec.md:166-166 — Decision 12, the rule panel

- **Rule panel.** The bottom of the editing of a copy gets, beside the fact that it is a copy, whether the map of the run is an order, and picks one of the two sentences. A saved program still has none.
