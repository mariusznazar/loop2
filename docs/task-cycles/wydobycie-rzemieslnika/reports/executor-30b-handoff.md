# Handoff: the ore icon's credit moves into the data

Work from the root of the worktree `the worktree's root` (branch `task/wydobycie-rzemieslnika`). Edit only files under it; never the main checkout.

**Situation.** The invariant `content-identifiers` (no TypeScript under `src/browser/` outside `src/browser/sim/data/` names a resource or item) fails on `src/browser/view/credits.ts`: the credit of the ore icon holds `ore` in its key and in its page URL `…/faithtoken/ore.html`. Commit `4cb33d57` renamed the icon file to `ore-lump.svg` to avoid it; that did not help, since the URL names `ore` too.

**Do.**
1. Undo `4cb33d57` with `git revert --no-edit` (or restore its files and commit), so the file is `ore.svg` again.
2. Move the credit of the ore icon (author, page, how the file differs) out of `credits.ts` into a data file under `src/browser/sim/data/`, and let `ICON_CREDITS` take it from there, so that `ICON_CREDITS.ore` stays what it was and `credits.ts` names no resource. Choose the smallest form that follows the guidelines (`guidelines/coding.md`, `guidelines/coding-content-data.md`, `guidelines/coding-browser-module.md`); the comment of `iconTitle` in `data/resources.ts` (about line 27) says why content stands in the data. A new data file goes into the table of `coding-content-data.md` if the guideline's test asks for it, and the part map's rules hold.
3. Keep both invariant tests and `rules.test.mjs` as they are.

**Checks:** `npm run build`; `npm test -- tests/sim/content-identifiers.test.mjs`, `tests/sim/rules.test.mjs`, `tests/sim/former-names.test.mjs`, `tests/sim/data.test.mjs`, `tests/view/icons.test.mjs`, `tests/view/icon-credits.test.mjs` (one file a run); `python -B .the-way/elements/common/foundation_check.py`; `tests/quality` tests of guideline tables and file size through the queue; prettier and eslint on the changed files. Check free memory first (at least 5 GB); heavy runs go through `python .runs/heavy/heavy.py -- <command>`. Wait for your runs before you return.

Commit by explicit paths, message in English. Report to `reports/executor-30b-report.md`. Return status, commits and the check results.
