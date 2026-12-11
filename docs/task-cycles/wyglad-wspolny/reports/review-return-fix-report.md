PASS d2a4761e782c3eb464371f1e9f96cbc2110aa0dd

# Review of the fix of the return step's findings — wyglad-wspolny

Range `4c471ea404a4cc66789462acfaadadd06858de93..d2a4761e` (one commit, `d2a4761e`); `git rev-parse HEAD` = `d2a4761e782c3eb464371f1e9f96cbc2110aa0dd`, the head given. File: `foundations/decisions.md`, D-343 only.

Blocking: 0. Minor: 0 new. Out of scope: 0.

## Findings of `reports/return-findings.md`

### 1. D-343 said every filter of the chronicle is a rounded pill — **fixed**

**Anchor:** `foundations/decisions.md:12896-12898` (binding sentence), `foundations/decisions.md:12911` (*Verification*).

The binding sentence now reads „each in the computer layout a rounded pill of the shared button with its text at 12 px and in the phone layout a button of the height of the touch target (D-396), the picked one in the look of the picked pace button (D-130)”. That matches the code: `src/browser/styles.css:984-989` (pill, `1lh` corners, `--font-size-pill` 12 px) for the computer layout, and `src/browser/styles.css:1205` (`min-height: var(--touch-target-min)`) with `:1244-1247` (`border-radius: var(--radius-control)`) for the phone layout. The *Verification* clause now says „as rounded pills in the computer layout and as buttons with the corners of a button in the phone layout”, which `tests/view/shared-controls.test.mjs:1724-1737` asserts. The defect no longer exists on the new head.

## The fix diff itself

- The quoted start of the sentence that tests match on, „Over the list of the chronicle stands a row of filter buttons”, still stands word for word at the head of the sentence (`foundations/decisions.md:12896`). The `decision: D-343` lines in `tests/view/tabs-area.test.mjs:282`, `:327`, `:458`, `tests/view/chronicle.test.mjs:125`, `:274`, `:825` and `tests/view/chronicle-game.test.mjs:234` quote that start, and `foundation_check.py` reports no broken quotation.
- The binding sentences stay within the limits: `foundation_check.py` passes.
- The new phone clause says nothing about the text size on a phone, which is no false statement. The phone block does not change `--font-size-pill`, so the size stays 12 px there too.
- *Rationale* and *Rejected* of D-343 are untouched.
- The phone part of the new `tests:` clause is held by a test without a D-343 line (`tests/view/shared-controls.test.mjs:1724`). That is the same kind of link as Minor finding 2 of the first review. It is not new and needs no new grade.
- The fix report says no other place states the filter as a pill in both layouts. Its own search makes that claim, and the styleguide (`guidelines/styleguide-browser-view.md:1002-1006`) and `src/browser/styles.css:945-946` already say the pills become buttons on a phone. I found nothing that contradicts it.

Nothing new found.

## Declined to judge

none

## Checks

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, `0 errors`.
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, `0 error, 0 warn, 126 info`.
- Manual: `git diff --word-diff=plain 4c471ea4..d2a4761e` read whole. The new sentence was compared with `src/browser/styles.css` and `tests/view/shared-controls.test.mjs`, as read in the first review.
- Not run: `npm test` (the handoff forbids the full gate; no code or test changed).

## Reaches beyond the dispatch

- `.the-way/task-cycle/review/fix.md`: the method of the review of a fix, which `SKILL.md` names for this review.

## Working copies

None made. The directory `.runs/review-return-fix/` was not created, so nothing needed removing.

## Unread material

none — the handoff, the findings file, the fix report and the fix diff were read whole.

## Searches not found or unclear

none
