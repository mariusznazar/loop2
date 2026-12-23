# Fix after the review of the whole change, phase 2

**Status:** done

Commit: `71d89cc7` (on eb559dbf), not pushed.

| File | + | - |
|---|---|---|
| `README.md` | 1 | 1 |
| `guidelines/styleguide-browser-view.md` | 8 | 5 |
| `src/browser/sim/data/scene.ts` | 7 | 7 |
| `tests/view/scene-picture.test.mjs` | 2 | 2 |
| `tests/view/scene-timeline-moments.test.mjs` | 2 | 2 |

## Findings

1. **Fixed.** The mushroom and the herb changed places: mushroom `place` 233,132, `mageAt` 191, faces right; herb `place` 192,130, `mageAt` 187, faces left. The constants of `scene-picture.test.mjs` and the order in the comment over `SCENE_PROPS` follow. No drawing and no drawing code changed. Shown by the walk below.
2. **Fixed.** The history clause is out of the test comment.
3. **Fixed.** `README.md`: the first "and" of the double closing is out.
4. **Fixed.** "z tych dwóch rysunków" is now "z rysunków maga i wilka".
5. **Fixed.** The section now says beside the bear that its edge is darker than the wolf's, mostly near-black. I did not measure the edge myself; I rely on the review.
6. **Fixed.** The section names `assets/sprite-sources/craftsman/` and `node scripts/craftsman-sprites.mjs`.
7. Left by the handoff.

## Walk (finding 1)

Local start (`npm run local`), headless Chrome driven by a Playwright script with the card's drawing arguments (renderer name not read), Las — jar, composed saves of a craftsman and of a mage (`elementalMage`). Desktop page 1280x720 (scene 672x304) and phone 360x740 with touch (scene 336x152). No `uncaught`, `saved-game` or `scene-not-drawn` console line in the runs that completed.

| Case | Verdict |
|---|---|
| Fox fight, craftsman and mage, desktop: heads looked at in enlarged, brightened crops of the frames | The muzzle stands against the herb's leaves or the snow and reads; the mushroom lies behind the hindquarters |
| Fox fight, phone, craftsman: the same crops | Reads the same |
| Fox fight, phone, mage | Captured, not looked at |
| Gathering the mushroom, craftsman and mage, both sizes | The character stands at the mushroom; the herb is clear of it |
| Gathering the herb, craftsman and mage, both sizes | The character stands at the herb; the mushroom is clear of it |

Not checked: the fox on the two rungs of Las — jar (same scene data), the wolf against the swapped props (the reviewer's picture only), motion by eye (read from still frames). No screenshot is shown to the human or kept.

## Checks

On the edited tree, after `npm run build`, each `node --test --test-concurrency=3 <file>` with exit 0 and 0 failed: `tests/view/` `scene-props` 6, `scene-picture` 82, `scene-pictures` 8, `scene-timeline` 31, `scene-timeline-effects` 33, `scene-timeline-moments` 26, `scene-archetype` 8, `icons` 51.

- `npx prettier --check` on the five files: exit 0.
- `npx eslint` on the three code files: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors, exit 0.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings.
- `git diff --check`: exit 0.

Not run: `npm test` (the handoff forbids it); the other view tests.

No test was written first: the change moves two places in data, and the existing constants pin them.

**Own-work check.** The requirement most likely unmet was that the head reads in the running game, with its light, and not only on the reviewer's flat ground. The walk above showed it reads.

## Other places that state what changed

Searched with `rg -U` over `git ls-files` without `.the-way`: `mushroom,\s+the\s+herb`, the old and new `x: …, y: …` pairs of the two props, `z\s+tych\s+dwóch\s+rysunków`, `smaller\s+figure\s+than`, `;\s+and\s+the\s+fox`; and lines of `foundations/` and `guidelines/` naming "grzyb" together with a word of place. Also a Grep for `mushroom|herb` in `scene.ts`, `src/browser/view/*.ts` and `tests/view/*.mjs`. Changed: the places listed in the table above. No other place states the old positions or texts.

## Defects left uncorrected

- Finding 7 of the review (`makeSprites` repeated in `scripts/craftsman-sprites.mjs` and `scripts/mage-sprites.mjs`), left by the orchestrator.

## Observed during the walk

- In one capture of a fox fight that ran past about 18 frames at 300 ms, `.scene` became not visible and the element screenshot timed out. I shortened the capture and did not look at the cause. My guess is that the screen changed after the fight; it is not verified and I do not report it as a defect.

## Reaches beyond the dispatch

- `.claude/skills/loop2-play/SKILL.md` (whole) and `compose-state.mjs`, `reports/reviewer-whole-2-compose.mjs`, `reports/executor-7-walk.mjs`, for the walk.
- `guidelines/coding.md` (whole), the start of `guidelines/testing.md`, `.the-way/task-cycle/change/ui_check.md`.
- `src/browser/sim/data/maps.ts` and `archetypes.ts` in passages, to compose the states.

## Working copies

`.runs/fix-2/` held the edit, compose and walk scripts, saves, logs and frames; removed. The local starts were ended with `npm run local:stop`.

## Unread material

- `task.md`: only its first part and the lines found by a search for the props, the fox and the beaten creatures; not whole.
- The method files, the review report and `choice.md`: whole.

## Searches not found or unclear

none
