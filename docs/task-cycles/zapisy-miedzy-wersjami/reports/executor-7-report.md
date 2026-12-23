# Executor report — slice 7: a gone part in the lines of rules and groups

**Status:** done with concerns

**Commit:** `0061e82a` on `task/zapisy-miedzy-wersjami` — `feat: say a gone part in the lines of rules and groups`. Not pushed.

**Concerns:**
- Tests were written after the code, not first. The first run of `tests/view/gone-part-lines.test.mjs` failed on one of my own expectations (the flags of `conditionParts` for a list ending in a gone part; I had written `[false, false, false]` where the piece is gone). I corrected the expectation to `[false, false, true]` and reran; the code was not changed for it. No failing-first run of a test against unchanged code was recorded.
- The words „nie działa w tej wersji: {name}” are now written in two places (see "Other places" below). Merging them needs `src/browser/sim/gone-parts.ts`, which is outside this slice's Change.

## Files changed (commit 0061e82a)

| File | Added | Removed |
|---|---|---|
| `src/browser/view/rule-sentence.ts` | 51 | 13 |
| `src/browser/view/rule-row.tsx` | 57 | 20 |
| `src/browser/view/rule-editing.tsx` | 32 | 14 |
| `src/browser/view/tutorial-bracket.tsx` | 7 | 2 |
| `src/browser/program-panel.css` | 6 | 0 |
| `tests/view/gone-part-lines.test.mjs` (new) | 274 | 0 |

Total: 427 added, 49 removed (per `git show --numstat`).

What changed, in short:
- `rule-sentence.ts`: `conditionParts` (pieces, a gone piece flagged), `conditionSentence` built on it, `actionSentence` and `actionParts` take a gone part, `goneWords` gives the text.
- `rule-row.tsx`: `SentenceParts` draws gone pieces as `<span class="rule-gone">`; a rule with a gone action draws the words with no icon and no time; a rule with a gone part shows no `rule-reason` (the words already stand in its line); the group header's condition is drawn with `SentenceParts`.
- `rule-editing.tsx`: `ruleAsSentence` now returns a React node with gone pieces in warning; `holdsBracket` returns false for a gone condition and does not count a gone part as a bracket.
- `tutorial-bracket.tsx`: gone parts are filtered out of a list before drawing, so they take no row, no mark and no connective word.
- `program-panel.css`: `.rule-gone { color: var(--warning); }`, placed after `.rule-action` so it wins on the same element.

## Checks

| Check | Command | Exit |
|---|---|---|
| Prettier on changed view files and the new test | `npx prettier --check <files>` | 0 |
| ESLint on changed view files and the new test | `npx eslint <files>` | 0 |
| Typecheck, types as in the working tree | `npm run typecheck` | 0 |
| New test, first run (one assertion of my own expectation wrong) | `npm test -- tests/view/gone-part-lines.test.mjs` | 1 |
| New test, after the expectation fix | `npm test -- tests/view/gone-part-lines.test.mjs` | 0 (13 of 13) |
| Rule signs | `npm test -- tests/view/rule-signs.test.mjs` | 0 (8 of 8) |
| Rule editing | `npm test -- tests/view/rule-editing.test.mjs` | 0 (19 of 19) |
| Tutorial bracket | `npm test -- tests/view/tutorial-bracket.test.mjs` | 0 (6 of 6) |
| Function and file size | `npm test -- tests/quality/test_function_and_file_size.py` | 0 (2 tests OK) |

**Widened-type check (handoff's check on `src/browser/sim/types.ts`):** I temporarily added the gone part to `JoinedCondition`, to the action of `ProgramRule`, and to the entries of `TripPlan` (`TripEntry | GoneEntry`), ran `npm run typecheck`, then restored the file (`git diff --quiet` on it came back clean). Exit 1. The errors name four files, none of them in this slice's Change: `src/browser/view/condition-field.tsx` (3 lines), `src/browser/view/program-editor.ts` (3), `src/browser/view/rule-panel.tsx` (3), `src/browser/view/trip-plan.tsx` (25). Before my last fix, a fifth error named `src/browser/view/tutorial-bracket.tsx`; I fixed it (the filter predicate type) and the rerun shows no error in it.

**Not run:**
- `npm test` with no file (the full gate): not run, per the handoff.
- `python -B .the-way/elements/common/foundation_check.py`: not in this slice's Checks, not run.
- Manual check in a browser of the warning colour and the row's look: not done; the stylesheet rule is checked as text only (styleguide: browser check is D-88's).

## Own-work check (section 3)

