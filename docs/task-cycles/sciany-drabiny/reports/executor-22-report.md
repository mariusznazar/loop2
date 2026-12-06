# Report — executor of Slice 22 (task cycle `sciany-drabiny`)

**Status:** done
**Commit:** 4f76d6f3 on branch task/sciany-drabiny (base 9c2dfee2). No push.
**Check result (one line):** `npm test -- tests/view/rule-editor.test.mjs` passes 84 of 84; `foundation_check.py` exits 1 with one error, `tests/view/maps-screen.test.mjs:1024` (a D-188 quotation, a file this slice does not touch and that the handoff assigns to Slices 5, 21b, 21c and 28); the rule-editor file shows no error.

## Files changed

- `tests/view/rule-editor.test.mjs`: +78 / −2 lines, one commit (4f76d6f3).

What changed:

1. Import of `ruleSigns` and `setProgram` from `dist/browser/sim/game.js`.
2. The group test (`the actions stand in the six groups …`): the Zbieranie group now reads `["Zbierz", "Obchód", "Wyrzuć"]` (D-290); added the time `1 min` (D-293 and the data minutes) and the icon `url("/icons/trash-can.svg")` for the Wyrzuć cell; added a `decision:` line quoting D-290.
3. New test `„Wyrzuć” with an item as the target shows no price …`: the target pick shows `Patyk (1 patyk)`, the action cell shows the bare name `Wyrzuć`, and the chosen action field reads `Wyrzuć — Patyk (1 patyk)` with time `1 min` (D-363, Choice C5).
4. New test `a „Wyrzuć — {rzecz}” rule of the copy with none of the thing in the backpack …`: in the copy of a map run, the row of the rule shows `brakuje 1 × patyk` (D-380, Choice C3). Built with `ruleSigns(sent)` and `sent.run.copy.program`, the same way `rule-signs.test.mjs` reads the copy.

Quotations: the D-290 and D-363 quotations are exact sentences of the current decision text; the D-380 quotation is the sentence of row 15. The `foundation_check.py` run shows no error for them.

## Checks

| # | Command | Exit code | Result |
|---|---|---|---|
| 1 | `npm test -- tests/view/rule-editor.test.mjs` (first run, after the edits) | 0 | 84 pass, 0 fail |
| 2 | `python -B .the-way/elements/common/foundation_check.py` | 1 | 1 error: `tests/view/maps-screen.test.mjs:1024: the quotation stands in no binding sentence of D-188`; not in this slice's file; owned by Slices 5, 21b, 21c, 28 per the handoff |
| 3 | Break probe (see Own-work check): `npm test -- tests/view/rule-editor.test.mjs` with `minutes: 1` changed to `minutes: 3` for Wyrzuć in `src/browser/sim/data/actions.ts` | 1 | 2 fail, 82 pass (the two cases named below) |
| 4 | `git checkout -- src/browser/sim/data/actions.ts` after probe 3, then `git status --short` | 0 | tree clean |
| 5 | `npm test -- tests/view/rule-editor.test.mjs` (rerun on restored code) | 0 | 84 pass, 0 fail |

Timing: each focused run took about 5 seconds, including the build. No check ran longer than 15 minutes; nothing was run in the background.

Not run: the full gate (`npm test` with no file), per the handoff; `python -B .the-way/instruction-files/check_instructions.py`, not in this slice's *Checks*.

Failing-first run: none. All three new or changed cases passed on their first run, because Slice 4's product code already holds them (the handoff expected this). The break probe is the substitute evidence that the cases can fail.

## Own-work check (section 3 of `change/SKILL.md`)

- **Requirement most likely unmet:** Wyrzuć must be in Zbieranie after Obchód, with its minute and icon, with no price at its own cell, and with one piece of the target's price at the target and in the chosen action. The reason of a rule with no piece in the backpack must read `brakuje 1 × patyk` in a map-run copy.
- **Check:** the focused run of 84 cases, plus a break of the data: the minutes of Wyrzuć changed from 1 to 3 in `src/browser/sim/data/actions.ts`, then restored.
- **What it showed:** with the break, two cases fail: `the actions stand in the six groups …` (the time assertion `1 min`) and `„Wyrzuć” with an item as the target …` (the field time `1 min`). The file is restored and clean (probe 4); the rerun passes (probe 5).
- **Not probed:** the lack-reason case (`brakuje 1 × patyk`) has no break probe. Its exact text is checked, so a changed reason text would fail it, but I did not run that probe.
- **Assertion I reasoned about:** the target pick shows the price in brackets after the name. The test checks it as a cell name, so a price placed in the action cell would break the exact-name assertion in the group case.

