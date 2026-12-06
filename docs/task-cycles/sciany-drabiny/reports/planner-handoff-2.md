# Handoff 2 — planner, repair of the plan (task cycle `sciany-drabiny`)

Same worktree, boundary, method, working directory (`.runs/planner/`) and rules as `reports/planner-handoff.md`, whose
"Working copies" paragraph still binds. Report to `.runs/task-cycles/sciany-drabiny/reports/planner-report-2.md`.

The orchestrator's review of `plan.md` found these gaps; repair the plan for each and run the size script again
until every slice fits. Where you hold a finding wrong, say why with the evidence instead of changing the plan.

1. D-459 ("the targets of the condition are the places some item of the data fits, a place gaining its target when
   the first item starts to fit it"): with the item of „Plecy”, „Puste — Plecy” becomes a target. The plan names
   no slice for it. `tests/view/gear-editor.test.mjs` (case "the targets of „Puste” are the places some item fits,
   each place of the gear") and `tests/view/gear-rule-panel.test.mjs` (cases of the pick of places, ~lines 112–140)
   hold the list of places and stand in no slice's *Change*; `tests/sim/gear-condition.test.mjs` holds its own list
   `GEAR_PLACES` (~line 86) of places the check takes, and Slice 9 changes that file only mechanically. Give each
   of these an owner, name the failing tests in the *Goal* of the slice that leaves them failing, add D-459 to the
   *Read* of the slices that need it, and say whether D-459 or any other entry needs a change.
2. Slice 19b's *Depends on* names Slice 19b itself; set the order of 19, 19b and 20 right.
3. D-318 lists the actions that lead the mage nowhere, one by one, and „Wyrzuć — {rzecz}” is not among them, while
   Slice 24 expects the mage to stay. Say whether the foundation entries need a row for D-318 (and any other
   decision that lists actions one by one and now misses „Wyrzuć”, such as D-320 or the chronicle's D-340), and add
   the rows and the *Read* lines the answer needs.
4. Add to the *Read* of Slice 5 or 6 the decisions that bound what goes into and out of a map run and the loot of
   an attack by the capacity — D-179, D-183, D-480 — where the slice changes what they say; and D-340 to the *Read*
   of Slice 4.

Return: status, a one-line note, the report path; in the report **Unread material**, **Searches not found or
unclear**, working copies and checks with command and exit code.
