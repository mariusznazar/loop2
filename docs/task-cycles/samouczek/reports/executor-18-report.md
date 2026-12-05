# Executor report — slice 18 (tests of the health cell as a button)

**Status:** done with concerns

One concern: the shared-controls case of the health cell passes already at this slice, not after
Slice 19 as the plan's *Checks* expect. Details under "Checks" and "Choices".

## Commit and files

- Commit `88896d74` on `task/samouczek` (base `62b3a3db`), two files, by path:
  - `tests/view/body-row-cells.test.mjs`: 11 lines changed (5 in the case of the four cells, the
    *Goal* lines 271–277 and the tag expectation).
  - `tests/view/shared-controls.test.mjs`: 79 lines changed (51 added, 39 removed in the commit
    total of 51 insertions and 39 deletions across both files). The case at lines 896–960 that
    held the health cell as a static `div` with a transparent frame is replaced by a case that
    draws the health cell as the shared button of the kind `value-cell`; the import of
    `ValueCellParts` is removed, as nothing uses it now.

## What changed

- `body-row-cells.test.mjs`, the case "each cell holds its name and number … ; all four are
  buttons" (was "three are buttons and health is none"): the expected tags are four `BUTTON`s.
  Health keeps its parts `value-cell-head` and `value-cell-bar`, with no note, as D-337 gives. The
  comment above the case no longer says that health is no button. The `decision:` lines quote the
  words D-337 now holds ("…and so is the health cell, which also shows a creature's blow, as D-450
  gives") and D-44 ("The health cell is of that kind too (D-337).").
- `shared-controls.test.mjs`, the case "the health cell is a button of the kind of a cell of the
  body row, framed in control-border like the others, and says whether its explanation stands
  open": the health cell is drawn with `ReactButton` `kind: "value-cell"`, `expanded: false`, and
  checked to be a `BUTTON` with `aria-expanded="false"`, the parts `value-cell-head` and
  `value-cell-bar`, the frame `var(--frame-width) solid var(--control-border)` (read with
  `lastDeclared(…, "border-color", "border")`, as the neighbouring case reads it), the padding and
  the display of the satiety cell, the name in `text-label`, the bar in `highlight` and the fill in
  `positive`. The `decision:` lines quote D-337 ("…and so is the health cell, which also shows a
  creature's blow, as D-450 gives") and D-44 ("The health cell is of that kind too (D-337).", and
  "Its frame stands in `control-border`, as that of the plain button does").

## Checks

Each command run from the worktree root; exit codes as the shell reported them.

1. `npm test -- tests/view/body-row-cells.test.mjs` — exit 1. Expected failure until Slice 19:
   8 pass, 1 fail. The failing case: "each cell holds its name and number … ; all four are
   buttons" — `Error: expected ["BUTTON","BUTTON","BUTTON","BUTTON"], got ["BUTTON","BUTTON","DIV","BUTTON"]`
   at `tests/view/body-row-cells.test.mjs:283`. The failure is the assertion failing for the
   expected reason: the health cell is still a `DIV`.
2. `npm test -- tests/view/shared-controls.test.mjs` — exit 0 on the final run, 76 of 76 pass.
   Runs before it: exit 1 twice, both from my own assertion mistakes and both fixed in the test
   before the commit: first `lastDeclared(…, "border-color")` returned `null` for the frame
   (the frame is the `border` shorthand, `styles.css:319`); then `border-top-color` also returned
   `null`. The final form reads `border-color` or `border`, as the neighbouring case does.
3. `python -B .the-way/elements/common/foundation_check.py` — exit 0, prints `0 errors`. This ran
   after the decision lines were final; the later edits changed only assertion code.
4. `./node_modules/.bin/prettier --check` on the two files — exit 0, "All matched files use
   Prettier code style!"
5. `./node_modules/.bin/eslint` on the two files — no messages printed. The exit code was not
   captured reliably in the shell line used, so this is recorded as "no messages", not as a
   verified exit 0.

Not run: the whole gate and `npm test` with no file (out of the handoff's scope). Also not run:
the full `npm test` of the browser-view part; the slice's *Checks* do not name it.

## Own-work check

Requirement (D-337, D-44 as the plan's Foundation entries 4 and 5 rewrite them): the health cell is
a button of the kind of the other three cells, framed in `control-border`, and says by
`aria-expanded` whether its explanation stands open.

Check: the body-row case above, which must fail on a `DIV` health cell until Slice 19. It does.
The shared-controls case holds the shared button, which exists already; it passes.

## Deviation to decide

The plan's *Checks* say both files fail on the health cases until Slice 19. Only
`body-row-cells.test.mjs` does. The shared-controls case draws `ReactButton` directly, and
`ReactButton` already supports `value-cell`, so it cannot fail for health before Slice 19.

- Keep as is (my recommendation): the failing check of health sits in the body-row case, which
  reads the real body row, and the shared case guards the shared kind against drift. Cost: if
  Slice 19 is reverted, only the body-row case catches it, which is enough.
- Alternative: make the shared case draw the health cell through the body row's own component,
  `src/browser/view/body-row-cells.tsx`. That is the body-row file's job, and it reaches beyond the
  slice's *Change*.

The orchestrator decides; I made no change for it.

## Choices

- Removed the `ValueCellParts` import from `shared-controls.test.mjs`, because its only use was the
  static-cell case that this slice replaces. Rejected: keeping it as an unused import.
- Kept health's children as head and bar, with no note, since D-337 says health stands with no note.
- Retitled the body-row case to "all four are buttons" rather than adding a second case.

## Other places that state what changed

Search: the strings `three are buttons`, `health is none`, `which is no button`, `health cell is no
button`, `value-cell-static` across `tests/`, `src/`, `guidelines/`, `foundations/`.

- Changed in my Change: both test files, every place listed above in them.
- Named, not changed (outside my *Change* or product code that Slice 19 owns):
  - `tests/view/body-row-explanation.test.mjs:195` — comment "Breaks: the health cell is no button…".
    Not in my *Change*; not changed.
  - `src/browser/view/body-row-cells.tsx:166` and `:205` — comments "the health cell, which is no
    button" and "or for health, which is no button, the same parts in a block"; `:184` renders
    `className="value-cell-static"`. Product code, Slice 19.
  - `src/browser/styles.css:479` and `:500`, `src/browser/run-screen.css:914`, `:943`, `:948`,
    `:952`, `:962` — the `.value-cell-static` rules. Product, Slice 19.

## Reach beyond the dispatch

- `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/styleguide-browser-view.md` (whole),
  `src/browser/AGENTS.md` (whole), as the handoff's *Read* names them.
- `foundations/part_map.md` lines 3–33, `foundations/decisions.md` D-337 (11797–11925) and D-44
  (5193–5217), as named.
- `.the-way/task-cycle/change/SKILL.md` and `slice.md` (whole); `ui_check.md` and `walkthrough.md`
  not read: the change alters no screen and no user-visible behaviour, only test files.
- `.runs/task-cycles/samouczek/task.md` lines 41–42 only, as the handoff copies them.
- The user's `git.md` rule, read before the commit, because the hook asked for it.
- `tests/view/shared-controls.test.mjs` lines 1–40, 470–530, 640–650, 690–735, 870–985 and a grep
  of the file; `tests/view/body-row-cells.test.mjs` lines 120–122 and 240–320.

## Working copies

No worktree or clone was made. The test runs wrote logs to `.runs/executor-18/` (`brc.log`,
`sc.log`, `sc2.log`, `sc3.log`). Those logs are removed before the return; the outputs that matter
are quoted above.

## Unread material

- `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/styleguide-browser-view.md`,
  `src/browser/AGENTS.md`: read whole.
- `foundations/decisions.md` D-337 and D-44: read whole.
- `foundations/part_map.md` lines 3–33: read.
- Other passages: none.

## Searches not found or unclear

- None of the searched strings remain in my two files.
- Unclear: whether `npm test` on the whole browser-view part is required before merge. Not my stage.