- Requirement most likely unmet: "a rule with a gone action ... has no time and no icon", and "an amber rule does not repeat the words already in its line, and keeps the bar".
- Check: the `SSR` row test renders a group with a rule whose action is gone and whose judgement is amber with the gone reason; it asserts `bar-blocked` present, no `icon-mask`, no `rule-time`, no `rule-reason`, and the warning span present. It passes.
- Second requirement: "a gone part is passed over by the bracket window and is no bracket". Check: `TutorialBracket` with a gone part in its list, and `holdsBracket` with a gone condition and a gone part beside a row. Both pass.

## Reach beyond the dispatch

- Read the rest of `guidelines/styleguide-browser-view.md` (lines 906–1765) in two pages, because the first page was truncated; the handoff asks for the whole file.
- Read `src/browser/sim/gone-parts.ts` and `src/browser/sim/types.ts` (not in my Change) to see the gone types and the sim's reason text.
- Read `.the-way/task-cycle/change/slice.md` and `.the-way/task-cycle/change/SKILL.md` (method files), `src/browser/AGENTS.md`, the four guideline files named in the handoff.
- Grepped `tests/view/rule-editing.test.mjs` and `tests/view/tutorial-bracket.test.mjs` only for their headers; did not read them whole. They pass unchanged.
- `foundations/decisions.md` D-308 read at 11423–11503 (whole), D-310 at 11545–11587 (whole), D-547 at 9672–9690 (whole); `foundations/glossary.md` 412–417 (whole). Spec lines 66–78 read. The task file was not opened.

## Unread material

- `task.md` (the frozen task): not opened, as the handoff says; the passages it needs were copied in the handoff.
- `foundations/glossary.md`, rows 16, 32, 41 of the plan's foundation entries: the rows were read through the decision entries they name (D-310, D-547) and the glossary's „element that does not work in this version”.
- `src/browser/program-panel.css` read by ranges 1–80, 400–450, 606–635 and by search for `.rule-action`, `.rule-reason`, `.rule-condition` as the handoff asks.

## Searches not found or unclear

- Search for other places that state the sentence of a rule or the gone words: `git ls-files -- ':!.the-way' | xargs rg "nie działa w tej wersji"` found:
  - `src/browser/sim/gone-parts.ts:52` — the simulation's reason text, same words. **Repeat not merged** (file outside my Change; merge later so both use one source).
  - `src/browser/view/rule-sentence.ts:41` — my `goneWords`, a copy of that text.
  - `foundations/decisions.md` (D-310, D-547 and earlier entries) and tests — quotations of the text, left as they are.
- Nothing else found that states a rule's sentence in a list that the change alters.

## Other places that state what changed

- No count, name, list or path changed, so no other place needed updating.
- **Repeat, not merged:** the gone words text (`nie działa w tej wersji: `) in `src/browser/sim/gone-parts.ts:52` and `src/browser/view/rule-sentence.ts:41`. Merging means exporting one function from the sim file and importing it in `rule-sentence.ts`. Not done: the sim file is not in this slice's Change.
- Not changed, by choice: the chronicle (`src/browser/view/chronicle-entries.ts`) and the end window (`src/browser/view/end-window-lines.ts`) still use `ruleSentence` as plain text. The gone words appear there, but without the warning colour. Their files are outside my Change; a later slice or the orchestrator decides whether they get the colour.

## Choices made

1. **Pieces instead of one string.** `conditionParts` returns pieces (plain or gone) so the row can colour the gone words; `conditionSentence` keeps its string form for the other callers. Rejected: a second string-only function for the row; that would duplicate the joining logic. Cost if wrong: none found; the old string tests pass unchanged.
2. **`SentenceParts` lives in `rule-row.tsx` and is imported by `rule-editing.tsx`.** Rejected: a new file for one small component (a new file in the browser part needs the part map and more review). Cost: `rule-editing` now loads `rule-row`; no import cycle (checked: nothing in `rule-row`'s imports imports `rule-editing`).
3. **Reason suppressed when a rule holds a gone part.** `goneRuleReason(rule) !== null` drops the `rule-reason` line, because the same words already stand in the line. The bar stays as the simulation judged it. Rejected: showing the reason twice (the spec forbids it). Cost if wrong: a gone condition inside a list not shown as a reason where the words are not in the line — but every gone part is in the line, so none is lost.
4. **`ruleAsSentence` returns a React node** (was a string). It has one caller (`rule-panel.tsx:574`, as a child of `<p>`), which typechecks unchanged.
5. **Gone action row: time and icon dropped.** The `actionTime` call is skipped and the icon span is not drawn. Rejected: showing a time for a gone action (it has no target to give one).

## Defects left uncorrected

- None found in the lines I changed. The chronicle and end window do not colour the gone words (see above); that is a gap, not a defect in their own code.

## Working copies

- None made. No `.runs/executor-7/` directory was created. Scratch files went to the session scratchpad (outside the repository).
- No process left running; the last `npm test` run finished before the commit.
