PASS 4861e5fda83e10f8537a701c11d9e4e4c181708f

# Review of the return step

Range `b4b324df0ade2d4c68861030ad857c5c0d925b20..4861e5fda83e10f8537a701c11d9e4e4c181708f`: one commit, one phrase in step 4 of the author's list in `guidelines/coding-saved-game.md` (lines 182-184). `git rev-parse HEAD` is the head given.

## Findings

- **Critical:** none
- **Important:** none
- **Minor:** none

## What was judged

- **The phrase is true.** `checkedForGroupOf` in `tests/sim/carried-fields-fixture.mjs` gives the greater of `FIRST_CHECKED` (26) and the first version of the group in `GROUPS_FROM` (24, 25, 27, 47), and `checkFieldsOfVersion` carries the full documents only in the file of that version. For the group 25-26 that is the file of version 26, while the group's first version, 25, has no such file; the earlier wording, "w pliku pierwszej z nich", was wrong there. For the group 27-46 it is 27.
- **It agrees with the other places.** `guidelines/testing.md:188` has the same words, "w pliku pierwszej sprawdzanej wersji grupy"; the comment of `checkFieldsOfVersion` and the head of `tests/sim/carried-version-groups.test.mjs` say "first checked version". The comment of `GROUPS_FROM` says "under the first version of the new group", of a new number in the list: a new threshold lies above 26, so it is true there.
- **Against the task:** the point that `guidelines/coding-saved-game.md` says what the author of a new version does is served; nothing nobody asked for was added; `src/` is untouched.
- **Against the guidelines and their template:** the sentence is part of an existing rule, with its fields unchanged; it says how the check works for the author who adds the file and lists no value that goes stale.
- **Foundation:** the step wrote no entry. The author's claim that D-77, D-206, D-405, D-406, D-413, D-950 and the invariants `gate-parts`, `node-test-selection`, `mutation-test-selection`, `save-version`, `saved-game-reader` stay true was checked against their text; none says how the Node files are dealt to the parts or how the full documents are read for older versions. In D-77 "a new test file enters a part by where it stands, with no list of files to extend" holds with the checksum of the path.
- **The author's times of the jobs on GitHub:** all eight, both commits and both results agree with what GitHub gives.

## Declined to judge

none

## Checks

- `git diff` and `git log` of the range — one file, 2 lines added, 1 removed.
- `git diff --check b4b324df0..4861e5fda` — exit 0.
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, 0 errors, 0 warnings.
- `.the-way` stands at the pinned commit, 05c7b2724b8d246d007518ad38d3e955c977fef8.
- `gh run view 52953872049` and `gh run view 52953875675`, with the start and end of each job — parts 1 to 4: 8:35, 6:33, 10:44, 9:02 and 10:48, 8:49, 7:44, 7:21; both `success`.
- Search repeated with `git grep` over `guidelines`, `tests/sim/carried*`, `tests/quality`, `scripts`, `README.md`, `.github` and `.claude` for the full documents, the groups of versions, `GROUPS_FROM`, the checksum and "the first version", in Polish and English — no place left that says otherwise.

Not run, unverified:

- No test of the product: the range changes one phrase of a guideline that no test reads for its meaning; the phrase was checked by reading the code it describes.
- The author's figure for the Node stage of part 3, 550 s to 384 s, was not recomputed; nothing in the range rests on it.
- `gh run list` for the branch gives no run and the branch has no remote-tracking ref here, so I saw no CI result for `b4b324df0` or `4861e5fda`. The full run before the merge is still due.

No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `guidelines/coding-saved-game.md`, whole — the file changed.
- `guidelines/testing.md`, the passages the task changed, in the diff from `fb2698582` — to compare the two statements of the same rule. Not read whole.
- `tests/sim/carried-fields-fixture.mjs`, `tests/sim/carried-version-groups.test.mjs` (its head and the search's lines), `tests/sim/carried-fields-26.test.mjs` and `-27` — the code the phrase describes.
- `foundations/decisions.md` — D-77, D-405, D-406, D-413 and D-950 whole, D-206 its opening paragraphs; `foundations/invariants.md` — the five invariants named above: to verify the author's claim that they stay true.
- `.the-way/product-guidelines/template.md`, its first 120 lines — the form of guidelines.

## Working copies

None made; `.runs/review-return/` was not created.

## Unread material

- D-206: its *Verification* and rationale. `guidelines/testing.md` and `.the-way/product-guidelines/template.md`: read in part, as given above; `.the-way/product-guidelines/coding/template.md`: not read.
- The rest of what the dispatch names was read whole.

## Searches not found or unclear

none
