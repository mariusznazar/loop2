# Return step fix — wyglad-wspolny

**Status:** done

## Commit and files

- `d2a4761e` — `docs: :memo: qualify in D-343 the rounded pill of a filter of the chronicle as the look of the computer layout, where the phone layout draws a button of the height of the touch target`
- `foundations/decisions.md` (D-343 only)

## Finding 1 (important): D-343 said every filter is a rounded pill

Held right. Evidence read: `src/browser/styles.css:1200-1208` (in `@media (width < 1280px)` the filter pill takes the minimum height of the touch target) and `:1244-1247` (the pills take `--radius-control`); the test `tests/view/shared-controls.test.mjs` case on the pill in the phone layout asserts it.

Fixed in both places the finding names:

- Binding sentence: „each in the computer layout a rounded pill of the shared button with its text at 12 px and in the phone layout a button of the height of the touch target (D-396), the picked one in the look of the picked pace button (D-130)”.
- *Verification* `tests:` clause: „the seven filter buttons as rounded pills in the computer layout and as buttons with the corners of a button in the phone layout, the picked one …”.

The quoted start of the sentence („Over the list of the chronicle stands a row of filter buttons”) is unchanged, so the tests that quote it still find it. The binding sentences stay within the limits (the foundation check reports no error).

## Checks

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, `0 errors`.
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, `0 error, 0 warn, 126 info`.
- Not run: `npm test` (the handoff forbids the full gate); no code or test changed.

## Other places that state what changed

Searched the files git lists outside `.the-way` for the filter pills of the chronicle (`filter-pill`, „pill”, „pigułk”, the pace-button look). The styleguide (about lines 1002–1006) already says the filters become buttons on a phone; the comments of `styles.css` and `run-screen.css` say it too. No other place states the filter as a pill in both layouts.

## Defects left uncorrected

- The Minor findings of the review of the return step, which the handoff sends to the request's list, not fixed here.
- From the return step, still standing: the dead `.trip-editor` rules in `src/browser/program-panel.css` (about lines 114–130), and D-44's list of kinds not naming the collapser (D-500 calls it a kind of the shared button).

## Working copies

None made; I wrote two temporary check outputs under `.runs/` of the worktree and removed them. The directory `.runs/return-fix/` was not needed.
