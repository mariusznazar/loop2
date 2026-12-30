# Report of the fix of the review's findings — gwiazdy-w-nocy

**Status:** done

Commit `527905df7916de3bd46740f6041ca8f9da509a9b` on `task/gwiazdy-w-nocy`, on top of `0cbe5d399d2a48e36b78eaf08fb775564fd357b2`; not pushed.

| File | + | - |
|---|---|---|
| `foundations/decisions.md` | 1 | 1 |
| `src/browser/view/stage-boxes.ts` (new) | 56 | 0 |
| `src/browser/view/stage-stars.ts` | 1 | 1 |
| `src/browser/view/stage-weather.ts` | 2 | 57 |

## Findings

- **Minor 1 — fixed.** *Verification* of D-1300 now reads: "No invariant and no test checks that the stage puts the stars on the canvas, sharp and behind the landscape, nor that they do not change there while the scene goes on." The binding sentences are unchanged, so the entry keeps its marks `row 1` and `row 2`. No test was added: the finding asks for the wording. Shown by the foundation check.
- **Minor 2 — fixed.** `shareOf`, `boxesMesh` and the type `Box` moved, with no change of their code, from `stage-weather.ts` to the new `stage-boxes.ts`, which both the weather and the stars import, so the stars no longer depend on the weather. The comment in `boxesMesh` now says that its corners "may be set anew at every instant", which is true of a still mesh too. Shown by the diff, the typecheck and the tests of both modules.

## Checks

All exit code 0:

- `npm run build`; `npm run typecheck`; `npx eslint src/browser/view`
- `npx prettier --check src/browser/view/stage-*.ts`
- `node --test --test-concurrency=2 tests/view/scene-stage-*.test.mjs tests/view/scene-look.test.mjs`: 88 tests, 0 failed
- `npm test -- <file>` for `tests/invariants/test_browser_view_framework.py`, `tests/quality/test_function_and_file_size.py` and `tests/quality/test_quality_invariants.py`
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors

Not run: the full `npm test`, left to CI. The browser was not opened again: the moved code is the same, so nothing drawn should change, but this was not looked at. No test was added or changed, so there is no failing run.

## The rest

- **Choice:** a file of their own for the two helpers. Rejected: only correcting the comment, which leaves the stars depending on the weather. Cost if wrong: one small file more, and a conflict for another session that changes these helpers; at the time of the fix `origin/main` held no such change to `src/browser/view/`.
- **Other places that state what changed:** searched for `stage-weather` in `src`, `guidelines`, `foundations`, `tests` and `.claude`: only imports, all right. The styleguide names the files as `stage-*.ts`, which covers the new one.
- **Defects left uncorrected:** none
- **Reaches beyond the dispatch:** none
- **Working copies:** `.runs/author/` with one edit script, and the log `.runs/t.log`; both removed.
- **Unread material:** none
- **Searches not found or unclear:** none
- **Questions:** none
