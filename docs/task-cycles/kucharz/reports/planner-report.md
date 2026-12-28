# Planner report — Kucharz

- **Status:** done with concerns
- **Plan:** `docs/task-cycles/kucharz/plan.md`, 27 slices (1, 1b, 2-26)
- **Size report:** `docs/task-cycles/kucharz/plan-size.md`: every slice fits; 1, 13 and 16 fit by ranges of one file.
- **Checks made:** `slice_size.py` (exit 0). No test, build, foundation check or browser was run: the plan changes no product file.

## Where the task's words and the code at e3bcef95 differ

1. *Context* says the work at the camp is not in the game. It is (PR 284); the projected decision on it is D-1004.
2. The saved game version is 37, not 35. The plan fixes none.
3. No making at the camp takes or checks nature energy, and what the camp watches to pick again leaves the energy out for a making. „brak energii natury” exists there only inside „ognisko zgasło, brak energii natury”, untrue for a making beside a burning fire. The plan adds a stop of its own kind (Slice 13), which also enters the saved game.
4. A lack of the flint at the camp is told as the stop of the fire. The plan does the same for the lantern.
5. The archetype alone never decides about an action today (D-120: „An archetype opens character skills, not actions”). The lighting needs that exception, in a map run and in `campProgramFor` (Slice 8).
6. The program of the camp lets every archetype keep „Zasil”; the lantern lighting must not follow that.
7. D-560 also holds sentences on „Rozpal — piec” and on the camp, which the task's ready text leaves out. They have to stay.
8. The task lists D-539, D-120, D-380 and D-344 nowhere, though the change makes a sentence of each untrue or incomplete: a third script of joined sprites, the exception above, the order of the reasons, and „Latarenka zgasła” among „Świat”. So do two environment facts (icon titles), what the invariant icon-credits rests on, and the part build-tools of the part map.
9. The task tells of no short map check, but the figure changes the entry of `forestDeep` in the maps' data, so `AGENTS.md` asks for one before the merge (Slice 7).
10. `tests/sim/archetype-meeting.test.mjs` holds today that no map but Zbocze places a figure.
11. „wybór rzeczy w regule” is not in the game: no kind „Narzędzia” was found. That half of To do, item 11, has nothing to do now.

## Concerns

- **The drawings branch has no commits yet.** `task/kucharz-drawings` still points at e3bcef95; its files lie uncommitted in `.runs/drawing/wt`. The names in Slice 3 (`assets/sprites/cook-*.png`, `held-lantern.png`, `assets/sprite-sources/cook/`, `scripts/cook-sprites.mjs`) are those seen there; `tests/cook-sprites.test.mjs` was not there and its name is assumed after the craftsman's. Check them before dispatching Slice 3. `cook-breastplate*` lies among the same files, and `parts.json` of the first commit must not name the breastplate, or the script fails without it.
- **The entries before the code.** The tests quote sentences of the changed decisions. Where a new sentence can stand beside a quoted one, as D-290 does for „Idź — piec”, fewer quotations change; D-992's closed list and D-451's „No other action uses…” cannot avoid it. Slices 1 and 1b mend the quotations.
- **Failing tests across slices.** The item and the action come in Slices 9 and 10, and the tests that list them pass one group after another until Slice 26. The lists come from what earlier additions of items and actions changed, not from a run, so a file may prove passing or missing from them.
- **`carried-save.ts` stands at 795 of 800 code lines.** The plan expects no line there, since its defaults fill the new keys.
- **Merge with task/rzeczy-z-pieca.** It changes `items.ts` (it moves a part to another file), `pieces.ts`, `maps.ts`, the save version and the lists of tests. Where it merges first, bring it in at a boundary of slices, before Slice 9 if possible, and measure `program.ts`, `items.ts` and `maps.ts` against D-425 again. Its breastplate and pickaxe then need the cook's drawings kept aside.
- **Reading of the styleguide.** `AGENTS.md` asks for it before any file of browser-view changes. Slices 5, 24 and 25 (tests of the view alone), 3, 4 and 9 (sprites, one icon file each) and 10 (one word) do not read it whole, since its 144 000 characters pass the limit; it is under *Choices*.

## Guidelines missing or uncertain

- `guidelines/coding-node-script.md`, `guidelines/coding-simulation-module.md` and `guidelines/testing.md` list files by hand; the slices that add files hold those lists in *Change*.
- The skill `loop2-scene-art` speaks of the mage and the craftsman as all the characters; Slice 6 mends it.
- None was found missing.

## Order against the styleguide example

„Plan of a user-interface change” gives the environment and libraries, the values in their source, one screen, then its states. The plan follows it as far as it applies: no new library; the data and the simulation come first (Slices 4-19), then one place of the view at a time (20-23), with states and both layouts walked in each. The quotations and the move of code stand before, since they rest on nothing.

## Reach beyond the dispatch

Read only: the uncommitted file names in `.runs/drawing/wt`, and `plan.md` of the task rzeczy-z-pieca in its own worktree, as an example of form. Nothing was written there.

## Working copies

`.runs/planner/` held the template and the script that filled the ranges into the plan. It was removed. No worktree or clone was made.

**Unread material:**
- `foundations/decisions.md`: read in part, without all their rationale and rejected ways: D-52, D-119, D-120, D-123, D-126, D-128, D-199, D-206, D-271, D-310, D-340, D-344, D-380, D-425, D-438, D-446, D-447, D-470, D-477, D-484, D-487, D-539, D-540, D-548, D-552, D-982. The rest of *Decisions in play* was read whole.
- `docs/task-cycles/kucharz/index.md`: searched, not read whole, as the handoff says.
- `foundations/invariants.md`: the invariants the handoff names, whole; of the others only content-identifiers and a few names. icon-credits was read without the end of its long list of facts.
- `guidelines/styleguide-browser-view.md`: its headings and the example of a plan; the rest not read.
- `guidelines/coding-node-script.md`: nearly whole.
- The skills `loop2-play`, `loop2-balance` and `loop2-scene-art`: the sections the slices name.

**Searches not found or unclear:**
- The kind „Narzędzia” or a choice of things in a rule: not found in `src/browser`.
- A test of the cook's sprites on the drawings branch: not found yet.
- Whether a balance test fails when a third archetype enters the data: not run, so Slice 26 holds the three likely files.

## Open questions, with proposed answers

1. Rows 12-15 of the plan's *Foundation entries* are not in the accepted task. Proposed: write them, since the task settles their content and the decisions would otherwise be untrue.
2. `task/rzeczy-z-pieca` or this task first? Proposed: do not wait; bring main in at the first boundary of slices after it merges.

Neither holds up the first slice.
