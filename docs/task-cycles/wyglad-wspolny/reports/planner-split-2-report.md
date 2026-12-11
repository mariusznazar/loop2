# Planner report — second split of slice 8

Status: done with concerns

Work at head 1c89aaae, after `reports/executor-8-report.md`. `docs/task-cycles/wyglad-wspolny/plan.md` is edited and `plan-size.md` is written anew. No code, test, gate, walk or commit.

## The cut

Order in the plan: 8, 20, 21, 19.

| Slice | Holds | Files | Estimated tokens | Depends on |
|---|---|---|---|---|
| 8 — the sections of the screen Postać | title, cards, section and group headings | 5 | about 136 000 | 5, 7 |
| 20 — the links and the buttons | „Wybierz mapę →”, „← Siedziba”, „Kup” | 5 | about 143 000 | 8 |
| 21 — the cells of the gear pick | padding and radius of the cells | 4 | about 130 000 | 8, 20 |

- Every requirement of slice 8 stands in one of the three. The orchestrator's line from slice 7 is in 8, the one from slice 4 in 20; *Model* is `same` with the orchestrator's reason in each. Slice 19 now depends on 20 too.
- Three parts and not two: with the gear cells inside slice 20 the script read it as too large (about 176 000), since the cells need a rule in `src/browser/styles.css`; their padding of 8 px and 12 px is not the 7 px and 10 px every pick cell has today.
- The estimates cannot go much lower by cutting further: the guidelines and the play skill alone are about 73 000 tokens of every part.
- The places that named slice 8 are updated: rows 1, 6, 14, 17, 27 and 29 of *Foundation entries* and the coverage rows of To do 4, 7, 14 and 17.

## Concerns

1. `reports/executor-8-handoff.md` lists, above the slice's section, other ranges of the styleguide and of `styles.css` than the section does: the section's ranges were already those at 1c89aaae and appear to have been shifted once more. Its „1765–1979, the screen Postać” holds the program editor and the window of a rule, which is what the executor read in place of the rule it needed; „676–736” of `styles.css` is not the main button (460–520). The *Read* of slices 8, 20, 21 and 19 is at 1c89aaae and each Goal says so: take it as it stands, and find by name what an earlier part moved.
2. The ranges of slices 9-17 in the plan are those of the base a2d43a64 and do need the shift.
3. `slice_size.py` exits 1 for slices 3, 5, 6 and 7 alone, which are made already.
4. Slice 20 and slice 19 stand at about 143 000 and 146 000, close to the limit; walks and further reading are not measured.

## Guidelines

Missing or uncertain: none new. The order against the styleguide's order-of-work example is as before.

## Reaches beyond the dispatch

`.the-way/task-cycle/plan/too_large.md`, whole; `reports/executor-8-handoff.md` in the two places that list the reading; at 1c89aaae, in part: the screen's rule of the styleguide, the classes of a place, of the pick cell and of the main button in `src/browser/styles.css`, the size tokens of `src/browser/tokens.css`, the rules of the links, the headings and the gear pick in `src/browser/character-screen.css`, and the case names of `tests/view/character-gear-pick.test.mjs`.

## Working copies

`.runs/planner/` held short scripts that edited the plan and counted lines. The directory was removed. No worktree, clone or screenshot was made.

## Open questions

None.

**Unread material:** `plan.md` was not read again whole: slices 8, 21 and the lines that name slices 8, 20 and 21, the others as in my earlier reports. `reports/executor-8-handoff.md` in part, as above. `guidelines/testing.md` and the other guideline files were not read again.

**Searches not found or unclear:**

- Unclear: whether the ranges the executor's handoff lists above the slice's section were meant to differ from the section's own (concern 1).
