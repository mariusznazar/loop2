# Report of the fix — scena-kafelek

**Status:** done

**Commit:** fe9ec1de `test: :white_check_mark: hold that the campfire and the furnace come and go at once`, on 7fd82ab5. Not pushed.

**Files:** tests/view/scene-prop-changes.test.mjs, +36 / -0. No product code and no foundation entry changed.

## Findings

1. **Important, the campfire and the furnace of D-1012 held by no test — fixed.** A new test, "the campfire and the furnace come and go at once, while a prop beside them is on its way", reads a tile without the two, then one with both, then the bare one again, burning and cold. At the reading that brings them both stand whole, also while the sticks beside them are at 0.25; at the reading that takes them both are gone, while the sticks are at 0.75. Its line `decision:` quotes the whole first sentence of D-1012. *Verification* of D-1012 needs no change: this part is now checked, and the part it names is still the unchecked one.

## Checks

| Command | Exit |
|---|---|
| `node scripts/build.mjs` | 0 |
| `node --test --test-concurrency=2 tests/view/scene-prop-changes.test.mjs` on the build altered by the reviewer's `mutate-fire.mjs` | 1 — the new test, the furnace and the campfire at opacity 0 |
| the same, on a build where the campfire stays drawn after the reading that takes it | 1 — the new test alone |
| the same, on a build where the furnace does so | 1 — the new test alone |
| the same, on the unaltered build | 0 — 17 of 17 |
| `heavy.py -- node --test --test-concurrency=2 "tests/view/scene*.test.mjs" "tests/view/run-screen*.test.mjs"` | 0 — 903 of 903 |
| `npx eslint`, `npx prettier --check` on the file | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 |

The three alterations were made in the ignored `dist/`, and the two altered files put back from a copy. Free memory: 14.4 GB read before the build and the single-file runs, not again between those runs; 15.1 GB before the batch.

**Not run:** the full gate (CI runs it); `tests/quality`, the invariants and the other tests, since only one test file changed. The walk is not repeated, as the method gives for a fix.

**Other places that state what changed:** none; the fix alters nothing a file states.

**Defects left uncorrected:** none.

**Reaches beyond the dispatch:** `tests/view/scene-furnace.test.mjs`, read for the form of a furnace in the state.

**Working copies:** `.runs/author/` in the task's worktree (logs, a copy of `dist/browser/view`), removed.

**Unread material:** none.

**Searches not found or unclear:** none.

**Choices:** one test for both and for both directions, rather than a sentence in *Verification* that the part is unchecked; that way would have left the reviewer's alteration passing.
