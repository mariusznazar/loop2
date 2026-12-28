PASS 85b4075966296175df0851d7bb6c33f223ce472e

# Review of the fix of the whole change (stage `review-fix`)

Range: `8e2ba6ed4..85b407596`, one commit, 31 files. Blocking: 0. Minor: 1 new. Out of scope: 0.

## Findings in the fix

**Critical:** none. **Important:** none.

**Minor**

- N1. `src/browser/headquarters.css:492`. The comment over the shared rule, "With them the sentence under the pick of an archetype that the game does not yet play", has no referent for "them", so a reader cannot tell what the two classes are. It should name both: the line of the one archetype and the sentence under the pick. The styles themselves are right. Evidence: read in the diff.

## The findings file, one by one

| Finding | State | Evidence |
|---|---|---|
| I1 Prettier | **fixed** | `test_quality_invariants` whole, on a clean checkout of the head: 8 tests, exit 0. Prettier `--check` on every script of the range: 0. |
| Minor 1 | **fixed** | New test in `camp-lantern.test.mjs`; it alone fails when the camp wears the lantern after every action. |
| Minor 2 | **fixed** | New test in `lantern.test.mjs`; it fails with 11 minutes in the built data. |
| Minor 3 | **fixed** | The three layer tests now run for the cook, with 18 frames and columns 16 to 47. With one depth taken off the legs, the cook's ready-frame and placement tests fail, and so do those of the others. `README.md` step 7 and the script header agree with it. |
| Minor 4 | **fixed** | Both copies of the skill name the three characters and are identical. |
| Minor 5 | **fixed** | Every named place changed. My own search for "both", "two", "either" and the Polish forms found no stale count left; "either archetype" in the balance files means the two measured ones. `kindled` agrees with `revealing-events.ts`, where the lantern gives it. |
| Minor 6 | **fixed** | `scene-archetype.ts`, `SCENE_FIGHT` and `ScenePropSpot` in `sim/data/scene.ts`, and `FIGURE` in `scene-props.test.mjs` now all say the cook reaches past the envelope. |
| Minor 7 | **fixed in the comments, the small cuts remain** | Accepted. The finding set the cuts against a comment that denied them, and the comments are now true. I measured the starting clothes: their leftmost pixel in a run is column 16 (mage), 18 (cook), 20 (craftsman), so nothing is cut at -14, while the carrier and a fall do pass the edge, as the comment says. The cuts block nothing. |
| Minor 8 | **fixed** | `maps.ts`, `landing.ts`, `types.ts` and two places in `actions.ts` agree with the code of `camp-landing.ts` and with D-542 and D-1004. |
| Minor 9 | **fixed** | Reflowed with the words kept; the three `decision:` lines of D-539 are the ones the tests of the craftsman and the mage carry. |
| Minor 10 | **fixed** | The event carries its item, the chronicle takes name and gender from it, and the camp wears the item its check asks for. Tests fail when the event names another item, when the feminine form is broken and when the camp picks another kind. The words shown are unchanged. All uses of `wentOut` and `lanternWentOut` are changed. |
| Minor 11, styles | **fixed** | The two rules share their three declarations; the resulting styles are the same. |
| Minor 11, script | contested, **withdrawn** | `guidelines/coding-node-script.md`, "Kod, który pliki rodzaju powtarzają celowo", has each command without arguments keep the start guard, `UsageError`, `readArguments` and the closing block of its own. |
| Minor 12, 13 | **remain**, as intended | Foundation entries, left to the return step. The range changes nothing under `foundations/`. They still have to be done there. |
| Minor 14 | contested, **withdrawn** | In the slanted cell of `held-lantern.png` the handle takes rows 0 to 4 and the grip is on row 4, its lowest. Another point of the handle would hang the lantern lower; only a new drawing would lift it. Cosmetic. |

No code made only to pass a test was found: the gender table and the item in the event serve the text shown. No file under `assets/` changed.

## Declined to judge

Nothing.

## Checks

Run in a detached checkout of the head with its own `npm ci` and `.the-way`.

| Check | Result |
|---|---|
| `git rev-parse HEAD`, `git status` | the given head, clean |
| `npm ci`, `npm run build`, `npm run typecheck` | 0 |
| `python -B -m unittest test_quality_invariants`, through the queue | 0; 8 tests, 97 s |
| `node --test --test-concurrency=2` on 21 files (lantern, camp, skills, scene, chronicle, headquarters, archetype note, sprites, ready hands), through the queue | 0; 359 pass |
| Six breaks of the built game, one at a time, and one run with no break (`review-fix-probe-breaks.py`) | each break exit 1 in the expected test; no break exit 0 |
| ESLint and Prettier on the scripts of the range | 0, 0 |
| `foundation_check.py`, `check_instructions.py` | 0 errors, 0 errors |
| `test_function_and_file_size`, `test_guideline_tables`, `test_styleguide_length` | pass |

Not run: `npm test` whole (forbidden here; CI on the pull request is the gate), the rest of `tests/sim`, `tests/view`, `tests/quality` and the other suites, StrykerJS, and a browser. That the styles of the two rules look the same is read, not seen.

No command ran longer than 15 minutes.

**Reaches beyond the dispatch:** D-539, D-542, D-1004 and D-1016 in `foundations/decisions.md` (Minor 7 to 10); the section of `guidelines/coding-node-script.md` named above (Minor 11); the user's rules for git and scripts, which a session hook showed; `guidelines/testing.md` and `guidelines/coding.md`, which `AGENTS.md` asks for.

**Working copies:** `.runs/review-fix/`, with the git worktree `head` in it; both removed and `git worktree prune` run. The probe is kept as `reports/review-fix-probe-breaks.py`; its `ROOT` names the removed checkout, so set it to a built one before running it again.

**Unread material:** of `review-whole-report.md` I read Minor 7 and 8 and the end of the report, from its mutation results on; its findings I read in the findings file. `task.md`, `guidelines/testing.md` and `guidelines/coding.md` were read whole after the checks, and the diff compared with them: no further finding. `guidelines/styleguide-browser-view.md` was read only where the diff changes it, and of the guidelines of the kinds of code only the section named above, so the diff was not compared with each of their rules.

**Searches not found or unclear:** the cut widths the first reviewer gave for Minor 7 (craftsman 10 px in a fall) do not come out of the author's probe, which gives 2; I ran that probe and got the author's numbers. The comments give no number for the fibre, so nothing rests on it.
