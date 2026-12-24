FAIL efd4d5ccbfcd90dcb2c0ce6367ddabd9181a637c

# Review of the return step — ruchy-pozostalych-czynnosci

Range `5ddc963d..efd4d5cc`: one commit, three files, only comments and a skill's text.

## Critical

none

## Important

### 1. The second copy of the skill was not changed, and a test of the repository fails

**Place:** `.claude/skills/loop2-scene-art/SKILL.md:272-273` against `.agents/skills/loop2-scene-art/SKILL.md:251`.

**What is wrong:** the skill `loop2-scene-art` stands in two copies that must be equal byte for byte. The commit changes the copy in `.claude/` alone. The copy in `.agents/` still says "a thing that looks the same both ways names one cell twice. The grip falls on…".

The gap is wider than this range. The two copies are equal at the merge base b6d9a9f5 and differ from c1ed0ee2 on. The `.agents/` copy lacks all the task wrote into the skill: `movements-doings.ts` and `movement-legs.ts`, the whole passage "Each action outside a fight… adds", and `DOING_THINGS`. This range widens the gap by one sentence.

**Why it matters:** `npm test` fails, so the request cannot pass CI. An agent that reads the skill from `.agents/` is not told how to add the movement and the thing of a new action, though the message of `tests/view/doing-movements.test.mjs` sends it to that skill.

**Evidence:** `python -B tests/agent_workflow/test_loop2_scene_art_skill.py` exits 1; `test_both_copies_are_byte_identical` fails on `SKILL.md`, the other 6 tests pass. `diff` of the two files shows the four places. No report of the author names a run of `tests/agent_workflow`. The author's list of searches in "skills" says "Nothing else said the old thing"; the search for "names one cell" finds the `.agents/` copy.

**Fix:** copy the whole of `.claude/skills/loop2-scene-art/SKILL.md` over the `.agents/` copy, and run that test.

Contradiction: no

## Minor

### 2. "Never held aslant" does not fit the unlit branch

**Place:** `src/browser/sim/data/figures.ts:73`, `src/browser/sim/data/things-doings.ts:3-5`, `.claude/skills/loop2-scene-art/SKILL.md:272`.

The three texts allow another state in `slanted` only for a thing never held aslant. The branch of „Zapal” breaks this: `held-burning-branch.png` has a second cell that is both drawn aslant and not lit, and `LIGHTS_BRANCH` holds it aslant (`UP_AHEAD`). The author's report lists this branch among the reasons for the correction. The full sack and the sack pouring out are a like case. The belt, the block and the ring do fit the sentence.

The effect is small: `movements-doings.ts:417` says what the second drawing of the branch is, and nothing in the code depends on the wording. A sentence that fits all of them: the second drawing points half way between down and forward, or shows another state of the thing, or both.

In `things-doings.ts` the sentence also reads as "a thing that looks the same both ways … shows another state of itself in the second", which cannot be. Splitting it in two mends that.

## The claims of the author's report

- No behaviour changed: true. Each changed line under `src/` is a comment.
- D-720 matches the code: I found nothing against it. That „Załóż” ends with the belt round the waist, held as the thing of a hand, I also read as within "The prop is held in the hand", which D-720 sets against things standing beside the character. The author names it openly, and it is right to put it before the human.
- D-711 matches: the belt worn is a picture of its own, laid by its grip at the hand; the comments do not say otherwise.
- `scene-picture-coverage` matches its two tests, which pass.
- "Nothing else said the old thing": false, finding 1.
- The walk through the running product: none was needed for comments.

The range changes no foundation entry, no guideline and no invariant test, and takes no reserved choice.

## Declined to judge

- The field name `slanted`, which now also means another state: renaming it is a change of code beyond the return step.
- The author's comparison of D-373, D-318, D-317, D-319, D-710, D-18, D-271, D-316, D-322, D-349, D-364, D-415, D-600 and D-445 with the code: the handoff names D-720, D-711 and one invariant, and the range changes none of the others. I did not repeat it.

## Checks

| Command | Exit |
|---|---|
| `python -B tests/agent_workflow/test_loop2_scene_art_skill.py` | 1, finding 1 |
| `node --test tests/view/doing-movements.test.mjs tests/view/scene-figure.test.mjs`, on the build that lay in `dist/`: 34 passed | 0 |
| prettier `--check` and eslint on `figures.ts` and `things-doings.ts` | 0 |
| `python -B .the-way/elements/common/foundation_check.py`: 0 errors | 0 |
| `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings | 0 |
| `git diff --check` over the range | 0 |
| By eye: the two-cell pictures of 12 things, enlarged 8 times, against the new sentences | finding 2 |

Not run: the full gate, forbidden by the handoff; the build, since only comments changed; the other files of `tests/agent_workflow`. The copies of `loop2-balance`, `loop2-deploy` and `loop2-play` I compared with `diff -rq`: equal.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.agents/skills/loop2-scene-art/SKILL.md`, by the repeated search for the old wording, and `tests/agent_workflow/test_loop2_scene_art_skill.py`, for whether the copies must be equal.
- `src/browser/sim/data/movements-doings.ts` and `movements.ts`, lines 20-75, for how the second drawings are used.
- `reports/author-look-2-report.md`, for the belt worn.

## Working copies

None in a worktree. In the scratchpad of the session two files remain, since the handoff forbids removal: `the session's scratch directory: sheet.py` and `the session's scratch directory: sheet.png`.

## Unread material

none

## Searches not found or unclear

- The author's reports name no run of `tests/agent_workflow`, and I found no word there on the second copy of the skill.
