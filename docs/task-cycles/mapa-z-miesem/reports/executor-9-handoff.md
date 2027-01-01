# Handoff — executor of Slice 9

Stage: `make-change`, method `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice".

- Slice base: 3f8d4b4b903f97219aa5d5e5dcd47377b2eaaa8d.
- Report path: `.runs/task-cycles/mapa-z-miesem/reports/executor-9-report.md`
- Your directory for working copies: `.runs/executor-9/`
- Your Change alters what a user sees: walk through it, or the part your Goal leaves to no later slice, as `.the-way/task-cycle/change/walkthrough.md` gives.

## Your section of the plan, word for word (`.runs/task-cycles/mapa-z-miesem/plan.md`)

### Slice 9 — the stew under health, and the warning of the send card

- **Goal:** While the stew works, the row „gulasz {n} min” stands under health, as the other dishes stand under the need they change; the explanation of health and the card of the stew in Wiedza say that „Uderz” deals 4 more damage and for how many minutes, and never speak of blows in general. The number, the action and the minutes come from the data of the dish. The send card warns „Mag nie oprawia zwierząt, więc tej mapy nie rozwiąże.” where those fed on the map eat only things that come from a carcass and the character could never do „Opraw”; both are computed, from the data of the group and of the things and from the skills that `couldEverDo` in `understanding.ts` reads, with the branch that opens the action not yet bought counting as could, and never from the name of an archetype. The sentence names the archetype sent, so a craftsman gets his own. Sending stays allowed. „Las — rozstaje” and every other map give no such warning. The agent walks both layouts: the row and the explanation on a map run after a stew, the card in Wiedza, the send card with a mage and with a cook: To do, 7 and 8.
- **Change:** `src/browser/view/body-row.ts` · `src/browser/view/knowledge-facts.ts` · `src/browser/view/send-lines.ts` · `tests/view/stew-dish.test.mjs` · `tests/view/send-lines.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `src/browser/sim/data/fed-people.ts` · `tests/view/mushrooms-dish.test.mjs` · `src/browser/sim/understanding.ts:170-215` couldEverMake, couldEverDo · `.runs/task-cycles/mapa-z-miesem/task.md:44-47` To do, 7 · `.runs/task-cycles/mapa-z-miesem/task.md:48-48` To do, 8 · `foundations/decisions.md:13172-13193` D-327 · `foundations/decisions.md:14538-14551` D-1027 · `foundations/part_map.md:3-35` browser-view · Foundation entries, rows 6, 8, 18 and 26
- **Model:** same — the slice reads much code and rules at once, and a wrong word or rule here shows only in a later slice
- **Risk:** none
- **Checks:** written first, failing: `tests/view/stew-dish.test.mjs` for the row, the explanation and the card of Wiedza, and cases of `send-lines.test.mjs` for a mage, a craftsman, a cook without the branch and „Las — rozstaje”; before each build or test at least 5 GB of memory free, the tests in 2 processes; `npm test -- tests/view/stew-dish.test.mjs`; `npm test -- tests/view/send-lines.test.mjs`; `npm test -- tests/view/body-row-dish.test.mjs`; `npm test -- tests/view/body-row.test.mjs`; `npm test -- tests/view/knowledge-facts.test.mjs`; `npm test -- tests/view/mushrooms-dish.test.mjs`; one headless browser with at least 6 GB of memory free, closed at the end
- **Depends on:** Slices 5 and 8 · Foundation entries, rows 8, 18 and 26

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 6 — Gulasz przez 180 minut gry dodaje 4 obrażenia do „Uderz”, każdą bronią, a nie do rzutu, kopnięcia, kontry ani czarów. — D-1023, D-144
- Settlements to record, row 7 — Pierwsza potrawa mięsna nazywa się „gulasz” i jest z 2 mięs i 1 grzyba. — D-1023
- Settlements to record, row 8 — Karta ostrzega postać, która nie umie oprawiać, przed mapą, na której karmi się tylko tym, co z tuszy; wysłać można. — D-1331

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 6 — 6. D-1023 — D-1023
- Foundation entries, row 8 — 8. D-327 — D-327
- Foundation entries, row 18 — 18. D-1027 — D-1027
- Foundation entries, row 26 — 26. D-450 — D-450

## After the merge of `main` (af77faf8b)

`main` brought the journey; line ranges of code and tests may have shifted, find a passage by its name. `reports/executor-4-report.md` of the record says what `knowledge-facts.ts` and `body-row.ts` lack for the stew.

Read the guideline files your section names whole, before your change.

## Current ranges of the foundation entries

The foundation step (commit 2b1479352) moved the lines of `foundations/decisions.md`; these hold in place of the ranges above. It wrote the card's warning as the new D-1331 (row 8; D-327 is unchanged) and the stew in the explanation of health into D-1027 (row 26; D-450 is unchanged).

- foundations/decisions.md:13224-13246 D-327
- foundations/decisions.md:14609-14627 D-1027
- foundations/decisions.md:13690-13704 D-1331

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
