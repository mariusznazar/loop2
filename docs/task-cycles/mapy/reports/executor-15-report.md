# Executor report — slice 15 (`make-change`, a slice), task `mapy`

**Status:** `returned` (section 5: the slice is more than this run can hold). No code, no diff, no commit. The branch `task/mapy` stays at `f16045b7` for the cycle to reset.

## Why returned

- The slice changes `src/browser/view/map-lines.ts` and `tests/view/map-lines.test.mjs` and must write the page's lines of Goal, „Cel”, „Teren”, „Co tu jest”, „Odbiera” and the tag, test first. Its *Read* list is large: the styleguide range `guidelines/styleguide-browser-view.md:1359-1558`, the rest of the test file (lines 120-549), `src/browser/sim/data/maps.ts`, `src/browser/view/map-card.tsx`, and D-440 and the other decisions whole. This run's context did not allow reading all of it and then making the change with the test-first commit, the checks and the size and lint checks. I did not start an edit.
- The base already has 17 foundation-check findings on `tests/view/map-lines.test.mjs` (see the red run below), so the test file's `decision:` lines must be rewritten against the current wording of D-327, D-133 and D-149. Those rewrites are part of the slice and add to its size.

## Size and shape the next executor needs

1. **Consumers of the module that the change must keep compiling.** `src/browser/view/map-card.tsx` imports `attackerLines`, `capLines`, `cardHeading`, `demandRows`, `goalSentence`, `holdRow`, `resourceLines`, `solvingSentence`, `terrainRows` and the `TableRow` type from `map-lines.ts`. `src/browser/view/catalog-lines.ts` imports `recordLine` and `sendMaps`. `src/browser/view/maps-entry.ts` imports `recordCreatureOf`. `src/browser/view/maps-screen.tsx` imports `sendMaps`. `tests/view/maps-record.test.mjs` imports from `dist/browser/view/map-lines.js`. Slice 15 says the old card's words leave the module, but the old card (`map-card.tsx`) is only replaced by Slice 16. Removing or changing exports now breaks `npm run typecheck` on the base's card. **Question for the orchestrator:** should Slice 15 keep the old exports as they are until Slice 16 removes `map-card.tsx`, adding the page's functions beside them, or should Slice 15 also adapt `map-card.tsx`? Recommendation: keep the old exports and their outputs unchanged in this slice; add the page's functions; remove the old words in Slice 16 together with the card. Cost of the alternative: `map-card.tsx` must change in a slice whose *Change* does not name it, which breaks the slice boundary.
2. **Foundation wording.** The `decision:` lines quote sentences that no longer stand in `foundations/decisions.md`: "The card of a map follows the card of the predecessor game" (D-327, 0 hits), "It departs from the card of the predecessor game, beyond its words and the roles of its parts, in five things only" (0 hits), and the quotations of D-133 and D-149 cited at lines 74 and 84. The plan's *Foundation entries* rows 2, 5 and 6 are the sources to quote from; D-327's current binding sentences (for example "„Cel” holds the short sentence of what the map demands …" and "„Odbiera” holds after the caps …") are the ones to quote.
3. **Shape of the page's functions** is not settled by the slice: the page's words (tag „✓ rozwiązana”/„● czeka” with its role, the bar „name 0 / {required}” in the header's order, the streak in hours or minutes, the hold row with its sentence, the creature's name in `danger`, the chance, quiet time and mean gap, the D-440 number at the record creature) need function names and return types that Slice 16 consumes. The plan names none. This is a choice of how to make what the plan settles, so I did not make it.

## Red run (base, no change)

- Command: `python -B .the-way/elements/common/foundation_check.py` on `f16045b7`, exit 1. Output kept at `.runs/task-cycles/mapy/reports/executor-15-red-run.txt`. The 17 findings on `tests/view/map-lines.test.mjs` are at lines 50, 74, 84, 231, 264, 276, 290, 314, 339, 347, 369, 393, 453, 472, 473, 511 and 512. The other findings in that file are not mine to read here; the run shows 144 lines in total, most of them outside this slice's scope.
- The file was written with a redirect-free `mv` from a scratch name; if an earlier `executor-15-red-run.txt` stood in `reports/`, it was replaced. I did not check for one before the move.
- Not run: `npm test -- tests/view/map-lines.test.mjs`, `npm run typecheck`, `npm test -- tests/invariants/test_content_identifiers.py`, `npm test -- tests/quality/test_function_and_file_size.py`, prettier and eslint on the two files. Reason: no edit was made, so the failing-test measure on the base was not taken; the handoff's limits forbid the full gate and I did not spend this run's context on focused base runs.

## Unread material

- `guidelines/styleguide-browser-view.md:1359-1558` (The screen Mapy): not read.
- `tests/view/map-lines.test.mjs` lines 120-549: not read (lines 1-120 and the list of names were read).
- `src/browser/sim/data/maps.ts`: not read.
- `src/browser/view/map-card.tsx`: not read whole (only its imports and the calls of the module, by grep).
- `.runs/task-cycles/mapy/task.md`: only lines 44-45 read (To do 8 and 9), the rest not read.
- `.runs/task-cycles/mapy/plan.md`: only the *Foundation entries* rows 2, 5, 6, 8, 9 and 10 (the table's rows) and the *Settlements to record* table, plus the slice 15 section; the other slices not read.
- `foundations/decisions.md`: D-327 read in its first paragraphs and Verification (its Rejected tail cut off); D-328, D-333 and D-464 read in part (the first paragraph and Verification's start); D-133 and D-149 read in part (Rationale cut off); D-440 read in part (Verification and the head of Rationale). D-149's full Verification and D-440's Rejected not read.
- Mockup M `mapy.html` lines 305-320: read.
- Guidelines read whole: `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md` (read in pages, all 511 lines), `src/browser/AGENTS.md`.
- `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md`: read whole. The walk does not apply: the module draws nothing, so no screen changes; the page is Slice 16's.

## Searches not found or unclear

- `decision:` quotations of `tests/view/map-lines.test.mjs`: the sentences "The card of a map follows the card of the predecessor game" and "It departs from the card of the predecessor game, beyond its words and the roles of its parts, in five things only" stand in no entry of `foundations/decisions.md` (two searches, 0 hits each). Their source is unclear: they may be sentences of an earlier D-327 that the foundation step replaced.
- Searched the repository for users of `map-lines.ts`: `src/browser/view/catalog-lines.ts`, `src/browser/view/map-card.tsx`, `src/browser/view/maps-entry.ts`, `src/browser/view/maps-screen.tsx`, `tests/view/maps-record.test.mjs`. No other user found in `src`, `tests` or `scripts` by `rg` over those trees.

## Other places that state what changed

- none (no change made).

## Own-work check

- Requirement the slice most likely does not meet: the test file's quotations (17 findings on the base) and the page's lines in the module. Check that would catch it: the foundation check on the test file, run above on the base, showing the 17 findings. Result: failing on the base, as stated.

## Working copies

- None made. `.runs/executor-15/` was not created. No worktree was made.

## Questions

1. Keep the old exports of `map-lines.ts` until Slice 16 removes `map-card.tsx`? Recommended: yes (see *Why returned*, item 1).
2. Which function names and return types does the page of Slice 16 consume? The slice names none; I recommend the next executor choose names that the page's words make obvious, and that the cycle confirm them before the test file is written.
3. Which current wording of D-327 and D-133 do the `decision:` lines quote? The plan's rows 2, 5 and 6 name the entries; the wording is for the next executor to take from the current entries, not from the removed phrases above.
