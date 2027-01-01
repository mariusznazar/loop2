# Handoff — executor of Slice 8

Stage: `make-change`, method `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice".

- Slice base: 34448f63df5e8ea5601d497929d35daf5275fe44.
- Report path: `.runs/task-cycles/mapa-z-miesem/reports/executor-8-report.md`
- Your directory for working copies: `.runs/executor-8/`
- Your Change alters what a user sees: walk through it, or the part your Goal leaves to no later slice, as `.the-way/task-cycle/change/walkthrough.md` gives.

## Your section of the plan, word for word (`.runs/task-cycles/mapa-z-miesem/plan.md`)

### Slice 8 — the end window, the warning of a change and the drawing of the map name those on it

- **Goal:** With the group of the map as in Slice 7: on „Las — wykrot” the end window reads „najdłużej najedzone rysie …”; the warning under a rule edited in the copy „Zmiana zeruje passę i czas najedzonych rysiów.”; the drawing of the map shows the icon `lynx` and its label for a screen reader and the list of tiles say „rysie”; the row under the body and its label say „Rysie”. On „Las — rozstaje” every word and icon stays. `FED_GROUP`, the other name of the row `wanderers`, has no reader left and goes from `fed-people.ts`. The agent walks these places on „Las — wykrot” in both layouts: To do, 5 and 9.
- **Change:** `src/browser/view/end-window-lines.ts` · `src/browser/view/rule-editing.tsx` · `src/browser/view/terrain-picture.ts` · `src/browser/view/tile-list.ts` · `src/browser/view/fed-lines.ts` · `src/browser/view/fed-row.tsx` · `src/browser/sim/data/fed-people.ts` · `tests/view/fed-group-words.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `src/browser/sim/fed.ts` · `src/browser/view/status-row.ts` · `.runs/task-cycles/mapa-z-miesem/task.md:41-42` To do, 5 · `.runs/task-cycles/mapa-z-miesem/task.md:49-52` To do, 9 · `foundations/decisions.md:12742-12754` D-302 · `foundations/decisions.md:13640-13680` D-19 · `foundations/part_map.md:3-35` browser-view · Foundation entries, rows 16, 17 and 25
- **Model:** same — the slice reads much code and rules at once, and a wrong word or rule here shows only in a later slice
- **Risk:** none
- **Checks:** written first, failing: `tests/view/fed-group-words.test.mjs`, which holds each of these words and the icon for both maps; before each build or test at least 5 GB of memory free, the tests in 2 processes; `npm test -- tests/view/fed-group-words.test.mjs`; `npm test -- tests/view/fed-end-window.test.mjs`; `npm test -- tests/view/fed-terrain.test.mjs`; `npm test -- tests/view/fed-row.test.mjs`; `npm test -- tests/view/rule-editing.test.mjs`; `npm test -- tests/view/icons.test.mjs`; `git grep -n 'FED_GROUP\b' -- src tests balance` finds nothing; one headless browser with at least 6 GB of memory free, closed at the end
- **Depends on:** Slices 6 and 7 · Foundation entries, rows 16, 17 and 25

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 16 — 16. D-302 — D-302
- Foundation entries, row 17 — 17. D-19 — D-19
- Foundation entries, row 25 — 25. D-368 — D-368

## After the merge of `main` (af77faf8b)

`main` brought the journey and „Idź — obóz”. Line ranges of code and tests in your section may have shifted; find a passage by its name. The report of the merge is `.runs/task-cycles/mapa-z-miesem/reports/merge-1-report.md`. Slice 7 made the requirement of the fed carry its group (`reports/executor-7-report.md`, which names the places still holding the wanderers' word and icon).

Read the guideline files your section names whole, before your change.

## Current ranges of the foundation entries

The foundation step (commit 2b1479352) moved the lines of `foundations/decisions.md`; these hold in place of the ranges above. It wrote the card's warning as the new D-1331 (row 8; D-327 is unchanged) and the stew in the explanation of health into D-1027 (row 26; D-450 is unchanged).

- foundations/decisions.md:12792-12807 D-302
- foundations/decisions.md:13709-13750 D-19

## Common terms of every dispatch of this cycle

- The person who requested this cycle delegated intermediate choices to the orchestrator. Send questions back to the orchestrator; never ask the human.
- Worktree (work from its root, run nothing from the main checkout): ``. The pinned the-way is its `.the-way`. Product rules: its `AGENTS.md`.
- Base of the task: `main` 396d8ab681d781df26b809694cf650bb1ddcce36, branch `task/mapa-z-miesem`.
- Frozen task: `.runs/task-cycles/mapa-z-miesem/task.md`.
- Step 4: trust boundary yes (saved-game reading files of `simulation`, picture and icon files under `assets/`); irreversible operation no; no open design choice; no reserved choice.
- `cycle.md` and the other files of the record directory are not yours to read unless this handoff names them. Your report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Sketches of the refinement, outside the worktree, read only: `.runs/refine/mapa-z-miesem/` (`zwierzeta-do-wyboru.png` and `zwierzeta.py`: lynx drawings, variant A; `ikony-do-wyboru.png` and `ikony.py`: the icon grids).

### Working copies (word for word from the cycle's skill)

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

### Rules of this computer (from the person who started the cycle; they bind)

- Do not run the whole test set, `npm test`, or the whole directories `tests/sim` and `tests/view` on this computer. Run only the test files that concern your change. A full run is GitHub's: the orchestrator orders it.
- Before every test run and build, check that at least 5 GB of memory is free. Run tests in 2 processes.
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- Wait for a result by a loop on a condition, never by a fixed sleep.
- Split a `sweep` or any other replay of many seeds into parts and run them side by side.
- A measurement of a map goes to GitHub (`measure-progression.yml`), not to this computer.
- Break code on purpose only together with the test that must catch it.
- Do not run the full gate locally: the CI run on the request is enough.
- A browser: one at a time, headless, with at least 6 GB free.
- Other sessions work beside this one; session `loop2-przebieg-podrozy` takes save version 49. Where this change needs a new save version it takes 50, raised at the end after `main` is merged.
