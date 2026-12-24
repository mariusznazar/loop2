# Report: executor of slice 8, `podpowiedzi-bledow-programu`

**Status:** done with concerns

## Files changed and commits

- `guidelines/styleguide-browser-view.md`: 13 lines added, 6 removed. Commit `65ee63e6` (`docs: :memo: describe the mark and the explanation of a rule's fault in the styleguide`).

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: exit 0, "0 errors".
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, "0 error, 1 warn, 142 info". The one warning: `WARN dead-path guidelines/styleguide-browser-view.md:1579 src/browser/view/rule-fault.tsx does not exist`. This is expected: the file is made by slice 9, and the warning does not stop the tests.
- No tests were written or run (guidelines only). No `npm` command was run.

## What the section now says (section "Program editor and the editing of a rule")

- Decision line: added D-305 and D-811.
- New bullets, each with its reason:
  - the mark: the shared button in variant `square`, small, sign "!" in `warning`; in the column at the right of the row beside the time and the count; in the header of a folded group before its count; not `accent` (D-499), not a background of a rule state (D-308); screen-reader wording says what it unfolds and whether it stands open (`aria-expanded`);
  - phone layout: touch field 48 × 48 px, written as at least `--touch-target-min` (D-396);
  - folded group header shows the mark; a click there unfolds the group and the explanation of the first rule with the mark (task settlement 5 and the To do 4 text);
  - the explanation: under its row, inside the list frame, text sentences in `text` on `panel`, a small plain button "Pokaż obie reguły" below; nothing over other rows;
  - "Pokaż obie reguły": outline in `warning` inside the edge of both rows, no background, until folded (D-811); the contrast note that `warning` already has 4.5:1 on the five row backgrounds;
  - the page of all states gets no sample of the mark or explanation (D-45).
- Files line: names `src/browser/view/rule-fault.tsx`, marked as not yet existing, and keeps `src/browser/program-panel.css`.
- Places I changed that stated what the mark changes (same file, found by search):
  - the rule "Everything is done by touch..." (old line 1106) said a rule row holds no button; now it holds only the mark (D-305), and a header holds the collapser and, when folded, the mark;
  - the row column bullet (old line 1582) listed time and count only; now it also lists the mark;
  - the header bullet (old line 1585) now places the mark before the sum "Wykonano" in a folded group.
- Search: `git ls-files -z -- ':!.the-way' | xargs -0 rg -U` for "nie\s+ma\s+przycisk" found only the changed line in this file. Nothing else in the tracked files states "the row holds no button".

## Follow-up from the orchestrator (concern 1 settled)

- Added to the touch rule at `guidelines/styleguide-browser-view.md:1104-1109`: the mark's field „!” is the exception to "przyciski nie sięgają nad jego środek", since it stands in the right column where no text is tapped, and a tap in it only unfolds the explanation.
- Commit `b1296fd6` (`docs: :memo: exempt the mark's touch field from the row rule in the styleguide`), committed by path.
- `foundation_check.py`: exit 0, 0 errors.
- `check_instructions.py`: exit 0, 0 error, 1 warn (the dead path to `rule-fault.tsx`, expected until slice 9), 142 info.

## Concerns for the orchestrator

1. **Conflict on touch layout, resolved by the orchestrator above (text kept below for the record).** The rule at `guidelines/styleguide-browser-view.md:1104-1105` says a row that opens by touch has its buttons "nie sięgają nad jego środek" (do not reach above its middle). The mark's 48 × 48 px field may not fit in a one-line row, so the two rules can clash. Options: (a) make the row tall enough for the field, which costs layout height in the phone layout; (b) add one exception to that rule for the mark, which lies in the right column where no text is tapped, so the field may extend beyond the row's middle. Recommendation: (b), with the exception written into that rule. I did not write it, because the handoff does not settle it.
2. **Code outside my change that now states an old fact.** `src/browser/view/rule-row.tsx`, the header comment at lines 5-6: "A row and a header hold no button but the header's collapser". Slice 9 changes this file, so I did not touch it. Name it for slice 9's executor.

## Reaches beyond the dispatch

- Read `.the-way/product-guidelines/styleguide/SKILL.md` as the handoff says; it is the refinement method, so the cycle's writing rules came from `.the-way/product-guidelines/styleguide/template.md` (read whole). The bullets follow that template's rule form (decision, reason, no invariant).
- Read `foundations/decisions.md` D-44 and D-45 whole, and D-305, D-811, D-288, D-308, D-499 whole, and `src/browser/view/rule-row.tsx` whole.
- `guidelines/styleguide-browser-view.md` was read only in the ranges the handoff gives (1-104, 187-321, 1058-1112, 1146-1185, 1303-1334, 1571-1597), plus the search hits found by grep; the file is 1930 lines, and I did not read it whole. The skill asks for whole reads of a changed file, but the handoff restricts the reads of this file to ranges, and I followed the handoff.

## Working copies

- A directory `.runs/executor-8/` was created as the handoff names, and it stayed empty. It was removed with `rmdir`. No worktree, clone or screenshot was made.

## Unread material

- `foundations/decisions.md` D-39, D-40 (only their table entries in the styleguide), D-396, D-295 and D-306: named by the handoff, not read whole. Their use here is through the styleguide's own rules that cite them.
- Foundation entries 6bde5350 and e9cdfe31: not read; the settlements table in `.runs/task-cycles/podpowiedzi-bledow-programu/task.md:174-187` (the handoff's "rows 1 to 5") was read.
- `.runs/task-cycles/podpowiedzi-bledow-programu/task.md:170-194` read only in part, as the handoff's ranges.

## Searches not found or unclear

- none

## Choices made

- Settlement 5 (the mark stays after a map run) was not written in the styleguide: it is behaviour, not look. The styleguide only says what the mark looks like.
- The folded-header click (unfold, then explanation of the first marked rule) is from task To do 4, which the handoff gives as a read passage. Included as one bullet.
