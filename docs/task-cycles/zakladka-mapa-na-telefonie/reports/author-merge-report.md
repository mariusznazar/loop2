# Report of the checks on the merged tree — zakladka-mapa-na-telefonie

## Status

done

## Commits

none. Checked head: `707d02dc6` (merge of `origin/main` `47a900b30` into the branch). No check failed, so nothing was changed.

## Checks

- `node scripts/build.mjs` (shared queue): exit 0. `package.json`, `package-lock.json` and `requirements-quality.txt` are unchanged by the merge.
- `node --test --test-concurrency=2` (shared queue) on 45 files: the focused files of the change and every test file of `tests/sim/` and `tests/view/` that the merge added or changed: exit 0, 981/981, 0 skipped.
- `npx prettier --check` and `npx eslint` on the files of the change (`git diff 47a900b30 HEAD`): exit 0 each.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 error, 0 warn.
- `python -B scripts/test.py` (shared queue) on `tests/quality/test_function_and_file_size.py` and `tests/quality/test_styleguide_length.py`: exit 0 each.
- Not run: the whole gate and the browser tests, left to CI. The walk and the screenshots were not repeated; they show the screen before the merge.

## Working copies

none made. The outputs of these runs under `.runs/checks/` were removed.

## Searches not found or unclear

none

## Unread material

none
