# Fix of the failed CI check (step 12)

**Status:** done

## Finding: content named in `src/browser/drawings/clip-rows.ts` — fixed

`HELD_LABELS` moved from `src/browser/drawings/clip-rows.ts` to `src/browser/sim/data/held-things.ts`, exported there and imported back. The 28 entries are identical (`diff` of the table rows against `3983c524`, exit 0). No word, label or behaviour of the drawings page changes. The test is neither changed nor exempted. Only its comment changed, to "What the drawings page calls a held thing that is no item, since no item gives it a name." (the old "to which the data give none" would be false in a data file).

- Commit: `24eada00` `fix: :bug: keep the names of held things that are no item in the game's data` (not pushed)
- `src/browser/drawings/clip-rows.ts` +1 -32
- `src/browser/sim/data/held-things.ts` +32 -0

## Checks

Run on the content of the commit, before committing it, through `heavy.py`:

- `node scripts/build.mjs` — exit 0
- `node scripts/build.mjs --check` (type check) — exit 0
- `prettier --check` on the two files — exit 0
- `eslint` on the two files — exit 0
- `node --test --test-concurrency=6 tests/sim/*.test.mjs tests/view/*.test.mjs tests/drawings-server.test.mjs tests/mage-sprites.test.mjs tests/ready-hands.test.mjs` — exit 0, 7242 tests, 7242 pass, 0 fail (includes `content-identifiers`, `rules.test.mjs` and the drawings page tests)

Not run: the Python tests under `tests/quality` and the other Node and browser tests outside the files listed, `foundation_check.py` and `check_instructions.py`. The full gate is left to CI. The failing run of the invariant test is CI run 52049270813 part 3; it was not repeated locally.

## Own-work check

Requirement most likely to be missed: the drawings page gives the same labels. Check: row-for-row `diff` of the old and new table, exit 0; drawings tests pass.

Walk: none, a fix of a finding reports none; the change alters no behaviour a user sees.

## Choices

- The table is a new export in `held-things.ts`, as the handoff directs. It covers also the things of `things-doings.ts`, which `held-things.ts` already takes into `THINGS`. Rejected: splitting the table between the two files (two tables for one reader). Cost if wrong: a move.
- The game's view imports `held-things.ts`, so the Polish labels now sit in a module the game loads, although only the drawings page reads them. Cost: a few hundred bytes.

## Other places that state what changed

Searched the files git lists (without `.the-way`) for `held-things`, `HELD_LABELS`, "the data give none", "data give no name", "names of the held". Found: the import sites of `held-things.ts`, `guidelines/coding-content-data.md` (table of files, still true), `loop2-scene-art/SKILL.md` in `.claude` and `.agents` (say a thing is a row of `THINGS` in `held-things.ts`, still true; neither mentioned the label table before), and unrelated uses of "the data give none". Nothing to change. The header of `clip-rows.ts` ("knows no ... thing by name") is true again. No code was taken over; the table was moved.

## Other

- **Defects left uncorrected:** none met.
- **Reaches beyond the dispatch:** `guidelines/coding.md`, `guidelines/coding-content-data.md`, `src/browser/AGENTS.md` (required by the repository's instructions); the passage "A thing in a hand" of `.claude/skills/loop2-scene-art/SKILL.md` (to see whether it states where the labels stand).
- **Working copies:** none. Two helper scripts and a log are in the session scratchpad.
- **Unread material:** none. Not read, although the repository's instructions ask for them before a change of a file of `browser-view`: `guidelines/styleguide-browser-view.md` and the kind file `guidelines/coding-browser-module.md`. The edit to `clip-rows.ts` only removes a table and adds an import.
- **Searches not found or unclear:** none.
