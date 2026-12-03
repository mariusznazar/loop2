# Planner report — mapy-maga

- Status: done with concerns
- Plan: `.runs/task-cycles/mapy-maga/plan.md`
- Size report: `.runs/task-cycles/mapy-maga/plan-size.md` — every one of the 14 slices fits; Slice 7 fits by ranges of `src/browser/view/program-editor.ts` (141 435 tokens; whole it would read 152 432); Slice 8 fits at 149 205 tokens, 795 under the limit.
- Check result: `python -B .the-way/task-cycle/slice_size.py .runs/task-cycles/mapy-maga/plan.md` exit 0. No test was run (the handoff's rule: no run of the gate; the plan's work needs none).

## What the plan does

Fourteen slices in this order: the overlays replaced by one made-up map (1); the two maps in the game's data (2); the solving condition moved out of `run.ts`, which stands at 796 of the 800 lines of code D-425 allows (3); the suppression in the repertoire, shared by the pick, the combat pick, the loop, the judging, the editor and the instrument's start of a run (4); the passive effects of the branches of a suppressed skill (5); the reason „wygaszone na tej mapie” and the order of the reasons (6); the rule panel (7); the card's „gasi:” lines (8); the load of a saved game, the one slice at a trust boundary (9); the reference program of Martwa strefa (10); the fed stock (11); the holders of the thing (12); the skill of the instrument (13); the measurement of every map and of the three walls, with the probe of `wastelandCleanFlame` with „Czysty płomień” and the stop conditions the handoff gives (14).

The size rule was run on the base in this worktree before the cut: `node tests/quality/eslint-size-rules.mjs` printed „0 functions and files over a threshold in 423 files”. No file the change touches stands over a threshold, so the rule asks for no move slice. Slice 3 is there all the same, because `run.ts` has 4 lines of room left (a count made with the same two ESLint rules: `run.ts` 796, `game.ts` 776, `src/browser/view/program-editor.ts` 776; the largest functions touched are `advanceMinutes` 160, `minuteBeforePick` 150, `MapCard` 137).

## Order and the styleguide's example

The styleguide's „Plan of a user-interface change” orders work from the environment and library through the token values and one screen to its states. This change adds no font, token, role, shared control or screen. It adds two lines of reasons to existing screens, so the plan takes the simulation first (Slices 4–6) and the two screen changes after it (Slices 7–8). The departure follows from the kind of change; the example is no rule.

## Guidelines found missing or uncertain

1. **Size of the guidelines against the limit of reading.** A slice that changes a file of `browser-view` and writes a test reads `guidelines/styleguide-browser-view.md` (204 855 characters), `guidelines/testing.md` (95 015), `guidelines/coding.md` and `guidelines/coding-browser-module.md`: 345 332 characters, about 138 000 of the 150 000 tokens `slice_size.py` allows. About 12 000 tokens are left for the code, the tests and the foundation. That is why Slices 7 and 8 read the code and the tests by ranges, test in a new file or by search, and leave `tests/view/maps-screen.test.mjs` and `src/browser/view/map-card.tsx` alone. A view change of any size will meet this limit again. This is a finding for the workflow that owns the guidelines.
2. **Guidelines that do not yet cover the suppression.** These three texts do not yet describe what this change adds. The plan leaves them to the return step (*Choices*), as the cycles before this one did:
   - the table of trust boundaries in `guidelines/testing.md`: the refusal cases of Slice 9;
   - the list of checks of the load in `guidelines/coding-saved-game.md`: the suppressing map;
   - the card in the section „The screen Mapy” of `guidelines/styleguide-browser-view.md` (lines 1050–1084): it names the caps of „Odbiera” and no „gasi:” line.
3. **An out-of-date table of files.** The table *Files of this kind* in `guidelines/coding-simulation-module.md` lists no `combat-spells.ts`, `spells.ts`, `judging.ts`, `gear.ts`, `wear.ts` or `judging-record.ts`, and Slice 3 adds `solving.ts`. Under the rule *Nowy ekran i moduły w DOM* of the view's guidelines, a file added after the last audit is no exemplar. Nothing in this plan copies one.

## Reaches beyond the dispatch

- `.the-way/product-guidelines/reading.md`, read whole: how a guideline file goes to a slice (whole) and how findings go back.
- `foundations/decisions.md`:
  - D-425 (854–872), read whole: the size rule and its exceptions, for Slice 3 and the size of the slices.
  - D-386 (4269–4287), read whole: what the load must admit, for Slice 9.
  - D-465 (6301–6315), read whole: the line of rungs that D-466's placement uses.
  - D-309 and D-326, read whole: they stood between the entries I read.
  - D-24 (5727–5738), read in part (see *Unread material*).
- Named in the plan's *Read* without my having read them: D-206 (3918–3970), D-213 (688–732), D-140 (7013–7067) and D-200 (7696–7719). They were found by their headings, for Slices 5 and 9.
- `foundations/invariants.md`:
  - rule-state-from-pick (1228–1237), read.
  - simulation-inputs (226–235) and save-version (1048–1057), named in *Read* by their ranges, not read.
- Code read to cut the slices, by excerpts:
  - `balance/progression.mjs` 1–549 and `balance/engine.mjs` 196–235.
  - `src/browser/sim/understanding.ts` 25–324, `src/browser/sim/game.ts` 175–224, `src/browser/sim/program.ts` 500–539 and 780–829.
  - `src/browser/view/program-editor.ts` 590–739, `tests/sim/data.test.mjs` 95–164 and `tests/sim/reference-programs.mjs` 636–935.
  - Searches over `src/`, `tests/` and `balance/` for the readers of the skills, the repertoire and the overlays.

