Status: done

# Report — fix of the red CI run, task `przedmioty-jako-egzemplarze`

## Commit

- `7f13c61a` (on top of `c7cf42ad`), `style: :art: format the three view test files as the Prettier check of the quality test runs it`.
- Files: `tests/view/gear-lines.test.mjs`, `tests/view/hand-piece-words.test.mjs`, `tests/view/world-area.test.mjs` (42 insertions, 21 deletions in total). Layout only: lines wrapped or joined, trailing commas; no token, string, or logic changed (read the whole diff).

## How

The test `test_prettier_source_format` in `tests/quality/test_quality_invariants.py` runs `node node_modules/prettier/bin/prettier.cjs` with `PRETTIER_FLAGS = --check --no-config --no-editorconfig --ignore-path .gitignore` over `PRETTIER_PATTERNS`. I ran the same flags with `--write` instead of `--check`, from the root, on the three files only.

## Checks (command, exit code)

- Before: `node node_modules/prettier/bin/prettier.cjs --check --no-config --no-editorconfig --ignore-path .gitignore <the three files>` exit 1 (the three warned, as in the CI log).
- `... --write ...` on the three files: exit 0.
- `... --check ...` on the three files: exit 0.
- `npm test -- tests/quality/test_quality_invariants.py`: exit 0 (8 tests OK; run twice, before and after the commit).
- `npm test -- tests/view/gear-lines.test.mjs`: exit 0 (12 pass).
- `npm test -- tests/view/hand-piece-words.test.mjs`: exit 0 (6 pass).
- `npm test -- tests/view/world-area.test.mjs`: exit 0 (20 pass).
- `npm test -- tests/quality/test_source_tool_scope.py`: exit 0 (4 tests OK).
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0 (2 tests OK).
- Not run: `npm test` with no file (the orchestrator's), the CI itself.

## Own-work check

Requirement: the three files pass the formatter exactly as the product's test runs it, and nothing else changes. Check: the product's own formatter test (`test_prettier_source_format`) passes, and the diff shows layout only. Showed: pass, layout only.

## Findings

The one finding (the format of the three files) is fixed, shown by the `--check` and the quality test above. No finding contested.

## Reach beyond the handoff

None. I read `fix.md`, `SKILL.md` of the change method, `guidelines/coding.md` whole, and the head of `tests/quality/test_quality_invariants.py` plus the lines around the test.

## Working copies

None made except logs in `.runs/fix-ci/` (ignored; `quality.log`, `run.log`), which stay as plain files, not worktrees.

## Unread material

none

## Searches not found or unclear

none

## Note

My first `git commit` attempt was refused by a harness hook (it only asked me to read a rules file); I repeated it and it succeeded. No other effect.
