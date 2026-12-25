PASS b31c790d904dadd5fc1f4ed0d3a17a046c933a2f

# Review of the fix of the red CI, db701af3..b31c790d

## The finding of the findings file

- **Fixed** — the three imports of `tests/view/worn-layers.test.mjs` across the part map. The file now
  imports only `dist/browser/view/worn-layers.js`. The cases stand in `tests/mage-sprites.test.mjs`,
  which the part map lists under build-tools, whose *Depends on* names browser-view, simulation and
  agent-workflow. The part map is unchanged. `test_cross_part_imports.py` passes on the head.

## New findings in the fix

Critical: none. Important: none.

Minor:

1. `scripts/mage-sprites.mjs:23-25` and `scripts/craftsman-sprites.mjs:23-25`. The sentence ends "add it
   to the lists of `scene-pictures`, ... `drawings-page` there". "There" meant `tests/view/`; the fix
   put `tests/mage-sprites.test.mjs` after that directory, so "there" can now be read as that file.
   Naming `tests/view/` once more removes the doubt. README.md and the skill give full paths, so
   little is at stake.

## Do the moved tests hold what they held (task.md, acceptance criteria, lines 66 to 68)

Yes. After undoing the renames and dropping white space, the moved bodies differ from the old ones
only in the helper `cropped`, replaced by `crop` of the picture code, which copies the same rectangle
and refuses one outside the picture. Assertions, inputs, count checks and the `decision:` line of
D-539 are the same. The two cases left in the view file are unchanged.

Seen to fail in a copy of the head (`tests/mage-sprites.test.mjs`, 55 pass with no change):

| Change in the copy | Tests that failed |
| --- | --- |
| last filled pixel of `craftsman-fur-tunic.png` recoloured | ready frames of the craftsman |
| a filled pixel of `mage-fiber-cap-parts.png` recoloured | part cells of the mage |
| a stray pixel at 0,0 of `mage-start-legs.png` | envelope of the mage; committed pictures of the mage |
| `readyFrame` with the depths reversed | ready frames of both |
| `dressOf` ignoring the worn item | ready frames and part cells of both |

The author's judgment that no walk is due agrees with the diff: tests, comments and prose only.

## Other places that state what changed

Search repeated for `worn-layers` and `mage-sprites.test`, the foundation included: README.md, both
copies of the skill (identical), both script headers and `guidelines/testing.md` are changed; the other
hits name the module `src/browser/view/worn-layers.ts`. None left. The move to the integration-test
list of the guideline fits, since the cases read files.

## Notes outside the fix diff (block nothing)

- The first filled pixel of `craftsman-fur-tunic.png` (420,43), recoloured, fails neither
  `tests/mage-sprites.test.mjs` nor `tests/craftsman-sprites.test.mjs`. The byte comparison with the
  script's output covers `fiber-tunic` alone of the worn things, and the comparison of laid frames
  sees only the result of the laying. The likely reason is that another layer covers this pixel; I
  did not trace it. The old file had the same comparison, so the fix did not cause it.

## Declined to judge

- none

## Checks

- `python -B scripts/test.py tests/invariants/test_cross_part_imports.py`: exit 0, 11 tests.
- `node --test --test-concurrency=2 tests/mage-sprites.test.mjs tests/view/worn-layers.test.mjs`: exit 0, 65 pass.
- `python -B scripts/test.py tests/agent_workflow/test_loop2_scene_art_skill.py`: OK, 7 tests.
- `npx eslint` on the four changed `.mjs` files: exit 0.
- `npx prettier --check` on the changed files: exit 1, `guidelines/testing.md` alone; its text at
  db701af3 fails the same check (exit 1), so the fix did not cause it.
- `foundation_check.py`: 0 errors. `check_instructions.py`: 0 errors, 0 warnings.
- The probes of the table: `reports/review-ci-probe.mjs` (it stood in `.runs/review-ci/` beside the
  copy), run as `node probe.mjs <png> recolour|stray`; for the last filled pixel, without its `break`.
  The two code changes were made in the copy's `dist/browser/view/worn-layers.js`.
- Read, not repeated: `reports/fix-ci-invariants.log`, 207 tests, OK, 2 expected failures.
- Not run: the full gate and the browser tests (common.md); `tests/view/icons.test.mjs`, which the
  author's report gives as passing. CI on b31c790d is unverified; the commit was not pushed when the
  author reported.

No check ran longer than 15 minutes.

## Reach beyond the dispatch

- `guidelines/testing.md`, whole: AGENTS.md asks for it before a review of tests.
- `foundations/part_map.md`, the entry build-tools and the *Depends on* lines; `foundations/decisions.md`, D-539.
- `tests/craftsman-sprites.test.mjs`: to explain the pixel no test caught.
- `image.mjs`, `crop`: to compare it with the helper it replaced.

## Working copies

`.runs/review-ci/` held a copy of tests, scripts, assets, dist and the skill, and the probes; removed.

## Unread material

`task.md`: only lines 55 to 75.

## Searches not found or unclear

none