## Other places that state what changed

Search: `Zbieranie` and `Wyrzuć` over `tests/`, plus `Wyrzuć` over `src/` (for the product's own statement).

- `tests/view/program-editor.test.mjs:1174`: `["Zbieranie", ["Zbierz", "Obchód"]]`, the old two-verb group. It states the group as it stood before Wyrzuć. **Not changed** (outside my *Change*). It may now fail on the group list; the orchestrator should decide whether to send it back to a slice. I did not run that file.
- `tests/sim/data.test.mjs:578` and `tests/sim/discovery.test.mjs:1204`: quotations of D-290 with „Wyrzuć” in Zbieranie. Already correct; not changed.
- `tests/view/pressure-pick.test.mjs:68`, `tests/view/repair-pick.test.mjs:65` and `:129`, `tests/view/spells-pick.test.mjs:79` and `:100`: quotations of the old D-290 sentence (six groups, without Wyrzuć). A quotation of an old text stays as it is, per the method. **Not changed.**
- `tests/view/spells-pick.test.mjs:83`: a list of the group names only; no action list. Not changed.
- `src/browser/sim/data/actions.ts` (Wyrzuć entry, lines ~166–175) and `src/browser/sim/types.ts`: read to confirm the drop action's shape (`{ kind: "drop"; item }`) and the time of 1 minute; no change.

## Unread material

- `.runs/task-cycles/sciany-drabiny/task.md:30-30`: not opened. The handoff copies this passage word for word, and I used the copy.
- `.runs/task-cycles/sciany-drabiny/plan.md`: not opened. The handoff copies my section and the rows of *Foundation entries*; I used the copies.
- Everything else the handoff named was read: `guidelines/styleguide-browser-view.md` (2426 lines, in parts, whole), `guidelines/coding.md` (whole), `guidelines/testing.md` (510 lines, in parts, whole), `src/browser/AGENTS.md` (whole), `foundations/decisions.md:10629-10676` (D-290), `:10997-11022` (D-363), `:8952-8975` (D-380), `foundations/invariants.md:1198-1207`, `foundations/part_map.md:3-33`, `tests/view/rule-editor.test.mjs` 1–280 and 1695–1800 by range, and the new cases.

## Reaches beyond the dispatch

- `tests/view/rule-signs.test.mjs:1-125` (the pattern for a copy with signs; read to write the copy case the same way).
- `src/browser/sim/game.ts:232` (`ruleSigns`, read for its input), `src/browser/view/program-panel.tsx` around lines 733 and 860–880 (where the list gets `signs`), `src/browser/view/rule-list.tsx` (the `rule-reason` element, from grep), `src/browser/sim/types.ts` (the `drop` action's shape, from grep), `src/browser/sim/data/actions.ts` (the Wyrzuć entry, from grep). Reason: to write expectations that match the product, not to change it.
- `tests/view/rule-editor.test.mjs:1178–1290` (helpers `mountPanel`, `cellNamed`, `nameOf`, `reasonOf`) and `:1823–1890` (the price cases), read for the helpers the new cases use.

## Working copies

- No worktree or clone was made. The break probe was done in this worktree on a tracked file and restored with `git checkout --` (probe 4); the tree is clean.
- Logs kept in `.runs/executor-22/` (`rule-editor-run1.log`, `foundation-check.log`, `rule-editor-mutant.log`, `rule-editor-run2.log`) are output files of this run, not working copies; they are removed before return (see the last line of this report).

## Choices

- **Where the copy case lives.** I put the copy-row case (C3) in `rule-editor.test.mjs`, as the handoff names, not in `rule-signs.test.mjs`, the file that owns the signs. Cost if wrong: a little duplicated setup; the file that owns the signs can take the case later.
- **Wyrzuć in the group test.** I extended the existing group case rather than adding a new one, since the handoff names the group case.
- **Reason text not probed.** See the own-work check.

## Problems observed

- `foundation_check.py` reports `tests/view/maps-screen.test.mjs:1024` (D-188 quotation) as an error. It is in a file this slice does not change; the handoff assigns it to other slices. The rule-editor file passes the check.
- `tests/view/program-editor.test.mjs:1174` may hold the old group list (see Other places). Not verified by a run.

## Searches not found or unclear

- none

## Removal of my directory

The directory `.runs/executor-22/` holds only the logs listed above. It is removed before return; if the removal fails, its full path is named here.
