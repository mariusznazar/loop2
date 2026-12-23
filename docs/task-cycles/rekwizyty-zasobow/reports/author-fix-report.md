# Author fix report — rekwizyty-zasobow

- **Status:** done with concerns

The concern is the foundation check, which still ends with 2 errors that this change did not bring; see "Defects left uncorrected".

## Commit

`6f1d4f39` docs: give the limits of the props their reasons and correct two comments of the scene. Fix range `0b1891f1..6f1d4f39`. Comments only; no code and no expected value changed.

- `src/browser/sim/data/scene.ts` +1 −1
- `tests/view/icons.test.mjs` +2 −1
- `tests/view/scene-props.test.mjs` +5 −1

## Findings

1. **Fixed** — `tests/view/scene-props.test.mjs`, the comment over the limits. It names no task now and gives the reasons: the frost 16 pixels deep (D-372), the bush on line 122, the mage on line 136, and a new map as a change of data alone (D-18). Shown by the diff; I read D-372 and D-18 for the wording.
2. **Fixed** — `src/browser/sim/data/scene.ts`, the comment of `SCENE_PROPS`: "hides neither whole" in place of "covers neither". The test of the same file holds that no figure hides a prop whole.
3. **Fixed** — `tests/view/icons.test.mjs`, the long comment line wrapped as its neighbours are, its words unchanged.

None contested.

## Checks

| Command | Exit code | Result |
|---|---|---|
| `npm run build` | 0 | |
| `node --test --test-concurrency=3 tests/view/scene-props.test.mjs tests/view/icons.test.mjs tests/view/scene-picture.test.mjs` | 0 | 139 pass, 0 fail; 8873 MB free before the run |
| the same for `scene-props.test.mjs` alone, after a last change of the wording of its comment | | 6 pass, 0 fail |
| Prettier `--check` on the three files | 0 | |
| ESLint on the three files | 0 | run before the last change of wording |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 2 errors, both as before the fix |

Did not run: the full gate and a browser, as the handoff gives.

## Own-work check

The requirement most at risk was that the new comment is true. Checked against the entries (D-372: "16 pixels of the scene at its deepest"; D-18: a map is added by a change of data alone) and against `SCENE_PROPS` (the bush on line 122, every other prop on 126 to 132).

## Other places that state what changed

Searched `src`, `tests`, `foundations`, `README.md` and both skill directories for "covers neither", "limits of the task" and "the task that". No other place speaks of the props. No code was taken over.

## Defects left uncorrected

- `foundations/invariants.md` lines 531 and 611: `application-build-drawings` and `drawings-server-access` read `test`, and no tracked test has an `invariant:` line that cites them. The merge of the drawings-page branch (`0b1891f1`, up to `c61989b7`) did not bring one. `npm test` runs this check, so CI on the request will stop on it until that branch brings the tests with their lines. My first report said the same of the base before the merge.

## Reaches beyond the dispatch

None. The entries D-18 and D-372 are named by the findings file.

## Working copies

None made.

## Unread material

none

## Searches not found or unclear

none

## Choices

None beyond the wording of the comments.
