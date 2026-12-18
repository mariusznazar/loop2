done with concerns

# Slice 4 report — the cases of the new looks of existing kinds, written first

## Status, commits, files

- Status: `done with concerns` (concerns in "Questions and concerns").
- Commit: `ade4a5ff` on `task/ekran-wyprawy` (base `95f850ad`), message `test: :white_check_mark: the card of a cell of the body row, the filter pill, the description of a tab and the phone height of a tab, failing until Slice 7; the bar of a cell three times --bar-width`. Not pushed. Tree clean afterwards.
- Files changed: `tests/view/shared-controls.test.mjs`, +125 / −4. No product code, no CSS, no guideline or foundation file changed.
- `.the-way` is at `389d57f1`, as the handoff states.

## What the commit does

Four new cases and one changed case, all in `tests/view/shared-controls.test.mjs`:

1. Changed: the test "the stylesheets draw the bar of a cell on a track in highlight three times --bar-width thick, …" (was "twice"; the case at the former line 854). The expected height is now `calc(var(--bar-width) * 3)`. The comment above it names the cause: Settlements to record, row 14 (styleguide, written by Slice 27), with the rule "Changing an existing test". Its `decision:` line (D-40, track in `highlight`) is unchanged.
2. New, after the thickness case: "the button of a cell of the body row is a card: …". It checks, through the real stylesheet: the frame (`BASE_FRAME`, i.e. `control-border`), no background (`transparent`), corners `--radius-control`, padding block `--space-s` and inline `--body-card-padding-inline`, gap `--body-card-gap`, number in `text-strong` at `--font-size-body`, name in `text-label`, and the bar's track radius `calc(var(--bar-width) * 1.5)`. Its `decision:` line: D-44 ("Its frame stands in `control-border`…").
3. New, after the tab-counter case: "a picked filter pill has its frame and its text in selected, and each other its frame in control-border and its text in text". Its `decision:` line: D-343 (foundation row 9).
4. New, after the tab-description case: "a tab's description stands in text-secondary, on the chosen tab and on the others". Its `decision:` line: D-276 (the sentence "and a description in `text-secondary`", already in D-276; not one of the three rows).
5. New: "a tab of the dense bar keeps one height in the phone layout, with a counter under its name and without". It draws `ReactTabBar` with `dense: true` (one tab with a counter, one without) and checks the phone-layout `height` declared for both: not null, not `auto`, equal. No `decision:` line (see concerns).

## Checks (command, exit code)

- Base, before any edit: `npm test -- tests/view/shared-controls.test.mjs` on `95f850ad` → exit 0; tests 167, pass 167, fail 0.
- First run after my edits: `npm test -- tests/view/shared-controls.test.mjs` → exit 1; tests 171, pass 166, fail 5. The card case failed on my own frame assertion (`lookOf` reads the base `border` shorthand, not `border-color`); I changed it to `BASE_FRAME`, which is what the file already uses for that read.
- Final run, after `prettier --write` and the frame fix: `npm test -- tests/view/shared-controls.test.mjs` → exit 1; tests 171, pass 166, fail 5. The five failures and their first assertion message:
  - thickness: expected `calc(var(--bar-width) * 3)`, got `calc(var(--bar-width) * 2)` (changed case; passed on base).
  - card: expected padding `var(--space-s)`, got `var(--space-2xs)` (new; the test stops at this first failing assertion, so the number colour, font size, gap and bar radius assertions after it were not reached in any run).
  - filter pill: expected text `var(--selected)`, got `var(--text-strong)` (new).
  - tab description: expected `var(--text-secondary)`, got null (new; the description has no rule of its own).
  - dense tab height: expected a height declared in the phone layout, got null (new).
- `npx eslint tests/view/shared-controls.test.mjs` → exit 0.
- `npx prettier --check tests/view/shared-controls.test.mjs` → exit 1 before my `npx prettier --write tests/view/shared-controls.test.mjs`; exit 0 after it. The write touched only my hunks (diff hunks at the thickness case, the card, the filter pill and the tab tests).
- `python -B .the-way/elements/common/foundation_check.py` → exit 0, "0 errors".
- Not run: the full `npm test` and the other test files (the handoff holds the full gate back). The one-command check of the foundation and instruction files is not run by me.
- Each run of `npm test -- <file>` builds the game (ignored `dist/`); no tracked file changed by the build (`git status` clean after the commit).

## Own-work check (WAY-164)

- Requirement most likely unmet by my work: that the new assertions fail only on today's values, not on a mistake of the test. Check: the failing runs above. Result: each of the five fails on the expected value (list above); the one mistake found (card frame) was fixed and the run repeated.
- Requirement: every new case fails before Slice 7. Check: the five failures; the card case is the only one that stops early, so its last four assertions are not yet seen failing individually. Unverified, stated as such.
- Requirement: the changed case still tests the behaviour (track `highlight`, fill, disabled cell). Check: the case passes on base and fails only on the thickness assertion now.

