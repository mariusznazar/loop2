# Findings of the review of the whole change (the reviewer's words)

## Blocking

**I1 (blocking, within the task; slice 4, commit `1f642366f`). The new browser test breaks the blocking ESLint rule, so the required test run is red.**

- Place: `tests/browser/screen-layout.test.mjs:352`, `const width = await page.evaluate(() => innerWidth);`.
- What is wrong: ESLint reports `352:45 error 'innerWidth' is not defined no-undef`. The configuration gives these files no browser globals; the neighbouring tests read them from `globalThis` (`tests/browser/credits-window.test.mjs:27`, `tests/browser/local-game.mjs:246`, `:269`, `:282`).
- Why it matters: it breaks the invariant `eslint-source-rules` (D-29, `guidelines/coding.md`, "Linter"), and the change cannot be merged while the run fails.
- Evidence: `npx eslint tests/browser/screen-layout.test.mjs` on the head, exit 1, that one error. The same error fails `test_eslint_source_rules` in part (2) of GitHub run 52705506512, whose conclusion is `failure`. The slice 4 report lists Prettier only and says `tests/quality` was not run; ESLint was not run.
- Way out: read the width as `globalThis.innerWidth`, with no silencing comment.

## Minor, within the task

**M2 (within the task; slice 5). A doc comment runs far past the width of its paragraph.** `src/browser/view/rule-editing.tsx:341`, "is the copy, which names the count of an order, of extraction or the time of those fed too where the map asks for one (D-302), the". Reading only; Prettier does not wrap comments.
