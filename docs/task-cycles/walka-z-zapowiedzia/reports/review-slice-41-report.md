PASS e27c3d2af07881839a51b14f78f945c3e2e3da35

# Review of Slice 41, range eccc63399..e27c3d2af

## Findings

No Critical and no Important finding.

### Minor

1. `tests/view/fight-effects.test.mjs:258-272` - no case holds which drawing belongs to the dodge and which to the counterattack. The case on the defence cells sorts the cells before it compares them with `[15, 16]`, and the placement case takes its expected cells from `DEFENCE_SIGNS` itself. By reading both: with the two rows of `DEFENCE_SIGNS` (`src/browser/sim/data/fight-effects.ts:240-246`) swapped whole, every case still passes, and a player would see the orange blow back over an animal that is going to dodge. The data at the head is right (cell 15 is the green hop, cell 16 the orange blow back).

2. `src/browser/sim/data/fight-effects.ts:4` - the rewritten header comment leaves one line of 140 characters where the rest of the block wraps at about 105. Prettier does not wrap comments.

## Declined to judge

- The two failing cases of `fight-effects.test.mjs` ("every effect that lasts over turns has its sign", "a picture of a spell plays once..."): outside the slice. Their only difference is `slow` and `blowCut`, and the Goal leaves them to Slice 17.
- Three failing cases that neither the *Checks* of this slice nor the author's report name: `tests/view/drawings-list.test.mjs:332` and `:359`, `tests/view/scene-fight-frame.test.mjs:413`. Outside the slice: they concern "Kopnij w łapę", `slow` and `blowCut`, not the signs of a round. Not run at the base; the judgement rests on their messages and on the diff touching none of those names. The orchestrator should see that a later slice owns them.
- D-1243 *Verification* says no test checks any part of the decision, and D-833 *Verification* says no test checks that the signs do not cover each other; this file checks parts of both. Outside the slice (foundation text, for the return step); the `decision:` lines for both stood before this range.
- `README.md:32` describes `fight-signs.png` as the signs of the effects that last over turns only: already so for the signs of the moves before this range.
- A centred pair reaches a few pixels left of the creature's box: follows from the Goal ("centred together"), the mockup does the same; the walk of Slice 25 sees it on a screen.
- With the caster on the right the scene mirrors a row about its place (`src/browser/view/scene-fight-shown.ts:106-107`), so the pair would stay centred and the defence would stand left of the blow. No requirement gives an order for that case, and nothing draws these rows yet (Slice 22).
- The drawings page shows `EFFECT_SIGNS` only, not the signs of a round: unchanged by this range, and the game does not show them yet.

## What was verified

- Task item 13 and the Goal: two cells appended, one for each kind of defence; keyed by `CreatureDefence["kind"]`, so a later kind fails the type check and gets no sign by itself (D-1243); the shield is out of `MOVE_SIGNS` and stays the icon of the condition (`creatures.ts:19`). Nothing outside the tests read `MOVE_SIGNS`.
- Sheet: 420x16 to 476x16, the first 420 columns equal to the base file pixel by pixel; cells 15 and 16 equal, pixel by pixel, to `sign()` of `walka/arkusz_telefon.py` applied to `HOP` and `BACKBLOW` of `reakcje/makiety.py` with their palettes and the dark outline; alpha only 0 and 255.
- Trust boundary (`assets/sprites/`): the new PNG holds `IHDR`, `IDAT`, `IEND` and no trailing bytes; the refusal test of `sprite-file-content` passes. The range adds no path by which a saved document reaches these files or rows.
- Irreversible operation (carrying of saves): the range does not touch it.
- Arithmetic of `roundSigns`: a lone sign's drawn middle is 0.5 px from its place, a pair's 0 or 0.5 px; 2 empty columns between; every shifted `anchor.x` (0 to 23) lies in the cell.
- No branch or value made for a test. Changed existing cases follow from the requirement (the shield left the signs; a centred pair passes the left edge of the box).
- Walk of the author ("no behaviour a user sees"): agrees with the code.
- Look: cells enlarged on a green ground, the two new signs are told apart by shape and colour and sit level with the signs of a blow. No scene preview made; no screenshot file in the range.

## Checks

- `python .runs/heavy/heavy.py -- npm run build` - exit 0 (run in the reviewed worktree, writes only the ignored `dist/`).
- `heavy.py -- node --test --test-concurrency=2 tests/view/fight-effects.test.mjs tests/view/scene-pictures.test.mjs tests/view/icons.test.mjs` - exit 1, 69 of 71; the two announced cases fail.
- `heavy.py -- node --test --test-concurrency=2 tests/view/drawings-list.test.mjs tests/view/scene-fight-frame.test.mjs` (my choice) - exit 1, 61 of 64; the three cases listed under Declined.
- `heavy.py -- python -B -m unittest discover -s tests/invariants -p "test_sprite_file_content.py"` - 6 tests, OK.
- The same with `-p "test_loop2_container_sprites.py"` - 1 test, OK.
- `python -B .the-way/elements/common/foundation_check.py` - exit 1, quotation findings in test files; none names `fight-effects.test.mjs`, `fight-effects.ts` or `fight-signs.png`.
- `npx eslint` and `npx prettier --check` on the two changed code files - exit 0.
- A script of my own for chunks, pixels and the match with the mockups - exit 0, results above.
- Not run: the full suite and `tests/quality` (CI on the request); no mutation run (not due for a slice); no browser (no screen draws these rows).

No check ran longer than 15 minutes.

## Handoff rows

Rows 11 and 9 named by the section had their words in the handoff.

## Reach beyond the dispatch

- `foundations/decisions.md`, D-1243 and D-833 whole (D-1244 came with the range of lines): the decisions the changed tests and comments cite.
- `.runs/project-refinement/reakcje/makiety.py` and `walka/arkusz_telefon.py` of the main checkout: the patterns and shading the Goal names.
- `scene-fight-frame.ts`, `scene-fight-shown.ts`, the two further test files: who reads the changed data and how a row is mirrored.

## Working copies

`.runs/review-slice-41/` in the task's worktree (base PNG, probe script, enlarged cells, logs): removed. No finding needs a probe kept. No worktree made.

## Unread material

none (the styleguide whole; the two named ranges of the scene-art skill and lines 1-60 of `icons.test.mjs`).

## Searches not found or unclear

`reakcje/makiety.py` is not under the task worktree's `.runs/`; it stands in the main checkout, at the absolute path the plan gives.