## Other places that state what changed

- None changed. My change is tests only; no rule text, count or path changed.
- Named, not changed (they still state the old thickness until Slice 7 changes them): `src/browser/styles.css` comment at line 694 ("The bar is twice `--bar-width` thick") and the rule `.value-cell-bar, .value-cell-scale { height: calc(var(--bar-width) * 2) }` at line 735. The search was limited to `src/browser` (`value-cell`, `bar-width`), not the whole repository.

## Unread material

- `guidelines/styleguide-browser-view.md`: read whole (in three reads of 400–430 lines).
- `guidelines/coding.md`: read whole.
- `guidelines/coding-browser-module.md`: read whole.
- `guidelines/testing.md`: lines 30–508 read; lines 1–29 seen in the first 2 KB preview only.
- `src/browser/AGENTS.md`: read whole.
- `foundations/decisions.md`: D-40 (5166–5188) whole; D-343 (13215–13251) whole; D-509 (12927–12947) whole; the D-44 cell sentence (line 5246) and the D-276 entry (5635–5672) read by line ranges.
- `tests/view/shared-controls.test.mjs`: ranges named by the handoff (1–68, 848–910, 1333–1420, 1537–1592, 1593–1740) read; I did not read the file whole. Outside them I read 490–520 and 4555–4625, and saw other ranges only through a grep for `value-cell`, `filter`, `tab`, `dense`, `decision:`.
- Not read: `ui_check.md`, `walkthrough.md`, `.claude/skills/loop2-play/SKILL.md`, the mock-up, `frozen-task.md` (the passages came through the handoff), `src/browser/styles.css` beyond lines 393–460, 500–574, 600–620, 684–783, 1210–1234, 1440–1470, `react-button.tsx` beyond lines 380–410 and grep hits, `react-tab-bar.tsx` beyond lines 1–60, `tokens.css` beyond grep hits.
- Why no walk: the slice changes tests only and no screen, so `walkthrough.md` and `ui_check.md` are not due (the handoff says "no walk"; the change method reads them only for a change that alters what a user sees).

## Reaches beyond the dispatch

- `tests/view/shared-controls.test.mjs:490–520` (the `CELL` constant and the first value-cell case) and `4555–4625` (the tab description case, to place the new tab cases beside it): needed to write the new cases in the file's own shape.
- `src/browser/styles.css`, `src/browser/view/controls/react-button.tsx`, `src/browser/view/controls/react-tab-bar.tsx`, `src/browser/tokens.css`: read by range or grep to confirm which rules the new cases read; no change.

## Questions and concerns

1. `decision:` lines for the foundation rows. The handoff says each changed `decision:` line quotes the new wording of rows 25, 14 or 9. Row 9 (D-343) is quoted for the filter pill and row 25 (D-40) for the track. Row 14 (D-509) does not state the bar's thickness, the radius, the card's padding and gap, or the number's role: I read D-509 whole (12927–12947) and it has no such sentence. The thickness, radius, padding, gap, and phone-tab height are Settlements-to-record sentences whose guidelines are written by Slice 26 and Slice 27 (styleguide). I did not invent a quote. The new cases carry "Breaks:" comments that name the settlement row and the styleguide slice instead. Recommendation: accept this; or send the orchestrator's foundation step back to D-509 or D-276 first, if the cycle requires a recorded decision behind each line.
2. Reading of the card's padding. The Goal's "padding `--space-s` and `--body-card-padding-inline`" is read as block `--space-s` and inline `--body-card-padding-inline` (the mock-up's `padding:8px 10px`). Recommendation: confirm; if the Goal meant the inline side as `--space-s`, the one assertion changes and nothing else.
3. Phone tab height. No token of the height is given in any source I read, so the case checks only that a `height` is declared and is not `auto`, and that both tabs get the same one. Slice 7 chooses the token. Alternative rejected: comparing computed heights in jsdom, which drops `var()` shorthands in computed styles (as the file's own `resolved` comment states).
4. The card case stops at its first failing assertion. Its later assertions (number colour, font size, gap, bar radius) were not seen failing. Recommendation: accept, since Slice 7 has to make them all pass; or the orchestrator can ask for a split into one case per assertion.

## Working copies

- One working directory, `.runs/slice-4/`, held the logs of the checks above (`base-run.txt`, `after-run-1.txt`, `after-run-2.txt`, `final-run.txt`, `eslint.txt`, `prettier.txt`, `foundation.txt`).
- Removed, by full path, with all seven logs, after the last check: `.runs/slice-4/`. The commands and exit codes are in "Checks" above, so nothing is lost.
