# Report: executor-15 (Slice 15)

- **Status:** done with concerns
- **Commit:** `86d73760f` feat: :sparkles: draw the signs of an announced move (base `a0b48e6cb`)

## Concerns

1. Two cases of `tests/view/fight-effects.test.mjs` still fail: "every effect that lasts over turns has its sign" and "a picture of a spell plays once, and a sign repeats for as long as its effect lasts". Both fail on the slice's base too. Cause: `EFFECT_SIGNS` still holds `slow` and `blowCut`, which no action of the data leaves. The plan disagrees with itself: Slice 5's *Goal* leaves `fight-effects.test.mjs` failing until Slice 15, but the same *Goal* and Slice 17's *Goal* give the removal of the two signs (and of the members of `LastingEffect`) to Slice 17. I did not remove them (types and view files outside my *Change*) and did not weaken the cases. By `slice.md` they are formally failing checks of my slice; I expect them to pass after Slice 17 (the second case already expects the two effects left, plus the three moves). Not verified, as Slice 17 does not exist yet.
2. Two foundation statements are now untrue because my tests carry `decision:` lines: D-1243 *Verification* ("No invariant and no test checks any part of this decision") and D-833 *Verification* ("No invariant and no test checks ... the signs of the announced moves or that the signs do not cover each other"). Foundation files are outside my *Change*; the foundation check does not report this.
3. The sign stands above the head's height and ahead of the nose, not straight over the head: place `{ along: -0.2, up: 1.25 }`. The stars' cell is 26 of 28 px wide over the whole head, and the fire of the back takes the other side.

## Files

| File | + | - |
|---|---|---|
| `assets/icons/blow-sign.svg`, `strong-blow-sign.svg`, `guard-sign.svg` | 1 each | 0 |
| `assets/icons/kick-paw.svg` (deleted) | 0 | 1 |
| `assets/sprites/fight-signs.png` | 12 -> 15 cells | |
| `src/browser/sim/data/creatures.ts`, `fight-effects.ts`, `tests/view/fight-effects.test.mjs`, `tests/view/icons.test.mjs` | 278 / 15 for the whole commit | |

New names: `MOVE_KINDS[kind].icon`, and `MOVE_SIGNS: Record<MoveKind, EffectPicture<SignPlace>>` in `fight-effects.ts` (cells 12 blow, 13 strongBlow, 14 guard; anchor 14,14; one still image).

For Slice 22: `signThings` in `scene-fight-shown.ts` reads `signShifts[sign.kind]` and `sunk`, which are keyed by the kinds of a lasting effect. A sign of a move has to get there with its own decision about both. The preload needs nothing more, since the file is the one `EFFECT_SIGNS` already loads.

## Checks

Builds and tests ran through `heavy.py`; 16.5 GB of memory was free at the start.

| Command | Exit | Note |
|---|---|---|
| `npm run build` (with stubs, before the code) | 0 | |
| `node --test --test-concurrency=2 tests/view/icons.test.mjs tests/view/fight-effects.test.mjs` (red, stubs: empty `MOVE_SIGNS`, one-square icons) | 1 | the new cases failed on assertions; the overlap case passed empty there, see the break below |
| break: `along: 0.2`, build, `node --test ... tests/view/fight-effects.test.mjs` | 1 | overlap case failed: `wolf: blow on stun`; file restored before the commit |
| `npm run build` | 0 | |
| `node --test --test-concurrency=2 tests/view/icons.test.mjs tests/view/icon-credits.test.mjs tests/view/fight-effects.test.mjs tests/view/scene-pictures.test.mjs tests/view/game-icon.test.mjs` | 1 | 76 of 78 pass; the two of concern 1 |
| base `a0b48e6cb`: `npm ci`, `npm run build` | 0, 0 | working copy |
| base: the same five test files | 1 | 70 of 74; fails: the two of concern 1, "each icon the data and the interface name exists as a file", "each action stands on the plate of its kind" (the last two pass now; I removed `kickPaw` from `PLATE_OF`) |
| `python -B -m unittest discover -s tests/invariants -p "test_icon_file_content.py"` | 0 | 2 tests, run again after the last edit |
| `python -B -m unittest discover -s tests/invariants -p "test_loop2_container_sprites.py"` | 0 | 1 test, 121 s; run before a test-only edit of a quoted sentence |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 131 errors, all quotes in `tests/` files of other slices; none in my files. A first run (132) showed one of mine, fixed. Not compared with the base's count |
| `npx prettier --check`, `npx eslint` on the four changed code and test files | 0 | |

Not run: the full gate (handoff), the other tests that read `fight-signs.png` or the signs (`tests/view/drawings-*`, `scene-timeline-fight`, `scene-fight-frame`), which the slice's *Checks* do not name.

## Own-work check

- Requirement most likely missed: "standing over the head beside the place of the stars, never on it". Checked by the overlap case (pixels of each sign of a move against all cells of every effect sign on wolf, bear and fox; seen failing) and by previews on the forest still with the mage, the creature standing and the stars: no overlap, the mage not covered. Standing poses only; lunges and crouches were not checked. The dark outline is weak against the dark trees; the bright bodies read well.
- "Present cells unchanged": compared the pixels of the first 12 cells with the sheet of the base: identical (the file shrank from 1341 to 1177 bytes by compression alone).
- Previews: `reports/executor-15-preview-{wolf,bear,fox,drawings}.png`. The first three use `preview.mjs`; `drawings` is my own enlargement of the cells (top) and the icons (bottom).

