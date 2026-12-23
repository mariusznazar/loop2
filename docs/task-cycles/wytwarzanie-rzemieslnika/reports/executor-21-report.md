# Executor report — slice 21: the load accepts a tool that shortens nothing

**Status:** done

## Commits (branch `task/wytwarzanie-rzemieslnika`, base 192abf2c)

- `6a4011a7` feat: the strict load accepts a tool that shortens nothing (slice 21, D-469, D-386)
- `2116c91c` test: a tool kept piece by piece with a shortening below 0 is refused whole as shape (slice 21, D-469)

## Files changed

- `src/browser/sim/saved-game.ts`: `PIECE_NUMBER_BOUNDS.shortening.least` 1 → 0, and the comment above the bounds now says the shortening starts from 0 because the flint shortens nothing in the data and only a branch raises it (D-469, D-562). Line changes: 3 added, 3 removed.
- `guidelines/coding-saved-game.md`, line 171–172: „ciosy, minuty, użycia i skrócenie narzędzia od 1” → „minuty i użycia od 1, skrócenie narzędzia od 0”. 1 added, 1 removed.
- `tests/sim/saved-game-pieces.test.mjs`: 
  - test "a tool kept piece by piece loads at the edges…": adds `axe(0, 30, 0)` to the loaded documents; comment updated.
  - test "a tool kept piece by piece with no use, a fractional or text number, or a wear at its uses is refused whole as shape": renamed from "with no shortening or use…" and its `shortening 0` case removed; comment updated.
  - test "a toporek kept piece by piece loads at the edges…": adds `toporek(0, 30, 0)`, and each loaded state now also goes through `assertLoadsAlike` (save and load back alike).
  - test "a toporek with the numbers of another kind…": `shortening 0` case removed.
  - Commit `2116c91c` adds `shortening below 0` refusal cases to both the tool and the toporek lists (`axe(-1, 30, 0)`, `toporek(-1, 30, 0)`), so the "below 0 stays refused" requirement is checked directly.

## Checks

- Red first: `npm test -- tests/sim/saved-game-pieces.test.mjs` on the test edits, before the code change. Result: the log shows two failing tests (the npm exit code of that run was not captured; the `✖` lines are the evidence), failing for the expected reason, the load of a tool at shortening 0 refused (`✖ a tool kept piece by piece loads at the edges…`, `✖ a toporek kept piece by piece loads at the edges…`). Log: `reports/executor-21-red-pieces.log`. (A first attempt did not run at all because my log directory did not exist yet; it was rerun and that attempt is not counted.)
- Green: `npm test -- tests/sim/saved-game-pieces.test.mjs` → exit 0, 25 pass, 0 fail (before the refusal-case commit).
- Green after `2116c91c`: same command → exit 0, 25 pass, 0 fail.
- `npm test -- tests/sim/saved-game.test.mjs` → exit 0, 81 pass, 0 fail.
- `npm test -- tests/sim/carried-team.test.mjs` → exit 0, 28 pass, 0 fail.
- `npm test -- tests/sim/content-identifiers.test.mjs` → exit 0, 6 pass (required because TypeScript under `src/browser/` changed).
- `npm test -- tests/sim/rules.test.mjs` → exit 0, 6 pass (same reason).
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` → exit 0, 0 errors.
- `npx prettier --check` on the changed files → exit 0, all files pass.
- `npx eslint src/browser/sim/saved-game.ts tests/sim/saved-game-pieces.test.mjs` → exit 0, 0 errors. (Run on the Markdown file as well, eslint only warned that the `.md` is ignored; that file is not a JS file.)
- Not run: the full `npm test` (the handoff forbids it; CI is the final gate). The invariant tests of `save-version` and `saved-game-reader` are not in the slice's *Checks*, so they were not run separately; the two named foundation invariants stay "Violated: no" in the foundation.
- Not run: any browser check. No screen or walkthrough is affected: the change is in the load's bounds only, and `walkthrough.md` does not apply because the change alters no behaviour the player sees directly.

## Own-work check (section 3)

- Requirement: a tool kept piece by piece with shortening 0 loads and saves back alike; shortening below 0, fractions and text stay refused; uses stay at least 1; no upper bound added.
- Check: the red→green pieces test above (shortening 0 for the axe and the toporek, in six places, with the save-back check through `assertLoadsAlike`), plus the refusal cases for −1, 1.5, text, uses 0.
- Showed: green after the change; the refusals hold.
- Mutation in my head: if `least` went back to 1, the two load tests fail (this is the red run); if `least` went to −1, the `shortening below 0` cases fail. Uses stay at `least: 1` and are covered by the existing `uses 0` refusal.

## Reach beyond the dispatch

- Read the whole `foundations/decisions.md` D-386 and D-469 entries (named in the slice's *Read*), and invariants `save-version` and `saved-game-reader` whole. Nothing in them states the old lower bound; no foundation edit was needed.
- Read `guidelines/coding-saved-game.md` only at lines 160–185 (the bounds sentence and the rule around it), not whole. Unread material: the rest of this guideline file.
- Read `src/browser/sim/saved-game.ts` only at lines 690–760 (the dispatched range), not whole.
- Read `tests/sim/saved-game-pieces.test.mjs` in parts (the header, the helpers near lines 17–50 and 96–143, the tool and toporek blocks, the refusal lists, and `assertLoadsAlike`), not whole.
- Read the user's `a note of the author's private notes` before the commit, as the global instructions require (the hook asked for it).

## Other places that state what changed

Search (tracked files, excluding `.the-way`): `rg -U` for "whole minute at least", "skrócenie narzędzia od 1", "shortening of a tool starts", and "shortening … from 1" / "skraca … od 1". Hits: only the new comment in `src/browser/sim/saved-game.ts:716`. No other place states the old bound. The guideline sentence was the only other statement, and it was changed. `tests/sim/data.test.mjs` names the insulation bound only; no change needed for this slice.

## Working copies

- `.runs/executor-21/` (logs only, no worktree or clone): the logs were removed. The one that serves as evidence, the red run of the pieces test, was kept as `docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-21-red-pieces.log`. The directory is gone (`ls` confirms).

## Choices

- Renamed the tool test that no longer refuses shortening 0 (from "with no shortening or use" to "with no use"), instead of keeping a misleading name. Cause: the requirement of the task (the flint shortens nothing), so this is a changed expectation with its cause named, not a weakening.
- Added the toporek save-back (`assertLoadsAlike`) to the loads test: the task says the hatchet "loads and saves back alike"; the loads test before only checked that the load was ok.

## Unresolved

None in this slice. The full `npm test` and CI remain for the cycle's before-request gate, as the handoff says.
