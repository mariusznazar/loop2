# Slice 41 — the signs of a dodge and of a counterattack are drawn

**Status:** done with concerns (two announced failing cases; see Concerns)

Commit: `e27c3d2af` (base `eccc63399`).

## Files
- `assets/sprites/fight-signs.png` (binary, 420 x 16 to 476 x 16): cell 15 green hop (dodge), cell 16 orange blow thrown back (counterattack). The first 420 columns were compared pixel by pixel with the old file and are equal.
- `src/browser/sim/data/fight-effects.ts` (+54 -12): `frames` 15 to 17; `MOVE_SIGNS` keyed by `BlowKind` (shield gone from the scene; cell 14 stays in the file unused); new `DEFENCE_SIGNS` keyed by `CreatureDefence["kind"]`; new type `RoundSign` (a row with the `columns` its drawing fills); new `roundSigns(blow, defence?)`, which returns the one or two rows to draw.
- `tests/view/fight-effects.test.mjs` (+111 -33).

## For Slice 22
Draw the rows `roundSigns(blow, defence)` returns. Pass `defence` only while the creature can afford it. The pair offset is carried by each row's `anchor.x`; `place` is the same for both. Do not draw `MOVE_SIGNS` directly beside a defence sign, or the two overlap.

## Checks
- Written first, failing (with empty `DEFENCE_SIGNS` and `roundSigns` stubs): `python .runs/heavy/heavy.py -- npm run build` exit 0; `... -- node --test --test-concurrency=2 tests/view/fight-effects.test.mjs` exit 1, 6 of 10 failed (the two announced ones, and the cases of the shield, blow cells, defence cells and round placement).
- After the change: build exit 0.
- `... -- node --test --test-concurrency=2 tests/view/fight-effects.test.mjs tests/view/scene-pictures.test.mjs tests/view/icons.test.mjs` exit 1: 69 of 71 pass. Failing: "every effect that lasts over turns has its sign" and "a picture of a spell plays once, and a sign repeats for as long as its effect lasts".
- Base measure of those two (worktree of `eccc63399`, `tsc -p tsconfig.browser.json`, then `node --test` on its `fight-effects.test.mjs`): exit 1, the same two fail. They are the ice and the cut blow that the Goal leaves to Slice 17 (`EFFECT_SIGNS` holds `slow` and `blowCut`, which no action of the data leaves). A first `npm run build` in that worktree exited 1 for lack of its own `node_modules`; it was a fault of my copy, not of the code.
- `test_sprite_file_content.py` exit 0 (6 tests); `test_loop2_container_sprites.py` exit 0 (1 test); both through `heavy.py`.
- `python -B .the-way/elements/common/foundation_check.py` exit 1: quotation findings in test files under `tests/sim/` and `tests/view/`, none in `fight-effects.test.mjs`, and one notice at `foundations/invariants.md:248` (`program-rule-pick`). None is from this slice's files.
- `npx eslint` on the two changed code files exit 0; `npx prettier --check` passed after `--write` on the test.
- Not run: the full suite and `tests/quality` (CI on the request).

## Own-work check
Requirement most at risk: "side by side, 2 pixels apart and centred together", since the three drawings differ in width. The case "the signs of a round stand centred over the head ..." reads the pixels of the PNG for every creature, blow and defence: 2 empty columns between the two, the middle of the drawn pixels within 0.5 px of the place a lone sign has, lower than the top of the creature, right edge in its front half, no pixel on any effect sign. It passes. It failed before against the empty stub.

## Picture checks of loop2-scene-art (numbers for the request)
- Size with outline: dodge 17 x 12, counterattack 16 x 15; beside them blow 7 x 15, strong blow 15 x 15 (same 16 px cells).
- Contrast of the body colour against forest-scene pixels (176,80) `#0b5940` and (176,95) `#281c0d`: hop `#7ed957` 4.75:1 and 9.47:1; blow back `#ff9340` 3.77:1 and 7.53:1. Before the light of the scene.
- Covering: the test above (stars and the other effect signs). I looked at the new cells enlarged on a green ground; no preview over the whole scene with the mage was made.

## Walk
The change alters no behaviour a user sees: no screen reads these rows yet (Slice 22 does; the walk is Slice 25's).

## Choices (way rejected; cost if wrong)
- A function `roundSigns` in the data with the pixel offset in `anchor.x`. Rejected: a pixel offset in `SignPlace` (needs a view change, outside this slice) or a table of every pair (repeats rows). Cost: Slice 22 has to call it.
- Kept the name `MOVE_SIGNS`. Rejected: renaming to `BLOW_SIGNS` (churn in a file later slices also change).
- Blow to the left, defence to the right, bottom rows level, as `makiety.py` draws them; three tones and outline `#18120e` from the `sign()` of `walka/arkusz_telefon.py`.
- The width of each drawing is written in its row (`columns`). Rejected: reading it from the PNG at run time. Cost: a redrawn cell needs its numbers changed; the placement case fails if they drift.
- Changed existing test cases, cause in the requirement: the shield left the signs of the scene (cells 12 to 14 became 12 and 13; "every kind of a move" became every kind of a blow and of a defence). The case "stands over the head of every creature" no longer asks that no pixel pass the left edge of the creature's box: a centred pair does pass it.

## Concerns
- A centred pair reaches a few pixels left of the creature's box, past the nose: by the arithmetic of the rows, for a strong blow with a dodge, 5 px on the wolf and the bear and 6 px on the fox. The mockup does the same. Slice 25's walk should look at it.
- The two failing cases above stay until Slice 17.
- Foundation text that the tests contradict, not mine to change, both true before this slice for the older `decision:` lines: D-1243 *Verification* says "No invariant and no test checks any part of this decision", and D-833 *Verification* says no test checks "that the signs do not cover each other" (`foundations/decisions.md`, about line 15485). `fight-effects.test.mjs` checks parts of both.

## Other places that state what changed
Searched tracked files outside `.the-way` and `assets` for `MOVE_SIGNS`, the frame count and phrases on the signs of moves. Changed: the header and row comments of `fight-effects.ts`. Named only, outside my Change: the two *Verification* lines above; `src/browser/sim/data/creatures.ts:10-15` ("The icon is its sign"), still true of the condition. `.claude/skills/loop2-scene-art/SKILL.md` "A spell and a sign" (and its `.agents` copy) speaks of effect signs only and says nothing of the signs of a round; unchanged. Code taken over: none; `cellSquares` and `covered` of the test are reused.

## Reach beyond the dispatch
- `.runs/project-refinement/walka/arkusz_telefon.py` (`sign()` and its palette): `makiety.py`, which the section names, takes its shading from there.
- `tests/view/fight-effects.test.mjs` whole, `creatures.ts` (defence type and rows), passages of `scene-fight-frame.ts` and `scene-fight-shown.ts`: to see how a row is placed.
- Plan headings of Slices 17, 22 and 25, by search: to see who owns the failing cases and who reads the rows.

## Working copies
`.runs/executor-41/` (grid of the sheet, scripts, logs) and the worktree `.runs/executor-41/base`: both removed, `git worktree prune` run.

## Unread material
`guidelines/styleguide-browser-view.md`: lines 1-825 of 1411 read; the rest (rules of single screens) not read, a search in the file for signs of the scene found nothing. The other files of the Read were read; `tests/view/icons.test.mjs:1-60` as named.

## Searches not found or unclear
none
