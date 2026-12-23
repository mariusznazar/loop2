# Fix report — slice 6 review findings

**Status:** done

**Commits (fix range from f62c0911):** `5680b99d` — "test: :white_check_mark: move the refused versions to 27 and hold version 26 among them".

## Findings

### I1. Prettier failure in `tests/sim/carried-versions.test.mjs` — fixed

- Ran `npx prettier --write` on `tests/sim/carried-versions.test.mjs` (the loop over the three carried documents now sits on one line) and on `tests/sim/saved-game-pieces.test.mjs`, whose refusal list grew past the line width with the new 26 entry.
- `npx prettier --check` on all seven changed files: exit 0.
- `npx eslint` on the same seven files: exit 0.

### I2. Version 26 not moved to the refused side in the tests — fixed

- `tests/sim/saved-game.test.mjs`:
  - The refusal block for the current save now also refuses version 26 (comment changed from "26 is the current version" to "27 is the current version").
  - The list of refused versions in the "another version" test now runs through 26.
  - `DOCUMENT_OF_VERSION` has a `26:` entry (version 26 document with the programs and hints of the other entries), so the per-version test covers it.
- `tests/sim/saved-game-pieces.test.mjs`: the version list is `[13 … 26]`.
- `tests/sim/saved-game-spells.test.mjs`: the comment says "versions 17 to 26", and two new refusal cases for versions 25 and 26 sit after the version 24 case.
- Files outside the slice's *Change* list were touched, as the handoff allows for this fix: `tests/sim/saved-game.test.mjs` and the two spells/pieces comments.

## Checks

Build: `node scripts/build.mjs`, exit 0.

- `npm test -- tests/sim/carried-versions.test.mjs`: exit 0, 9 pass.
- `npm test -- tests/sim/saved-game.test.mjs`: exit 0, 81 pass (80 before; one new per-version case for 26).
- `npm test -- tests/sim/saved-game-pieces.test.mjs`: exit 0, 25 pass.
- `npm test -- tests/sim/saved-game-spells.test.mjs`: exit 0, 16 pass.

Probe for the new version 26 cases (invariant `save-version`): with `src/browser/sim/saved-game.ts:1884` changed to accept version 26 (`version !== SAVED_GAME_VERSION && version !== 26`), `npm test -- tests/sim/saved-game.test.mjs` exited 1 with 3 failures: "the server's save of the current version loads into the game it holds, its revision left out", "a document of another version is refused as version, whatever its game holds", and "the document of version 26 is refused as version, whatever its game holds". The reader was then restored byte for byte (`git diff` on `saved-game.ts` empty), rebuilt, and the final run above exited 0.

Not run: the full `npm test` (the human's binding words: no full gate); `foundation_check.py` and `check_instructions.py` (no foundation file changed). The three view tests named in the finding (`judging-cache-page`, `page-screens-by-address`, `refused-load-mark`) were not rerun: this fix does not change the reader, and they passed unchanged at f62c0911 per the finding.

## Defects left uncorrected

- `tests/sim/carried-fields.test.mjs` still does not check the fields of the version 26 document (concern 3 of the slice 6 report). Outside this fix's scope; left for the orchestrator.
- The flint shortening-0 acceptance (concern 2 of the slice 6 report) is still not done; left for the flint slice.

## Working copies

- `.runs/fix-slice-6/` — logs of the runs, and `saved-game.keep.ts`, a copy of the reader made before the probe. To be removed by its full path before return. No git worktree was made.
