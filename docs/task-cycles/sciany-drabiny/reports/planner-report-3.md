# Planner report 3 — split of the slices grown past their limit, task cycle `sciany-drabiny`

- **Status:** done
- **Plan:** `.runs/task-cycles/sciany-drabiny/plan.md`, now 35 slices: Slices 21b and 21c are added after Slice 21.
- **Size report:** `.runs/task-cycles/sciany-drabiny/plan-size.md`. Every slice fits; `python -B .the-way/task-cycle/slice_size.py .runs/task-cycles/sciany-drabiny/plan.md` exits 0.

## What moved

Each addition stays owned by exactly one slice.

### Slice 6 (was 11 files, now 10)

- The work moved out is `startOf` in `balance/engine.mjs`, which packs the instrument's trip by the backpack's height. It goes to **Slice 11**:
  - Slice 11's *Change* gains `balance/engine.mjs`.
  - Its *Goal* gains a bullet for `startOf`.
  - Its *Read* gains D-64 and `src/browser/sim/character.ts`.
  - Its *Checks* gain `tests/balance/agreement.test.mjs` and `tests/balance/engine.test.mjs`.
- Slice 6's *Goal* says that until Slice 11 the instrument packs by the carrying capacity. No reference program wears the item before Slice 15, so no measurement or agreement test is affected in between. `tests/balance/agreement.test.mjs` stays in Slice 6's *Checks* and passes there.
- Slice 6 keeps the orchestrator's comment fixes, `src/browser/sim/types.ts` among them.
- `guidelines/coding-balance-instrument.md` and the balance-tools part of the part map leave Slice 6's *Read*. D-188 and D-439 join it, the decisions behind row 29.

### Slice 5 (was 150 386 tokens, now 146 608)

D-183 and D-65 leave its *Read*. Report 2 found that neither names anything this slice changes: D-183 names no cap, and D-65's cap is the height that row 6 sets. Row 29 joins its *Read*, for the quotations of D-188 and D-439 the orchestrator gave it.

### Slice 13 (was 171 534 tokens, now 148 520)

- The orchestrator's addition — the list of the game's maps for `--map` in both copies of the `loop2-balance` skill — moves to **Slice 14**, which already reads that skill.
- Slice 14's *Goal* names the three walls in the form of that list, and its *Change* gains both copies of the skill. `tests/agent_workflow/test_loop2_balance_skill.py` moves to Slice 14's *Checks*.
- Slice 13's *Goal* says the list is Slice 14's.
- Row 30 joins Slice 13's *Read* and *Depends on*.
- D-449 and D-133 leave Slice 13's *Read*, to bring it under the limit. Slice 13 sets no number that D-449 names. The form of the sentence of the solving condition (D-133) is shown by the existing data rows it extends.

### Slice 21 (was 172 636 tokens, now 137 051)

The quotations of D-188 in the view's tests are split off:

| Slice | Changes | Size note |
|---|---|---|
| **21b** | `tests/view/trip.test.mjs` and `tests/view/end-window.test.mjs` | fits by ranges of end-window |
| **21c** | `tests/view/run-header.test.mjs` | fits |

- Each slice reads the styleguide, `guidelines/testing.md`, row 29 and D-188.
- Each slice runs its tests and the foundation check, which must report no quotation of D-188 in its files.
- Slice 21 keeps the three view modules, and row 29 joins its *Read*.
- The order is 21 → 21b → 21c → 22; Slice 22 now depends on 21c.

### Rows of *Foundation entries*

- Row 6 is now also needed by Slices 11 and 21.
- Row 29 is now also needed by Slices 21b and 21c.
- In *Coverage*, *To do* 1 now names Slice 11 for `startOf`.

No failing test changed owner. The quotations the foundation check reports between the foundation step and their slices are D-188 and D-439:

| File | Fixed in |
|---|---|
| `tests/sim/trip.test.mjs`, `tests/sim/judging.test.mjs` | Slice 5 |
| `tests/sim/pieces-transfer.test.mjs` | Slice 8 |
| `tests/view/trip.test.mjs`, `tests/view/end-window.test.mjs` | Slice 21b |
| `tests/view/run-header.test.mjs` | Slice 21c |
| `tests/view/maps-screen.test.mjs` | Slice 28 |

## Ranges refreshed

- Every `foundations/decisions.md:<first>-<last>` of the plan's *Read* fields was rewritten from the current headings of `foundations/decisions.md` at head 8d62b254: 82 ranges changed and none was missing. This covers every slice, not only those I touched; the orchestrator gives current ranges at each dispatch anyway.
- The ranges in `foundations/invariants.md` and `foundations/part_map.md` did not move.
- `foundations/environment_facts.md:427-432` (game-icons-hatchet-title) did not move. The two new facts stand at 433-438 (game-icons-trash-can-title) and 439-444 (game-icons-knapsack-title); Slices 1 and 2 name them through rows 20 and 21.

The foundation and the product's files are untouched.

## Working copies

`.runs/planner/` held:
- the table of current ranges;
- four small editing scripts;
- the size reports of this split.

All of it is removed. No worktree or clone was made.

## Checks run

| Command | Exit code |
|---|---|
| `python -B .the-way/task-cycle/slice_size.py .runs/task-cycles/sciany-drabiny/plan.md` (after the moves) | 1 — Slice 13 at 151 084 tokens |
| the same, after D-449 left Slice 13's *Read* | 1 — Slice 13 at 150 126 tokens |
| the same, after D-133 left Slice 13's *Read*, and again after the edits of the rows and *Coverage* | 0 |

No test of the product was run.

**Unread material:** `reports/foundation-report.md` and `reports/foundation-report-2.md` were not read. The plan's edits by the orchestrator (the diff against `.runs/orchestrator/plan.before-edit1.md`) gave what I needed of them. The words the foundation step gave D-188, D-439 and D-466 were not read either: the slices name the entries by row and range and do not quote them.

**Searches not found or unclear:** whether each quotation of D-188 in the view's tests actually breaks. The orchestrator's addition says they are brought to row 29's words. Slices 21b and 21c keep a line unchanged where it still begins a binding sentence word for word, and their reports say which.
