# Planner report — kamien-i-tluk (stage `plan-task`)

- **Status:** done with concerns
- **Plan:** `.runs/task-cycles/kamien-i-tluk/plan.md`
- **Size report:** `.runs/task-cycles/kamien-i-tluk/plan-size.md`
- **Commits:** none (the planner writes no code and commits nothing).
- **Check result:** `python -B .the-way/task-cycle/slice_size.py` exits 0: all 28 slices fit, 7 of them by ranges of one file. No product check was run (planning only). The size rule (`node tests/quality/eslint-size-rules.mjs`) on the base reports 0 functions and files over a threshold, so the plan has no opening slice that moves code out first.

## What the plan does

Foundation entries first (the foundation step), then 28 slices in a line:

1. The scene's switch stops naming the strike (no behaviour change).
2. Five icons with their credits.
3. Stone, rope and club in the data.
4. The strike becomes „Uderz — {rzecz}”.
5. The reader of the previous save translates the old strike.
6–10. The tests are updated to name the new kind.
11. The tree, with its two numeric branches.
12. The counters of blows in the state and in the saved game.
13. Wear and breaking in combat.
14. The counters carried across map runs, earning loops, deaths, the judging and the instrument.
15. „Napraw — {rzecz}”.
16. The saved game's version 13.
17. The requirement of items in the backpack, with its bar.
18. The fox and its pictures.
19. The credits of the fox.
20. Zbocze and Las — jar in the data.
21. The card's „Żąda” row.
22. The catalog row's fact.
23. The refill words and the break in the fight's paragraph.
24. The chronicle's break entry.
25. The count of blows on two screens.
26. A test of the editor's pick.
27. The instrument's comparison parameter.
28. The new reference programs and the measurement of every map.

## Facts of the product that shaped the cut

- **The build type-checks everything first.** `scripts/build.mjs` runs `tsc` on `tsconfig.sim.json`, `tsconfig.browser.json` and `tsconfig.server.json` before it bundles, and `npm test -- <file>.test.mjs` builds first. So a type error stops every Node test, and no slice may leave one for a later slice. This is why:
  - Slice 1 takes the named strike case out of `src/browser/view/scene-picture.ts` before Slice 4 renames the kind;
  - Slice 12 brings in all the new state fields together with their strict reading in `src/browser/sim/saved-game.ts` (its typed constructors would otherwise not compile);
  - Slice 17 changes `status-row.ts` in the same slice as the new requirement kind (`REQUIREMENT_NAMES` is indexed by that kind).
- **Two size limits.** `slice_size.py` allows 150 000 tokens of reading and 10 changed files per slice.
  - The style guide is 189 232 characters, about 76 000 tokens. With `testing.md`, `coding.md` and `coding-browser-module.md`, every slice that touches a file of `browser-view` reads about 129 000 tokens of guidelines before any code. So the view work is split into many narrow slices: 1, 2, 8, 9, 10, 17, 18, 19 and 21–26.
  - The rename of the strike touches about 30 files, so it is spread over Slices 4–10.
- **`stryker.config.json` lists the test files of `tests/sim/` one by one**, and `tests/quality/test_mutation_test_selection.py` holds that list to the folder. Each slice that adds a simulation test also adds it there: Slices 12, 14, 17 and 18.
- **`README.md` lists each sprite file with its pack**, and the invariant `sprite-credits` reads that list. So Slice 18 updates it (README.md belongs to the part build-tools).

## Concerns

1. **Slice 25 is at 149 757 of 150 000 estimated tokens.** Slices 19, 21, 22 and 23 are at about 141 000–145 000. Anything added to their *Read* in the plan review makes them too large. A test-only view slice is smaller only because it does not read `coding-browser-module.md`.
2. **The count of blows on the screen Postać conflicts with the style guide.** The task (Q5, row 9) says the main hand's tile shows how many blows are left. The style guide's rule for the screen Postać lists as Bad „nazwa przedmiotu albo liczba napisana na kafelku z ikoną”, and the tile is a shared control.
   - The plan's choice: the count goes in a line right under the tiles, in the header of the pick, and in the tile's accessible name. The tile keeps only its icon.
   - Slice 25 changes the two style-guide rules. The table in `.the-way/product-guidelines/styleguide/SKILL.md` lets the cycle's author write the style guide for a meaning the task settled.
   - The decision of row 9 is written by the foundation step, before code, so it needs the place now. Proposed: the wording of row 9 names the gear line of the map-run screen and, on the screen Postać, the line under the tiles together with the header of the main hand's pick.
3. **D-439 (the judging) and the counters.** The plan has a judging start its twelve runs from the character's counts as they stand and change none. This mirrors D-439's third paragraph for the gear.
   - D-440/D-463 do not erase a remembered judging when the counts change. So the badge „szczelny” can stay after map runs that wore the weapons — a cost D-439 already accepts for poorer gear.
   - No row covers this. I took it as a choice of how to make the change, not as an open design choice. The human may want a sentence in D-439.
