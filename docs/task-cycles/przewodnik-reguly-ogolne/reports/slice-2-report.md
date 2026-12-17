# Slice 2 report

**Status:** done

**Commit:** `e0b3f980` (base `ef4be9f1`), `foundations/decisions.md`: 38 added, 10 removed lines.

## What was done

- D-39: the paragraph "`positive` and `warning` also stand as the state bar of a program rule and of a rule group…" removed. From its *Verification* the `complies` item "the bar at a program rule that can start in `positive`, beside an action in `text-strong`" and the `violates` item "the bar at a program rule drawn in the colour of the text beside it" moved out; from *Rationale* the two sentences on the bar of a program rule (the colours it takes, the 4.5:1 against 3:1, D-279); from *Rejected* the item "a role of its own for each colour of the bar…".
- D-40: "and the lines of a bracket of a condition" removed from the definition of `text-label`; its meaning ("the name of a field, a date, or a word joining conditions, or a condition to an action, „i”, „lub” or „→”") and the block over the screen stay. From *Verification* the `complies` item on the line at the left of a bracket and the `violates` item on the line in `text` or `selected` moved out; from *Rationale* the two sentences on the lines of a bracket. D-40 *Rejected* held no item on bracket lines.
- New D-510 — "What colours does the state bar of a program rule and of a rule group take in the program editor?" (`the cycle's`). *Relations:* derives from D-288 · narrows D-39. Does not name D-279 `narrows`. *Rationale* and *Rejected* are the moved text; *Verification* is the pair of moved examples. Placed at the end of the section "Program editor", after D-423.
- New D-511 — "Which role do the lines of a bracket of a condition take in the program editor?" (`the cycle's`). *Relations:* derives from D-288 · narrows D-40. *Rationale* is the moved text; *Rejected* `unknown` (no way moved with it). *Verification* is the pair of moved examples.
- Written by following `record-decision` (`SKILL.md`, `read.md`, `decide_entry.md`) as a file, per `foundation_step.md`.

Meaning of each entry (marked `the cycle's`, each also holds the pair of examples):

- D-510 (English): in the program editor (D-288) `positive` and `warning` also stand as the state bar of a program rule and of a rule group, which is no frame or bar at a text in the sense of D-279. (Polish): w edytorze programu `positive` i `warning` stoją też jako pasek stanu reguły programu i grupy reguł; to nie jest ramka ani pasek przy tekście w rozumieniu D-279.
- D-511 (English): in the field „Warunek” of the program editor the lines of a bracket of a condition take `text-label`, a role of the kind text, though they are no text. (Polish): w polu „Warunek” edytora programu linie nawiasu warunku mają rolę `text-label`, rolą rodzaju `text`, choć tekstem nie są.

Pair of examples kept (word for word, for the description) — D-510: complies "the bar at a program rule that can start in `positive`, beside an action in `text-strong`;" violates "the bar at a program rule drawn in the colour of the text beside it." D-511: complies "the line at the left of a bracket of a condition in `text-label`, beside the words of its connectives;" violates "the line of a bracket of a condition in `text` or `selected`, the colour of the line of the row open in it." Both pairs stand only until a later slice's test holds the sentence.

## Choices

