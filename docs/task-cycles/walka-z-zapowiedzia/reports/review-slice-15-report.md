FAIL 86d73760f36dddd3f75cb0ec789a340a6460d13d

# Review of Slice 15, range `a0b48e6cb..86d73760f`

## Findings

### Important (blocking)

**1. The sign of a move does not stand over the head; it floats in front of the creature, towards the character.**

- Place: `src/browser/sim/data/fight-effects.ts`, `OVER_THE_HEAD = { along: -0.2, up: 1.25 }` and its comment; `tests/view/fight-effects.test.mjs`, the case "the sign of a move stands over the head of every creature and covers neither the stars nor another sign".
- What is wrong: `along` runs from the nose, so -0.2 is ahead of the nose. Columns of the signs against the columns of each creature's box:
  - wolf: box 1..62, signs -19..-4, 0 sign pixels over the box's columns.
  - bear: box 2..61, signs -18..-3, 0 sign pixels over the box's columns.
  - fox: box 7..62, blow -8..-2, strong blow -12..2, guard -12..3, 0 sign pixels over the box's columns.
- Why it matters: To do 13 says "po małym znaku nad jego głową", D-1243 "a sign over its head", the slice's *Goal* "standing over the head". The place carries whose sign it is. In the author's wolf preview (`reports/executor-15-preview-wolf.png`) the blue shield stands between the mage and the wolf, clear of the wolf, and can be read as the character's own cover. The bear and fox previews show the same detachment.
- The test does not hold the requirement its name states. It asserts only `place.up * height >= height`, that is `up >= 1`. Nothing about `along`: a sign moved further towards the character, over the mage, would still pass "stands over the head".
- The comment says this is "the one place that clears the stars of a lost turn and the fire of the back". That is false. The probe puts `{ along: 0.2, up: 1.55 }`, above the stars: every sign pixel lies over the creature's box columns on all three, no overlap with any effect sign, and the top line on screen is 46 (bear), 72 (wolf), 74 (fox), inside the frame.
- Evidence: `reports/review-slice-15-probe.mjs`, run as `node <probe>` from the root of a built checkout of `86d73760f`. It prints the numbers above for the committed place and for the place above the stars.
- Note for the fix: the *Goal* says "beside the place of the stars, never on it". The author rejected "above the stars" as "not beside". The stars span the whole head (26 of 28 px), so a place cannot be both over the head and horizontally next to them. "Over the head" is what the task and D-1243 require. The place above the stars satisfies it and "never on it". I did not look at that place in a preview, so the fix should, also against the trees and the closer camera of a fight. The test should assert that the sign's columns lie over the head.

### Minor

**2. The icon test takes its expected values from the task, not from the foundation, and says so in a comment.**

- Place: `tests/view/icons.test.mjs`, `MOVE_SIGN_PATTERNS` with the comment "The signs of the announced moves as the task draws them".
- `guidelines/testing.md`, "Where the expected value comes from" (D-82): a test comment points to no document outside the foundation, and a requirement the foundation does not yet carry goes there first. D-1243 says only that each kind has a coloured sign of its own. The shapes, the three colours, the light rule and "no dark edge, no plate" are in no entry I read.
- The case also pins "one row below the top of the grid", which is the author's choice (report, *Choices*). Moving the drawing to another row would break no requirement and would fail the test.

## Out of scope

None.

## Declined to judge

- The two failing cases of `tests/view/fight-effects.test.mjs` ("every effect that lasts over turns has its sign", "a picture of a spell plays once..."): the only differences are `slow` and `blowCut`, whose removal the plan gives to Slice 17.
- *Verification* of D-1243 and D-833 still says no test checks the signs: Slice 33 names the tests in *Verification*.
- The drawings page does not list `MOVE_SIGNS` (D-600 asks a new kind of drawing to be on it): Slice 22, same branch.
- The scene-art skill (both copies), `reserved_icons.md` and the styleguide say nothing of the three drawn signs: Slice 33.
- No screen shows the signs, and the sign's behaviour in lunges, crouches, the camera and the stars' shifts: Slice 22.
- `tests/sim/spells-data.test.mjs` still expects `kick-paw` on `ACTIONS.kickPaw`: the action left in Slice 5, a test another slice owns.
- The dark outline reads weakly against the dark trees (author's note): the bright bodies read clearly in the previews.

## What holds

- Trust boundary: the three SVG files hold only `path` elements with `fill` and `d`, no script, handler or reference. `fight-signs.png` holds only IHDR, IDAT and IEND, with correct CRCs and no bytes after IEND.
- The first 12 cells of the sheet are pixel-identical to the base (0 differing pixels); 336 to 420 px wide, 15 frames.
- No irreversible operation in this range: it touches no saved game.
- The change in `creatures.ts` is narrow and leaves the kinds of a move open to additions; no number of a creature changed.
- `kick-paw.svg` has no remaining reader in `src/`.
- Walk: the author's judgment that no user sees a change agrees with the diff (`MOVE_SIGNS` and `MOVE_KINDS[..].icon` are read by no view file).

## Checks run

In a worktree of `86d73760f` (`.the-way` at the pinned `d1746f45`):

| Command | Result |
| --- | --- |
| `heavy.py -- npm ci`, `heavy.py -- npm run build` | exit 0 |
| `heavy.py -- node --test --test-concurrency=2 tests/view/icons.test.mjs tests/view/icon-credits.test.mjs tests/view/fight-effects.test.mjs tests/view/scene-pictures.test.mjs tests/view/game-icon.test.mjs` | exit 1: 76 of 78 pass; the two cases under *Declined to judge* fail |
| `heavy.py -- python -B -m unittest discover -s tests/invariants -p "test_icon_file_content.py"` | 2 tests, OK |
| `heavy.py -- python -B -m unittest discover -s tests/invariants -p "test_sprite_file_content.py"` | 6 tests, OK (62 s) |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1: 131 errors, none names a file of this slice |
| Own probe of the sign's place; own comparison of the first 12 cells with the base; own reading of the PNG chunks | above |
| Viewed the author's four previews | finding 1 |

Not run: `tests/invariants/test_loop2_container_sprites.py` (named in the slice's *Checks*; it builds a container, the range changes no build rule, and the author reports it passed). I did not compare the count of foundation errors with the base. The full gate was not run. No check ran longer than 15 minutes.

## Reach beyond the dispatch

- `foundations/decisions.md`: D-1243 (Foundation entries row 4), D-833, and by the same line range D-832 and D-1244; D-600, for the drawings page.
- `plan.md`: the lines of Slices 22 and 33 and a search for who updates *Verification*, to judge what is left to later slices.
- `creature-movements.ts`, `scene-fight-shown.ts`, `scene.ts` (the frame and ground line), `png-pixels.mjs`, `test_icon_file_content.py`, `reserved_icons.md`: the place of the signs, the probe and the trust boundary.
- A search of `src`, `tests` and `scripts` for `kickPaw`, `MOVE_KINDS`, `fight-signs`, `EFFECT_SIGNS`, `MOVE_SIGNS`.
- The author's preview pictures.

No row named by number in my section lacked its words in the handoff.

## Working copies

`.runs/review-slice-15/` (the worktree `head`, logs, two probe scripts): removed, `git worktree prune` run. The probe of finding 1 is kept as `reports/review-slice-15-probe.mjs`. The reviewed worktree is unchanged (`git status` clean).

## Unread material

none

## Searches not found or unclear

- No foundation entry read holds the shapes or colours of the three signs (finding 2).
- The *Goal*'s "over the head beside the place of the stars" can be read two ways (finding 1).
