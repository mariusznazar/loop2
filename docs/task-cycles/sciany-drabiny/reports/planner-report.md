# Planner report — task cycle `sciany-drabiny`

- **Status:** done with concerns
- **Plan:** `.runs/task-cycles/sciany-drabiny/plan.md` (32 slices: 1, 2, 3 … 19, 19b, 20 … 25, 26a, 26b, 27a, 27b, 28, 29; 26 rows of *Foundation entries*; 27 *Choices*)
- **Size report:** `.runs/task-cycles/sciany-drabiny/plan-size.md` — every slice fits; seven fit by ranges of one file (1, 7, 22, 23, 24, 28, 29); last run of `python -B .the-way/task-cycle/slice_size.py .runs/task-cycles/sciany-drabiny/plan.md` exit 0
- **Open design choice:** none found; **reserved choice:** none (no language, library, store or place to run beyond what the product holds)

## How the plan is cut

- *Foundation entries* first (the agent of the plan's entries), with Choice C23: keep word for word every sentence a test quotes by `decision:` and add sentences; where a quoted sentence must change, the slice that changes the quoting test brings the quotation along. Expected places, named in the plan: D-456 „The gear has eight slots…” (`tests/sim/gear-state.test.mjs` → Slice 5, `tests/sim/saved-game.test.mjs` → Slice 7), D-64 full sentence (`tests/sim/loot.test.mjs` → Slice 5), D-187 (`tests/sim/trip.test.mjs` → Slice 5), D-468 (`tests/balance/progression.test.mjs` → Slice 11), D-438 exception (`tests/sim/data.test.mjs` → Slice 13). The base passes `python -B .the-way/elements/common/foundation_check.py` (exit 0, „0 errors”), so any later report is the change's.
- Icons (1, 2) → „Wyrzuć” in the simulation (3 tests first, 4 code) → slot „Plecy”, item and height (5 tests first, 6 code) → saved game version 19 (7, 8) → hand-built gears of tests (9, 10) → instrument (11 maps before in data order, 12 passive branches and gear) → maps data (13) → tuning in data order (14 Las — wyręb and Pustkowie — legowisko, 15 Zbocze with the item and Zbocze — grań, 16 Las — matecznik and the bear) → full measurement and maps already in the game (17) → view: styleguide (18), screen Postać (19, 19b, 20), height in warnings (21), „Wyrzuć” in the rule panel and the scene (22–25), map tests after tuning (26a–28), hand-built view gears (29).
- Trust-boundary slices (own review): 2 (`assets/icons/**`), 6 and 7 (`src/browser/sim/saved-game.ts`). No slice touches `assets/sprites/**` (Choice C26: the scene has one background for every map, D-314; the item shows by its icon) — so the handoff's second trust boundary is not reached. `src/browser/sim/previous-programs.ts` is not changed (it reads up to `SAVED_GAME_VERSION`). Irreversible operations: none.
- Size of code (D-425), measured on the base (probe below): no function over 200 and no file over 800 lines of code outside the two exceptions, so no move slice is required; near the limits and named in the Goals that touch them: `src/browser/sim/game.ts` 790 (Slice 6 replaces a read, adds no line), `src/browser/sim/run.ts` 747 with `minuteBeforePick` 169, `src/browser/sim/program.ts` 658, `src/browser/sim/programs.ts` 689, `balance/progression.mjs` 673 (Choice C18 puts the new code in `balance/character.mjs`), `src/browser/view/program-editor.ts` 793, `RuleListView` 198, `TripPlanView` 199, `RulePanelView` 187, `EndWindowView` 189 (Slice 21 replaces a read only), `CharacterRow` 167.

## Where the numbers of the request's description come from (handoff)

| Number for the description | Slice that produces it and keeps it in its report |
|---|---|
| Wall comparisons with and without the thing (*To do* 4) | Slice 14 (Las — wyręb, Pustkowie — legowisko), Slice 15 (Zbocze — grań); Slice 16 again for Pustkowie — legowisko where the bear changed |
| Measurements of Martwa strefa (club / no club) and Pustkowie (Otul / wood with „Czysty płomień”) (*To do* 7) | Slice 17 |
| Each changed number of a map already in the game (map, before, after, which check) (*To do* 7, question 10.1 a) | Slice 15 (Zbocze, if its check needs it), Slice 17 (any other); Slices 14 and 16 report a failing check of such a map and leave it to Slice 17 |
| The raise of the item tried and chosen (+5 a starting point) | Slice 15 |
| The bear's numbers before and after | Slice 16 |
| Full `progression` of all maps, both tables and the sentence (*To do* 8) | Slice 17 |
| Names of the three maps and of the item, with the note that Mariusz said „plecak” (*To do* 9) | Choice C1 (names chosen in the plan: „Las — wyręb”, „Pustkowie — legowisko”, „Zbocze — grań”, „nosidło ze skóry”) |

## Choices made for the questions carried to the cycle (handoff)

- Group of „Wyrzuć — {rzecz}” (D-290): Zbieranie, after „Obchód” — C2.
- Words of its refusal (D-380): „brakuje 1 × {rzecz}” — C3.
- Its icon (D-291) and the item's icon: a new game-icons.net icon each, picked and recorded as environment facts by the foundation step — C4; no scene pictures — C26.
- Further choices of how to make: price (C5), targets via `keeping` (C6), reading of the full backpack (C7), counted item with `carries.pieces` (C8), skill of its making (C9), data order (C10), tile „Plecy” on the right of the figure (C11), gear line unchanged (C12), `ladder` parameter of the instrument (C13), `REFERENCE_PROGRAM_NEEDS` (C14), gear from stock via `putOnPiece` (C15), stock runs with the caller's gear (C16), `--gear` precedence (C17), new file `balance/character.mjs` (C18), seeds 1-100 for tuning and 1-500 for reports (C19), tuning order (C20), bear example out of D-144/D-478 verification (C21), no record creature on Pustkowie — legowisko (C22), quotation-keeping entries (C23), no hint changes (C24), one version rise to 19 (C25), mechanical slices for hand-built gears (C27). All are in the plan's *Choices* with the way rejected and the cost.
- D-482 (#196): Slice 4 checks each hint sentence against „Wyrzuć” (C24: none becomes untrue — I read the eight sentences of `src/browser/sim/data/hints.ts`). D-483 (#197): Slices 11 and 12 keep the result the same on any number of threads and run `tests/balance/threads.test.mjs`.

## Concerns

1. **The plan is long (32 slices)**, many of them mechanical. The cause is the reading rule plus the size limit: any slice that writes a test of `browser-view` reads `guidelines/styleguide-browser-view.md` (210 043 characters) and `guidelines/testing.md` (97 255) whole — about 130 000 of the 150 000 estimated tokens — so each view-test slice holds one test file whole or one by ranges (Slices 19, 19b, 22–24, 26a–29). Merging them would push each over the limit.
2. **Tuning is long-running and iterative** (Slices 14–17): with 6.1 c every map is measured after every map before it, so even `--maps <wall>` measures most of the ladder. Choice C19 tunes on seeds 1-100; the final numbers are on 1-500. A wall may end up unable to be harder than its opener (Zbocze and Pustkowie measured 0.2 % on PR 195): question 10.1 a lets the slice change the opener's numbers as far as the check needs, and Slice 15 says so for Zbocze; Pustkowie's best share should rise with „Czysty płomień” bought (6.2 b, 94.6 % in the refinement trial).
3. **Las — matecznik needs a club and bandages in the stock** of the maps before it; if no candidate's best program brings out a club, Slice 16 has to make a program of Zbocze (or another map before it) that brings one out win its own measurement, since nothing may be given from above (10.2 a). This may cost a re-measurement of Zbocze — Zbocze — grań.
4. **Tests left failing across many slices**, each named in a Goal with the slice that makes it pass: `tests/sim/saved-game.test.mjs` (4 → 7), `tests/view/rule-editor.test.mjs` (4 → 22), `tests/view/program-editor.test.mjs` (4 → 23), icon tests (1 → 6), map view tests (13 → 26a–28). Which of the 24 files with hand-built gears actually fail after Slice 6 is not known before it runs; Slices 9, 10, 19b and 29 bring all of them to nine slots anyway (their comments count eight slots, WAY-420).
5. **The bear's numbers stand in view tests and in a *Good* example of the styleguide** („niedźwiedź: 24 ze 120”), so those tests and the styleguide change only after Slice 16 sets the final numbers (Slices 18, 26a–27a).
6. Choice C7 reads the full backpack where the chill is read; I judged D-71 („Discoveries … enter where their cause occurs — body, ending action or attack”) to hold without change, since the backpack fills by an ending action or an attack. A reviewer may read D-71 as needing a clause; if so it is one sentence of D-71.

## Guidelines found missing or uncertain

- `guidelines/testing.md`, table of trust boundaries: the rows of `src/browser/sim/saved-game.ts` and `src/browser/sim/previous-programs.ts` grow by one sentence for every rise of the version (now listing cases for versions 13 to 18) — uncertain whether that enumeration is meant to keep growing; Slice 7 follows the existing pattern.
- `guidelines/styleguide-browser-view.md` holds game numbers in its examples (the bear's record „24 ze 120”, the eight tiles) that drift with the data; no rule says whether an example must track the data. Slice 18 brings them along as WAY-420 asks.
- The reading rule of `.the-way/product-guidelines/reading.md` makes the styleguide (≈84 000 tokens) a whole read for any test file under `tests/view/` — see concern 1.
- Relation to the styleguide's example of the order of work („environment and library, values in their source, one screen, its states”): there is no new library, font or token value; the plan follows the example only in that the rule of the screen Postać (Slice 18) comes before its tests and screen (19, 20).

## Reaches beyond the dispatch

- Decisions read beyond the handoff's list, whole or by statement, to cut slices: D-65, D-71 (statement, index), D-120 and D-123 (index), D-367 (identifier, for the scene's set of actions), D-318 (statement and part of verification), D-340, D-363 and D-293 (statements), D-443 (whole), D-479 (whole), D-425 (whole), D-464 and D-465 (whole), D-388, D-398, D-404, D-459, D-469–D-476 (index statements) — `foundations/decisions.md`, because the change adds an action, an item, a slot and maps that these decisions govern.
- `.the-way/task-cycle/skill/SKILL.md` (passages on the foundation step and planned route), `.the-way/task-cycle/skill/foundation_step.md` (first part), `.the-way/task-cycle/skill/planning.md` (first part), `.the-way/task-cycle/change/SKILL.md:40-60`, `.the-way/product-guidelines/reading.md` (first part), `.the-way/elements/common/foundation_check.py` (help text and `check_decision_line`) — to settle how entries, test quotations and guideline reading bound the slices.
- The record of the cycle `samouczek` in git history (`git show 9b0a1081:docs/task-cycles/samouczek/plan.md` and `plan-size.md`) — to see how an earlier plan of this product fitted browser-view slices under the size limit.
- `foundations/environment_facts.md:71-77` and `427-432`, `foundations/invariants.md` (the invariants named in the handoff plus icon-file-content, icon-credits, function-and-file-size, document-test-memory-limit, browser-view-token-values) — for the icon and view slices.
- Product code and tests read for cutting: `src/browser/sim/data/{maps,items,actions,gear,traits,creatures,revelations,hints}.ts`, `src/browser/sim/character.ts`, `balance/progression.mjs`, `balance/engine.mjs:60-235`, `balance/overlay.mjs`, `balance/cli.mjs:53-147`, `balance/threads.mjs:40-80`, `balance/worker.mjs`, `src/browser/view/character-gear.tsx:1-130`, `src/browser/view/credits.ts:1-60`, `src/browser/view/credit-lines.ts`, `src/browser/sim/understanding.ts:400-500`, `src/browser/sim/program.ts:120-190`, `src/browser/sim/action-targets.ts`, `tests/sim/reference-programs.mjs:1-100`, `tests/agent_workflow/test_loop2_balance_skill.py`, `tests/invariants/test_map_run_tiles.py:1-30`, `tests/invariants/test_content_identifiers.py:40-75`, `tests/quality/eslint-size-rules.mjs`, and searches over `tests/` for quotations, hand-built gears, map lists and the bear's numbers.

## Working copies

- `.runs/planner/` — my working directory: lists of decision ranges and quotations, the extracted invariants, the size probe and its output, a script that stripped a placeholder reference from the plan, two size reports. Removed before returning (see below). No worktree or clone was made.
- The size probe, kept here as its input and command since the plan rests on it: a copy of `tests/quality/eslint-size-rules.mjs` with `FUNCTION_LIMIT = 120` and `FILE_LIMIT = 500`, run from the worktree root as `node .runs/planner/sizes.mjs` (exit 0, „59 functions and files over a threshold in 469 files”); the lines outside `tests/` that the plan uses are those quoted under „How the plan is cut”.

## Checks run

| Command | Exit code |
|---|---|
| `node .runs/planner/sizes.mjs` (size probe, lowered thresholds) | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (base) | 0 — „0 errors” |
| `python -B .the-way/task-cycle/slice_size.py .runs/task-cycles/sciany-drabiny/plan.md` (first) | 1 — slices 1, 13, 19, 26, 27 too large |
| `python -B .the-way/task-cycle/slice_size.py .runs/task-cycles/sciany-drabiny/plan.md` (after splitting 19, 26, 27 and trimming *Read*) | 0 |

No test of the product and no gate was run (the handoff forbids the gate; no focused test was needed to cut the plan).

**Unread material:**
- `foundations/decisions.md` — read whole: D-438, D-448, D-449, D-464, D-465, D-466, D-64, D-65, D-187, D-468, D-477, D-455, D-456, D-457, D-458, D-380, D-290, D-291, D-425, D-479. Read as the statement only (from `.runs/orchestrator/index.md`, which lists statements without fields): D-119, D-121, D-128, D-136, D-427, D-428, D-429, D-451, D-453, D-454, D-460, D-461, D-469, D-474, D-475, D-481, D-483. Read in part: D-144 and D-478 (statement, and the lines of *Verification* naming the bear), D-179, D-183, D-184 (statement only, index). Read by heading only: D-325, D-327, D-386, D-206, D-482 (D-482's rule came from the handoff's sentence and the hints' data, not from the entry). Each is named by its range in the *Read* of the slices that need it.
- `foundations/invariants.md` — sprite-credits and sprite-file-content not read (no slice touches `assets/sprites/**`); the others named in the handoff read whole.
- `foundations/glossary.md` — read: wall, gear, rung, trait; overlay named in Slice 11's *Read* by range, not read by me.
- `.runs/orchestrator/index.md` — read whole (both pages).
- `.claude/skills/loop2-balance/SKILL.md` — searched for chains, widening and `--gear`, not read whole; `.claude/skills/loop2-play/SKILL.md` — headings only; `.claude/skills/loop2-scene-art/SKILL.md` — read whole; `src/browser/AGENTS.md` — not read (9 lines; named in the view slices' *Read*).
- `the main checkout of the repository, .runs/sciany-drabiny-refine/` — not read (throwaway trial overlays and programs; the plan relies on the numbers the task quotes from them).

**Searches not found or unclear:**
- A test of the section of credits under `tests/view/credits*` — not found; Slice 2 checks the section through `tests/view/account-screen.test.mjs` and the icon tests.
- Whether the 24 test files with hand-built eight-slot gears fail at runtime once the slot `back` exists — unclear without running Slice 6; the plan brings them all to nine slots.
- Whether view tests other than those named (rule panel, program editor, maps) list every action or every map literally — searched for „Zbieranie” and map identifiers; `tests/view/knowledge-*.test.mjs` hold their own small Understanding and should not fail. Any other failing test an executor meets goes to the orchestrator to give an owner, as the method says.
- Which existing reference program is Pustkowie's program with „Otul”: `wastelandCleanFlame` is the wood program with „Czysty płomień”; an Otul program for Pustkowie was not identified — Slice 14 names or writes it.

**Questions still open:** none that block the plan.
