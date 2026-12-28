# Slice 1 report — the tests quote the new words of the changed decisions

**Status:** done

**Commit:** `2665bc3e` on `task/kucharz` (base `8d90dd40`). Author e-mail on the commit: `the author's address`, as the repository's configuration gives.

## Files changed

| File | Lines added | Lines removed |
|---|---|---|
| `tests/sim/camp-landing.test.mjs` | 1 | 1 |
| `tests/sim/camp-pick.test.mjs` | 2 | 2 |
| `tests/sim/camp-programs.test.mjs` | 4 | 4 |
| `tests/view/camp-programs.test.mjs` | 2 | 2 |
| `tests/sim/flint.test.mjs` | 1 | 1 |
| `tests/sim/hatchet.test.mjs` | 2 | 2 |
| `tests/sim/pieces.test.mjs` | 7 | 7 |
| **Total** | **19** | **19** |

Not changed although named in the Change: `tests/sim/saved-game-camp.test.mjs`, `tests/sim/catalog-wearables.test.mjs`, `tests/sim/data.test.mjs`. The foundation check does not name them, so they stay as they are.

What changed, per quoted decision:

- **D-560** (`camp-landing:135`, `camp-pick:77` and `:239`): "the flint being there one of the chest" became "the flint or the lantern being there one of the chest".
- **D-992, list of actions** (`camp-programs:168, 234, 273, 510`, `view/camp-programs:147, 356`): „Rozpal latarenką — ognisko” added after „Skrzesaj — ognisko”.
- **D-451** (`flint:289`): "No other action uses such a piece of the backpack." replaced by the new sentence naming „Rozpal latarenką — ognisko” and the two furnace actions.
- **D-469, numbers sentence** (`hatchet:54`, `pieces:364`): the sentence now ends with "and the lantern has one number, the minutes it starts with (D-1016)."
- **D-471** (`hatchet:145`, `pieces:123, 365, 508, 532, 564, 675`): the sentence now carries ", save a number the data mark as fixed (D-472), such as the minutes of a lantern, which are the same for every new lantern whoever made it."

Every changed line is a `// decision:` comment. A diff filter showed no other changed line, so no assertion changed.

## Checks

- `python -B .the-way/elements/common/foundation_check.py`
  - Before the change: exit 1, 31 errors.
  - After the change: exit 1, 12 errors. All 12 are in Slice 1b's files, as the plan expects:
    - `tests/craftsman-sprites.test.mjs:118, 159` (D-539)
    - `tests/mage-sprites.test.mjs:484, 583, 584, 916` (D-539)
    - `tests/sim/saved-game-pieces.test.mjs:221, 573` (D-471) and `:785, 807, 906, 927` (D-469)
  - No error remains in a Slice 1 file.
- `python -B .the-way/task-cycle/handoff_rows_check.py` (handoff, task, plan): exit 0. The handoff gave no words for the plan's Foundation rows, and this check printed none missing.
- Repo-wide search (`git ls-files` minus `.the-way`, `rg`) for the old sentences: the only hits left are the six Slice 1b lines in `tests/sim/saved-game-pieces.test.mjs`, which the foundation check also names.
- No test was run (`npm test` and the focused tests were not run). The change is comment-only, and the handoff asks for the foundation check as the slice's check. The unit tests were not run, so they are unchecked by this slice.

## Own-work check (section 3)

- Requirement: only the quoted words in the named comments change, and no assertion does.
- Check: `git diff -U0` filtered to lines that are not `decision:` comments and not diff headers. Output empty.
- Result: pass.

## Reaches beyond the dispatch (section 1)

- Read the decision entries D-560, D-992, D-451, D-469 and D-471 whole in `foundations/decisions.md` at `8d90dd40`, and compared each with its text at `e3bcef95` through `git show` and `grep -F`. These are the plan's Foundation rows 1, 6, 8, 10 and 11.
- Read `guidelines/coding.md`, `guidelines/testing.md`, the head of `docs/task-cycles/kucharz/plan.md` (lines 1-80), and the Change files whole: the seven files listed above.
- Read `.the-way/task-cycle/change/SKILL.md` and `slice.md` (the method) and `.the-way/...` nothing else.
- Read `a note in the author's private notes` before the commit, as the repository's rules require. The first commit attempt was stopped by a hook that asked me to read it; the second attempt ran with the same message.

## Unread material

- `tests/sim/data.test.mjs:960-1110`, named in the plan's *Read* for Slice 1: not read. The file is not in the foundation check's output and is not changed.
- `tests/sim/saved-game-camp.test.mjs` and `tests/sim/catalog-wearables.test.mjs`: not read, not changed. The check does not name them.
- Foundation rows 1, 6, 8, 10 and 11 are read; rows 12-17 and the Settlements rows are not needed for this slice.

## Searches not found or unclear

- None.

## Other places that state what changed

- The search above found only the Slice 1b lines named in the check output. No other place states the changed sentences.
- The foundation entries themselves were already written in `8d90dd40`; this slice changed no foundation file.

## Working copies

- None made. Nothing to remove.

## Defects left uncorrected

- None observed in the changed files.
