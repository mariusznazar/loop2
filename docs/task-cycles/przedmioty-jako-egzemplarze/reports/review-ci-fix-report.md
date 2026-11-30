PASS 7f13c61ab9566066d18772bf3644bccadb142179

# Review of the fix of the red CI run — task `przedmioty-jako-egzemplarze`

The fix changes only the layout of the three test files, they now pass the formatter check as the product runs it, and they still pass one by one.

- **Range:** `c7cf42ad..7f13c61a`, one commit, `7f13c61a` „style: :art: format the three view test files as the Prettier check of the quality test runs it”. It touches 3 files (+42 −21): `tests/view/gear-lines.test.mjs`, `tests/view/hand-piece-words.test.mjs`, `tests/view/world-area.test.mjs`.
- **Head check:** `git rev-parse HEAD` gave `7f13c61ab9566066d18772bf3644bccadb142179`, and the reviewed worktree is clean.
- **What bounds the review:** the findings file `reports/fix-ci-findings.md`, as `.the-way/task-cycle/review/fix.md` gives. It holds one finding: `test_prettier_source_format` in `tests/quality/test_quality_invariants.py` failed on CI for the three files.
- **New findings in the fix diff:** 0 Critical, 0 Important, 0 Minor.

## The finding

**The format of the three view test files — fixed.**

- I ran Prettier on the head with the flags the quality test uses (`--check --no-config --no-editorconfig --ignore-path .gitignore`) on the three files. It printed „All matched files use Prettier code style!” and exit 0.
- I ran the product's own command for the formatter's test on the head, `npm test -- tests/quality/test_quality_invariants.py`: 8 tests OK, none skipped, exit 0.

## Layout only: no token changed but trailing commas

- I removed all whitespace from both sides of each file and compared them.
  - `tests/view/gear-lines.test.mjs` and `tests/view/world-area.test.mjs` differ only by commas added. In `gear-lines.test.mjs` a comma moves past a closing brace.
  - `tests/view/hand-piece-words.test.mjs` differs only by 7 commas added and 2 taken away.
  - In all three, what is left are trailing commas Prettier adds or removes when it wraps or joins a call.
- To show that these commas change nothing, I parsed both sides of each file with `espree` (`ecmaVersion: "latest"`, `sourceType: "module"`). I compared the syntax trees with positions and raw source text left out, and compared the comments' text with spacing normalised.
  - All three files: trees equal, comments equal (exit 0 each).
  - A trailing comma leaves no trace in the tree, so equal trees mean no identifier, string, number, operator or comment text changed.
- The fixer's report says the same („Layout only: lines wrapped or joined, trailing commas”), and the check above confirms it.

## Inspection of the fix diff

The fix adds no code and changes no assertion; the trees are equal, so nothing in it can make a test pass without meeting its requirement. Nothing outside the three files changed.

## Checks (command, exit code)

- `git rev-parse HEAD` — `7f13c61a…`, as given.
- `git log --oneline c7cf42ad..7f13c61a` and `git diff --stat c7cf42ad..7f13c61a` — one commit, three files.
- Comparison without whitespace: `git show <rev>:<file> | tr -d ' \t\r\n'` for both revisions, compared character by character with `git diff --no-index --word-diff=porcelain --word-diff-regex=.`. Only commas, and one brace moving past a comma, differ, as above.
- Comparison of syntax trees: a one-off script `ast-compare.mjs`, `node ast-compare.mjs <before> <after>` with `espree`, once per file — exit 0 three times („trees equal comments equal”).
- In a worktree of the head, `.runs/review-ci/head`, with `.the-way` a worktree of the submodule at `45802dc2`, and `npm ci` exit 0:
  - `npm test -- tests/quality/test_quality_invariants.py` — exit 0, 8 tests OK.
  - `npm test -- tests/view/gear-lines.test.mjs` — exit 0, 12 pass, 0 fail.
  - `npm test -- tests/view/hand-piece-words.test.mjs` — exit 0, 6 pass, 0 fail.
  - `npm test -- tests/view/world-area.test.mjs` — exit 0, 20 pass, 0 fail.
  - `node node_modules/prettier/bin/prettier.cjs --check --no-config --no-editorconfig --ignore-path .gitignore` on the three files — exit 0.
- Not run: the full gate (the orchestrator's), and CI itself.

## Working copies

- I made a worktree of `7f13c61a`, with its `.the-way` a worktree of the submodule, at `.runs/review-ci/head`. I removed both with `git worktree remove --force` and `git worktree prune`; `git worktree list` no longer shows them.
- I also made the copies of the two sides of each file and the comparison script `ast-compare.mjs` in the same directory. They are deleted, and they show no finding, so nothing is kept in `reports/`.
- Remainder: the logs `ci-*.txt` and `c-*.txt` in `.runs/review-ci/`, which git ignores.

## Unread material

- `.the-way/task-cycle/review/fix.md` and `reports/fix-ci-findings.md` were read whole earlier in this session.
- `reports/fix-ci-report.md`: read whole.
- `reports/fix-ci-handoff.md`: not read. The findings file and the coordinator's message gave what the fixer was told — make the three files pass the formatter and change nothing else — and the fix diff is judged against that.

## Searches not found or unclear

none