## Walk

No behaviour a user sees changes: no screen shows the signs yet (Slices 22 and 27), and no action named `kick-paw.svg` any more.

## Choices (way rejected, cost if wrong)

- Shading: a pixel open above or to the left is light, open below or right is dark, both or neither is middle. Rejected: hand-placed highlights. Cost: redraw of three icons and cells.
- Icons put one row below the top of the grid, cells hold the icon at column 6.
- Outline of each sprite cell is a dark tint of its own sign (`#3a1e0a`, `#4a1424`, `#1f466e`), 4-neighbour, as the present signs are drawn. Rejected: `#17110d` for all. Cost: three colours.
- Icons have no dark edge, as the *Goal* says, though the skill gives a dark edge to icons of actions.
- Place `{ along: -0.2, up: 1.25 }` (concern 3). Rejected: straight above the stars (`up` near 1.5, not "beside"), and toward the tail (meets the fire). Cost: one constant.

## Other places that state what changed

Searched: `kickPaw|kick-paw`, `fight-signs|fight-effects|EFFECT_SIGNS`, `MOVE_KINDS`.

Changed: the header of `fight-effects.ts`, the comment of `MOVE_KINDS`.

Named only, outside my *Change*:
- `foundations/decisions.md`, D-833 and D-1243 *Verification* (concern 2).
- `tests/sim/spells-data.test.mjs:64-82`: still expects `ACTIONS.kickPaw.icon` to be `kick-paw`; the action left in Slice 5.
- `.claude/skills/loop2-scene-art/SKILL.md:459-461` (and its copy `.agents/skills/loop2-scene-art/SKILL.md`): "A sign is a row of `EFFECT_SIGNS`", nothing of `MOVE_SIGNS`; lines 692 and 704-706 list what has an icon and the dark edge, nothing of the kinds of a move.
- `guidelines/styleguide-browser-view.md`: "An icon keeps its own colours" lists what `GameIcon` draws, nothing of the kinds of a move; "The screen of a map run" says nothing of the sign's place (Slice 33 per the plan).

## Reach beyond the dispatch

- D-833 and D-1244 (printed by a line range around D-1243): D-833 holds the sentence on signs that do not cover each other.
- `creature-movements.ts`, `scene-fight-shown.ts`, `scene-fight-frame.ts`, `scene-fight.ts`, `scene.ts`: the places of signs and creatures.
- Greps of `plan.md` for `blowCut`, `fight-effects.test`, `drawings`, the headings of its slices, and the *Goal* of Slices 5 and 17: to find who repairs the two failing cases.
- `tests/view/png-pixels.mjs`, `tests/sim/spells-data.test.mjs`, the head of `preview.mjs` and `grid.mjs`, lines 25-40 and 126-200 of the scene-art skill (the checks of a drawing), `.the-way/elements/decisions/template.md` (grep on *Verification*).

## Working copies

`.runs/executor-15/` (scripts, logs, previews) and the worktree `.runs/executor-15/base`: both removed, `git worktree prune` run. A background `cp` of `node_modules` into the base that I started by mistake had ended before the removal of the partial copy.

## Unread material

none

## Searches not found or unclear

- Slice 5's *Goal* names Slice 15 as the slice that repairs `fight-effects.test.mjs`, but gives the signs it fails on to Slice 17 (concern 1).

## Fix of the review's finding (commit 7c9dc393b)

**Finding 1, the sign floats ahead of the creature: fixed.** Nothing of it contested. The reviewer's columns hold, and my claim that the old place was the one that clears the stars and the fire was false.

- Place: `OVER_THE_HEAD = { along: 0.2, up: 1.55 }`, above the stars, with the comment rewritten. This replaces concern 3 and the choice of the place above; "beside the place of the stars" of the *Goal* gives way to "over the head" (To do 13, D-1243), since the stars span the whole head.
- Test: the overlap case now also requires every pixel of a sign to lie in the columns of the front half of the creature's box (the head's side) and above the box. Seen failing on `86d73760f`'s place: `wolf: blow not over the head`.
- The reviewer's probe on the new build: every sign pixel over the box's columns on wolf, bear and fox, no overlap with any effect sign, top line on screen 72, 46, 74. Its label "as committed" now means the new commit.
- Previews at the new place, with the stars, whole and at the closer camera of a fight (crop 263 x 119 at the bottom of the frame): `reports/executor-15-preview-{wolf,bear,fox}-{full,close}.png`. Each sign stands over the head above the stars, inside the frame, and reads against the trees. On the bear it stands well above the head. Standing poses only; the previews without the `-full`/`-close` suffix show the old place.
- Own-work check: the requirement "over the head", held by the case above and the previews.

| Command | Exit | Note |
|---|---|---|
| `npm run build`, `node --test ... tests/view/fight-effects.test.mjs` with the new test and the old place | 0, 1 | red as above |
| `npm run build` | 0 | |
| the five view test files of *Checks* | 1 | 76 of 78; the two cases of concern 1, unchanged |
| `npx prettier --check`, `npx eslint` on the two files | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 131 errors, none in my files |

Not run again: the two invariant test files (no icon or sprite file changed).

Other places that state what changed: searched `OVER_THE_HEAD` and the place's numbers; only `fight-effects.ts` states them. Concern 2 stays.

Working copy: `.runs/executor-15/` again, removed. Defects left uncorrected: the two stale places named above (`spells-data.test.mjs` expecting `kick-paw`, the scene-art skill on `EFFECT_SIGNS` alone).
