PASS 0b374c7a8c9c314d118e2747aeba664b9afd040d

# Review of the fix: latarenka-na-uzycia

Range `136db5b10..0b374c7a8`, one commit. All six findings are fixed. No new finding, blocking or Minor.

## Findings of the findings file

1. **Fixed** (Important, reset of „Odkrycia”). The test in `tests/sim/first-tools.test.mjs` gives the whole scope with only `discoveries` true, checks that the chest keeps its lantern, meets the cook again with a new mage and finds two lanterns and `toolsLeftBy` `["cook"]`. With `toolsLeftBy: state.toolsLeftBy` in the built `reset-scope.js`, the break that passed every test before, exactly this test fails.
2. **Fixed** (Important, D-476). The binding sentence now names the first tool of a met figure (D-541) as the one way besides making. It agrees with D-541 and with `first-tools.ts`. The sentence on the one mechanism of chance is unchanged and keeps its test. *Verification* names what no test holds, that nothing else gives a piece, and has a pair of examples. *Rationale* and *Rejected* no longer say that the game has no such case. A search of `src`, `tests`, `foundations` and `guidelines` for „way of winning” and „won piece” found nothing that still says the old rule.
3. **Fixed** (Important, sentence of the welcome window). The new test in `tests/view/tutorial-archetype-window.test.mjs` reads the text of the window with the archetype in `toolsLeftBy` and without it, and in both states the sentence on where the next flint comes from. With the window taking the points unfiltered it fails; with the filter given an empty list it fails.
4. **Fixed** (Minor, traces in the decisions). The double spaces and the leading and trailing spaces are gone. `git diff --check f3b324a5b..0b374c7a8` reports nothing, and the file has as many double empty lines as on the base, 10. Apart from D-476 the fix changes only white space in the foundation.
5. **Fixed** (Minor, comments). The three comments are wrapped evenly, and their statements are kept.
6. **Fixed** (Minor, name). `flintUsed` is `lightingToolUsed` at its definition and its three calls; the old name stands nowhere.

## What the fix itself changed

Read whole. The code differs only in comments and the one name. No code was made only to pass a test, and no assertion was removed or weakened.

## Declined to judge

None.

## Checks

| Check | Command | Result |
|---|---|---|
| Build of the head, in my copy | `heavy.py -- node scripts/build.mjs` | exit 0 |
| Focused tests: `first-tools`, `flint`, `lantern-fire`, `camp-lantern`, `lantern`, `pieces`, the `furnace*` files, `hints`, `carried-versions` of `tests/sim`; `tutorial-archetype-window` of `tests/view` | `heavy.py -- node --test --test-concurrency=2 --test-reporter=dot <files>` | exit 0 |
| Break 1: the reset keeps `toolsLeftBy` | `node --test tests/sim/first-tools.test.mjs` | 1 of 8 fails, the reset test |
| Break 2: the window without the filter | `node --test tests/view/tutorial-archetype-window.test.mjs` | 1 of 11 fails, the new test |
| Break 3: the window's filter given an empty list | the same | 1 of 11 fails, the new test |
| Foundation | `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| Instruction files | `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |
| White space | `git diff --check f3b324a5b..0b374c7a8` | nothing reported |

No command took more than 15 minutes.

**Not run:**
- `npm test`: left to CI by the handoff.
- `tests/quality`, with ESLint, Prettier and the rule of size: the fix report gives them as passed (128 tests); I did not repeat them, and CI runs them.
- The mutation run: it belongs to the review of the whole change alone (D-94).

## Reaches beyond dispatch

None.

## Working copies

`.runs/review-whole/head`, a detached worktree of the head with a link to the installed packages: the link was taken off first, then the worktree was removed and pruned, and `.runs/review-whole/` with it. The breaks were made only in the built files of that copy. The reviewed worktree is clean and stands at the same commit.

**Unread material:** none.

**Searches not found or unclear:** none.
