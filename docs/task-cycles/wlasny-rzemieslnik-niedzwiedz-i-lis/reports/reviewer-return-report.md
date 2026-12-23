PASS c0fab29e833e7cd9205ab99c311894b59f5d8e6c

# Review of the return step, phase 1

Range `7fc95db4..c0fab29e`: one commit, one sentence in `guidelines/coding-node-script.md:86-88`.

## Findings

**Critical:** none. **Important:** none.

**Minor**

1. **The map of a part's points stands twice in the tests, and the author's report calls it deliberately different.**
   `tests/craftsman-variants.test.mjs`, `POINTS`, and `tests/mage-sprites.test.mjs`, `POINTS`, are the same eight
   lines. The code around them that builds `parts.json` and `frames.json` (`writeMaterials` in the first, `materials`
   in the second) has the same shape, with differences that are deliberate: colours, the gear, the kaftan's pixel.
   `task-cycle/change/SKILL.md`, section 1, leaves apart only code that is "similar and deliberately different", and
   `POINTS` is not different. A new point of a part means editing both; forgetting one fails a test loudly, so nothing
   wrong can pass. `tests/node-script-support.mjs` is a ready place for it. The author named the repeat, and phase 2
   decides what becomes of the variants' command, so it can wait for that.

## The corrected sentence against the code

- True. From `export function readArguments` to the end of the file, `scripts/craftsman-variants.mjs` and
  `scripts/mage-sprites.mjs` are byte for byte the same (`diff`, exit 0). `readArguments` throws on any argument;
  the closing block exits 2 on that refusal and 1 on an error of the work.
- Asked for: `change/SKILL.md`, section 1, has a repeat held to be deliberate added to this part of the kind's
  guidelines in the same change, and the coding template puts that list there (WAY-420).
- Form: it stands under `## Examples`, binds nothing, names no entry, and is in the file's language.
  It contradicts neither D-537 nor `node-script-rules`.

## The claim that no foundation entry was due

I agree.

- The part-map entry of `build-tools` already says that the part joins the craftsman's variants, and lists the test.
- D-539 speaks of layers for a sprite file and of the finished files of `assets/sprites/`. The variants are neither,
  and none of its sentences became false. It does not mention `craftsman-<label>/` or the script of the variants;
  the plan's row 2 gives that entry to phase 2.
- D-271 still describes the craftsman in the game. D-600 and D-601 hold: the variants wait in `assets/sprite-variants/`.
- The five *Settlements to record* depend on the human's choice, or are given to phase 2 by the plan (rows 2 to 6).
- `README.md:40` and the first comment of `scripts/mage-materials.mjs` describe the present state.

The author's search left out `assets`, which holds a tracked text, `assets/sprite-variants/README.md`. I read it:
nothing in it became false.

## Declined to judge

- `scripts/forest-scene.mjs` and `scripts/craftsman-sprites.mjs`, which take an argument, hold the same exit 1 block,
  while the new sentence speaks of commands with none: older code, outside this change.
- The drawings and the code of the slices: judged by the earlier reviews, outside this range.

## Checks

| Check | Result |
|---|---|
| `git diff --check 7fc95db4..c0fab29e` | exit 0 |
| `npx prettier --check guidelines/coding-node-script.md` | exit 0 |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0; 0 error, 0 warn, 137 info |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0; 0 errors |
| `node scripts/craftsman-variants.mjs --x` | exit 2, reason and `usage:` line |
| `node scripts/mage-sprites.mjs --x` | exit 2, reason and `usage:` line |
| `.the-way` HEAD against the gitlink | the same commit, `49639a42` |
| `git status --short` after the checks | clean |

- Exit code 1 on an error of the work: read in the code, not run.
- Not run: tests, since no code or test changed; the product gate and the full `npm test`, by the dispatch.
- No check ran longer than 15 minutes.
- Walk: the author's judgment that no behaviour a user sees changes is right; the range holds one guideline.

## Reaches beyond the dispatch

- `return_step.md`, `change/SKILL.md` section 1 and the two guideline templates: what the step owes.
- The scripts of the kind, both sprite tests and `tests/node-script-support.mjs`: to test the sentence and the repeats.
- D-537, D-539, D-600, D-601, the `build-tools` part-map entry, `README.md:32,40`, passages of the skill
  `loop2-scene-art` and of the styleguide, `assets/sprite-variants/README.md`: to test that nothing else was due.
- Plan rows 1 to 6, `return-handoff.md`, lines on repeats in earlier reports: what was left to phase 2.

## Working copies

None made.

## Unread material

None of what the dispatch names. Of my reaches, D-271 only in the lines a search showed; the plan, the part map, the
styleguide, the skill and the coding template in the passages named; the general `guidelines/coding.md` not read, since
no code changed.

## Searches not found or unclear

None.
