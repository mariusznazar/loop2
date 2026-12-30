# Planner report — naprawy-po-mapie-kucharza

- Status: done with concerns
- Plan: `.runs/task-cycles/naprawy-po-mapie-kucharza/plan.md`
- Size report: `.runs/task-cycles/naprawy-po-mapie-kucharza/plan-size.md`
- Check: `slice_size.py` — all five slices fit (1 and 3 whole; 2, 4 and 5 by ranges of one file each). No test run.
- No code, test or foundation entry written; no commit.
- Open design choice: none found. Reserved choice: none. Questions: none.

## Concerns

1. Five slices, not fewer. Slice 1 (points 1-2) and slice 2 (points 3-4) before the merge of `main`; slices 3 (points 5-6), 4 (point 7) and 5 (point 8) after it. The guidelines a view slice reads whole (styleguide 152 810 bytes, testing 82 123, browser module 34 499, coding 24 832) leave little room. Measured: points 3-4 counted whole, 161 650 tokens; points 5-7 as one slice, about 190 000. Points 1-4 as one slice and points 5, 6 with 8 were not measured; by the same numbers they are over the limit.
2. Slice 2 is close to the limit (148 001 of 150 000 by ranges of `tests/view/over-screen.test.mjs`). Added reading in the handoff would put it over.
3. Sizes and line ranges are those of the base. After the merge of `main`, `programs.ts` grows from about 24 500 to 27 600 characters and `rule-editing.tsx` from about 13 100 to 16 500, so slice 5 gets about 1 400 tokens larger and stays under the limit; line numbers of `foundations/decisions.md`, `invariants.md` and `task.md` ranges must be re-checked for the foundation files after the merge (the task file does not move).
4. Row 1 of the foundation entries (D-302) belongs after the merge of `main`, before slice 5, not before slice 1: `task/funkcje-w-programach` changes `foundations/decisions.md` heavily, and three test files quote D-302, so an early change would leave the foundation check failing through slices 1-4.
5. `sweep` proof: `guidelines/coding-simulation-module.md` asks a simulation change that does not change play for identical `sweep` results before the merge; slices 1 and 3 carry it in *Checks*. It is heavy (several to a dozen or so minutes a side, per the balance skill, not measured) and goes through the shared queue. The orchestrator may prefer to order it once; the plan does not settle that.
6. Point 4: the styleguide says a scroll of the page closes a sheet unless the focus is in a typed field. If point 4 reproduces, slice 2 amends that sentence; no decision entry is planned (the task settles the behaviour). No decision in the log was found that states the closing at a scroll, searched only by the words "sheet" and "page scroll(s)".
7. Point 8 also makes the list of D-302 sentences in the styleguide's section of the program editor incomplete; slice 5 adds the new sentence there.

## What the funkcje branch changes that the later slices meet

Read `origin/task/funkcje-w-programach` at a283e651 after `git fetch origin` (the only network reach; it updated remote refs). `waited-things.ts`: the line next to the dead condition changes (`"kind" in action`), and the import of `isGonePart` goes. `programs.ts`: `withCopyProgram` becomes `withCopyReplaced`, `switchProgram` passes functions; both still call `nothingCounted`. `rule-editing.tsx` grows; `copyNote` stays. `styles.css` changes only a comment near line 1672. `fed.ts`, `made-here.ts` and the three D-302 test files are unchanged there.

## Guidelines

- Missing: none found.
- Uncertain: the styleguide sentences named in concerns 6 and 7.
- Order against the styleguide's example (environment, values, one screen, its states): no token or value changes and no new screen, so the order follows the task's own order instead.

## Reaches beyond the dispatch

- `.the-way/product-guidelines/reading.md` (whole) and the first lines of `.the-way/task-cycle/plan/too_large.md`: how guidelines are selected; the second did not apply.
- `.the-way/task-cycle/slice_size.py`: to see what is counted.
- D-425 (sizes of files and functions; no move slice is needed, no file or function touched comes near 800 or 200 counted lines by its raw length except `run.ts`, 893 raw lines, which slice 1 only shortens), D-931 (length of the styleguide; 17 000 characters of room), headings of D-27, D-217, D-503 while searching for the closing at a scroll.
- Headings of `foundations/invariants.md`; ranges of streak-program-change, saved-program-edit, copy-save, trip-plan-progress, simulation-import-cycles, new-mechanic-entries.
- `.claude/skills/loop2-balance/SKILL.md`, section "A rebuild of the simulation".
- Product code and tests named by the task, their neighbours, and the diff of the funkcje branch.

## Working copies

Two helper scripts, `.runs/planner/split.py` and `.runs/planner/fix.py`, edited the plan; both removed. No worktree or clone made.

## Unread material

None of the dispatch's named material: the method file, the frozen task, the five guideline files, `src/browser/AGENTS.md`, D-302, D-131, D-1097, D-396, D-126, D-1091, D-1130, the two invariants and the two part-map entries were read whole.

## Searches not found or unclear

- A test that „Porzuć zmiany” zeroes the time of those fed: D-131 says none exists; slice 3 asks to confirm and add it.
- A map that asks both for fed people and for made or extracted pieces: none seen (only `fedStreak` in `map-rows-cook.ts`).
- Whether point 4 happens in the game: not checked, it is slice 2's first step.
