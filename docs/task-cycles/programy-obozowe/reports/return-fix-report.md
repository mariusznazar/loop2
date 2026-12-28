# Fix report: the finding of the review of the return step (`programy-obozowe`)

**Status:** `done`. Fix range `77a273e2..818de4c0`, one commit, not pushed. Tests only; no product code and no foundation entry changed.

- `tests/sim/reset-scope.test.mjs` +20/-9
- `tests/view/start-anew-window.test.mjs` +7/-0

## Finding

1. **D-546, two parts held by nothing: fixed** by tests, the stronger of the two ways the finding gives.
   - „it is assigned to no character”, at a reset: `tests/sim/reset-scope.test.mjs`, „the unsaved changes of a closed run's copy are kept…”, asserts both assignments after the reset. After „Mapy” both characters keep program 1; after „Postacie” there are none. The test got the line `decision:` of that sentence.
   - „Postacie” keeps the copy too: the same test runs for „Mapy” alone and for „Postacie” alone.
   - The window: the finding notes that the test with the line about the window ticks no „Postacie”. `tests/view/start-anew-window.test.mjs`, „the lines for the copy and the chest follow…”, now asserts that with „Postacie” and without „Programy” the window promises to keep the changes, and carries the line too.

   *Verification* of D-546 stays as it is: its one unchecked part, a run that ended in a death, is still held by no test (the reviewer's probe D). My table in `return-report.md` gave the first part as held by `carried-versions` alone; that was true only of the carrying.

## Checks

Each probe broke one line in the built files under `dist/`, ran `node --test --test-reporter=tap tests/sim/reset-scope.test.mjs tests/view/start-anew-window.test.mjs`, and put the line back.

| Check | Exit | Result |
|---|---|---|
| the two test files, unbroken | 0 | 20 pass, 0 fail; 0 again after the probes |
| probe A of the reviewer: a reset of „Postacie” drops the copy | 1 | the test of the kept copy fails |
| probe B: a reset assigns the kept program as map program | 1 | the same test fails |
| probe B for the camp program | 1 | the same test fails |
| the window says nothing of the copy at „Postacie” alone | 1 | the test of the window's lines fails |
| `npm run build` | 0 | |
| `npx eslint`, `npx prettier --check` on the two files | 0 | clean |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | |

Not run: the full gate (forbidden by the handoff) and the other suites, which the two test files do not touch.

**Own-work check:** most likely unmet was that the new assertions catch the reviewer's own breaks; the probes A and B above are that check.

**Reaches beyond the dispatch:** none. **Other places that state what changed:** none; the change alters nothing a file states. **Defects left uncorrected:** none. **Unread material:** none; of the reviewer's log I read the result lines. **Searches not found or unclear:** none.

**Working copies:** `.runs/author/` (two scripts), removed.
