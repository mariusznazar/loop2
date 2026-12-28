# Slice 19 — the tests of the actions and the pieces list the lantern: report

**Status:** done

**Commit:** `3b941f30` on `task/kucharz` (base `b675d1e3`). Commit author is the private address of the `mariusznazar` account, as the git rules of the vault give for that account.

## Files changed

| File | Lines | Change |
|---|---|---|
| `tests/sim/pieces.test.mjs` | +1 −0 | `"lantern"` added to the list `piecewise` between `"flint"` and `"pickaxe"`. The list is the kept-piece items in the data's order. |
| `tests/sim/repertoire.test.mjs` | +3 −1 | Expected `actions` of the `without`-trees check changed from `["explore"]` to `["explore", "craft"]`; a comment added explaining why. |

The other six files of the Change (`action-targets`, `actions`, `skills`, `gear-state`, `gear-wear`, `spells-data`) passed on the base and stay unchanged.

## Why each change is a change of expectation, not a weakening

- **pieces.test.mjs:** the lantern is kept piece by piece with its own minutes (task item 5; D-469, D-471, D-1016). The list named every kept item except the lantern, so the test failed on the base with the lantern as the one extra entry. Adding it is the requirement, not a relaxed assertion.
- **repertoire.test.mjs:** `repertoireOf` keeps an action when any of its targets is open through a predisposition. The mage keeps "Rzucanie czaru Płomyk", which grows the making of the lantern (D-479; task item 5: "Rośnie od tego 'Rzucanie czaru Płomyk'"). So "Wytwórz" stays open to the mage through the lantern target even when the Understanding does not hold that target and the trees of tending, making and eating are removed. The base expectation `["explore"]` predates the lantern. The test's assertion about the bandage's tree is unchanged: the three trees still leave, and `heldActions` still holds `craft`.

## Checks run

Heavy queue `python .runs/heavy/heavy.py -- …` used for every test run; the default threshold of 5 GB, two processes at most, no `--free 10`. Memory was not checked by hand before each run; the queue applies the threshold.

Base run (`b675d1e3`, before editing), each with `npm test -- <file>`:

| File | Exit | Result |
|---|---|---|
| tests/sim/action-targets.test.mjs | 0 | 25 pass |
| tests/sim/actions.test.mjs | 0 | 35 pass |
| tests/sim/skills.test.mjs | 0 | 28 pass |
| tests/sim/pieces.test.mjs | 1 | 28 pass, 1 fail: the `piecewise` list lacks `lantern` (actual list has `lantern` between `flint` and `pickaxe`) |
| tests/sim/gear-state.test.mjs | 0 | 13 pass |
| tests/sim/gear-wear.test.mjs | 0 | 18 pass |
| tests/sim/spells-data.test.mjs | 0 | 16 pass |
| tests/sim/repertoire.test.mjs | 1 | 1 fail: "Wytwórz and Opatrz with the bandage leave the repertoire without the tree's predisposition, and return with it" — actual `actions` `['explore', 'craft']`, expected `['explore']` |

After editing:

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/pieces.test.mjs` | 0 | 29 pass, 0 fail |
| `npm test -- tests/sim/repertoire.test.mjs` | 0 | 35 pass, 0 fail |
| `npm test -- tests/sim/combat.test.mjs` | 0 | 20 pass, 0 fail |
| `npm test -- tests/sim/throw.test.mjs` | 0 | 10 pass, 0 fail |
| `npm test -- tests/sim/encounters.test.mjs` | 0 | 31 pass, 0 fail |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | "0 errors" |

The six unchanged files were not rerun with `npm test -- <file>` after the edits; they were covered by the sweep below.

Sweep over all of `tests/sim/` (not an `npm test` form; `npm test` accepts one file only): `node scripts/build.mjs && node --test tests/sim/*.test.mjs`, through the heavy queue, exit 0, 3413 tests, 3413 pass, 0 fail. This sweep ran after both edits and includes the eight files of the Change, combat, throw and encounters. It is a stand-in for the per-file checks of the six unchanged files, not the `npm test` gate.

Not run: the full `npm test` gate (per the cycle's common handoff it runs in CI on the request); `tests/quality`; other test directories.

## Reach beyond the dispatch

- Read whole: `guidelines/testing.md`, `guidelines/coding.md`, the common handoff, the change skill `.the-way/task-cycle/change/SKILL.md`, `slice.md`.
- Read in part, by grep excerpt of the entry: `foundations/decisions.md` entries D-560, D-1016, D-479, D-1017, D-469, D-471, D-120 and D-1004 (excerpts only, not whole entries). The plan's row words were taken from `plan.md` *Foundation entries*, rows 10–12, since the handoff gave no words for them.
- Read in part: `task.md` lines 28–37 (items 2–7), not only the lines the handoff named.
- Read: `src/browser/sim/understanding.ts` lines 258–287 (`repertoireOf`), to confirm why `craft` stays in `actions`.

## Other places that state what changed

Search: `tests/sim/` for "lantern", "Latarenk", "lanternCampfire" and for the `piecewise` list and the mage's `actions` in `repertoire.test.mjs`. Found no other assertion in the eight files that lists the lantern; the `camp-energy` and `lantern` tests elsewhere in `tests/sim/` already pass under the sweep. Changed: the two places above. Named only: none. Outside the Change: none.

Repeats of code taken over: none.

## Defects left uncorrected

None observed.

## Unread material

- `foundations/decisions.md` entries D-560, D-1016, D-479, D-1017, D-469, D-471, D-120, D-1004: read as excerpts (see above); not read whole.
- `task.md` lines 1–27 and 38–end, `plan.md` other than head and the *Foundation entries* table: not read (not named by the handoff).

## Searches not found or unclear

- Foundation entries, row 12 (D-120): the plan's words for it are "an action whose data keep it for archetypes without nature energy", while the D-120 entry as read by excerpt is about archetypes opening character skills. I did not verify the entry's text against the row beyond the excerpt; the slice's change did not depend on it.

## Working copies

No copy of a worktree or repository was made. `.runs/executor-19/` (in the task worktree, ignored) holds run logs only: `base-run.txt`, `base-pieces.txt`, `after-*.txt`, `after-run.txt`, `sim-sweep.txt`, `foundation-check.txt`, `files.txt`. It stays for the cycle to read; nothing was removed.

## Choices

- Expected `actions` in `repertoire.test.mjs` set to `["explore", "craft"]` rather than removing the `actions` assertion or narrowing the test's data. Rejected: changing the Understanding to hold `lantern` (it would change what the test is about). Cost if wrong: low; the assertion still fails if `craft` leaves or a tree stops opening it.
- The lantern added to the list in `pieces.test.mjs` without renaming the test title, which still names only the tools. Rejected: renaming the title. Cost: a reader may miss the lantern from the name; the list holds it.

## Problems as observed

- None beyond the two failing tests recorded above.
