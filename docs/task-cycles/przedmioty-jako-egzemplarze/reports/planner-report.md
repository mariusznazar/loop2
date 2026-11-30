Status: done with concerns · Commits: none · Check: `slice_size.py` exit 0, all 14 slices fit (slices 2 and 8 by ranges of `tests/sim/saved-game.test.mjs`, slice 10 by ranges of `tests/view/world-area.test.mjs`); nothing failed, and no product test was run, since the planner writes no code · **Unread material:** the decisions the plan changes were read through their binding sentences in the orchestrator's index; of their fields I opened in `foundations/decisions.md` only the *Rationale*, *Rejected*, *Relations* and *Verification* of D-145, D-451, D-461 and D-467, and the text of D-425. I did not open whole D-144, D-379, D-380, D-22, D-23, D-179, D-457, D-458 and D-311 · **Searches not found or unclear:** a glossary term for "piece" or "item" (none exists; see question 2); whether `tests/sim/previous-programs.test.mjs` adapts to a new save version by itself (it does not: lines 245–257 hold 13 as the current version, so slice 2 leaves it failing and slice 3 owns it)

# Planner report — przedmioty-jako-egzemplarze

## Files

- Plan: `.runs/task-cycles/przedmioty-jako-egzemplarze/plan.md`
- Final size report: `.runs/task-cycles/przedmioty-jako-egzemplarze/plan-size.md`
- Frozen task read: `.runs/task-cycles/przedmioty-jako-egzemplarze/task.md`, sha256 prefix `93d994ad663ad0f8`, as the handoff gives.

## The plan in short

- 22 foundation rows: the two projected decisions, row 1 (data only), rows 2–9, the changes of D-145, D-144, D-22, D-23, D-179, D-457, D-458, D-379, D-380 and D-467, and the `TODO` in D-451's *Relations*.
- 14 slices, made in a line:
  - simulation: slices 1–8;
  - balance instrument and progression measurement: slice 9;
  - views: slices 10–12;
  - styleguide plus the check of both layouts at 360 px: slice 13;
  - testing and saved-game guidelines: slice 14.
- *Risk* marks a trust boundary on:
  - slices 2 and 8 (`saved-game.ts`);
  - slice 3 (`previous-programs.ts`);
  - slice 1 (item rows that the load reads);
  - slice 9 (map data that a tuning may change).
- *Model*: slice 2 is `strongest`; slices 6, 8 and 9 are `same`; every other slice is `cheaper`.
- No slice runs the full gate.

### Choices in brief

The main choice, answering the task's carried question on how the state holds pieces:

- Every holder keeps its counts as today.
- Beside the counts, each holder keeps the pieces of kinds kept piece by piece, in the order they came.
- A gear slot keeps naming its item, with the piece beside it.
- The rules of pieces stand in a new module, `src/browser/sim/pieces.ts`. This keeps `run.ts` (739 of the 800 lines that D-425 counts) and `game.ts` (757 of 800) from growing much. The size rule passes on the base: 0 over the limit.

The rest are listed under *Choices* in the plan.

### Failing tests announced between slices

Each test below is in the *Checks* of the slice that makes it pass:

