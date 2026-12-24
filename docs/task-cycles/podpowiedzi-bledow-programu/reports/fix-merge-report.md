# Fix report: finding 1 of the review of the merge (0f3a5934)

## Finding 1: fixed

`tests/view/gone-part-lines.test.mjs` threw in 4 of its 13 tests because its fixture `partsWith` gave the
rows only the fields the test had before the task. `RuleRow` reads `parts.faults[...]` and
`parts.apart.includes(...)`, and the list now always gives these fields.

Change (test fixture only, no product code):

- `partsWith` in `tests/view/gone-part-lines.test.mjs` now also gives `program` (default `{ groups: [] }`,
  an option of the call), `name`, `faults: {}`, `openFault: null`, `apart: []`, and no-op handlers
  `toggleFault`, `showBoth`, `openGroupFault`. The doc comment says these are the empty values the list
  gives where no rule has a fault.
- The assertions are unchanged. No expectation, check or test was weakened, removed or skipped.

The new fields are empty values for rules that have no fault. The four tests draw no explanation, so
`program` is read only by `faultWords`, which these rows never reach.

## Checks

- `npm run build` (through `heavy.py`): exit 0.
- `node --test tests/view/gone-part-lines.test.mjs`: 13 of 13 pass, exit 0.
- `npx eslint tests/view/gone-part-lines.test.mjs`: exit 0.
- `npx prettier --check tests/view/gone-part-lines.test.mjs`: exit 0.

Not run: the full `npm test` (the cycle's limits keep it to CI on the request), and the browser.

## Commit

`5fc474a418a1e8a0a9bbd2b7459b1083a96667c7` on `task/podpowiedzi-bledow-programu`:
`test: :white_check_mark: give the fixture of the gone-part lines the fields the list gives`
(committed by path, only `tests/view/gone-part-lines.test.mjs`; 14 insertions, 2 deletions). The worktree is clean after it.

## Working copies

No working copy was made. The `.runs/fix-merge/` directory named in the handoff was not created, because the
fix needed none. Nothing to remove. `.runs/measure/` was not touched.
