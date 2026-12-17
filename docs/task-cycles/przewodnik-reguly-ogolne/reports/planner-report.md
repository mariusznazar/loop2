- **Unread material:** `guidelines/testing.md` lines 157–510 (read 1–156 and every heading); `guidelines/styleguide-browser-view.md` beyond lines 1–67 and 3090–3113 (the rest read by its headings, the size of each section and the *Decision* field of each screen's section, not its text); `.the-way/elements/decisions/template.md` lines 1–26, 182–222 and 331–373 (read 27–181 and 223–330); of the decisions the dispatch names, D-38, D-39, D-40 and D-44 read whole, and D-502, D-280, D-288, D-246, D-466, D-199, D-217, D-222, D-320, D-337, D-461, D-503, D-157, D-173, D-271, D-279, D-311, D-329 read only by their range, their count of binding words and the task's quotations, with the first binding sentence of D-320 and D-331; the index of `elements/common/decision_index.py` that step 2 of "Reading the foundation" asks for was not written — the decisions were selected from the dispatch's list and by searching the log; `foundations/part_map.md` beyond the entries `browser-view`, `agent-workflow` and `product-foundation`.
  **Searches not found or unclear:** a decision whose question is the look of the drawing of the map, to take D-40's sentence on its icons — none found by the log's headings (D-19 answers how the player interacts with the drawing), so Slice 3 decides it by its own search; whether D-447, whose question names the screen Postać, also answers the card of a character on Siedziba, to take D-39's sentence on the green frame of that card — unclear from its first sentence alone, and Slice 4 confirms it by its search; whether the report of `.the-way/elements/common/foundation_check.py` lets the agent of a slice tell an error it caused from a stale line `decision:` an earlier slice left — not read, so each slice's *Checks* names the files whose lines it may leave.

# Planner report — przewodnik-reguly-ogolne

## Status

`done with concerns` — the plan is written; Slices 12–25 fit only once Slices 6–11 have shrunk the styleguide (see Concerns 1).

- Plan: `.runs/task-cycles/przewodnik-reguly-ogolne/plan.md`
- Size report: `.runs/task-cycles/przewodnik-reguly-ogolne/plan-size.md`

## What the plan does

- **Foundation entries:** Settlements to record, rows 1 and 2.
- **Decisions, Slices 1–5:** each slice moves the sentences of D-39, D-40 and D-44 that name single places into the decisions of those places, grouped by area:
  - Slice 1 — the body row;
  - Slice 2 — the program editor;
  - Slice 3 — the scene and the header;
  - Slice 4 — Siedziba, Mapy, Postać and „Odbierz”;
  - Slice 5 — the forms.

  Each of these slices reads the decision skill through `foundation_step.md`, and none of them reads a guideline file.
- **Styleguide, Slices 6–11:**
  - Slice 6 — the required rules, „Sections of screens”, the table `## Roles` and D-38's example.
  - Slices 7–11 — one region each: Siedziba, Postać, Mapy, then the editor, the window of a rule, the hints, Programy, Wiedza and the list of accounts, then the screen of a map run with the skill copies and the shortening to 120 000 tokens.

  Each of these slices counts the styleguide by ranges.
- **Files of `browser-view`, Slices 12–25:** the lines `decision:` and the comments that cite the styleguide. These slices are grouped so that each has one large file counted by ranges.

## Checks

At the plan's base:
- `python -B .the-way/elements/common/foundation_check.py` exits 0 ("0 errors").
- `node --check` works on a view test (`node` v24.17.0).

`python -B .the-way/task-cycle/slice_size.py .runs/task-cycles/przewodnik-reguly-ogolne/plan.md` exits 1:
- Slices 1–5 fit.
- Slices 6–11 report `fits by ranges of guidelines/styleguide-browser-view.md`.
- Slices 12–25 report `too large`, between 211 000 and 333 000 tokens.

The same script run with `--root` on a copy where only the styleguide is cut to the bound (the five files at 120 000 tokens) exits 0. Every slice fits; Slice 19 is the tightest at 146 907 tokens. Both reports stand in `plan-size.md`.

## Concerns

1. **No slice of `browser-view` can fit at the base.** The styleguide alone has 122 400 tokens. Any agent that changes a file of `browser-view` reads it whole, with `guidelines/testing.md` and `guidelines/coding.md`, which comes to about 171 000 tokens. Splitting a slice further does not help; only the order of the plan does.
   - The plan puts every such slice after Slices 6–11, and judges their size at the acceptance criterion's bound.
   - Proposed: run the size script on the plan again before Slice 12. A slice it then reports too large comes back to the planner.
2. **The foundation check reports errors through most of the cycle.** From *Foundation entries* until Slice 25 it reports lines `decision:` whose quotation no longer stands in the log. Each slice's *Goal* names the lines it leaves and which slice repairs them, and each *Checks* says which errors it may leave. Slice 25 requires exit 0.
   - The plan's rule that "no slice between the two holds it in its *Checks*" cannot hold literally here. Every decision slice has to run the foundation check, so the intermediate slices read its report instead of its exit code.
3. **The plan is large: *Foundation entries* and 25 slices.**
   - The cause is structural: the decisions, the styleguide and the files of `browser-view` cannot share a slice within the limit of reading.
   - On top of that, each file of `browser-view` that changes is counted whole, except one per slice.
4. **The agent of *Foundation entries* has the one reading the script does not measure.** It reads D-44, D-173, D-311, the template and the skills. That stays well under the limit, but no report shows it.
5. **Code comments that cite D-39, D-40 or D-44 by number for a sentence that moves are not planned.** Examples are `src/browser/view/team-cards.tsx:2` ("D-39, … D-44") and `src/browser/view/controls/react-button.tsx:66-69` ("(D-39, D-40)", the part on the assignment of values).
   - To do 9 asks only for references to sections and rules of the styleguide, and for references between decisions.
   - Proposed answer: leave them, as the task asks nothing of them. Where you want them followed, the file of each belongs to the browser-view slice of its region (14 or 19).
6. **The checks use `node --check` and `npm test -- <file>`, not `node --test <file>` as the dispatch suggests.** A view test imports `react` and the built bundle, so it needs `node_modules` and the build.
   - The plan checks a changed `.mjs` with `node --check`, which needs no install.
   - For a changed stylesheet or module it runs `npm ci` once, then `npm test -- <one file>`. That routes to `scripts/test.py` with one file, which builds the bundle and runs that file alone, not the gate.
   - The slices that need `npm ci` are 14, 15, 16, 18, 19 and 20.
7. **Some places are judged by the executing agents, with their search of the foundation (WAY-33).**
   - Slice 3 decides where the icons of the drawing of the map go.
   - Slice 4 confirms D-447 for the frame of the card on Siedziba.
   - Where the search names another receiver, the slice's report says so.

## Guidelines found missing or uncertain

- **`guidelines/styleguide-browser-view.md`, "When to read".** It sends every agent that changes a file of `browser-view` to the whole file. A slice that changes only lines `decision:` in tests therefore reads 122 400 tokens of rules about screens. This is the very problem the task removes, so it is not a new finding; the plan works around it by its order.
- **`guidelines/testing.md`, "Changing an existing test"** (lines 129–140). It covers expectations and checks, not a line `decision:`, which is a comment. Moving a quotation fits neither "weakening" nor "removal", so the rule is no obstacle. The plan's *Goals* say that no test is removed or weakened and only comments change.

## The order and the styleguide's example

The example „Plan of a user-interface change” (`guidelines/styleguide-browser-view.md:3100-3107`) is the order of a change that builds a look: the environment, then the values, then one screen, then its states. This change builds no look, and no screen changes look or behaviour, so the plan does not follow it. Its order comes instead from the reading limit: the decisions first, then the styleguide, then the files of `browser-view`.

## Reaches beyond the dispatch

| What | Where | Why |
|---|---|---|
| D-42 and D-43, whole | `foundations/decisions.md:5194-5229` | Thresholds of the roles that stay in D-42, and icons in `text-strong` that D-43 already states, before naming the receivers |
| D-133, D-322, D-331, D-365, D-447, D-19, D-381 | first binding sentences and counts of words, `foundations/decisions.md` | To choose the receiving decisions (Questions carried to cycle, 2) |
| Ranges and word counts of D-401, D-402, D-296, D-45, D-325, D-396, D-450, D-178, D-482, D-308, D-152, D-225, D-262, D-96, D-265, D-421, D-446, D-122, D-316 | `foundations/decisions.md` | To measure the *Read* of slices and the room left in each receiver |
| Decision `D-501` and the last entry of the log's sections | `foundations/decisions.md:5745-5759` and section headings | Where a new entry of a slice goes |
| `foundations/invariants.md:498-507` | design-token-contrast | Named by the dispatch; read whole |
| `.the-way/elements/common/way_of_working.md:77-216` | "Reading the foundation", "Search the foundation", "Draft", "Ask, show, write" | The method of the foundation and the switch of the check |
| `.the-way/task-cycle/skill/foundation_step.md`, `.the-way/task-cycle/skill/planning.md`, `.the-way/task-cycle/skill/SKILL.md:485-574` | the-way | How *Foundation entries* and slices are dispatched and checked |
| `.the-way/elements/decisions/skill/SKILL.md` | the-way | What the agent of a decision slice reads |
| `.the-way/product-guidelines/reading.md` | the-way | Which guideline files a slice of `browser-view` must read |
| docstring of `.the-way/elements/common/foundation_check.py` (the switch `--skip-test-citations`) | the-way | What the check reports between slices |
| `scripts/test.py`, `scripts/build.mjs`, `tests/view/game-stylesheets.mjs`, `scripts/test-node-file.mjs` | the product | Which commands can check one file |
| `tests/quality/eslint-size-rules.mjs` | the product | Whether D-425's rule of size asks for a move (it skips comments) |
| `tests/agent_workflow/test_loop2_scene_art_skill.py` | the product | The check of the two copies of the skill |
| Every line `decision:` that quotes D-39, D-40 or D-44, and every test line that quotes a reference to them | `tests/view/**` | To list the lines each slice repairs |
| Every comment citing the styleguide | `src/browser/**`, `tests/**`, `.claude/skills/loop2-scene-art`, `.agents/skills/loop2-scene-art` | To list the comments each slice checks |

## Working copies

All of them stood in `.runs\planner\`:
- helper scripts that measure sections, ranges and sizes (`measure.py`, `ranges.py`, `owner.py`, `tsize.py`, `bound.py`);
- their outputs;
- the copy of the files the plan names, with the styleguide cut to the bound, at `.runs\planner\bound\`.

The whole directory was removed before return, and `git status` shows the worktree clean.

## Questions still open

None block the plan. Concerns 1 and 5 each carry a proposed answer for the orchestrator.
