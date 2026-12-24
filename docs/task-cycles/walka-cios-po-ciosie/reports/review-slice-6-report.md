PASS e0d260784509d1329a594130afc0d238a35d6857

Review of slice 6, range `109ad7e9..e0d26078`. Blocking findings: 0. Minor: 2. Out of scope: 0.

## Findings

### Critical, Important

None.

### Minor

1. **The skill sends its reader to the wrong file for `THINGS`.** `.claude/skills/loop2-scene-art/SKILL.md:247` and its byte-identical copy `.agents/skills/loop2-scene-art/SKILL.md:247`.
   - What: "A thing is a row of `THINGS` in `src/browser/sim/data/figures.ts`" stopped being true with this slice; the table is in `src/browser/sim/data/held-things.ts`.
   - Why it matters: `AGENTS.md` makes the skill mandatory before a held thing is added. The next author (task 8, slices 7 and 8) opens `figures.ts` and finds the type `Things` and no table. A search for `THINGS` finds the right file, so nothing is built wrongly; hence Minor.
   - Evidence: `git grep "THINGS\b"` names these two lines as the only stale ones; `cmp` of the two files gives 0. The files are outside the slice's *Change* list, which is a gap of the plan; the executor reported it. Both copies must change together, before the request.

2. **The spear held straight loses its length, and two weapons hang one row under the mage's feet.** `src/browser/sim/data/held-things.ts:32` (grip `y: 9` of a drawing in rows 0 to 18) and `:30` (club).
   - What: held straight, 9 of the spear's 19 rows lie behind the grip, under the sleeve. The visible part reaches 9 px from the hand, as far as the club's does (rows 6 to 15). Held slanted it reaches 10 px along each axis, about 14 px. So a level spear looks like a dart, and it grows by about half when the arm changes from level to slanted. The mage's hanging spear and club still end 1 px below his boots, although the executor's report says the spear's grip was moved to cure that.
   - Why it matters: a thrust is drawn with the straight drawing turned once, the position in which the spear is least like a spear. No play holds a weapon yet, so a player sees nothing of it today; the head and the shaft still tell it from the other four.
   - Evidence: `reports/executor-6-hands-mage.png`, row 4, columns 3 and 4; `reports/review-slice-6-hold.mjs` prints 25 visible px straight against 32 slanted, and "below feet 1" for the mage's club and spear at `straight0`, 0 everywhere else. Slices 7 and 8 should look at it when they choose the drawings of the strike.

## Against the slice

- `THINGS` is in its own file and takes its types from `figures.ts`; `figures.ts` imports nothing of it and re-exports nothing. All users (`scene-movement.ts`, two tests) import the new file.
- The data hold five items with `weapon` (stick, club, stoneKnife, spear, fangKnife); each has a row, by identifier, with a straight and a slanted drawing. Ten cells of 20 x 20, none shared.
- Drawings: every pixel fully opaque or transparent, 8 colours, a dark outline of one pixel, nothing touching a neighbouring cell. In the 60 renders no weapon covers the face. In the raised positions the arm itself covers part of it, which spec choice 5 leaves to the movement's order.
- The removed test of `scene-figure.test.mjs` is replaced in `held-things.test.mjs` by a stronger one: the same assertion on the grips, plus sheet size, cell range and a table that is not empty. No protection was lost. No invariant test was changed.
- `README.md` point 2, `PACK_OF_SPRITE` and `guidelines/coding-content-data.md` have their entries. No foundation entry is changed and no reserved choice is taken. No screenshot is among the commits.
- D-711: the sheet is not loaded while no play holds a weapon, as the decision asks (`scene-pictures.ts:63-78`).
- No code made to pass a test was found.
- The executor's own-work check fits the weakest place of the slice. The judgment that a player sees no change agrees with the code.

## Trust boundary `assets/sprites/`

The file is 473 bytes: IHDR (200 x 20, 8-bit RGBA), one IDAT, IEND, right checksums, 16020 bytes inflated as the header asks, nothing after the stream or after IEND. The same file with an added tEXt chunk, with bytes after IEND, cut short, and with one bit flipped was refused each time by `checkPng` with the reason; the unchanged file was taken. The slice changes no code of the check.

## Declined to judge

- The held weapons on the drawings page (D-600): the page shows what the scene draws, and no play holds a weapon yet. It belongs to the slice that first puts one into a hand.
- The breaking of a weapon into two halves of its picture: a later slice.

## Checks

| Command | Exit | Result |
|---|---|---|
| `node --test --test-concurrency=2` on `held-things`, `scene-figure`, `scene-movement`, `icons`, `scene-pictures` of `tests/view/` | not read apart | 115 of 115 pass, 0 fail |
| `node --test tests/view/drawings-list.test.mjs` | not read apart | 24 of 24 pass, 0 fail |
| `node reports/review-slice-6-probe.mjs` (see Working copies): six mutations of `held-things.js` in a copy | - | a row removed, a shared cell, a half shared cell, a cell out of the sheet, a grip on an empty pixel and a wrong width each fail the test; unchanged it passes |
| the same script, crafted pictures through `checkPng` | - | four refused, the real one taken |
| `node reports/review-slice-6-hold.mjs` | 0 | the numbers of finding 2 |
| `npm run typecheck` (background) | 0 | |
| `heavy.py -- npm test -- tests/invariants/test_sprite_file_content.py` | 0 | 6 tests, 65 s; builds the game in a copy |
| `heavy.py -- npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 tests, 24 s |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `npx prettier --check`, `npx eslint` on the changed TS and test files | 0, 0 | |

Not run: the full `npm test` (the handoff forbids it); Stryker (it belongs to the review of the whole change); a separate `npm run build` in the worktree: the tests ran on the executor's `dist`, whose files are newer than their sources and whose rows and sheet equal the committed ones, and the sprite test built the game in its own copy; a browser, since no screen changes. No command ran longer than 15 minutes.

## Reach beyond the dispatch

- `.claude/skills/loop2-scene-art/SKILL.md:1-200, 240-265`: the three checks and the current section on held things.
- `guidelines/coding-content-data.md`, whole: changed by the slice.
- `guidelines/styleguide-browser-view.md`, only "The style of the mage and of the wolf": the style of a new drawing.
- `src/browser/AGENTS.md`; `scene-figure.ts`, `scene-pictures.ts`, `scripts/png-check.mjs`, `tests/view/png-pixels.mjs`, `tests/invariants/test_sprite_file_content.py` in part: how a thing is placed, loaded and refused.
- D-600, whole: whether the slice owes the drawings page an entry.

## Working copies

`.runs/review-slice-6/` (a copy of `dist`, of the sprites and of two tests, the scripts and the logs): removed. Kept in `reports/`: `review-slice-6-probe.mjs` and `review-slice-6-hold.mjs`. Both have paths relative to a directory two levels under the worktree root, so to run one again copy it to `.runs/review-slice-6/`; the probe also needs `dist`, `assets/sprites`, `package.json`, `tests/view/held-things.test.mjs` and `tests/view/png-pixels.mjs` copied under `.runs/review-slice-6/w/` at the same paths. No worktree was made.

## Unread material

`guidelines/styleguide-browser-view.md` apart from the section named above (not in the dispatch). Of the dispatch: none.

## Searches not found or unclear

- The plan's *Checks* put typecheck and build in the shared queue, the handoff outside it; the handoff was followed.
- Whether a later slice of the plan corrects the skill (finding 1) is not visible from the dispatch.