4. **Entries beyond the rows, marked the cycle's.** All of these are facts, not design choices:
   - five environment facts for the titles of the new icons (`rock`, `rope-coil`, `wood-club`, `fox-head`, `auto-repair`), and the *Rests on* of `icon-credits` extended with them;
   - for the fox, depending on its source: either the D-271 change plus a licence fact and a part-map row for another pack, or an extension of `lpc-bears-deer-lions-licence` where the fox is in that pack.
   - Even with the same pack, D-271's sentence „the bear's pictures come from the pack …” may want the fox named. The plan leaves that to the foundation step, which reads the pack's page before Slice 18.
5. **Test citations.** The tests hold `decision:` lines that quote sentences the foundation step changes. Examples:
   - `tests/sim/data.test.mjs:527-528` (D-143, D-144) and `:946` (D-150);
   - `tests/view/pressure-pick.test.mjs:68` (D-290).
   
   Per the handoff, the foundation step updates these. Until it does, `foundation_check.py` reports them. Several slices run that check in their *Checks*.
6. **Tests that fail across several slices,** each named in the *Goal* that breaks it and checked by the slice that fixes it:
   - `tests/sim/saved-game.test.mjs`: Slices 3–16;
   - `tests/invariants/test_icon_credits.py`: Slices 2–18;
   - `tests/view/icons.test.mjs`: Slices 3–19;
   - `tests/view/combat-line.test.mjs` and `gear-words.test.mjs`: Slices 4–23;
   - `tests/view/chronicle.test.mjs`: Slices 4–24.
   
   Tests that the new maps (Slice 20), wear (Slices 13–14) or the new tree (Slice 11) may break, and that I could not name in advance, go into each executor's report as the plan's *Goals* say. The likely ones are view tests that list maps or trees.
7. **External inputs.**
   - Slice 2 needs network access to github.com/game-icons/icons at the pinned commit.
   - Slice 18 needs the fox's sheet from outside the repository. The task's *Context* names a copy in the old game's repository on this computer; that it belongs to „[LPC] bears, deer, lions and more” is not confirmed.
   - Slice 28 runs the full `progression` (about five minutes) and may stop and return to the human, as To do 14–15 say.

## Guidelines found missing or uncertain

- `guidelines/testing.md`, „Trust boundaries” table: the rows for `src/browser/sim/previous-programs.ts` and `src/browser/sim/saved-game.ts` list the refusal cases by name. The new cases of Slices 5 and 16 are not added there. The plan leaves the table as it stands; extending it goes through `the-way-maintain-testing-guidelines`.
- `guidelines/coding-saved-game.md`, „Wersja podnoszona razem z kształtem”: its list of what the load checks against the data does not mention the counts of blows, which the load now checks against each weapon's limit (Slice 12). That is an extension for `the-way-maintain-coding-guidelines`, not made by the plan.
- `guidelines/styleguide-browser-view.md` is changed by Slices 18, 21, 22 and 25. Each change only describes what the task settled: the fox in the scene, the „Żąda” row, the catalog fact, the place of the count. None brings a new role, token value or meaning. The orchestrator should confirm that the cycle's author may make these edits directly.
- `AGENTS.md` says to read the style guide before changing any file of `browser-view`. Read with the read limit, this makes even a test-only rename slice read about 76 000 tokens of style guide. Not a defect, but it is what drives the number of view slices.

## Relation to the style guide's example of the order of work

The example — environment and library, then values in their source, then one screen, then its states — is for a change that brings in tokens and shared controls. This change brings in no role, value or shared-control state. So the plan puts the simulation's rules and data first, and then each screen part once its data exists: the bar after the kind, the card and catalog after the maps, the chronicle after the wear, the counts after the counters. It is not a departure that needs a reason under the example's rule ("To przykład, nie reguła").

## Reaches beyond the handoff

- `scripts/build.mjs` — to learn that the build type-checks before tests run, which decides where a type change may stand.
- `stryker.config.json` and `tests/quality/eslint-size-rules.mjs` — the list of test files, and the size rule's sizes on the base.
- `README.md` — its sprite list — and `foundations/invariants.md:1308-1314` (`sprite-credits`), which reads it.
- `src/browser/view/credit-lines.ts`, `tests/view/icons.test.mjs`, `tests/invariants/test_icon_credits.py` — how icon credits and titles are tied to the data and to environment facts.
- `foundations/environment_facts.md` — the `game-icons-*-title` facts and `lpc-wolf-licence` / `lpc-bears-deer-lions-licence`.
- `foundations/decisions.md`:
  - D-463 (the count of gear changes and the remembered judging);
  - D-464 (rung rows and solving kinds);
  - D-425 (size thresholds);
  - D-439 (the judging);
  - D-213 and D-397/D-404 in passing.