| Test | Left failing by | Passes in |
|---|---|---|
| `tests/sim/previous-programs.test.mjs` | Slice 2 | Slice 3 |
| `tests/view/gear-lines.test.mjs`, `tests/view/world-area.test.mjs` | Slice 8 | Slice 10 |
| `tests/view/character-gear.test.mjs` | Slice 8 | Slice 11 |
| `tests/balance/agreement.test.mjs` (where it holds the club's count) | Slice 8 | Slice 9 |

## Concerns

1. **The view slices can hold little code besides the guidelines.**
   - The guidelines alone take about 132,500 of the 150,000-token reading limit: the styleguide (193k characters), `testing.md` (91k), `coding.md`, `coding-browser-module.md` and `src/browser/AGENTS.md`.
   - The play skill adds about 10,700 more.
   - So the check of the screens in both layouts, with the screenshots, moves to slice 13, after slices 10–12.
   - Slices 10–12 check their states in code, and their reports say that the screenshot is slice 13's.
   - Slice 11 measures 149,700 tokens, at the edge. If the orchestrator adds to its *Read*, it goes over.
2. **Hand-built test states.** Many tests build chests, backpacks, gear and counts of blows by hand: 96 chests, and 43 counts of blows across 8 files. This is why counts stay as they are.
   - Slices 4, 5, 10 and 11 tell their executors to give a hand-built club its pieces.
   - I could not foresee every test that the new form breaks. A failure no *Goal* names will come up in an executor's report and needs an owner from the orchestrator.
3. **D-451's *Rejected* could read as rejecting the order of arrival.**
   - It says: "a fixed rule of the game picking the piece, such as the best one — the player cannot say which piece is used up first".
   - The task's question 6, answer a, chose the order of arrival with the human's consent. The lists show that order, so the player can tell which piece goes first.
   - The agent that writes row 5 may want to say so in its rationale.
4. **D-467 is not listed in the task's *Decisions in play*.** Its sentence "out of the limit its data give" and its *Verification* ("the limit the character's bought ranks give") turn false once the club's blows belong to the piece. I put its change in the plan under *To do* 7. That follows the task, so I did not treat it as an open design choice.
5. **Two choices are left to slice executors.** The plan names both and leaves the decision to the slice:
   - Slice 1 picks the starting width of the draw and the bonus for each level, and the exact form of the interval. The cycle shows them in the request.
   - Slice 2 picks the field names and types of the pieces in the state.
6. **The entries agent will have to quote many decisions anew.**
   - Tests quote, in `decision:` lines, D-145 (45 lines), D-144 (39), D-379 (36), D-311 (45) and D-380 (21).
   - The plan asks the entries agent to keep the sentences that still hold. Where it must rewrite a quoted sentence, it quotes the new one in the same commit, so the foundation check passes.

## Guidelines found missing or uncertain

- `guidelines/coding-saved-game.md` (section "Wersja podnoszona razem z kształtem") checks the counts of blows of *every weapon* against "ciosy z danych broni i kupione rangi „Mocne wiązanie”". This turns false. Slice 14 corrects it.
- `guidelines/testing.md`, the trust-boundary table at `src/browser/sim/saved-game.ts`, lists the counter cases of the club ("brak patyka albo tłuka wśród liczników"). These cases change. Slice 14 corrects them.
- `guidelines/styleguide-browser-view.md`:
  - The rule "The screen Postać" reads "{limit} to ciosy broni z danych i ciosy za każdą kupioną rangę gałęzi „Mocne wiązanie”" and "nazwą i liczbą sztuk, jakie ma skrzynka". Both turn false for the club.
  - The chest list of Siedziba has no rule (known from *To do* 13).
  - Slice 13 covers all three.
- Uncertain: `AGENTS.md` asks for the styleguide whole before changing any file of the part `browser-view`, and that part includes `tests/view/**`. Read literally, a change to a view test alone needs the whole styleguide.
  - This is the reason a simulation slice cannot repair a view test it breaks, and why the plan announces those view tests as failing instead.
  - Whether the rule means to cover test files is for the human.
- Uncertain: `guidelines/coding-content-data.md` does not say how to add a field that every row of a catalog must carry, such as the mark of keeping. The type `satisfies` in `items.ts` can hold it. This is no gap that blocks a slice.

## Order of the work and the styleguide's example

The example's order is environment and library first, then values in their source, then one screen, then its states. It has no step before the screens here: the change brings no font, token or value. The plan therefore:

- writes the changed decisions before any code;
- makes the simulation first, then each screen in its own slice, with its states tested in code;
- puts the styleguide after the screens, as *To do* 13 says ("idzie za zmianą widoku"), in one slice that also checks both layouts.

## Reaches beyond the handoff

| What | Where | Why |
|---|---|---|
| The lines on test citations and held decisions | `.the-way/elements/common/foundation_check.py:70-104` | To plan the `decision:` quotations that the changed decisions break |
| Who writes the plan's *Foundation entries* | `.the-way/task-cycle/skill/SKILL.md:478-507` | — |
| The limits and the counting rules | Header of `.the-way/task-cycle/slice_size.py` | — |
| How a view change is checked | `.the-way/task-cycle/change/ui_check.md` and `.the-way/product-guidelines/reading.md` | — |
| Whether the guideline skills need the human | A search in the three `maintain-*` skills under `.the-way/product-guidelines/` | — |
| The fields of D-145, D-451, D-461 and D-467, and the text of D-425 | `foundations/decisions.md` | — |
| The headings of the invariants and the glossary, and the entries of map-run-repeatability, simulation-randomness, trip-transfer, trip-run-end, save-version and instrument-game-agreement | `foundations/invariants.md`, `foundations/glossary.md` | — |
| Code and tests, to cut the slices | `types.ts`, `data/items.ts`, `wear.ts`, `trip.ts`, `gear.ts`, `random.ts`, and parts of `run.ts`, `program.ts`, `combat.ts`, `game.ts`, `loop.ts`, `judging.ts`, `balance/engine.mjs`, `balance/progression.mjs`, `src/browser/view/gear-lines.ts`, `team-lines.ts`; searches over the tests | — |
| The size rule on the base, and the size of each file and function | The ESLint of the main checkout `the main checkout of the repository`, which this worktree lacks, run read-only | — |

## Working copies

- I made one: the script `.runs/planner/sizes.mjs`. It measured file and function sizes as D-425 counts them. I removed it and its directory `.runs/planner/`.
- I ran `tests/quality/eslint-size-rules.mjs` of the main checkout with this worktree as its argument. It wrote nothing.
- An earlier attempt to copy a script into the main checkout was stopped by a hook before it ran. I confirmed that nothing stands at `main checkout of the repository: .runs/planner-sizes-tmp.mjs`.
- No remainder is left.

## Questions still open, with proposed answers

1. **Should slice 13 come first, writing the styleguide's rules before the screens?**
   - Proposed answer: no. *To do* 13 has the styleguide follow the view, and the decisions already bind the view slices.
   - Evidence: task line 51, and the styleguide's own example of the order of work ("To przykład, nie reguła").
2. **Should the glossary get a term "piece" (egzemplarz)?** The foundation already uses "pieces" for a count, and the new decision gives the word a second meaning.
   - Proposed answer: not in this change. The task names no glossary entry, and the new decision carries the meaning.
   - If wanted, it is one call to `the-way-record-glossary-term` alongside the entries.
3. **In slice 9, should the base measurement run in a worktree of the base commit, about four and a half minutes more?**
   - Proposed answer: yes. *To do* 11 tells the cycle to treat a shift on a map where no program strikes with a club as a fault. Telling such a shift apart needs the base result.
