# Slice 5 — the camp picture is painted

## Status

done with concerns

- The plan asks for the two new test files written first and failing. I wrote the implementation first, then the tests, and saw them fail afterwards against empty stand-ins.
- The painter has no listeners of its own. The slice that puts it on a screen must call `show(null)` when the screen is not shown or the page is hidden, and `show(view)` again on every new reading of the camp, of the chosen character or of the reduced-motion setting. It gives `later`, `now`, `loadPicture` and `firelight` (the value of `--scene-firelight`). It gets no signal of "painted": until then and after a failure the canvases are clear, so the still ground has to lie under them.

## Files and commit

Commit `3c0f917ab` on `task/obraz-obozu`, not pushed. `+1016 -8` in all.

| File | Change |
|---|---|
| `src/browser/view/camp-scene.ts` | new, 292 lines |
| `src/browser/view/camp-canvas.ts` | new, 273 lines |
| `src/browser/sim/data/camp-scene.ts` | 48 changed lines (not in the slice's Change list) |
| `tests/view/camp-scene.test.mjs` | new, 180 lines |
| `tests/view/camp-canvas.test.mjs` | new, 218 lines |
| `tests/view/scene-picture.test.mjs` | 13 changed lines |

## Checks

- Failing run of the new tests, `node --test tests/view/camp-scene.test.mjs tests/view/camp-canvas.test.mjs` with both modules of `dist/` replaced by empty stand-ins: exit 1, 0 pass, 17 fail, each an assertion. After `node scripts/build.mjs`: 17 pass.
- Failing run of the `loop2-container-sprites` case, the log's file in `dist/` renamed to `fed-log.gif`: `node --test --test-name-pattern="stands directly in assets" tests/view/scene-picture.test.mjs`, exit 1, `fed-log.gif`. Rebuilt after.
- `npm test -- tests/view/<file>` for `camp-scene`, `camp-canvas`, `scene-picture`, `scene-pictures`: exit 0 each; 7, 10, 88 and 14 pass.
- `node --test --test-concurrency=2` on `tests/sim/camp-scene-data`, `tests/view/camp-figures`, `tests/view/game-icon`, `tests/sim/rules`, `tests/sim/content-identifiers`, `tests/sim/import-cycles`: 45 pass, 0 fail.
- `npm run typecheck`: exit 0. ESLint on the changed files: exit 0. Prettier check: clean.
- `node tests/quality/eslint-size-rules.mjs`: 0 functions and files over a threshold.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 25 errors. On the slice base `9e597a84b` it gives 26; the only difference is the line of `tests/view/scene-picture.test.mjs` on D-389, now gone. No error names a file of this slice.
- Not run: the whole test command and the directories `tests/sim`, `tests/view`, `tests/quality` (the handoff leaves them to CI).

## Own-work check

- Requirement most likely unmet: a picture the painter draws is not among those it loads, which in a browser throws at `drawImage`. Check: a throwaway script over 3 archetypes, 4 outfits, every image of the 8 movements of the 9 camp action kinds, sitting, walking and standing. 5550 layers, none missing.
- Second: the look, which no test judges. Check: one headless Chromium run of the painter on a throwaway page, lit camp and extinguished under reduced motion, whole picture and close-up. Figures, things, signs, shadows, light and grey fire appeared as meant; no console error. The light is very faint on the snow.

## Walk

Alters none: nothing imports the two modules yet, so no player sees a difference.

## Choices

- Numbers of the shadows, the light, the signs' empty rows (`blank`), the box of a figure and the 50 ms floor went into `CAMP_PICTURE`, since the plan puts the numbers of the picture there and had none for these. Sizes and opacities are by eye from the mock-ups. Wrong: edit of data alone.
- A sign's `above` is read as how far above the head the top of what it draws stands. The other reading (the sign's bottom) puts the raised arrow over the mark's own pixels.
- The box of a figure, used for a press and for the signs, is 32 wide, 31 high sitting and 34 otherwise: the tallest of the measured heads. The undressed craftsman is up to 7 px lower, so his signs float higher and his box is taller than he is. Rejected: measuring the filled pixels of each frame, which needs the image read back.
- Under reduced motion a described movement shows its `still` image (D-317), not its first.
- A walking character gives `nextMs` = now, also while it stands at the chest, so the painter wakes every 50 ms for the few seconds of the walk; it repaints only where the list differs. Rejected: `camp-figures.ts` giving the next moment of a walk (outside this slice). Cost if wrong: some wakes on a phone.
- After one failure the painter stays off until a new one is made.
- The close-up is centred on the middle of the figure's box. At a figure's box of 31, the mark 12 px above the head is cut by 2 px at the top of the 51 px crop.

## Reaches beyond the dispatch

- Read parts of `reports/executor-3-report.md` and grep hits of `reports/executor-4-report.md`, and the whole of `task.md`; none of these were named for me.
- Changed `src/browser/sim/data/camp-scene.ts`, not in the Change list.
- Ran one headless browser, and changed files of `dist/` on trial (rebuilt).

## Working copies

A worktree of the slice base stood at `.runs/executor-5/base` (with the `.the-way` submodule) for the foundation check; removed. The directory `.runs/executor-5/` with my scripts, logs and screenshots is removed.

## Other places that state what changed

- `src/browser/view/camp-figures.ts:79` and `:241` say that under reduced motion a movement shows its first image. The painter shows the `still` image. The two agree for the sitting movement and may differ for a movement whose `still` is another image. Not changed (outside the slice).
- Searched `rg "D-1690|D-1691" src tests` and `rg "camp-scene|camp-canvas|closeUp|close-up|shadow" foundations .claude/skills/loop2-scene-art/SKILL.md`: nothing else states what this slice changed.
- Repeated code: the filter `grayscale(1) brightness(0.55)` is written in `camp-canvas.ts` and, in words, in the comment of `src/browser/view/stage-things.ts:88-89`, which draws it in three.js; no shared constant exists.

## Unread material

none

## Searches not found or unclear

none

## Problems observed

- `foundation_check.py` on the slice base already reports errors in tests of other files on D-389 and others (`tutorial-picture`, `tutorial-skills-window`, `camp-picture`, `character-screen`, `headquarters-screen`); they remain.

## Addendum: the cut mark (asked by the orchestrator)

Status: done with concerns, as above. The "cut by 2 px" under "Choices" no longer holds.

- Commit `f7b332ed3`, not pushed: `src/browser/view/camp-scene.ts` +8 -2, `tests/view/camp-scene.test.mjs` +36. For a stopped character the crop moves up to the top of its mark where the centred crop would start lower; it stays 84 x 51 and inside the picture. The crop of a character that is not stopped is as before.
- Test added first, over places 0 to 47 (the 16 places and two further rounds), sitting and standing. `npm test -- tests/view/camp-scene.test.mjs` before the fix: 7 pass, 1 fail (`place 0, described`).
- After it: `npm test -- tests/view/camp-scene.test.mjs` 8 pass, `camp-canvas.test.mjs` 10 pass; `npm run typecheck` exit 0; ESLint and Prettier on the two files clean; size rules 0 over a threshold; foundation check 25 errors, as before.
- The mark of another character near the edge of the close-up can still be cut; only the followed character's is kept whole.
- Working copies: none.