- Wording of D-510: added "In the program editor (D-288)" and "of the signal colours (D-39)" to name the area where it prevails; the rest is the old sentence. Rejected: leaving the sentence bare (a `narrows` decision must state its area). Cost if wrong: one clause to edit.
- Wording of D-511: the place is the field „Warunek” of the program editor, as the plan says ("pole warunku"); the old sentence had no place. "a role of the kind text, though they are no text" added to state the departure. Rejected: naming also the row of a rule and the header of a group (D-288 gives a line at the left of a bracket only in the window's field). Cost if wrong: one place word.
- Numbers D-510 and D-511: next free numbers (neither in the log nor the withdrawn list). Later slices that cite them should use these.
- D-511 *Rejected* `unknown`, as the template gives for a `the cycle's` entry with nothing moved.
- D-308 and D-40's complies item "the bar of a program rule whose condition does not hold in `condition-unmet`" are left in D-40, since the plan's item names only the `positive`/`warning` bar for D-39.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` (after `git add`, and before the commit) — exit 1, `32 errors`, every one a line `decision:` of a test; no error on limits, on D-510, D-511, D-39, D-40 or any other entry. 30 are the earlier stages' (slice 1 report: nine of `body-row-cells.test.mjs` and six of `shared-controls.test.mjs` for Slices 15 and 13; fifteen left by the Foundation entries stage: `account-screen.test.mjs:2915`, `character-screen.test.mjs:1408`, `end-question.test.mjs:259`, `end-window.test.mjs:611`, `headquarters-screen.test.mjs:1584` and `:2209`, `program-list.test.mjs:112` and `:580`, `program-panel.test.mjs:1431`, `rule-editor.test.mjs:483`, `run-header.test.mjs:208` and `:209`, `trip-plan.test.mjs:505`, `condition-window.test.mjs:757`, `rule-window.test.mjs:540`). The other 2 are this slice's Goal: `tests/view/item-details.test.mjs:102` and `tests/view/resurrection-plaque.test.mjs:27` (D-40's first paragraph with the lines of a bracket; Slice 13). 30 + 2 = 32.
- `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n 'also\s+stand\s+as\s+the\s+state\s+bar\s+of\s+a\s+program\s+rule'` — exit 123 (xargs); one match, `foundations/decisions.md:11024`, in D-510; none in D-39 or D-40.
- Same with `and\s+the\s+lines\s+of\s+a\s+bracket\s+of\s+a\s+condition` — exit 123 (xargs); two matches, the lines `decision:` of the two tests above; none in `foundations/decisions.md`.
- No full gate, no `npm test`, no other test: held back by the handoff, and the slice changes no code.

## Own-work check

Requirement most likely not met: "Żaden sens zdań wiążących nie ginie" — the moved sentences keep their words and their reasons. Check: read the diff (`git diff HEAD~1`) against the old text of D-39 and D-40; the state-bar sentence, the two Rationale sentences, the Rejected item and the two example pairs each stand word for word (but for the area clause of D-510 and D-511) in D-510 or D-511, and the meaning of `text-label` stays in D-40. The foundation check shows no word-limit error for D-39, D-40, D-510, D-511.

## Walk through the running product

The change alters no behaviour a user sees: it edits the decision log only.

## Other places that state what changed

- Searched: the two phrases above, "state bar", "bar of a program rule / at a rule", "lines of a bracket", "bracket … text-label" in every tracked file outside `.the-way`.
- Changed: none outside `foundations/decisions.md` (not in my *Change*).
- Named, outside my *Change*, not changed:
  - `tests/view/item-details.test.mjs:102`, `tests/view/resurrection-plaque.test.mjs:27` — the line `decision:` quotes D-40's definition with the lines of a bracket; Slice 13.
  - `src/browser/program-panel.css:406-408` — a comment saying a bracket's column draws a line in `text-label`; still true, may cite D-511 (not required).
  - `tests/invariants/test_design_token_contrast.py:49-50` — docstring saying the bar of a program rule (`condition-unmet`) has no threshold; unaffected.
  - `foundations/decisions.md` D-40 *Verification* `complies` "the bar of a program rule whose condition does not hold in `condition-unmet`" and D-42 *Rationale* "The dark bar of a program rule…" — about the dark bar, not named by the plan; left.
- Code taken over: none.

## Reach beyond the dispatch

- `foundations/decisions.md` — the heads of D-288, D-308 (read in the ranges given) and a grep of `^###`/`^##` headings to find the section end and next free number. None more.

## Working copies

None made.

## Unread material

- `.the-way/elements/decisions/skill/SKILL.md`, `read.md`, `decide_entry.md`, `template.md`, `way_of_working.md`, `rules.md`, `foundation_step.md`, `change/SKILL.md`, `slice.md`: read whole. `elements/decisions/examples.md` and `elements/common/reaching_another_skill.md` (named by the skills): not read, since no hand-over was made. D-288 read to its Rationale in part (to line ~10700 of *Rejected*); D-423, D-308 (to the *Rationale*), D-509, D-508, D-279, D-39, D-40 whole. `task-frozen.md` lines 35-51, 214-228 read whole; the reports of slice 1 and the foundation step read only by grep for the lists of the failing lines.

## Searches not found or unclear

- none

## Defects left uncorrected

- none (not a fix)
