# Executor report: slice 1 (version 35 frozen as a carried document; unreadable opened-map entry)

**Status:** done

**Commit:** `67c7b423` on `task/praca-w-obozie` (tests only, no product code).

## Files changed

| File | Change |
|---|---|
| `tests/sim/carried-document-35.mjs` | new, +1850 |
| `tests/sim/carried-fields-35.test.mjs` | new, +8 |
| `tests/sim/carried-save.test.mjs` | +11 |

`carried-document-35.mjs` is `DOCUMENT` of `tests/sim/saved-game-fixture.mjs` (lines 68–1912 at commit `ee947987`) copied unchanged, with the first line renamed to `DOCUMENT_OF_35` and a header comment in the pattern of `carried-document-34.mjs`. The body is the fixture text as it stands.

The new case in `carried-save.test.mjs` is "an entry of the opened maps that is no text leaves the readable maps and names the part of the maps as unreadable": `fromHome` with `game.solvedMaps = ["forestEdge", 7]`; it expects `state.solvedMaps` to equal `["forestEdge", "forest"]` and a `part` loss named `Mapy`.

## Checks

- `npm test -- tests/sim/carried-fields-35.test.mjs`: exit 0, 1 pass, 0 fail.
- `npm test -- tests/sim/carried-save.test.mjs`: exit 0, 52 pass, 0 fail (before the mutant).
- Mutant: `src/browser/sim/carried-save.ts` line 647 changed from `read = false;` to `read = true;` by hand, then `npm test -- tests/sim/carried-save.test.mjs`: exit 1, 51 pass, 1 fail. The failing test is the new case, as the slice requires. The line was restored by hand; `git status` afterwards showed no change in `src/`.
- After the restore, `npm test -- tests/sim/carried-save.test.mjs` again: exit 0, 52 pass, 0 fail.
- `npx prettier --check` on the three files: exit 0.
- `npx eslint` on the three files: exit 0.
- Not run: the full `npm test` (the handoff forbids it on this computer; CI runs it). `tests/sim/carried-fields-versions.test.mjs` was not run; it only requires files for versions below the current one, so the new file does not affect it.

Free memory before the runs: 16.97 GB (threshold 5 GB). No command ran longer than the wait limit; the two-file runs were polled to their ends.

## Failing tests on the base

None. Nothing failed after the change.

## Own-work check (section 3)

- Requirement: a non-text entry in the opened maps must not be read as a readable list; the readable maps stay and the maps are named as unreadable.
- Check: the new case above, run against the product as it stands and against the mutant `read = true`. Result: green as it stands, red under the mutant.

## Walkthrough (walkthrough.md)

The change alters no behaviour a user sees: it adds tests only, and no product code changed.

## Reaches beyond the dispatch (section 1)

- Read `guidelines/coding.md`, `guidelines/testing.md` and `guidelines/coding-saved-game.md` whole, as the slice's *Read* names them.
- Read `src/browser/sim/carried-save.ts` lines 620–669 (the slice names 630–661; I took a little more to see the call site at line 761 and the use of `read` at line 803).
- Read `tests/sim/carried-fields-fixture.mjs`, `tests/sim/carried-fields-34.test.mjs`, `tests/sim/carried-document-34.mjs` lines 1–30 and `tests/sim/saved-game-fixture.mjs` whole, as named.
- Read the user's global git rules (`a note in the author's private notes`) before the commit, as the user's own instructions require; a hook asked for it on the first commit attempt.
- Read `task-cycle/change/SKILL.md` and `task-cycle/change/slice.md` of the-way in the worktree.

## Unread material

- The frozen task document `.runs/task-cycles/praca-w-obozie/task.md`: the path in the handoff resolved only in the worktree, and I did not read it. The slice's *Read* list names no passage of the task, so the slice did not need it. The first read attempt was against the main checkout (`.runs/task-cycles/...`), where the file does not exist.
- Nothing else named by the dispatch was left unread.

## Other places that state what changed

- Search: I did not run the repository-wide phrase search of section 1. The change adds a frozen document and a field test in the pattern of the earlier versions, and changes no count, name, list or path that a file states. `tests/sim/carried-fields-versions.test.mjs` requires files only for versions below the current one, so it is unaffected.
- Changed outside my *Change*: none.

## Defects left uncorrected

None noticed.

## Searches not found or unclear

- The frozen task document at the handoff path: not found in the main checkout; not read in the worktree (see Unread material).

## Choices

- The frozen document keeps the fixture's inline comments (for example the note on `archetypes`), because the slice asks for `DOCUMENT` written out whole. Rejected: rewriting it through `JSON.stringify`, which would lose those comments and would rely on a formatter to restore the layout.

## Working copies

I made no working copy (no worktree, clone or script copy). The log directory `.runs/executor-1/` that I used for test output was removed by its full path.

## Problems as observed

None.
