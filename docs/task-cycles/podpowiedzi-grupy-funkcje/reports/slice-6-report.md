# Slice 6 report — the readings and the data of the two hints, and the trees of a map

**Status:** done. The readings and the data are done and tested. The look at „Las — rozstaje” in the running game is done (see *Look in the running game*): the far trees are seen in light snow and in clear weather at both sizes, so they are not moved and D-622 stays as it is.

**Commits:** `801f7692e` (the readings, the data and the tests) and `2c3e5b097` (comment-only fix of the decision quotations of `tests/sim/program-advice.test.mjs`), both on `task/podpowiedzi-grupy-funkcje` (base `6a4c2a337`).

**Files changed** (from `git show --numstat 801f7692e`):

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/program-advice.ts` (new) | 125 | 0 |
| `src/browser/sim/data/hints.ts` | 92 | 5 |
| `tests/sim/program-advice.test.mjs` (new) | 228 | 0 |
| `tests/sim/hints.test.mjs` | 71 | 2 |

`src/browser/sim/data/scene-landscape.ts` is not changed. The trees of the map were not moved.

## Choices made

1. **Number of a group without a name** — the group's 1-based position in its program, as the player sees it. Alternative: its id. Cost if wrong: the „w grupie 2” text names another group; one-line change in `placeOf`.
2. **Refusal (`makeRefusal`) applies to the same-rules reading only.** The long-group reading has no refusal check, since task point 2 gives no such condition. Cost if wrong: a long group with a function use or a gone element would get the hint.
3. **The caller excludes the origin program.** The reading excludes the shown program by identity and filters by kind; the caller gives the list in order. Alternative: the reading takes the copy's origin id itself. Cost if wrong: none found now, but the caller must not forget the origin.
4. **Number forms in the data.** `ruleWords` (one/few/many) and `verbs` (for „jest”/„są”) use the same shape as the view's `countedName`; `numberWords` holds „trzy”, „cztery”, other numbers stay digits. Alternative: one literal text per count. Cost if wrong: texts for 12–14 or 22–24 would need new entries.
5. **Four texts for the same-rules hint** — `program`, `copyProgram`, `group`, `numberedGroup` — because the view chooses between them by the place and by the screen (the transit's middle sentence). Placeholders: `{liczba}`, `{reguły}`, `{jest}`, `{program}`, `{grupa}`, `{numer}`.
6. **Hint keys are `sameRules` and `longGroup`** (equal to their moments). Elements `sameRulesHeader` and `longGroupHeader`; kind `programAdvice`, with types `HintSameRulesAdvice` and `HintLongGroupAdvice` in `data/hints.ts`.
7. **No change to the save version or to the saved game's shape.** The names are data (`guidelines/coding-saved-game.md`).

Not run: a mutation tool run (Stryker). The change adds thresholds (8 and 3) to a simulation reading, so the reviewer may run it per `guidelines/testing.md` "Mutation testing". Mental mutations the tests catch: threshold `>=8` to `>8` (test „seven … eight”); `>=3` to `>3` (whole-group test); `!== null` refusal removed (function-use test); identity exclusion of the shown program removed (self-match test); first-of-list changed to last (list-order test); reversed order accepted (order test); conditions compared loosely (condition test); group number off by one (unnamed-group test); name not trimmed (unnamed-group test).

## Checks (command — exit code)

Build and tests run from the worktree root. Each test file was written first and seen failing for its assertion (the stub module exports returned `null`):

- `npm test -- tests/sim/program-advice.test.mjs` — exit 1 with the stub (8 of 15 failing on assertions, no missing-module error); exit 0 after the reading (15 of 15 pass).
- `npm test -- tests/sim/hints.test.mjs` — exit 1 before the data (4 failing: the eighteen-hint key list and the new hints absent); exit 0 after (23 of 23 pass).
- `npm run build` — exit 0.
- `node --test tests/sim/shared-condition.test.mjs tests/sim/saved-game.test.mjs` — exit 0, 118 of 118 pass (run after the build; this is the file list `npm test --` runs after its build, run as one process).
- `node --test tests/view/tutorial-moments.test.mjs tests/view/tutorial-tracker.test.mjs tests/view/tutorial-layer.test.mjs` — exit 0, 42 of 42 pass (run in parallel with the line above).
- `python <the shared queue script of the author's machine> -- npm test -- tests/quality/test_function_and_file_size.py` — exit 0, prints `OK` (through the shared queue, in background).
- `python -B .the-way/elements/common/foundation_check.py` — exit 1 at first (2 errors: two decision quotations in `tests/sim/hints.test.mjs` were not verbatim sentences of D-1190 and D-1191); exit 0, `0 errors`, after the two quotations were replaced with the sentences of the decisions.
- `npm run typecheck` — exit 0.
- `node node_modules/prettier/bin/prettier.cjs --check <the 4 files>` — exit 1 at first (`tests/sim/program-advice.test.mjs` formatting); `--write` then `--check` — exit 0.
- `node node_modules/eslint/bin/eslint.js <the 4 files>` — exit 0.
- Final: `node --test tests/sim/program-advice.test.mjs tests/sim/hints.test.mjs` — exit 0, 38 of 38 pass.
- `python -B .the-way/elements/common/foundation_check.py` — exit 0 (repeated after the last edit).

