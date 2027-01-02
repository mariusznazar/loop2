FAIL 9af1f6543f3a2c8fa304ff3657cbaa84b70ef8c5

Review of slice 19, range `02200742d..9af1f6543` (two added lines). HEAD is the head given; the tree is clean.

## Blocking findings

### 1. Important — the new row says the test of D-273 stays deferred; that test exists and D-273 defers nothing

- **Place:** `guidelines/testing.md:247`, last sentence: „Skrypt sklejający nie jest nową drogą wejścia do `assets/sprites/`, więc test z D-273 zostaje odroczony."
- **What is wrong:** the sentence is false. D-273 (`foundations/decisions.md:5891`) now reads "a permanent test holds that refusal", and its *Verification* names `sprite-file-content`. That invariant (`foundations/invariants.md:1248`) has *Method: test*, and `tests/invariants/test_sprite_file_content.py:78-110` holds it for both builds, with lines `decision: D-273`. The deferral stood in the earlier wording of D-273 (commit `925dd619e`, "When do the files of `assets/sprites/` gain a refusal test?") and was replaced in `419f5f7af`.
- **Why it matters:** the row two lines above (`guidelines/testing.md:245`) says that the test of both builds refuses, citing the same D-273, so the table contradicts itself. A reader of the boundary is told a refusal test is missing. The task corrects out-of-date descriptions of the foundation, and this adds one.
- **Origin:** mandated by the task (`task.md:38`, "odroczenie testu z D-273 zostaje") and by the plan's *Goal* of slice 19, whose premise is out of date. It is a defect all the same. The executor had D-273 in its reading and repeated the premise without reporting the conflict.
- **Fix:** drop the clause on the deferral. What is true and may stand: the join script is no build that takes files of `assets/sprites/`, so D-273 asks no check of it, and what it writes is checked by `sprite-file-content` like every file there. The wrong premise in the task and plan is for the orchestrator to report.

## Minor findings

### 2. Minor — the row covers the whole directory but names only the craftsman's refusals, the weakest ones

- **Place:** `guidelines/testing.md:247`.
- The boundary is `assets/sprite-sources/**`: mage, craftsman and cook. All three use one reader, `scripts/mage-materials.mjs`. The refusals of bad materials themselves are in `tests/mage-sprites.test.mjs` (the table `REFUSED` and the missing-file tests: 21 cases and 5 missing files, among them a worn layer's name `../body`, which would lead out of the directory); `tests/cook-sprites.test.mjs:140-155` repeats the craftsman's two. Of the two the row names, the refused argument concerns the command line and not a file of this boundary. A reader would think only one fault of the materials is tested. The task asks for the craftsman's file alone, so this does not block; adding the mage's file to the row would mend it.

### 3. Minor — the row names no invariant and no decision or review that stands in for one

- **Place:** `guidelines/testing.md:247`, against the rule and the paragraph above the table in the section "Trust boundaries".
- The rule asks for a test marked by an invariant. The paragraph says that the table names no tests and that, where a boundary has no invariant, the row gives the decision or the review replacing it. This row gives test names and neither (D-539 settles these sources but no refusal). Other rows stand without an invariant but say so („Bez niezmiennika, decyzją …"). The executor reported it openly (its concern 1). It is the form the task asked for, and the refusals are tested, so it does not block. Saying „bez niezmiennika" in the row costs nothing; a new invariant is a choice beyond this slice.

## Crafted input at the boundary

Probe: `docs/task-cycles/nieaktualne-opisy-fundamentu/reports/review-slice-19-probe.mjs`, run on a scratch copy of the script and the craftsman's materials. Control: exit 0, 24 files.

| Input | Exit | Files written | Result |
|---|---|---|---|
| `body.png` with a text chunk | 0 | 24 | the text reaches none of the 24 files (they are re-encoded from pixels) |
| bytes after the end of `body.png` | 1 | 0 | refused, file named |
| `body.png` that is no picture | 1 | 0 | refused, file named |
| `body.png` cut in half | 1 | 0 | refused, file named |
| `gear.worn` with `../../x` | 1 | 0 | refused, place named |
| `parts.json` that is not JSON | 1 | 0 | refused, file named |

No fault of the code found. The claim that the join script opens no new way for foreign content into `assets/sprites/` holds; only the conclusion about the deferral is wrong.

## What holds

- `foundations/part_map.md:30`: the pattern matches tracked files, stands in *Files* of the same part and matches what the task asks. Like its neighbours `assets/icons/**` and others it names data files, the map's established form.
- The row's two descriptions of the craftsman's tests agree with the tests, and both tests assert that nothing is written.
- No reserved choice, no operation that cannot be undone, no change of behaviour a user sees, no changed test, no changed decision or invariant.
- The executor's report names the line editing done outside the foundation skills (its concern 2); the task settles the line, and the result has the form of the template.

## Declined to judge

none

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `LOOP2_INVARIANT_PROCESSES=2 npm test -- tests/craftsman-sprites.test.mjs`: exit 0, 7 of 7 pass.
- `node docs/task-cycles/nieaktualne-opisy-fundamentu/reports/review-slice-19-probe.mjs .runs/review-slice-19/probe`: exit 0, results above.
- Search `sprite-sources` and `D-273` over the repository: the only statement that the test of D-273 is deferred is the new row.
- Not run: `tests/invariants/test_sprite_file_content.py` and `tests/mage-sprites.test.mjs`, read only, since the slice changes neither; the whole gate, as the rules give. No check ran over 15 minutes.

## Reaches beyond the dispatch

- `guidelines/testing.md`, section "Trust boundaries": the changed table and its rule.
- D-539 and the invariant `sprite-file-content`: what the row claims about the sources and D-273.
- `tests/invariants/test_sprite_file_content.py` (lines 60-110), `tests/mage-sprites.test.mjs` (lines 270-482), names of tests in `tests/cook-sprites.test.mjs`: whether the refusals exist.
- `scripts/craftsman-sprites.mjs`, `scripts/mage-sprites.mjs`, `scripts/mage-materials.mjs`, the skill's `image.mjs`: crafted input.
- Git history of D-273: when the deferral ended.

## Working copies

`.runs/review-slice-19/`, with the probe's scratch copy and a test log, was removed. The probe script is kept in `reports/`.

## Unread material

- `guidelines/testing.md`: only the section "Trust boundaries" read.

## Searches not found or unclear

none