- `.the-way/product-guidelines/reading.md`, `.the-way/product-guidelines/styleguide/SKILL.md` (who writes the style guide in the cycle), `.the-way/elements/common/foundation_check.py` (the rule for `decision:` citations), `.the-way/task-cycle/slice_size.py`, `.the-way/task-cycle/skill/foundation_step.md`.
- Simulation code read for the cut:
  - `combat.ts`, `gear.ts`, `action-targets.ts`, `previous-programs.ts`;
  - parts of `program.ts`, `programs.ts`, `run.ts`, `types.ts`, `saved-game.ts`, `judging.ts`, `run-record.ts`;
  - the data files `items.ts`, `actions.ts`, `gear.ts`, `creatures.ts`, `archetypes.ts`, `resources.ts`, and parts of `skills.ts`, `maps.ts`, `scene.ts`;
  - `balance/progression.mjs` (stock and candidates) and `balance/engine.mjs` (`prerequisitesOf`, `makeState`, `startOf`).

## Working copies

- `.runs/planner/` held my scripts and text extracts: line ranges of entries, sizes of files and functions, task line starts, asset listings. Removed whole before returning.
- `planner-sizes.tmp.mjs` was a copy of my size script, briefly at the worktree's root so ESLint could resolve its packages. Removed straight after its run.

`git status` shows nothing of mine. The untracked `.runs-npm-ci.log` was there before I started.

## Questions (with proposed answers)

1. **Where does the count of blows stand on the screen Postać, so the foundation step can word row 9?**
   - Proposed: in a line right under the tiles of the gear section, in the header of the main hand's pick, and in the tile's accessible name, in the form of the task's example („Tłuk — 14 z 20 ciosów”). On the map-run screen: in the gear line, right after the main hand's piece.
   - Evidence: the style guide's rule for the screen Postać forbids a number on a tile with an icon, and the tile is a shared control whose states the kitchen-sink page shows.
2. **Should D-439 get a sentence saying the judging takes the character's counts as they stand?**
   - Proposed: no change in this cycle. Name it in the request as an accepted cost, next to D-439's existing acceptance of poorer gear.
   - Evidence: D-439's third paragraph and its *Rationale*.

## Unread material

- `.runs/orchestrator/decision-index.md` — read only its first 60 lines. I read the decisions I needed straight from `foundations/decisions.md` by their ranges.
- `foundations/decisions.md`:
  - Read whole: D-136, D-149, D-214, D-215, D-388, D-397, D-398, D-404, D-438, D-448, D-449, D-464, D-465, D-466, D-144, D-145, D-146, D-147, D-148, D-150, D-379, D-380, D-443, D-401, D-121, D-133, D-327, D-340, D-425, D-439, D-463.
  - Read only their opening lines: D-27, D-271, D-325.
  - Not read whole (named by the handoff; in the plan only by their ranges and the task's quotations): D-290, D-363, D-456, D-24, D-18, D-451, D-452, D-455, D-457, D-458, D-460, D-461, D-183, D-190, D-120, D-193, D-195, D-196, D-197, D-142, D-131, D-71, D-64, D-316, D-427, D-428, D-429, D-206.
- `foundations/invariants.md` — read whole only: `first-exploration-discovery`, `first-map-balance`, `instrument-game-agreement`, `program-closed-lists`, `previous-save-programs-reader`, `content-identifiers`, `map-run-tiles`, `save-version`, `function-and-file-size`, `icon-file-content`, `icon-credits`, `sprite-file-content`, `sprite-credits`. The other invariants of the touched parts were not read.
- `foundations/glossary.md` — not read whole. Only the line ranges of `wall`, `character skill`, `map run`, `program` and `game minute` were found.
- `guidelines/styleguide-browser-view.md` — read lines 1–1937 and 2095–2118. Lines 1937–2094 (the end-of-run window rule after its opening, the list of accounts) were not read.
- `.claude/skills/loop2-play/SKILL.md` — not read. It is named in the *Read* of Slices 5 and 25.
- Read whole: `.the-way/task-cycle/plan/SKILL.md`, the task document, the guidelines (`coding.md`, `coding-content-data.md`, `coding-simulation-module.md`, `coding-saved-game.md`, `coding-browser-module.md`, `coding-balance-instrument.md`, `testing.md`), `foundations/part_map.md`, `.claude/skills/loop2-balance/SKILL.md` and `.claude/skills/loop2-scene-art/SKILL.md`.

## Searches not found or unclear

- Whether „[LPC] bears, deer, lions and more” holds the fox, and under which terms: the fact `lpc-bears-deer-lions-licence` names only bears, and the task says the pack's page was not checked. Left to the foundation step.
- Which view tests list the maps or the trees closely enough to fail at Slices 11 and 20. A grep found map names in `catalog-lines`, `map-catalog`, `map-lines`, `end-window`, `end-window-lines`, `maps-record` and `judging-cache-record`, but whether each fails is not known. Only the first three are given an owner.
- Whether the foundation step will update the `decision:` citations in tests that quote the sentences it changes. The handoff says it writes them; the method of the foundation step does not say so in these words.
- D-374 (the one-minute floor under a shortened action) is cited in Slice 11's *Goal* through D-379, but I did not open it.
- Whether `tests/view/icons.test.mjs` checks anything beyond the lists and tables named in Slices 2 and 19: read only the parts listed by its test names.
