# Report of the fix of the review of the whole change

**Status:** done.

## Findings

1. Fixed, way (a). D-1098 now says the instrument gives the cook one lantern for each map, as the meeting leaves it (D-541), and makes further ones from the maps before; relation `derives from D-541` added; *Rationale* of D-1098 and of D-477 agree; Verification `none`, held by `decision:` lines in `tests/balance/craftwork.test.mjs`. The skill (`.claude` and `.agents` copies equal) and the comments already said this and are unchanged.
2. Fixed. *Verification* of the listed entries now names only the unchecked part with examples of that part alone, or reads `none` or `invariants: ...`; `decision:` lines added where a test held a part with no line. `foundation_check.py`: 0 errors. D-982, D-988, D-1007, D-1027 and others need no new example. One new assertion: `longestFedStreak` 0 on a map with nobody to feed (`tests/sim/fed.test.mjs`, D-369).
3. Fixed. The headers and the note of `tests/sim/dishes-data.test.mjs` no longer say no map or dish holds these.
4. Fixed. "twenty maps of Las", the second sentence dropped.
5. Fixed. New case in `tests/view/fed-terrain.test.mjs` draws `TileTable`; failed with the `fed` text taken out of `tile-table.tsx` (6 pass, 1 fail).
6. Fixed. Comment removed.
7. Fixed. Comments of `terrain-drawing.tsx` and `balance/character.mjs` rewrapped.
8. Fixed. Title no longer names the gathering.
9. Fixed. New case in `tests/view/rule-picks.test.mjs` (first number 50) and the unit `%` in `tests/view/rule-editor.test.mjs`. With `conditions.ts` broken (unit "pkt", default 40) the rule-picks case failed (16 pass, 1 fail); the added line of rule-editor was not run against the break.
10. Fixed. New case in `tests/sim/feed-skill.test.mjs`; failed with `run.ts` giving the event for „Zjedz” too (3 pass, 1 fail).
11. Fixed. The case expects `/no dish/`; failed with the first check of `map-checks.ts` switched off (6 pass, 1 fail).
12. Fixed. `isHungry` exported from `sim/fed.ts`, used by `fed-lines.ts` and `scene-picture.ts`; `unusable-rules.test.mjs` imports `lanternFire`.
13. Fixed. `charactersOf` gives `gives(mapId, archetype)`; `extractionSourcesOf` takes the measuring archetype and skips a map of the cook alone as candidate, source and feed. New case in `tests/balance/extraction-stock.test.mjs`; with `gives` always true it failed (a craftsman's measurement was offered `extPantry`), 17 pass with the fix.
14. Both places walked, no fault of the change found.
   - Lower part of the send card, 360 x 740 with touch, mage and cook picked, map unsolved and solved: scrolled to the end, „Oceń na 12 ziarnach”, „Puść w pętlę” and „Pętla nic nie zarobi do skrzynki” stand above the bottom bar; the measure of `phone-measure.js` lists nothing; the card refers no one to the cook.
   - Report after 6 h away with a loop of the cook on Las — rozstaje, 360 x 740 and 1280 x 720: „Bez ciebie 1 pętla chodziła bez przeszkód.” and in the cook's card „360 min · wprawa do odebrania: …”; no sideways scroll, no text over its frame. The tutorial windows of the new account lie over the screen (they are windows, so the measure lists the controls under them on the phone).
   - How: headless Chromium of `playwright-core` through the harness `tests/browser/local-game.mjs` (the local game, one browser), not Playwright CLI; the harness fails on an uncaught error and none came; console and chronicle were not saved separately. States composed with the game's functions, so the recipe reads „poznany” before the map is solved. Script: `reports/fix-whole-walk.test.mjs` (it ran from `.runs/fix-whole/`). No screenshot is shown.

## Files and commits

Base `54460ee1c`. `git diff --numstat`, + / −:

- `dac7355ce` fix(balance): `balance/counted-programs.mjs` 6/2, `balance/extraction-stock.mjs` 18/7, `balance/progression.mjs` 1/0, `tests/balance/extraction-stock.test.mjs` 77/0.
- `e0568516d` refactor: `balance/character.mjs` 5/4, `src/browser/sim/fed.ts` 2/1, `src/browser/view/fed-lines.ts` 7/8, `scene-picture.ts` 3/3, `terrain-drawing.tsx` 11/11, `terrain-picture.ts` 0/1, `tests/sim/unusable-rules.test.mjs` 1/1.
- `66c7890bb` test: `foundations/decisions.md` 93/143; tests: `balance/craftwork` 5/0; `sim/` `dishes-data` 1/1, `fed-condition` 1/1, `fed-goal` 2/2, `fed-map` 1/0, `fed` 12/2, `feed-skill` 23/2, `feed` 4/2, `map-recipe` 3/2, `mushrooms-with-berries` 2/1, `saved-game-fed` 2/0; `view/` `catalog-lines` 1/2, `chronicle-fed` 2/2, `fed-end-window` 2/2, `fed-header` 1/1, `fed-map-lines` 2/1, `fed-pictures` 1/1, `fed-row` 2/2, `fed-terrain` 18/0, `rule-editor` 1/0, `rule-picks` 22/0, `scene-fed` 2/1.

## Checks (final state)

| Command | Exit | Result |
|---|---|---|
| `npm run build` | 0 | |
| `node --test --test-concurrency=2` on the changed test files and `craftwork`, `scene-picture`, `terrain-picture`, `rule-pick-view`, `world-area` | 0 | 453 pass, 0 fail (before the last move of a cleanup line in `extraction-stock.test.mjs`, which ran again alone: 17 pass, ESLint and Prettier clean) |
| `python -B -m unittest tests.quality.test_function_and_file_size tests.quality.test_guideline_tables` | OK | 4 tests |
| ESLint, Prettier `--check` on the changed code files; `npm run typecheck` | 0 | |
| `foundation_check.py`, after the commits | 0 | 0 errors |
| `check_instructions.py` | 0 | 0 errors, 0 warnings |

The failing runs of the new cases are under findings 5, 9, 10, 11 and 13. Not run: `npm test` (the full gate runs on GitHub).

**Own-work check.** Requirement: each finding's place says what is true and each new case catches its fault. Check: the breaks on trial above and the walk. Result: held, with the one gap named under finding 9.

## Choices

- The skip of finding 13 reads one function of `counted-programs.mjs` rather than a second copy of the rule; if wrong, one export to fold back.
- D-1098's *Rationale* was rewritten and D-1098 gained a relation to D-541: the request should tell the human that item 15 of the task was met another way (the first lantern is given, not made).

## Other places that state what changed

Searched for the D-1098 citations (skill, `balance/*.mjs`) and for headers saying no map holds those fed. None left saying the old thing that I found.

## Defects left uncorrected

None found by this fix. The wide phone page with a long program name, reported by slice 26, is outside these findings.

## Unread material

`plan.md` and `cycle.md` not read.

## Searches not found or unclear

None.

## Reaches beyond the dispatch

Read the reports of slices 24 and 26 and the review of slice 24, the walk script of slice 24, and the author's rules for scripts and git that a hook asked for.

## Working copies

`.runs/fix-whole/` under the worktree (scripts, logs, screenshots), removed. No worktree or clone was made.
