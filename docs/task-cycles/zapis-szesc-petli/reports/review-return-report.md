PASS b51c6836970bd8aff4d9bcfd294bd091219b6599

Reviewed: the return step, `97fea38db..b51c68369` (one commit, two files: `foundations/decisions.md`, `tests/http.test.mjs`).

## Findings

Critical: none.

Important: none.

Minor: none.

**Findings taken over:** none

## What was verified

- D-209, *Verification*. The template of decisions has the description `tests:` go once a change alters what a test of the entry checks; the request altered the case of the stored text in `tests/http.test.mjs`, so the removal is due. Each part the removed description named was looked for in the tests with a line `decision: D-209`, opened:
  - revisions from 1, the basis, refusals that change nothing: `tests/http.test.mjs`, `tests/transport.test.mjs` opened; `tests/account-storage.test.mjs` by its lines `decision:` only.
  - the game dropped, the server's save loaded paused, the sentence on the header line until the first successful save, playing on from the loaded revision: `tests/view/page-saved-game.test.mjs`.
  - the own save found after a lost answer, the current state sent at once on its revision without the mark, no sentence, the map run going on: `tests/view/game-saver.test.mjs`, `tests/view/own-save-page.test.mjs`.
  - every save of unknown outcome remembered (40 of them), another browser's save still winning: `tests/view/game-saver.test.mjs`.
  - the whole document known by its save time through the server and the database: `tests/view/own-save-server.test.mjs`.
  No part lost its check or its mention. The two parts named as unchecked are truly so: the cases read only the text of the sentence on the header line, not its role, and no case has another browser's save of the same millisecond. The pair of examples is unchanged and concerns the role. The code agrees: `src/browser/view/header-rows.tsx` (`ReactFormWarning`), `src/browser/view/game-saver.ts` (comparison by `saveTimeMs`, mark cleared).
- D-1700, line `decision:` in `tests/http.test.mjs`. The quotation stands at the start of the binding sentence. The case holds that part: exactly 65 536 bytes stored as text, 65 537 and 66 596 stored as `"gzip:..."` and read back equal. `src/server/saved-game-text.ts` does the same. The rest of the sentence is held by the case of six loops (string in a database of schema version 6); the limit of the column is held by the `CHECK` cases of `tests/account-storage.test.mjs`. *Verification* `none` therefore fits.
- Repeated search for other entries the request touches whose *Verification* still describes tests: each changed hunk of the whole request's tests mapped to the lines `decision:` of its case and compared with the entries that keep `tests:`. The hits (D-75, D-101, D-109, D-110, D-112, D-117, D-211, D-252, D-253, D-399) come from a neighbouring case, a fixture or a changed quotation of D-104 in the same case; what those cases check of these entries did not change. D-209 was the only one due.
- Settlements 1-5: places as the report gives; no binding sentence is altered in this range, no invariant test is changed, no reserved choice, no private path.

## Declined to judge

none

## Checks

- `npm test -- tests/http.test.mjs`: exit 0, 105 pass, 0 fail (69 s).
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `npx prettier --check tests/http.test.mjs`: exit 0.
- `git show --check b51c68369`: no whitespace error.
- Not run: the whole set (the handoff leaves it to CI), the view tests of D-209 (read, not run; the range changes none of them nor the code they test).

Checks longer than 15 minutes: none.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/template.md`, section "Verification", and `.the-way/task-cycle/skill/return_step.md`: the rule for the removed description.
- D-208 whole; the *Verification* of D-101, D-110, D-112, D-117: to judge the search above.
- The diff of the request's tests from `7978253b1`; `src/server/saved-game-text.ts`, parts of `src/browser/view/game-saver.ts` and `header-rows.tsx`.

## Working copies

`.runs/review-return/` held one helper script; the directory is removed.

**Unread material:** none

**Searches not found or unclear:** none
