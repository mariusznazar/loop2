# Return step: krotsze-testy-zapisu

**Status:** done. **Commit:** effda7469 (`foundations/decisions.md`, `guidelines/testing.md`).

## What no longer matched, corrected

- **D-549, *Verification*:** it asked an agent to compare a change with "the parts no invariant and no test holds" and named none. It now names them: that an element taken out leaves nothing of itself in the data, and that its former name stands in no other place of the code. The pair of examples is unchanged and is about those two. Entry of row 2; naming the unchecked part changes no meaning.
- **`guidelines/testing.md`, the paragraph on the run of one file:** it told the reader to run single files on their own computer, more than D-77 says. It now says that nobody requires a full run there. One overlong line of the paragraph on versions is wrapped.

## Where each settlement went

| Row | Place |
|---|---|
| 1 | D-77, its sentence, examples and *Rejected*; `README.md`, `guidelines/testing.md` |
| 2 | D-549, a sentence of its own |
| 3 | code: `scripts/open-in-browser.mjs`, used by `kitchen-sink.mjs` and `drawings.mjs` |
| 4 | `guidelines/testing.md` (versions of the saved game); `guidelines/coding-saved-game.md`, the list |
| 5 | `guidelines/coding-node-script.md`, the section on the guard |

## Entries compared with the code

D-77, D-549, D-27, D-479 (no change against the base), D-206, D-213, D-405, D-406, D-413, D-537, D-600, D-690, D-950, D-951; the invariants gate-parts, saved-game-reader, former-identifiers, node-script-rules; the parts simulation and build-tools of the map. They match, D-549 aside. The clause `tests:` of D-405, D-406, D-413, D-690, D-950 and D-951 stays: the change touches neither them nor their tests.

Own search: carried-save, carried-fields, carried-sweep, carried-reading, openInBrowser, xdg-open, cmd /c, wearOf, heldKey, NODE_SHARES, "full gate", "whole gate", symlink, junction. No further place states the old thing. `AGENTS.md` stays as it is by the human's choice; its the-way block is a task of its own.

## Not written, and why

- Environment fact: `cmd /c start` tells of a page that did not open by its exit code. The code rests on it, but no decision and no invariant does, and the template of environment facts withdraws a fact with no dependant. It stands in the comment of `scripts/open-in-browser.mjs`.
- Glossary term: none; the change uses no new word of the product.
- Invariant: none; no rule of the task lacks a holder that needs one.

## Parts and their checks

| Part | Held by |
|---|---|
| D-77: only the full gate suffices before a merge | unchecked, named in *Verification* |
| D-77: its run on GitHub Actions is that gate | `tests/quality/test_ci_workflow.py` (quotes D-413) for the run, invariant gate-parts for the parts being the whole gate |
| D-77: no full run on one's own computer is required | unchecked: a permission, covered by the words of *Verification* on the full gate before a merge and by its first example |
| D-549: of two keys of the wear, the one under today's identifier, else the first | `tests/sim/carried-team.test.mjs`, with the line `decision: D-549` |

## Checks

`foundation_check.py` 0 errors; `check_instructions.py` 0 errors; `npm test -- tests/quality/test_guideline_tables.py` passes. No code changed in this step, so no other test ran again.

## For the merge

`main` has moved on: PR 300 is merged since the base. I merged nothing, by the handoff's rule. Overlap to look at: `guidelines/coding-saved-game.md` and `foundations/decisions.md`.
`git merge-tree` of the head with `origin/main` shows no conflict. PR 300 adds the Node test file `tests/sim/saved-game-moves.test.mjs`, which moves every file after it to the next share, so the parts may end less evenly than weighed; it can only be seen in the run on GitHub.
