PASS 449fc87ecbda545f7f6ea809b47dabf22a954cc2

# Review of slice 23 (planned slice), range fcf257eb..449fc87e

Blocking: 0. Minor: 2. Out of scope: 1 (under Declined to judge).

## Findings

### Critical
None.

### Important
None.

### Minor

**M1. The leather kaftan's hem spike is shortened by one drawing pixel, not removed.**
- Place: `assets/sprite-sources/craftsman/leather-tunic.png` (and the two outputs made from it).
- What: the correction removes 3 pixels and darkens 2 at each of the two affected part drawings; at most 5 seen pixels change in any pose (109 of 132 poses). In dying frames 6 and 7 a dark stub 2 columns wide still stands above the body: columns 40-41 top at row 67, against row 69 on the leg side (column 39) and 68 on the other (column 42). Before it was row 66. In standing frame 0 a 1-pixel point still shows behind the near arm (it was 2).
- Why it matters: the defect slice 7's review saw ("stands up as a spike") is smaller but still there; the executor's walk calls it right and the commit body reads as if the spike were gone. It is one or two art pixels, hides nothing and carries no meaning a player acts on, so it does not block. The human judges the drawings in the game.
- Evidence: `a picture of the hem kept outside the repository` (pairs before, after: idle 0, run 2, death 6, death 7), `reports/review-slice-23-look.mjs` (silhouette tops).

**M2. The executor's reason for leaving the hidden shield is wrong.**
- Place: `reports/executor-23-report.md`, Concerns, point 1: "a clearly bigger shield, a drawing the human chose".
- What: the shield is not a drawing the human chose. The task has the maker draw it, and the human's words of 2026-12-24 say the maker draws the clothes and the human judges them in the game after the merge.
- Why it matters: if the request repeats the sentence, the human reads that the shield cannot be redrawn without reopening a choice of theirs. The other reason (depth of the far arm, set by the requirement) holds, and the spec asks only that the shield be seen past the torso while standing, so nothing in the code has to change.
- Evidence: `task.md`, To do 1 (table: "Tarcza ze skóry | do narysowania"; "Rysuje je wykonawca"); `reports/common.md`, "The human's words".

## What was checked about the claims

- The corrected files are what the scripts make from the materials: both sprite scripts rerun in a checkout of the head left `git status` clean.
- Trust boundary (`assets/sprites/**`): the three changed PNGs hold only IHDR, IDAT and IEND with right CRCs, no trailing bytes, unchanged sizes (192x288, 1152x384, 1056x48); `test_sprite_file_content.py` passes.
- The before/after of the craftsman in the leather kaftan over all 132 distinct poses: no other visible harm from the correction.
- `worn-things.ts`, the mage's drawings, the fibre kaftan and the starting clothes are unchanged.
- Pictures: branch `loop2/ubrania-na-postaci` of `mariusznazar/screenshots` is at 53cd64ab74ac12721fabb907efcb210d7cb464f9 and holds the 19 `slice23-*` files the report names; no screenshot file is in the range. Opened: both motion pictures, both fight pictures, hat and cap side by side, the break in the run, Siedziba full phone, Postać craftsman full phone. They show what their captions say. The other 11 I did not open.
- The walk (not repeated, as the handoff says): the change alters what a player sees, and the report says so by having a walk. Its cases follow the Goal and the acceptance criteria, with a "what I did not check" statement, a side observation and the graphics card's name. The gaps it names (one weapon at the phone size for strike and throw, fights against the wolf only) do not reach a worn item's drawing. It leaves no requirement to a later slice; the items seen earlier (hem, shield, cold layer) are each corrected or reported.
- No test changed, no invariant test changed, no reserved choice, no foundation entry written.

## Declined to judge

- The card „Wyposażenie” on the screen of a map run says „nic” for a character wearing four items (`src/browser/view/gear-lines.ts:213`): out of scope; the cycle did not change that code, the executor reports it.

## Checks run

All in a detached checkout of 449fc87e under `.runs/review-slice-23/wt`, through the heavy queue.

- `npm ci && npm run build`: exit 0 (a first attempt without `npm ci` failed, the checkout having no `node_modules` of its own).
- `npm test -- tests/view/worn-layers.test.mjs`: exit 0, 16 passed.
- `npm test -- tests/view/worn-coverage.test.mjs`: exit 0, 6 passed.
- `npm test -- tests/view/scene-figure.test.mjs`: exit 0, 27 passed.
- `npm test -- tests/mage-sprites.test.mjs`: exit 0, 48 passed.
- `npm test -- tests/craftsman-sprites.test.mjs`: exit 0, 7 passed.
- `npm test -- tests/invariants/test_sprite_file_content.py`: exit 0, 6 tests.
- `node scripts/mage-sprites.mjs`, `node scripts/craftsman-sprites.mjs`, then `git status --short`: clean.
- Manual: PNG chunk and CRC reading of the old and new versions of the three files; pixel diff; before/after render with the view's own layer functions.
- Not run: the full gate (CI's, per `common.md`); a browser (the handoff says not to repeat the walk). The look of the corrected hem inside the running game is therefore taken from the composition of the game's layers, not from a browser.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `a picture of the hem kept outside the repository`, `executor-23-seen.mjs`, `executor-23-sheet.mjs` (named by the dispatch's list or the executor's report), to compare the hem and see how the poses were counted.
- `dist/` modules of the view and data, through the probe, to lay the poses.

## Working copies

`.runs/review-slice-23/` (the checkout `wt`, a clone of the screenshots branch `shots`, probe script, old pictures, renders, test log): removed, `git worktree prune` run. Kept beside this report: `review-slice-23-look.mjs`, `a picture of the hem kept outside the repository`. The reviewed worktree was not changed outside `.runs/`.

## Unread material

Not read: `guidelines/testing.md:1-157` and `375-392` (no test or code changes), `guidelines/styleguide-browser-view.md:1868-1937`, `.claude/skills/loop2-play/SKILL.md` and `.claude/skills/loop2-scene-art/SKILL.md` ranges, `src/browser/sim/data/movements.ts` (loaded by the probe only). Styleguide ranges 1127-1159 and 1638-1714 read as ranges, not the whole file. The other passages and entries the dispatch names were read.

## Searches not found or unclear

None.
