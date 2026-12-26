# Executor report, slice 9

**Status:** done

## Changes
- `guidelines/styleguide-browser-view.md`: +11 / -30 lines.
- Commit `120283a2a873ce6a5dd5e8f0db6db6aaef847478` on `task/skrocic-przewodnik-wygladu`, not pushed.
- `reports/removed-sentences.md` (outside git): new section "Slice 9", 49 entries, quotes checked against the slice's base.
- Length in Unicode characters, whole file: 135386 before, 129123 after. General rules: 85761 before, 79498 after.
- By section: the header sentence on the template of the-way (D-38); the program editor (the *Bad* line now `none`, the file lists, several bullets removed or shortened); the hints (both paragraphs, two bullets removed, two shortened); the style (the paragraph on materials and scripts); the example "Mockups" (its last sentence). "Where in code", the example "Plan of a user-interface change" and the proportions, outlines, shades and palettes are unchanged.

## Checks
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings, 157 info.
- `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_guideline_tables.py`, in background, on the final file: exit 0, 2 tests. 19.4 GB of memory was free before the first run of it.
- `git diff -U0 HEAD~1 HEAD -- guidelines/styleguide-browser-view.md`: no `### ` line removed or changed; the hunks stand in the header, the program editor, the hints, the style and "Mockups", all sections of this slice.
- Not run: every other test of `npm test` and the full gate (the handoff forbids the full gate on this computer). No browser was started: the change alters no user-visible behaviour, since it edits a guideline only.

## Own-work check
The requirement most likely unmet: each removed sentence stands elsewhere and that place covers the same cases. Checked: a script compared every quoted test case name of the slice's entries with its test file (all found after one vague entry was given exact names), and I read the bindings of D-529, D-536 and D-286 and the case of „+ nawias” in `tests/view/condition-window.test.mjs` again. It showed one shortening of mine narrower than the original (the open row after a deletion, „gdy fokus idzie na „+ warunek”” in place of „inaczej pierwszemu”); it now keeps the original words.

## Choices, the way rejected, and the cost if wrong
- „Zdanie bez przycisku … zostaje przyciemnione” removed: D-529 says the rest of the page lies dimmed, and only the loss sentence and the warnings stand light. Rejected: keeping it. If wrong, the case of the confirmation sentence is read by inference only.
- „Gotowych plików nie poprawia się ręcznie” removed: the two tests of the committed pictures fail after a hand edit, and `loop2-scene-art` says it too. Rejected: keeping it. Cost if wrong: small.
- The style keeps its pointers to the pictures and to „A new worn thing”, because the skill sends the drawer to this section. Rejected: removing them as state of the code.
- Kept although partly paraphrased in comments of `src/browser/program-panel.css`: the bullets on the connective column, „W nawias” of a list, the open row, the touch field of the mark and the explanation. Rejected: removing what a comment names the rule for.
- The sentence of „When to read” that restates D-38 removed; the first sentence stays as the required section.

## Reaches beyond dispatch
- Decisions read that the section does not give: D-181 (place of the trip position's buttons), D-539 (materials and laying of layers), D-547 (the words of a gone element), D-39 and D-42 where named in the list. Entries in `foundations/decisions.md`, read only.

## Working copies
`.runs/executor-9/` of the worktree held `base.md`, `edit.py`, `entries.py`, `measure.py` and `cases.py`. All removed by full path, and the directory with them.

## Other places that state what changed:
Searched `src/`, `tests/`, `scripts/`, `foundations/`, `.claude/skills/`, `.agents/skills/` for the rule names and words of removed sentences. Both copies of `loop2-scene-art/SKILL.md` point at the style section for the style, which it still holds. Comments in `src/browser/program-panel.css` name the program editor rule for what it still states or what its decisions state. None needs a change.

## Unread material:
`plan.md` beyond this slice's section; `cycle.md` and other agents' handoffs and reports, as the handoff says.

## Searches not found or unclear:
None that bears on a removal.

## Problems observed
None.
