PASS 44483edd869cf740c629bd49856021cf1b0c890e

# Review of the fix of the review of the whole change — bron-w-rece

Range `366b6b90..44483edd`, one commit, 13 files, +77 −64. The diff was read whole. All six findings of `review-whole-findings.md` are fixed; the author contests none.

## Findings of the file

1. **Blocking (Important), D-930 and a damage in the badge of a pocket: fixed.** `foundations/decisions.md:13738` now reads "The badge of a weapon kept piece by piece in the main hand gives its damage beside its wear, and the badge of a tool kept piece by piece in a pocket the uses it has left (D-467)." This agrees with D-467 (`foundations/decisions.md:15593`) and with the game: `tests/view/item-badges.test.mjs:289` gives „toporek pod ręką (Toporek — 24/30 użyć)” and passes. *Verification* names that test's content, *Rationale* speaks of the main hand alone, and the `decision:` line of `tests/view/hand-piece-words.test.mjs:19` quotes the new sentence.
2. **Minor 1, spells with no test: fixed.** The test in `tests/view/scene-fight-clothes.test.mjs` takes every action of a fight that costs energy of nature from `ACTIONS`, and first asserts that the action is in the fight's turns. I made the hand busy and removed the poses in the built data, one movement at a time: with `WHIRLS` the test fails at `gale`, with `HURLS_FIRE` at `ember`, with `FREEZES` at `frost` (exit 1 each). With the data restored it passes.
3. **Minor 2, the craftsman's dying: fixed.** `guidelines/styleguide-browser-view.md:1911` and `loop2-scene-art/SKILL.md:344-346` name the exception. The two copies of the skill are the same byte for byte. The text agrees with what `tests/ready-hands.test.mjs` requires.
4. **Minor 3, the comma in D-832: fixed.** `foundations/decisions.md:14962`.
5. **Minor 4, the testing guidelines: fixed.** `tests/ready-hands.test.mjs` stands in *Files* of "integration test", with a true description, and in "Where in code" (`guidelines/testing.md:472`, `:590`).
6. **Minor 5, the repeated directions: fixed.** `src/browser/sim/data/ready-hands.ts:21-28` holds the eight, and no other file of `src` declares one. All 9 exports of the four data files, built from both commits, are equal in value. `handPoint` uses `turned` of `tests/view/figure-pixels.mjs`.

## New findings in the fix diff

- **Critical:** none.
- **Important:** none.
- **Minor:** none.

## Declined to judge

none

## Checks run

On working copies of 44483edd and, for the comparison, 366b6b90:

- `node scripts/build.mjs` in both — exit 0.
- Values of the exports of `movements-branches`, `movements-doings`, `movements-fight` and `ready-hands`, both builds — 9 compared, 0 differ.
- Through the queue, `node --test --test-concurrency=2` on `tests/ready-hands.test.mjs` and, in `tests/view/`, `weapon-hand`, `scene-fight-clothes`, `hand-piece-words`, `item-badges`, `worn-layers`, `scene-figure` and `world-goods` — exit 0, 96 of 96 pass.
- `node --test tests/view/scene-fight-clothes.test.mjs` on the three broken builds — exit 1 each, as expected; restored — exit 0.
- `node tests/quality/eslint-size-rules.mjs` — exit 0, 0 over a threshold in 984 files.
- `npx eslint` on `src/browser/sim/data` and the three changed test files `figure-pixels`, `weapon-hand`, `scene-fight-clothes` — exit 0.

In the reviewed worktree:

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, 0 error, 0 warn.
- `python -B .the-way/task-cycle/change_file_sizes.py 366b6b90 44483edd` — 13 files, +13 lines.
- `git diff --check 366b6b90 44483edd` — exit 0.

## Checks not run

- The full gate (`npm test`): the handoff leaves it to the CI run of the request.
- `tests/quality/test_*.py`, `tests/invariants/` and the rest of the view tests on this head: not repeated by me; the author reports a selection of them and all of `tests/view` with exit 0.
- Coverage: not run on this head.
- A browser: the built data are equal in value, so nothing the player sees changed.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

none

## Working copies

`.runs/review-whole/head` (44483edd) and `.runs/review-whole/before` (366b6b90) in the reviewed worktree, with `node_modules` linked, two small logs and a comparison script beside them. All removed; the worktree's own `node_modules` is whole and its git status is clean.

## Unread material

- `guidelines/styleguide-browser-view.md`: only the changed rule was judged and the lines around it in the diff; the rest unread.
- `.claude/skills/loop2-scene-art/SKILL.md`: read lines 318-350, the section of the weapon hand; the rest unread.
- `guidelines/testing.md`: in this review only the changed passages.

## Searches not found or unclear

Searched all tracked files but `.the-way` for "damage beside its wear", "gives its damage", "half of its drawing", "co najmniej poł", and `src` for declarations of `ThingPose`. No place that states what the fix altered was left unchanged.
