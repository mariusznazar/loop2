PASS 109ad7e905178163bdb5168379fe16fdcfe27f55

Slice 5, range `d573cef0..109ad7e9`. No blocking finding, 2 Minor, 1 out of scope.

## Findings

### Critical

None.

### Important

None.

### Minor

1. **The fox's far hind leg stands apart from its body in the threat and in the hurt.** `assets/sprites/fox-poses.png`, frames 0, 1 and 6.
   - What is wrong: the back was arched and the belly raised, but the hind legs stayed. The cut top of the far hind leg is a flat bar with background between it and the belly. In frames 0 and 1 the gap is 1-3 empty rows over columns 36-43; in frame 6 it is 3-4 rows over columns 34-41. The leg holds to the figure only through the near leg. In the fox's idle, bite and death sheets no far leg is cut off this way. In frame 9 the foreleg also hangs by a few pixels under a 1-2 row gap (columns 29-33).
   - Why it matters: the threat repeats, so it is the pose seen longest, and at twice the size it reads as a black stool under the fox. The meaning of the poses is not lost (bared teeth, low head; curled body, shut eye), and D-415 accepts a movement corrected later, so it does not block. It is cheap to mend: fill the thigh between the belly and the bar. It is worth doing before the pictures go into the request.
   - Evidence: `review-slice-5-probes/z2.png` (top left frame 0, top middle frame 6, bottom right frame 9), `review-slice-5-probes/gap.py` and its columns above.

2. **The bear's reared dodge has a slit between the head and the back.** `assets/sprites/bear-poses.png`, frame 5.
   - What is wrong: a notch of background, about 2 px wide, runs down behind the ear between the turned head and the hump, so the head looks set on beside the neck.
   - Why it matters: polish only; the pose is read. Evidence: `review-slice-5-probes/z2.png`, bottom left.

### Outside the scope

1. `.claude/skills/loop2-scene-art/SKILL.md:286` and its copy in `.agents/skills/` still describe an animal as a row of `CREATURE_FIGURES`, which spec choice 1 removes. It was stale before this slice and is not in its *Change*; the executor named it too. The whole change should correct it.

## What was judged

- **Rows and poses.** All six poses of each animal are on its new sheet. `unposedRows` is gone, and no row of a pose is a stand-in. The first image of the held-off bite is still the shared wind-up of the bite, and four rows end on the idle frame; both are as in the wolf's rows.
- **Loss of balance against the held-off bite.** Clearly different from the first frame of the pose for both animals: thrown forward with the hind legs up, against standing with the head thrown up. The wolf's fault is not repeated.
- **Held-off bite against bite (D-833).** Told apart: the bear's bite lifts a forepaw and the fox's lunges, while held off both stand with the head back.
- **The image under reduced motion for the loss of balance** is the animal on its back. It differs from the fall, which ends on the belly. Not a finding.
- **D-415.** The eight older sheets of the bear and the fox equal those of `origin/main`. Both new sheets hold no colour the animal's own four sheets lack. Recordings and strips for the request are kept.
- **Trust boundary.** Both files, parsed byte by byte: IHDR, one IDAT and IEND only, valid checksums, no bytes after IEND, no data after the compressed stream, its length exactly that of 704 x 64 RGBA, alpha 0 or 255 only, no colour hidden under transparent pixels. The checker's own refusal of a file with more than pixels passes its test.
- **Tests.** The widened case fails on the old data (`red.log`: `bear: bite in biteHeldOff`). The replaced precondition is stronger than before. No code made for a test was found. No invariant test changed.
- **Guidelines and choices.** No reserved choice, no size threshold reached, comments give reasons. No screenshot is committed.
- **Walk.** The executor's judgement that a user sees no change is right for this slice: nothing in the game reads the rows yet.
- **Executor's own-work check** fits the weakest place, the likeness of poses, but it did not catch finding 1.

## Declined to judge

- How the poses look in the running game, with light, dust and the row's shifts: slice 24 takes the walk.

## Checks

| Check | Result |
|---|---|
| `node --test --test-concurrency=2 tests/view/creature-movements.test.mjs tests/view/icons.test.mjs` | exit 0, 60 pass, on the existing `dist`, whose sheets and rows agree with the head |
| `heavy.py -- npm test -- tests/invariants/test_sprite_file_content.py` | exit 0, 6 tests; it builds a copy of the tree |
| `npm run typecheck` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `npx prettier --check` on the three code files, `npx eslint` on `creature-movements.ts` and its test | exit 0 |
| `git diff --quiet origin/main HEAD` on the eight older sheets | no difference |
| `review-slice-5-probes/png.py` | chunks, alpha, colours, boxes; feet on row 60 of 64 (bear) and 48 of 64 (fox) in all 22 frames |
| Every frame looked at 4 times enlarged, the row strips, the scene pictures, the bear's layers | findings 1 and 2 |

Memory: the typecheck was started at about 4.3 GB free, under the limit of 5 GB, because the reading and the start were sent together. Nothing failed.

Not run: `tests/quality/test_function_and_file_size.py` (the source file shrank by 48 lines; the executor reports exit 0); a separate `npm run build` in the worktree (the sprite test builds a copy); the full `npm test` and a browser, as the handoff gives. The gif of the fox was seen as its first frame only and the bear's not opened, so motion was judged from the strips.

## Reaches beyond the dispatch

- `foundations/decisions.md`, D-833 and D-834, whole: the tests and the data cite them.
- `src/browser/AGENTS.md`: the instructions ask for it in `src/browser/`.
- `assets/sprites/wolf-poses.png` and the fox's older sheets: to compare the form and the legs.
- `tests/invariants/test_sprite_file_content.py`, its first 90 lines: what the check of the boundary covers.

## Working copies

`.runs/review-slice-5/` held scripts, logs and enlarged pictures; removed. Kept in `reports/review-slice-5-probes/`: `gap.py`, `png.py` (run from the worktree's root), `z2.png`, `bear.png`, `fox.png`.

## Unread material

- `guidelines/testing.md`: read lines 1-160, long lines cut at 1200 characters, and the headings; the rest not read (most of "Trust boundaries", "AI in tests", "Mutation testing", the recipes and later).
- `guidelines/styleguide-browser-view.md`: lines 1605-1700, which hold the named range.
- `README.md`: only the changed passage. `tests/view/icons.test.mjs`: only the diff.

## Searches not found or unclear

none
