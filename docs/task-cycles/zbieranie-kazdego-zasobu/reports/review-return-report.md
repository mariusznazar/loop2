PASS d018ee625c1624e8cb5eb5ecdf94a36d0915f7a6

# Review of the return step

Range `41e60ecb..d018ee62`, one commit, three Markdown files, no code or test. HEAD is the head given and the tree is clean.

## Findings

**Critical:** none. **Important:** none. **Minor, within the task:** none.

**Out of scope (1)**

1. Minor by effect. D-316, `foundations/decisions.md:13787-13788` and its *Verification* at 13819-13820: the author's report says only the *Rationale* of D-316 is outrun by the far side of the bush. The binding sentence is too.
   - What it says: the creature "stands on the right of the mage, facing it, or on its left where the mage stands at the right edge". The *Verification* says "or on its left at the right edge".
   - What the code does: `SCENE.rightEdgeX` is 275. The far side of the bush is 256 (`src/browser/sim/data/scene.ts:382`), a place this task adds, and there every creature stands on the left. The probe below shows it is the only place at a prop where that happens.
   - Why it matters: whoever next works on fights from D-316 could expect the creature on the right there, where its frame does not fit in the scene. The code is right and agrees with the reason D-316 gives, the side "where its frame lies inside the picture".
   - Why it is out of scope and does not block: the task lists D-316 under the entries with nothing left to write and says this task leaves its fight sentences to task 6; this range does not write D-316. "At the right edge" can also be read loosely for a place 19 pixels from it.
   - What to do: hand it to task 6, or have it settled, as a matter of the sentence and the *Verification*, not of the *Rationale* alone. The entry already has a fitting form for a met archetype: "on its left where it does not fit in the frame there".

## What was judged

- **D-720, the violating example: correct.** The old example, the sticks' movement in other colours, is caught by the test of `scene-picture-coverage`, because `shownBy` compares images and beat. The new one, the same images at a slightly slower beat, passes that test and the length test, so it does belong to what no test holds. The binding sentences are untouched, and the pair keeps both halves.
- **D-318, the *Verification*: correct.** "with no movement of a gathering, as „Zjedz” does" is what `tests/view/scene-picture.test.mjs:504-515` asserts for „Wytwórz” and „Opatrz”. The rest of the sentence is unchanged.
- **The skill of scene art: correct.** `gathering-movements.test.mjs` fails on a gathering movement that another row of `PLAYS` shows, and names that row. Both copies are byte-identical.
- **Entries the author reports as compared,** read again against the data and tests: D-364, D-367, D-710, D-317, D-540, D-720, `scene-picture-coverage`. They say what the code does. Settlement 1 stands in the second paragraph of D-364, settlement 2 in the first paragraph of D-710, and the sentence of Q4 in D-720 word for word.
- D-319, D-365, D-366 and D-271 need no change for the walking of „Obchód”.
- **Author's correction of its first report: right.** D-316 does accept a creature running in past the mage to its left, "at the right edge"; see finding 1 for the reach of those words.
- No invariant test changed in this range. No reserved choice is taken. No screenshot is among the commits.

## Declined to judge

- Code, tests, look of the movements and the acceptance criteria of the walk through the game: outside this range, reviewed before.
- Q1-Q4 and both settlements accepted by the day's advisor and not yet confirmed by Mariusz: the author's report says so, and the request must too.

## Checks

| Check | Result |
|---|---|
| `git diff --check 41e60ecb d018ee62` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 errors, 0 warnings |
| `cmp` of the two copies of the skill | identical |
| Pin of `.the-way` | 49639a42, as the handoff gives |
| Probe (below) on the existing `dist/` | exit 0 |

Probe, run from the worktree's root with `node --input-type=module -e`: `creaturePlace(x, 64, width, SCENE.width)` for each creature of `SCENE_CREATURES` at `mageAt` and `across.mageAt` of each row of `SCENE_PROPS`, printing the cases on the left. Output: wolf, bear and fox, each 64 wide, at `berry across 256` only. In the same run, comparing `JSON.stringify([images, beatMs])` as the test does: a copy of the sticks at 250 ms in place of 230 differs (length 1500 ms, under the 1860 allowed), and an exact copy is equal.

The probe read the `dist/` already in the worktree; I did not build and did not check that it is of this head. The places it used agree with `src/browser/sim/data/scene.ts`.

Not run: the build and the full suite, as the handoff gives; the test of the skill file, which the author reports as passed. I compared the copies directly instead.

No command ran near 15 minutes.

**Search repeated:** `bend`, `bending`, `schyl`, `LegsPosture`, `trial movement` and `ruch prób` over foundations, guidelines, skills, README and `src/browser/AGENTS.md`; "in other colours" over tests, src, foundations and guidelines; `right edge` and `its left` over foundations, guidelines and skills. What is left is *Rationale* and *Rejected* text and true statements on the bend sheets, which still exist, besides finding 1. The search was by lines, not across line breaks.

## Reaches beyond the dispatch

- D-271, D-316, D-319, D-365, D-366, whole: to check the author's "compared and left".
- `scene.ts`, `movements.ts`, `movements-gathering.ts`, `scene-gathering.ts`, `scene-fight.ts` and the tests `gathering-movements`, `scene-round`, `scene-picture`, whole or in passages: the code the entries describe.
- `.the-way/task-cycle/change/SKILL.md`, section 1 in part: the rule of the search.

**Working copies:** none made; `.runs/review-return/` was never created.

**Unread material:** none of what the dispatch names. The guidelines were not named and not read, except the lines that the earlier commits of the task changed.

**Searches not found or unclear:** none.
