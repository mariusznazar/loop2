PASS 0f33923bc2a294f2a6a712872d343e38ae344a6d

# Review of slice 11 — a program may hold a gone part

Range `db5c613b..0f33923b`. The worktree's HEAD is `22fcdf23`, the later test commit the handoff names; checks ran in a detached worktree of `0f33923b`.

## Findings

### Critical

none

### Important

none

### Minor

1. `tests/sim/saved-game-archetypes.test.mjs:134-137` — the test is still named „a document of version 24, the version before the current one”, and its comment calls it „The small document of the previous version”. The slice made 26 current, so the previous version is 25. The test passes; its name and comment now mislead a reader. The executor's report names this; the file is outside the slice's *Change*. Within the task.

## What was checked against the claims

- Gone parts meet the simulation: a state with a gone part in a group condition, a part of a „którykolwiek” list, a rule's action and both trip lists was sent and looped on every map, with a save and a strict load after every step (1298 round trips, none refused). Death and completion were settled as the view settles them.
- Trust boundary, strict load: a `gone` of `null`, an array, an object, a name of a BOM alone, extra fields (`__proto__`, `toString`, `connective` with `parts`), each as an action, a condition and a trip position, was refused as `shape`, with no throw.
- Editor's check: the pairwise comparison of names took 151 ms for 16 000 gone parts in one program.
- The case „the action going on” of „the load refuses a gone part anywhere but in a program” was run with a valid action in place of the gone one: the document loads, so the refusal comes from the gone part.
- Widening the types: `npm run typecheck` passes; `checkJoinedCondition` has no caller in `src/`.

## Declined to judge

- The comment `tests/sim/gone-parts.test.mjs:2` („A program check refuses one”): still true for a program with no program before the edit, which is what those cases build.
- A stored save of version 25 is refused until the reader arrives: the plan's later slice, outside this one.
- The name's length counted in UTF-16 units: the reader of a later slice makes the names and can use the same bound.
- The 46 errors of the foundation check: none names a file of the slice's *Change*; they were not compared with the base.

## Checks

| Command | Exit | Showed |
|---|---|---|
| `npm run typecheck` | 0 | |
| `npm test -- tests/sim/gone-part-check.test.mjs` | 0 | |
| `npm test -- tests/sim/saved-game.test.mjs` | 0 | |
| `npm test -- tests/sim/saved-game-pieces.test.mjs` | 0 | |
| `npm test -- tests/sim/saved-game-spells.test.mjs` | 0 | |
| `npm test -- tests/sim/saved-program-edit.test.mjs` | 0 | |
| `npm test -- tests/sim/program-closed-lists.test.mjs` | 0 | |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | |
| `npm test -- tests/quality/test_mutation_test_selection.py` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` (reviewed worktree, `22fcdf23`) | 1 | 46 errors, none naming a file of *Change* |
| StrykerJS, `--mutate` on `program-check.ts:269-293,298,354-372,456-530,564-568` | 0 | 68 killed, 2 timeout, 6 survived, 0 without coverage; 6 min 39 s for the mutants |
| `node probe.mjs` (round trips and crafted input above) | 0 | as above |

StrykerJS survivors: five are error message texts (lines 285, 365, 462, 465, 503), not behaviour worth pinning; one, `before?.[place] ?? ["Stryker was here"]` at line 498, is equivalent for any real name. None is a gap.

The changed lines of `saved-game.ts` (the version and a comment) were not mutated; the saved-game tests assert the version.

Not run: `tests/view/judging-cache-page.test.mjs` (its failures at `0f33923b` are brought up to date by `22fcdf23`, as the handoff says), the full gate and the `progression` measurement (the cycle's own).

Changed invariant test: `save-version`, `tests/sim/saved-game.test.mjs` (current document at 26, version 25 added to the refused ones with its small document). Nothing is weakened.

## Reaches beyond the dispatch

- `src/browser/sim/gone-parts.ts`, parts of `game.ts`, `programs.ts`, `trip.ts`, `loop.ts`: who writes a program and who reads the trip lists.
- `src/browser/view/condition-edits.ts`: whether the editor's moves and brackets produce a shape the check refuses (none found).
- `tests/sim/understanding-fixture.mjs`: to build the probe's state.
- `tests/sim/saved-game-archetypes.test.mjs:128-140`, `tests/sim/gone-parts.test.mjs:1-4`: the statements the executor named.

## Working copies

`.runs/review-11/` held a detached worktree `wt/` (with a `node_modules` junction to the task worktree's), the probe, a control copy of it and logs. The junction was removed first, the worktree with `git worktree remove --force` and `git worktree prune`, then the directory. Nothing remains; no process of the review is left running. The probe shows no finding, so it was not kept.

## Unread material

The passages of `tests/sim/saved-game.test.mjs` that the slice's *Read* names were read as the diff's hunks, not by their line ranges. Everything else of the dispatch was read whole.

## Searches not found or unclear

none
