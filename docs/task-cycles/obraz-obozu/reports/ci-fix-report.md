# Report: ci-fix — obraz-obozu

**Status:** done

## Finding

- The red test `test_every_import_of_the_repository_stays_within_the_part_map` (CI on `277c047e7`): **fixed**.
  `tests/sim/camp-scene-data.test.mjs` (part `simulation`) imported four files of the part `browser-view`
  (`scene-figure.js`, `worn-layers.js`, `figure-pixels.mjs`, `png-pixels.mjs`).
  The three tests that need them moved to the new `tests/view/camp-pictures.test.mjs` (part `browser-view`,
  which already depends on `simulation`): the sprite sizes, the drawings of the sitting pose, and the
  seated weapon or pickaxe (with its `decision: D-832` line). Their bodies are unchanged. The other three
  tests stay in the `simulation` file. Part map and invariant unchanged, no exception added.
  Header comments of both files say what each now holds.

## Files and commit

- `tests/sim/camp-scene-data.test.mjs`: +3 / -110
- `tests/view/camp-pictures.test.mjs`: +112 / -0 (new)
- Commit `e7caac021` on `task/obraz-obozu`, not pushed. The session gives no attribution line.

## Checks

| Command | Exit |
|---|---|
| `python -B tests/invariants/test_cross_part_imports.py` (11 tests) | 0 |
| `npm test -- tests/sim/camp-scene-data.test.mjs` (3 pass) | 0 |
| `npm test -- tests/view/camp-pictures.test.mjs` (3 pass) | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (0 errors) | 0 |
| `npx prettier --check` and `npx eslint` on both test files | 0 |

- The failing run is the one of CI quoted in the handoff; I did not repeat it locally before the change.
- Not run: the whole test command and the test directories (CI's run).

## Own-work check

Requirement: every assertion the test had is kept. Check: the two files run 3 + 3 = 6 tests, the six names
of the old file, all passing.

## Parts and their checks

none (no sentence of a decision written or altered).

## Other places that state what changed

Searched `git grep` for `camp-scene-data`, `tests/sim/camp-scene`, `figure-pixels` and `png-pixels` in
`foundations`, `guidelines`, `.claude`, `scripts`, `tests/quality`, `balance`, and for `camp-scene-data` and
`sitting pose` outside `src` and `.the-way`: no place outside the two test files names the old file or says
where these tests stand.

## Defects left uncorrected

- `guidelines/testing.md`, recipe "integration test", field *Files*: it names view tests that read the game's
  picture files, and `tests/view/camp-scene.test.mjs` (which reads PNGs through `decodePng`) is not in it.
  The new `tests/view/camp-pictures.test.mjs` reads PNGs too and is not added; the old file that held these
  reads was not listed either.

## Unread material

- `.runs/task-cycles/obraz-obozu/task.md`, the two `guidelines` files: read whole (the guidelines were not
  named by the handoff). The failing invariant's entry: read whole. `foundations/part_map.md`: only the
  `browser-view` entry and the *Depends on* lines. `task-cycle/change/SKILL.md` and `fix.md`: whole.

## Searches not found or unclear

none

## Working copies

A one-off split script and two run logs stood in `.runs/ci-fix/` of the worktree; all removed.
