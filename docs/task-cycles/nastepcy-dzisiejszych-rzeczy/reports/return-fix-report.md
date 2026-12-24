# Fix of the findings of the return step's review

**Status:** done

**Commit:** `c0b6e97d`, from `b22ce487`; 2 files changed, 7 insertions(+), 6 deletions(-): `foundations/decisions.md`, `tests/view/forest-variants.test.mjs`. Not pushed.

I checked each finding against the files. All three hold; none is contested.

## Findings

1. **D-271, the colour of the specks of light: fixed.** *Verification* now names as unchecked "that the colour of an effect other than the frost stands out from the ground". The example of a speck that does not stand out now belongs to a named part again. Shown by: no test compares a speck's colour with the ground; `scene-frost-contrast` measures the frost alone.
2. **The test of the three forests and D-601: fixed.**
   - The header of `forest-variants.test.mjs` says that the human keeps the three for future maps while Las keeps its present forest, and that they wait for no choice. The order to remove them and the file is gone.
   - The test of the pictures has the line `decision: D-601 "The variants `a`, `b` and `c` of the forest are the exception"`. The quotation stops before the part about Las, which that test does not hold.
   - "that the three variants of the forest stay" and the example on removing them left D-601.
   - Shown by: with the folder of `b` moved away, the test file exits 1 with three failures, the test with the new line among them; with it back, 0.
3. **D-601, Las keeps its present forest: fixed.** *Verification* names "that Las keeps its present forest" as unchecked, and the pair holds a breach of it.

Rejected for finding 3: a test that pins the files of the forest. It would keep a list beside the data and break at any wanted change of the forest.

The example added to the pair of D-601, word for word:

> the trees of the map Las replaced by newly drawn ones that the human did not ask for

It takes the place of the example on the variants `a`, `b` and `c` that `return-report.md` quotes.

## Parts and their checks, in place of the rows of `return-report.md`

| Part | Held by |
|---|---|
| D-601: the forests a, b and c stay | `forest-variants`, "the variant … of the forest has a picture of every tree" |
| D-601: Las keeps its present forest | unchecked, named in *Verification* |
| D-271: the colour of an effect stands out from the ground | the frost: `scene-frost-contrast`; every other effect, the specks included: unchecked, named in *Verification* |

## Entries

| Entry | Mark | English | Polski |
|---|---|---|---|
| D-271 | the cycle's | Of the colours of effects a test checks only the frost. | Z kolorów efektów test sprawdza tylko szron. |
| D-601 | the cycle's | A test holds that the three forests stay; that Las keeps its forest no test checks. | Test pilnuje, że trzy lasy zostają; tego, że Las zachowuje swój las, nie sprawdza żaden. |

## Checks

| Command | Exit | Result |
|---|---|---|
| `node --test --test-concurrency=2` over `forest-variants`, `scene-picture`, `scene-look`, `scene-frost-contrast` in `tests/view` | 0 | 110 pass, 0 fail |
| `node --test tests/view/forest-variants.test.mjs` with `b` moved away | 1 | 3 failed, as expected |
| the same with `b` back | 0 | |
| `npx prettier --check` and `npx eslint` on `forest-variants.test.mjs` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors, run again after the last wording |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | |

Not run: the build, since no source changed, and `npm test` whole, left to CI.

**Other places that state what changed:** searched for the forests of the game, their variants and the colour of the specks, in English and Polish; no other place says the old thing.

**Defects left uncorrected:** none new.

**Reaches beyond the dispatch:** `scene.ts` on the specks and `tests/drawing-variants.test.mjs`, both by search.

**Searches not found or unclear:** none.

**Working copies:** `.runs/return-fix/` held an edit script, two test outputs and, for one run, the moved folder `b`, which is back in its place unchanged. The directory was removed.
