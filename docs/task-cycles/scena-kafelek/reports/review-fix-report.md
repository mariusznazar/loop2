PASS fe9ec1ded4a3ac4c1af2ada6508acf1c2b02ab37

Review of the fix, range `7fd82ab5..fe9ec1de`: one commit, `tests/view/scene-prop-changes.test.mjs` +36 lines, no product code and no foundation entry.

## The findings of the findings file

1. **Important, "the campfire and the furnace appear and go at once" of D-1012 held by no test: fixed.** The new test "the campfire and the furnace come and go at once, while a prop beside them is on its way" reads a bare tile, then one with both and a stick, then the bare one again, once with both burning and once with both cold. It asserts both whole at the reading that brings them and while the stick is at 0.25, and both gone at the reading that takes them and while the stick is at 0.75. Its line `decision:` quotes the sentence of D-1012 in full.
   - Evidence: I broke the part in five ways in a built copy, and each time the new test alone failed, the other 16 of the file passing: my earlier alteration (both fade in), and then the campfire fading in, the campfire fading out, the furnace fading in and the furnace fading out, each on its own. On the unaltered build all 17 pass.
   - *Verification* of D-1012 needs no change: the part it names as unchecked is still the only one.

## New findings in the fix diff

Critical: none. Important: none. Minor: none.

The expected values are written out in the test and not computed by the code under test. No product code changed, so none was made to pass the test. The fix alters nothing that another place states.

**Declined to judge:** none.

## Checks

Run in the copy at fe9ec1de.

| Command | Exit | Result |
|---|---|---|
| `npm ci` | 0 | |
| `node scripts/build.mjs` | 0 | |
| `node --test --test-concurrency=2 tests/view/scene-prop-changes.test.mjs` | 0 | 17 passed |
| the same after `node mutate-fire.mjs dist/browser/view` | failed as wanted | 16 passed, the new test failed |
| the same after `node mutate-fire-one.mjs dist/browser/view <fire or furnace> <in or out>`, four runs | failed as wanted | 16 passed, the new test failed, each time |
| the same with the built files put back | 0 | |
| `node --test --test-concurrency=2 "tests/view/scene*.test.mjs" "tests/view/run-screen*.test.mjs"` | 0 | 903 passed |
| ESLint and Prettier `--check` on the changed file | 0 | |
| `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `git diff 7fd82ab5 fe9ec1de --check` | 0 | |

For the five altered runs the failure is read from the count of failed tests; my command did not record their exit codes.

Not run: `npm test`, which is left to CI, whose result I did not look at; the other tests of `tests/quality` and the tests outside those named; the game in a browser, since the fix changes no product code.

Checks longer than 15 minutes: none.

## Reaches beyond the dispatch

- `npm ci` read the npm registry, and making the copy's `.the-way` ran `git submodule update --init`.
- `mutate-fire-one.mjs`, the probe of this review, is kept beside this report.

## Working copies

`.runs/review-fix/head`, a worktree of fe9ec1de with its own dependencies: removed, with `git worktree prune`, and the folder `.runs/review-fix` with its logs.

**Unread material:** none.

**Searches not found or unclear:** none.
