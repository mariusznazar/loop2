# Executor 30b: the ore icon's credit moves into the data

Status: done.

## Commits (branch `task/wydobycie-rzemieslnika`)

- `b827df34` revert of `4cb33d57`; the icon file is `assets/icons/ore.svg` again.
- `9c53aad3` refactor: move the ore icon's credit into the game's data so the view's credits name no resource.

## Change

- New `src/browser/sim/data/icon-credits.ts`: `CONTENT_ICON_CREDITS` (the `ore` entry) and `CHANGES`, moved from `credits.ts` so the sentence has one source.
- `src/browser/view/credits.ts`: imports both and spreads `CONTENT_ICON_CREDITS` into `ICON_CREDITS`; `ICON_CREDITS.ore` is unchanged. `IconCredit` stays in the view; the typed `ICON_CREDITS` checks the spread entry.
- `guidelines/coding-content-data.md`: a row for the new file.
- The invariant tests and `rules.test.mjs` are unchanged.

## Checks

- `npm run build`: pass.
- `content-identifiers` 6/6, `rules` 6/6, `former-names` 17/17, `data` 81/81, `icons` 56/56, `icon-credits` 3/3.
- `foundation_check.py`: 0 errors, also after the commit.
- `tests/quality`: `test_guideline_tables.py` (also after the commit), `test_function_and_file_size.py`, `test_styleguide_length.py`: pass.
- prettier and eslint on the two changed TypeScript files: pass.

Not run: the whole `npm test`.
