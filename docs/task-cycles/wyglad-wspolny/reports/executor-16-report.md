# Executor report — slice 16: the browser-module guidelines name the new kinds and controls

**Status:** done with concerns

**Concern in one line:** `foundation_check.py` exits 1 with one error, in `tests/view/end-question.test.mjs:259`, a quotation of D-44 that no longer stands in the binding sentence. It is not caused by this slice (see Checks), and the handoff names it as a later slice's item.

## Files changed

- `guidelines/coding-browser-module.md`: 19 lines added, 7 removed. Only the paragraph of the example „Kontrolki i ich aktualizacja”, from „Rodzaj przycisku ustawia `kind`” to the list of shared controls, changed. The rule „Wspólna kontrolka w jednej postaci” and the table „Files of this kind” are untouched.

## Commit

- `634b6a1a91beb1c897ec09e40b3a6a796b2b02d2` — `docs: :memo: name the kinds of the button and the shared controls in the browser-module guidelines: the action of a section and the collapser among the kinds, the switch of a setting and the bar of tabs among the controls, and the variants of size`
- Base was `565b3de1ca4e85b33e6571a45acd3674d61ef683`. The branch is `task/wyglad-wspolny`. The worktree is clean after the commit.

## What the paragraph now says, and where each name comes from

- **Kinds of the button** (`kind`): `destructive`, `secondary`, `tab`, `main`, `action`, `positive`, `value-cell`, `tile`, `dashed`, `collapser`. Source: the type `ReactButtonKind` in `src/browser/view/controls/react-button.tsx`. The paragraph before this change listed only `secondary`, `tab`, `main` and `positive`, so `destructive`, `value-cell`, `tile` and `dashed` are added too, not only `action` and `collapser`. This goes beyond the plan's wording, which named the two; it follows the Goal's „rodzaje przycisku … po tej zmianie”. Each kind is glossed with its decision (D-274, D-44, D-500, D-44 and D-500 for the collapser, D-274 for the action).
- **Variants of size** (`variant`): `small`, `dense`, `pace`, `square`, `close`, `combiner-pill`, `filter-pill`, `large`. Source: `ReactButtonVariant` in the same file.
- **Shared controls**: `ReactSwitch` (from `react-switch.tsx`, described as a button with `aria-pressed` whose track fills with `accent` when on, D-501) and `ReactTabBar` (from `react-tab-bar.tsx`, a bar that scrolls sideways when tabs do not fit, D-276) are added to the list beside `ReactButton` and the others. The list is otherwise unchanged.
- The collapser is named in the kinds, not the controls, because the code makes it a kind of `ReactButton` (the plan's *Choices* say the switch and the bar are controls in files of their own).

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` | 1 | 1 error, 0 warn, 126 info. The error: `tests/view/end-question.test.mjs:259: the quotation stands in no binding sentence of D-44`. Pre-existing, see below. |
| Instruction files | `python -B .the-way/instruction-files/check_instructions.py` | 0 | Passed, no error. |

- **The foundation error is not this slice's.** The test quotes D-44 with the words „the main look outside a form (D-274)”, while the current D-44 in `foundations/decisions.md` says „the main and the action of a section (D-274)”. This slice changes no decision and no test. The handoff anticipates such broken quotations and assigns the D-44 quotations in test files to the last slice. I did not run the same check on the base separately; the reasoning rests on the file being unchanged by this slice.
- `npm test` was not run, as the handoff forbids the full gate. No code changed, so no focused test applies to this slice. Nothing is unchecked among the handoff's named checks: both ran.

## Own-work check (section 3)

- **Requirement:** the example must name the kinds, controls and size variants as the code gives them, with no name missing or invented.
- **Check:** compared each name in the new paragraph with the source: `ReactButtonKind` and `ReactButtonVariant` in `react-button.tsx`, the exports `ReactSwitch` and `ReactTabBar`, and the file names. All match, and the paragraph names no kind or variant the code lacks.
- **Result:** matches. This is a reading check, not a test; prose has no test (WAY-prose rule).

## Reaches beyond the dispatch

- Read `src/browser/view/controls/react-switch.tsx` and `src/browser/view/controls/react-tab-bar.tsx` whole. The handoff's Read list names only `react-button.tsx`, but the Goal says to read the names from these two files. Reason: the Goal requires their names.
- Read `guidelines/coding-browser-module.md` whole before the edit, as the change requires.
- Read the foundation ranges the handoff names: D-44 at `foundations/decisions.md:5185-5209`, D-500 at `5612-5628`, D-501 at `5629-5643`, and the glossary entry „switch of a setting” at `foundations/glossary.md:368-372`. They confirm the names used in the paragraph.
- Did not read `guidelines/coding.md`, `guidelines/testing.md` or the styleguide: this is a guideline document, and the slice changes no product code or test.

## Other places that state what changed

- Searched the tracked files (outside `.the-way`) for `ReactHints` and `ReactNumberField`, the distinctive names in the list, with `rg -U`. The only file that states the list of shared controls is `guidelines/coding-browser-module.md` itself. The other hits are the components' own files, their screen callers and tests, which do not state the list. Result: **none** beyond my Change.

## Unread material

- `tests/view/shared-controls.test.mjs`: not read. The task passage (task.md:77) also says the rule „Wspólna kontrolka w jednej postaci” applies to the collapser and the switch, with a case for each of their states in that test file. This slice does not change that rule's text or that test. I did not verify that the cases exist; that is left unchecked here, to be verified by the slice or the review that owns it.

## Searches not found or unclear

- None.

## Working copies

- None made. The two check outputs were written to the session's scratchpad as plain logs, not as working copies. No worktree or clone was created, so there is nothing to remove.

## Choices made

- Listing all ten button kinds and eight size variants in the paragraph, rather than only the two named in the plan. Way rejected: listing only `action` and `collapser` as the plan's wording reads, which would leave the paragraph incomplete for `destructive`, `value-cell`, `tile` and `dashed`. Cost if wrong: a longer paragraph, easy to trim.
- Glossing each size variant in the paragraph was not done; the names alone are given, since the code's own comment carries the meanings. Way rejected: short glosses for each, which would lengthen the paragraph. Cost if wrong: a reader must open the source to learn what `combiner-pill` means.

## Problems observed

- The foundation check error at `tests/view/end-question.test.mjs:259` (above). Evidence: the output file in the scratchpad and the wording difference between the test's quotation and `foundations/decisions.md:5187`. Cause: verified as the quotation's wording against the current D-44 text; I did not verify that D-44's current wording is the newer one in history.
