# Planner report — split of slice 8

Status: done with concerns

Work at head 1c89aaae. `docs/task-cycles/wyglad-wspolny/plan.md` is edited and `plan-size.md` is written anew. No code, test, gate, walk or commit.

## The cut

| Slice | Holds | Files | Estimated tokens | Verdict |
|---|---|---|---|---|
| 8 — the screen Postać | title, cards, section and group headings, „Wybierz mapę →”, „Kup”, „← Siedziba”, gear pick cells | 6 | about 143 000 | fits by ranges of `tests/view/character-screen.test.mjs` |
| 19 — the collapser at the tree rows of Postać and Wiedza | To do 10-11 for the tree rows of both screens | 6 | about 146 000 | fits |

- Slice 19 stands right after slice 8 and depends on slices 5, 7 and 8, since it shares `character-trees.tsx`, `character-screen.css` and the test of Postać with slice 8. The „▸” of the tree rows stands until slice 19, with no test left failing between them.
- The orchestrator's lines of slice 8: those from slices 4 and 7 stay in 8, the one from slice 5 is in 19; the range of D-416 in *Read* went to 19. The line reference of „← Siedziba” is kept as written.
- *Read* of both slices names the styleguide and `src/browser/styles.css` by the lines they have at 1c89aaae; slice 8 also gained the rules „Main button, secondary action and tab” and „Section headings, group headings and cards”, the large and main variants of the button and `test_design_token_sources.py` in *Checks*, since it changes the token file.
- Updated places: the Goals of slices 5 and 7 that named slice 8, rows 12, 13 and 17 of *Foundation entries*, and the coverage rows of To do 11, 14 and 17.

## Concerns

1. `slice_size.py` still exits 1: slices 3, 5, 6 and 7 report `too large`, because the files they changed have grown. They are made already, so the plan keeps them as they stand. No slice still to be made is too large.
2. Both parts stand near the limit, and the walks and further reading are not measured. Slices 10, 12 and 13, still to be made, stand at about 148 000-150 000.
3. The line of *Change* of slice 18 holds a doubled separator „· ·”; the script reads it, and I left it, since it is no part of this split.

## Guidelines

Missing or uncertain: none new. The order against the styleguide's order-of-work example is as before.

## Reaches beyond the dispatch

At 1c89aaae, in part: the headings and the lines on the collapser of `guidelines/styleguide-browser-view.md`, the rules of the main button and of the collapser in `src/browser/styles.css`, the case names and quotations of `tests/view/character-screen.test.mjs` and `tests/view/knowledge-screen.test.mjs`, the rule names of `src/browser/character-screen.css`, the output of `foundation_check.py` (12 broken quotations of D-44 and D-274, none of D-199), and the sizes of the files of the two slices.

## Working copies

`.runs/planner/` held short scripts (character counts, the edit of the plan) and the output of the foundation check. The directory was removed. No worktree, clone or screenshot was made.

## Open questions

None.

**Unread material:** none of what the message names was left unread in the parts it concerns; of `plan.md` I read slices 7, 8 and 18, slice 17, the coverage table and the lines that name slice 8, not the other slices again.

**Searches not found or unclear:**

- None.