## Working copies

- `.runs/planner/size-base.txt` held the output of the size rule. It was run in the worktree itself at the base, which had no change; it read and wrote nothing else.
- `.runs/planner/count-lines.mjs` was a script that ran the two size rules of ESLint with lower limits on 13 files, to read their counts. It read files only.

I removed both, and the directory `.runs/planner/` with them (`rm -f`, `rmdir`); `ls .runs/` then showed `designer/`, `orchestrator/` and `task-cycles/` alone. Nothing remains.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1–66 (header, roles, „Each role in its meaning”), 968–1138 („The screen Mapy”) and 2233–2256 (Examples, Where in code). I also searched the whole file for „gałąź niewykupiona”, „jeszcze nieodkryte”, „nie ma go na tej mapie” and „gasi” (no hit). Lines 67–967 and 1139–2232 were not read; the reason is the size given under guideline finding 1.
- `.claude/skills/loop2-balance/SKILL.md`: read lines 40–46, 84–97 and 153–232 (the `--map` list, the overlay example, the `progression` and comparison sections); the rest not read. `.agents/skills/loop2-balance/SKILL.md` not read.
- `foundations/decisions.md`:
  - D-24: lines 5727–5738 of 5727–5772.
  - Not read in the log, known only by the quotes in the task's *Decisions in play*: D-18, D-58, D-126, D-136, D-144, D-175, D-187, D-314, D-316, D-333, D-388 and D-398. The plan names their ranges for the slices that need them.
- Read whole: `foundations/part_map.md`; the task; the spec; D-120, D-289, D-308, D-310, D-327, D-468, D-469, D-438, D-448, D-449, D-464, D-466, D-119, D-325, D-427, D-428 and D-429; the invariants first-exploration-discovery, instrument-game-agreement, content-identifiers, balance-instrument-file-writes and balance-instrument-repeatability; the glossary entry `wall`; the guideline files `guidelines/coding.md`, `coding-content-data.md`, `coding-simulation-module.md`, `coding-saved-game.md`, `coding-balance-instrument.md`, `coding-browser-module.md` and `testing.md`.

## Searches not found or unclear

- **D-466 where the last map the opener opens has maps of its own.** Las opens only Las — głębiej, whose line of rungs ends at Las — głębiej IV. By its words, Pustkowie stands right after IV and so before Zbocze, which Las — głębiej opens. The decision does not say whether the maps that grow from Las — głębiej in other ways come first. See question 1.
- **What the load must refuse on a suppressing map.** No entry settles it. `guidelines/coding-saved-game.md` reads strictly („Wolno odmówić więcej, niewolno mniej”; the simulation's references), and D-386 binds the other side. See question 3.
- **`rg` is not installed** in this computer's shell, so the prose check of Slice 13 uses `git grep`.
- **`map-card.tsx`.** I found no place where it names „Odbiera” other than through `capLines`; it draws the part when `caps.length` is above 0 (`src/browser/view/map-card.tsx:133` and `:239`). Slice 8 rests on that.

## Questions for the orchestrator

1. **Where Pustkowie stands in the order of the maps' data (D-466).** Proposed answer: by the words of D-466, right after Las — głębiej IV and before Zbocze (Slice 2 and *Choices*). Evidence: `foundations/decisions.md:6318` reads „right after the last map that the map opening it already opens and after the line of rungs (D-465) that grows from that last map”. Las opens Las — głębiej alone (`tests/sim/data.test.mjs:140-157`), and its line of rungs is II–IV (D-465). Cost if the other reading is taken: the order in Slice 2 and its test change. The player sees it only in the order of the buttons „Otwarte: …” after a completion of Las, since the catalog groups Pustkowie into its own region.
2. **Whether the foundation step widens two lists of verifications that name today's maps.**
   - D-466's *Verification* lists the order of the game's maps (`foundations/decisions.md:6323`), and Slice 2 adds two maps to the test it describes.
   - D-327's *Verification* says „„Odbiera” with the entry and the exit cap, each marked as a warning, and nothing else” (`:10788-10789`), which Slice 8 makes untrue.

   Proposed answer: the foundation step widens both, D-327's as part of its listed change and D-466's as a sentence of verification. Otherwise the tests and their decisions drift.
3. **What the load refuses (Slice 9).** Proposed answer, as the slice states it: the load admits the game's own states on both maps (D-386). It refuses as `shape`, on a suppressing map, what only a suppressed skill gives and the simulation would carry on. The slice settles the exact set from the code of Slices 4–5 and names it. Evidence: the handoff's answer that the new maps and the suppressed skills reach what the load admits for a map run, and the strict reading in `guidelines/coding-saved-game.md`, „Odmowa zamiast wyjątku”.

## Concerns

- **Slices 7 and 8 stand close to the limit of reading** (141 435 and 149 205 tokens). The orchestrator's review of *Read* has almost no room to add an entry to either. If it must add one, the test of Slice 8 can move to a new file, as Slice 7's does.
- **Slice 14's run time.** It runs the full measurement once and the three comparisons once each, more after a change of a free number. With 29 reference programs and 12 maps, a full run takes longer than the 4.5 minutes the task cites for 24 programs and 10 maps.
- **The rule-state reason and the program of Martwa strefa are interim between slices.**
  - After Slice 4 and before Slice 6, a suppressed rule's reason reads „gałąź niewykupiona”, from today's `outsideReason`.
  - After Slice 2, Martwa strefa's data suppress the six trees with no effect until Slices 4–5.

  Neither state reaches a merge.