Not run, with reason:
- `tests/view/scene-landscape.test.mjs`, `tests/sim/map-landscapes.test.mjs`, `tests/scene-stills.test.mjs` — the trees did not move, so the handoff's condition for these does not hold.
- The full suite — the handoff forbids it on this machine; CI is the gate.
- Mutation run (Stryker) — see the choices above.

## Foundation check fix (commit 2c3e5b097)

The first foundation check was run before `tests/sim/program-advice.test.mjs` was tracked, so it did not read it. The later run found 13 errors in that file: `decision:` quotations that did not begin a binding sentence of D-1190 or D-1191, had text after them, or were not in the decisions at all (the task's point 9 source was quoted as a decision). Each quotation is now a verbatim run that begins a binding sentence and ends the comment; the line for the unnamed group, which D-1191 does not state, is a plain comment citing task point 9. Comment lines only; the test logic is unchanged (`git diff -U0` shows no changed line that is not a comment).

- `python -B .the-way/elements/common/foundation_check.py` — exit 1, `13 errors` (before the fix, file tracked).
- same command after the fix — exit 0, `0 errors`.
- Note: `2c3e5b097` sits on top of `46554b638` and `c669047e9`, which other stages of this cycle committed on the same branch after this slice; the check above ran at that HEAD and found 0 errors, so those commits add no foundation error.
- `npm test -- tests/sim/program-advice.test.mjs` — exit 0, 15 of 15 pass.
- `python -B .the-way/elements/common/foundation_check.py` after the commit `2c3e5b097` — exit 0, `0 errors`.

The earlier `foundation_check` result in this report (exit 0 after the two quotation fixes) was run before the file was tracked and is superseded by the runs above.

## Own-work check (section 3)

- **Requirement:** a long group is at eight rules or more, a use counted as one; the first from the top. **Check:** the seven/eight and use-as-one tests, and the first-group test. **Result:** pass.
- **Requirement:** the same rules are three or more and the whole group, in a row, same order, same conditions and actions, numbers ignored; in another program of the same kind, else another group of the same program; the first fitting program of the list wins; a group with a use or a gone element gets none. **Check:** ten same-rules tests (place, list order, middle of a longer group, order, condition, partial group, camp kind, origin, refusal, two rules). **Result:** pass.
- **Requirement:** the split of point 8 and the function of point 9 play the same course. **Check:** two `course` comparisons over 90 minutes on two seeds (`tests/sim/program-course.mjs`, the function-variables-play pattern). **Result:** pass, 580 ms and 485 ms.
- **Requirement:** the texts of points 7–9 stand in the data word for word. **Check:** the two new hint tests of `tests/sim/hints.test.mjs`. **Result:** pass.

## The walk (walkthrough.md)

This change alters no behaviour a user sees: the data have the two new hints, but no screen draws them and the tracker's `stateMomentLasts` default is `false` for the new moments, so nothing appears in the running product. The view tests stayed green (42 of 42). The walk of points 2–9 is left to slice 8, and the drawing to slice 7, as the plan says.

## Unchecked

- The look at „Las — rozstaje” is done, see *Look in the running game* (it was unchecked in the first pass and was made on the coordinator's request).
- **Stryker mutation run** — see above.

## Look in the running game (Las — rozstaje)

Done on the coordinator's request, with `.claude/skills/loop2-play/SKILL.md`: a saved game with „Las — głęboki” solved and a map run on „Las — rozstaje” standing (`forestCrossroads`, layout `forest4`, time `afternoon`, weather `lightSnow` in the data). The composer is `reports/slice-6-look-compose.mjs`; it checks the document with `loadSavedGame` (ok). It was sent from the page with `reports/slice-6-look-send-state.js` (account created, save `200 {"revision":1}`). The browser drew with the card: the canvas renderer is `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11)`, and `.scene .scene-still` was absent. Headless; one browser at a time; local game at `https://127.0.0.1:58253` (stopped afterwards).

Frames (kept in `reports/`, pushed nowhere):

| Weather | Size | Frame | Far trees |
|---|---|---|---|
| light snow (the data) | computer, 672 × 304 scene px | `the screenshot of the forest map in light snow on a computer (not kept in the record)` | seen: the far pines faded but drawn, the dark pine at x ≈ 240 near the top is clear |
| light snow (the data) | phone, 336 × 152 scene px (viewport 360 × 740) | `the screenshot of the forest map in light snow on a phone (not kept in the record)` | seen: pale pines at the left and at the middle of the clearing |
| clear (temporary, see below) | computer | `the screenshot of the forest map in clear weather on a computer (not kept in the record)` | seen: the pale pines at the middle and right are faint silhouettes; the one farthest right is the faintest |
| clear (temporary) | phone | `the screenshot of the forest map in clear weather on a phone (not kept in the record)` | seen: pale pines at the left, the middle and the right |

Verdict: the far trees are seen in every frame, faint in clear weather, so none vanishes. Per the Goal, the data stay: `FOREST_AT_CROSSROADS` is not moved, `scene-landscape.ts` and the still picture are unchanged, and the three tests and `scripts/scene-stills.mjs` were not needed. The fog limit of line 99 in the comment over `FOREST_OF_SAPLINGS` is not borne out for these far pines, which stay drawn in light snow.

The clear weather was not in the data: to see it I changed `weather` of `forestCrossroads` in `src/browser/sim/data/map-rows-cook.ts` to `clear` for the two clear frames, rebuilt (`npm run build`, exit 0), and then reverted it with `git checkout --` (the file is clean in `git status`), and rebuilt again (exit 0). Nothing of that change is committed.

## Reach beyond the dispatch

- `tests/sim/program-course.mjs` and `tests/sim/function-fixture.mjs` (test helpers, the function-variables-play pattern) — read whole to write the course test.
- `src/browser/view/counted-name.ts`, `src/browser/view/shared-condition-words.ts`, `src/browser/view/tutorial-shared.ts` — read to match the forms convention and the view's consumers of `HINTS`.
- `src/browser/sim/function-uses.ts`, `src/browser/sim/program-functions.ts` — read in part, for the names of `sameRules` and `isFunctionUse`.
- `tests/sim/function-acts.test.mjs` and `tests/sim/function-variables-play.test.mjs` — read in part, for fixtures.

## Other places that state what changed

- Search for the hint count („sixteen hints”, „szesnaście”, „16 podpowiedzi”) over the tracked files: the only hit was the title of the data test in `tests/sim/hints.test.mjs`, changed to „eighteen hints”. Nothing else states the count.
- Repeated code: none; the reading reuses `sameData` from `program-lookup.ts` and `makeRefusal` from `function-acts.ts`.

## Defects left uncorrected

- None found.

## Problem observed in the working copy

- All five `Edit` calls on `src/browser/sim/data/hints.ts` reported success (the tool showed the edited lines), but the file on disk did not change: its mtime stayed at the checkout time and `grep longGroup` found nothing. I reapplied the same replacements with a script that asserts each replacement occurs once, then checked with `grep` and `git diff` that they are on disk. The cause is unknown; the orchestrator may want to check that `Edit` calls in this worktree persist.

## Unread material

- `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-content-data.md`, `src/browser/AGENTS.md`, `src/browser/sim/shared-condition.ts`, `src/browser/sim/program-lookup.ts`, `src/browser/sim/data/hints.ts`, `src/browser/sim/data/scene-landscape.ts`, `tests/sim/shared-condition.test.mjs`, `tests/sim/hints.test.mjs`, `foundations/decisions.md` (the named decisions), `foundations/invariants.md` (the named invariants), `foundations/part_map.md:37-57`: read whole or in the named ranges.
- `src/browser/sim/function-acts.ts`: read 55–219 (the named range 60–215 and the lines around it).
- `.claude/skills/loop2-scene-art/SKILL.md` and `.claude/skills/loop2-play/SKILL.md`: read in the named sections only.
- `foundations/decisions.md` D-810: read 17010–17143 as one range (named 17010–17056).
- The rest: none.

## Searches not found or unclear

- The tests named by the slice's Checks that exist in the repository were all found (`tests/view/tutorial-moments.test.mjs`, `tests/view/tutorial-tracker.test.mjs`, `tests/view/tutorial-layer.test.mjs`, `tests/sim/saved-game.test.mjs`).
- Unclear: whether a group's „number” in „w grupie 2” is its position or something the view shows (see choice 1). The task names the group by a number without saying which number.
- Unclear: whether the decision's word „ostatnie reguły” for the split means the rules at the end of a group only when the same rules also stand at the end (the reading does not require it; the advice of point 8 says only that the last rules move).

## Working copies

- The look's working copies were made in `.runs/executor-6/` (the composed state, the send and shot scripts, the GPU configs, the browser's files and the build logs). Removed by full path before this report was updated. The local game's database `.runs/local-start/50056-58253-218b9e379abb58cc/` was removed too; the server was stopped with `npm run local:stop`, and the browser closed.
- Kept in `reports/` beside this report: the probe's inputs `slice-6-look-compose.mjs`, `slice-6-look-send-state.js` (the throwaway local test password is redacted), `slice-6-look-shot-computer.mjs`, `slice-6-look-shot-phone.mjs`, and the four frames.
- The built `dist/` and `node_modules/` remain (git-ignored).
