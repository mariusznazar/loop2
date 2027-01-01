# Handoff — executor of Slice 7

Stage: `make-change`, method `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice".

- Slice base: af77faf8b4a1c53f6393161296e55304faeb3ad4.
- Report path: `.runs/task-cycles/mapa-z-miesem/reports/executor-7-report.md`
- Your directory for working copies: `.runs/executor-7/`
- Your Change alters what a user sees: walk through it, or the part your Goal leaves to no later slice, as `.the-way/task-cycle/change/walkthrough.md` gives.

## Your section of the plan, word for word (`.runs/task-cycles/mapa-z-miesem/plan.md`)

### Slice 7 — the page of a map and the header name those on it

- **Goal:** The words come from the group of the map, by the one function of `fed.ts` that gives it (Slice 3), and not from a constant. On „Las — wykrot” the page reads „Do nakarmienia: 2 rysie” and, in „Teren”, „rysie — widać od wejścia”; the bar of the goal and the header read „Najedzone rysie”; the facts of a row in the lists „360 min najedzone rysie”. On „Las — rozstaje” every word stays, with „Najedzeni wędrowcy” and „240 min najedzeni wędrowcy”. The requirement of the fed carries what its text needs from the map, so `status-row.ts` holds no word of its own; the end window, which reads the same text, follows in Slice 8. The sentences of the styleguide that call them „wędrowcy” as a general word say that the word is that of the map's group, those of „Idź — wędrowcy” read „Idź — podopieczni”, and that of the scene says the log belongs to the wanderers alone (lines 1029, 1250, 1252, 1328, 1342, 1368 and 1369). The page and the header of „Las — wykrot” are walked by this slice in both layouts: To do, 5.
- **Change:** `src/browser/view/map-lines.ts` · `src/browser/view/catalog-lines.ts` · `src/browser/view/status-row.ts` · `src/browser/sim/solving.ts` · `tests/view/fed-map-lines.test.mjs` · `tests/view/fed-header.test.mjs` · `guidelines/styleguide-browser-view.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `src/browser/sim/data/fed-people.ts` · `src/browser/sim/fed.ts` · `.runs/task-cycles/mapa-z-miesem/task.md:37-40` To do, 4 · `.runs/task-cycles/mapa-z-miesem/task.md:41-42` To do, 5 · `foundations/decisions.md:13623-13634` D-1094 · `foundations/decisions.md:6576-6614` D-133 · `foundations/invariants.md:1278-1286` rule-state-from-pick · `foundations/part_map.md:3-35` browser-view · Foundation entries, rows 14 and 15
- **Model:** same — the slice reads much code and rules at once, and a wrong word or rule here shows only in a later slice
- **Risk:** none
- **Checks:** written first, failing: the cases of the lynx map in `fed-map-lines.test.mjs` and `fed-header.test.mjs`, those of „Las — rozstaje” unchanged; before each build or test at least 5 GB of memory free, the tests in 2 processes; `npm test -- tests/view/fed-map-lines.test.mjs`; `npm test -- tests/view/fed-header.test.mjs`; `npm test -- tests/view/status-row.test.mjs`; `npm test -- tests/sim/fed-goal.test.mjs`; `npm test -- tests/view/map-lines.test.mjs`; `npm test -- tests/view/catalog-lines.test.mjs`; the last two fail only in the lists that Slice 5 names; `python -B .the-way/elements/common/foundation_check.py`; one headless browser with at least 6 GB of memory free, closed at the end
- **Depends on:** Slice 5 · Foundation entries, rows 14 and 15

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 14 — 14. D-1094 — D-1094
- Foundation entries, row 15 — 15. D-133 — D-133

## After the merge of `main` (af77faf8b)

`main` brought the journey and „Idź — obóz”. Line ranges of code, tests and the styleguide in your section may have shifted; find a passage by its name. `guidelines/styleguide-browser-view.md` names „Idź — obóz” beside „Idź — wędrowcy” near line 1342: keep it. The report of the merge is `.runs/task-cycles/mapa-z-miesem/reports/merge-1-report.md`.

## Current ranges of the foundation entries

The foundation step (commit 2b1479352) moved the lines of `foundations/decisions.md`; these hold in place of the ranges above. It wrote the card's warning as the new D-1331 (row 8; D-327 is unchanged) and the stew in the explanation of health into D-1027 (row 26; D-450 is unchanged).

- foundations/decisions.md:13675-13689 D-1094
- foundations/decisions.md:6580-6619 D-133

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
