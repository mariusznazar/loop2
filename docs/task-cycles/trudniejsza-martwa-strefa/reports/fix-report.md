# Fix report: findings of the review of the whole change

**Status:** done with concerns

Concern: finding 1 is mended for the case it opens with, not for every name. At 1280 x 720, paused, a nine-letter name („Magdalena”) still breaks the header on Martwa strefa II and III.

## Findings

1. **Header wraps on pause.** Fixed in the header's styles for all maps: in `src/browser/run-screen.css` the gap between the parts of `.run-header` in a line is now `--space-xs` (was `--space-s`); the gap between lines stays `--space-s`. The phone layout already had these two values, so it is unchanged. The styleguide's rule „A fault of one screen is fixed in its component” gives a cramped run header mended by another step of the spacing scale as its good example, and D-311 accepts that a long header may break. No token value changed.
   - Before (width the header needs on one line, of 1248 px): Martwa strefa III with „Agent” 1253, II 1248; `fix-header-widths-before.json`.
   - After (`fix-header-heights.json`, the reviewer's probe): every map with two or more requirements keeps a 40 px header, paused and running, with and without 15 px for a scrollbar, for „Ala” and „Agent”, and for „Magdalena” everywhere except Martwa strefa II and III paused (88 px). Zbocze — rumowisko and Las — wilczy trop II, which broke on `main` with „Magdalena”, now do not.
   - What would remove the remainder is a design choice the task, the decisions and the styleguide do not settle, so I took none: (a) let the words over the bars break into two lines in the computer layout, which reverses commit `46a81f11`, made on purpose to keep them on one line; (b) reserve the width of „(pauza)” in the clock, so a long name breaks running and paused alike and nothing jumps; (c) accept it, as D-311 does. I recommend (c): the name is typed by the player and has no bound.
2. **`ready` of `saved-game-suppression.test.mjs`.** Its comment now says that for `BANDAGING` alone the mage also holds what `armed` puts on.
3. **Comment of `map-lines.test.mjs`.** Wrapped again.

## Files and commits

- `fadb5457` style: `src/browser/run-screen.css` (+5 -2)
- `4c4f8094` test: `tests/sim/saved-game-suppression.test.mjs` (+4 -1), `tests/view/map-lines.test.mjs` (+3 -2)

Not pushed.

## Checks

- `npm run build`: exit 0.
- `npx prettier --check` on the three files and `npx eslint` on the two tests: exit 0.
- `node --test --test-concurrency=6 "tests/view/*.test.mjs" tests/sim/saved-game-suppression.test.mjs` (through `heavy.py`): 4194 pass, 0 fail.
- `node --test tests/browser/screen-layout.test.mjs`: 28 pass, 0 fail.
- `npm test -- tests/quality/test_quality_invariants.py` and `test_function_and_file_size.py`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- Probes (temporary files in `tests/browser/`, removed): the widths before (first two runs exit 1, a fault of my probe file; third run passed) and the reviewer's probe after (passed).
- No test was written first: a browser layout rule that jsdom does not apply (styleguide „Two layouts and one threshold between them”), and the review found no need for a lasting browser scenario.

**Not run:** the whole `npm test`; the other browser tests; the measurement (no game code or reference program changed). No check ran longer than 15 minutes.

## Own-work check

The requirement most likely unmet: the header stays on one line when paused. Checked in the browser with the probe above and on screen (III, „Agent”, paused, 1280 x 720: 40 px, „Zakończ” on the first line). Passed, with the remainder named above.

## Walk of the running product

Windows 11, headless Chrome through `playwright-cli`, `npm run local`, made-up account at example.test, composed saved state.

| Case | Verdict |
| --- | --- |
| Header of III, paused, computer 1280 x 720, „Agent” | pass, one line |
| Header of III, paused, phone 360 x 740 | pass, three lines as before; `phone-measure.js` reports nothing |
| Every map with two or more requirements, 1280 x 720, paused and running, three names (probe) | pass except II and III paused with „Magdalena” |

Not checked: the header after the end of a map run (with „Koniec przejścia” and the warnings, a longer header that D-311 lets break); windows wider than 1280.

New screenshots (commit 3c24447d of the screenshots repository); `map-phone.png` of the earlier report stays valid:

- https://github.com/mariusznazar/screenshots/blob/3c24447d64ba294628d8ab664a24e739b2627fce/loop2/trudniejsza-martwa-strefa/run-desktop.png?raw=true
- https://github.com/mariusznazar/screenshots/blob/3c24447d64ba294628d8ab664a24e739b2627fce/loop2/trudniejsza-martwa-strefa/run-phone.png?raw=true

This replaces concern 2 of `author-report.md`.

## Reaches beyond the dispatch

None beyond a push to the screenshots repository.

## Working copies

`.runs/author/` (scripts, outputs), `.runs/screenshots` (clone), `.playwright-cli/` and the temporary `tests/browser/zz-probe.test.mjs` are removed. Kept beside this report: `fix-header-widths-before.json`, `fix-header-heights.json`.

## Other places that state what changed

Searched for `run-header` in the styleguide and the tests and read D-311: none states the gap's value. The comment over `.run-header` in `run-screen.css` changed with it.

## Defects left uncorrected

none

## Unread material

none

## Searches not found or unclear

none

## Choices

- The narrower step between the header's parts only; rejected: also between the requirements (the mock-up's `--space-s`, not needed for the finding's opening case) and `--space-2xs` (buttons nearly touching, and still not enough for every name). Cost if wrong: the header's buttons stand 4 px apart on the computer, as on the phone.
