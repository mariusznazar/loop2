# Planner report — the split of Slice 9 (warunki-i-laczniki-regul)

- **Status:** done with concerns
- **Plan:** `.runs/task-cycles/warunki-i-laczniki-regul/plan.md`
- **Size report:** `.runs/task-cycles/warunki-i-laczniki-regul/plan-size.md` — `python -B .the-way/task-cycle/slice_size.py .runs/task-cycles/warunki-i-laczniki-regul/plan.md` at the head 52d747b7
- **Check result:** every slice not yet made fits: 9 (143 114 tokens), 10 (129 364), 11 (125 000, fits by ranges of the styleguide), 12 (126 960), 13 (146 038), 14 (119 158). The script exits 1 only because Slices 2, 3 and 5, which are made, now measure too large against the files they grew; their sections were not changed. `private_paths_check.py` on the plan: 0 listed. No product test was run.

## What changed in the plan

Following `.the-way/task-cycle/plan/too_large.md`: the slices made (1 to 8) stay as they are, and the slice found too large is split. No agent ran Slice 9, so no executor's report says where the size lay; the size lay in its reading — the guideline of tests, the coding guidelines, the files of the window and the stylesheet, the styleguide's ranges and the skill to play, about 391 000 characters.

- **Slice 9 — the window shows a joined condition as a list.** The switch, the rows, one open row with its pick, the order of the fields, a list in a list indented with a line at its left, measured at 360 px with a list and a bracket in it. Every sentence the orchestrator added to the old Goal of Slice 9 stays; the one naming the slice that corrects the styleguide's sentence on `drawnColumns` now names Slice 11. Since no condition can be added in the window before Slice 10, its walk takes a composed game state, and it passes the walk of To do 1, To do 3 (chronicle and end window) and To do 4, which Slices 5 and 8 left to it, on to Slice 10, with To do 7 for three brackets.
- **Slice 10 (new) — „+ warunek”, „+ nawias” and the indent at 360 px.** The two buttons under every list, the new row open on its pick, and the stop of the indent measured at 360 px with „+ nawias” never held back. It copies Choices „the edits of a joined condition”, „no dashed look” and „depth bound” word for word, as the plan's form asks. It takes over the walk of To do 1, 3, 4 and 7, and it gives the request the sentence on a new „Zawsze” in a list „którykolwiek”.
- **Old Slices 10 to 13 become Slices 11 to 14.** Every sentence the orchestrator added to the old Slice 10 stays, its references to slice numbers updated („which Slices 9 and 10 built”). The Depends on of each moves one number on. The Foundation entries table, its note, and the Coverage take the new numbers too. Coverage rows that had gone stale with the orchestrator's earlier edits now name the slices that do the work: To do 10 (Slices 11 and 14), To do 11 and the acceptance criterion (Slice 14), and To do 6 and 7 (Slices 9 to 13).
- **Reading trimmed to keep margin.** Slice 9 reads `condition-edits.ts` by the ranges it needs and no longer reads D-396, the 48 px minimum standing in the styleguide's rule it reads. Slice 11 no longer reads `rule-panel.tsx` or D-44, and reads `condition-edits.ts` by ranges. Each slice names only the pictures of the mockup it needs, not all fourteen.

## Concerns

1. The script cannot count what Slices 9 and 10 make before Slices 10 and 11 read it, `src/browser/view/condition-field.tsx` and `tests/view/condition-window.test.mjs`, nor the mockup's `notatka.md` and pictures. Slice 10 may really read about 145 000–150 000 tokens and Slice 11 about 140 000–150 000. Proposed: run the size script again at Slice 9's head, before dispatching Slice 10, and at Slice 10's head, before Slice 11.
2. Slice 8's section, which is made and was not changed, still says its walk of To do 2 is left "to Slices 9 and 10" and that of To do 3 "to Slice 9". The walk of To do 2 now lies in Slices 9, 10 and 11. Slice 9's Goal passes on what it received, so nothing is lost, but anyone reading Slice 8 alone sees the old numbers.
3. Slice 13 reads 146 038 tokens, close to the limit, and the pictures of the mockup it reads are not counted.

**Unread material:**
- The plan sections of Slices 1 to 8 beyond Slice 8 itself (lines 44–221): not read again, since they are made and were not to change.
- `src/browser/view/condition-edits.ts`: read lines 1–40 and the heads of its functions after line 330; its whole text was not read, only the ranges named in Slices 9, 10 and 11, chosen by the heads of its functions.
- The reports of Slices 1 to 8 and the foundation step in `reports/`: not read; none says where Slice 9's size would lie, since no agent ran it.
- `src/browser/view/rule-panel.tsx`, `rule-pick.tsx` and `rule-sentence.ts` at the head: measured only.

**Searches not found or unclear:**
- The report of an agent of Slice 9 that `too_large.md` asks the planner to read: none exists, because the slice was found too large by the size script before dispatch; where the size lay was taken from the script's measure.
- Where the state of the open row of the window will stand after Slice 9 — in `rule-panel.tsx` or in `condition-field.tsx` — is unknown until Slice 9 is made, so Slice 10 keeps `rule-panel.tsx` in its *Change* for the opening of a new row.

## Working copies

The directory `.runs/planner/` of the worktree held the script of the split and a copy of the plan before it. Both were removed (`rm -rf` by the directory's full path) before return. No worktree or clone was made, and no file but `plan.md`, `plan-size.md` and this report changed.
