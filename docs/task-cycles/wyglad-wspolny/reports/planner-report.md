# Planner report — wyglad-wspolny

Status: done with concerns

- Plan: `docs/task-cycles/wyglad-wspolny/plan.md` — 17 slices; 31 rows of the table of foundation entries (23 entries, invariant included, and the 8 rows of *Settlements to record* as styleguide text).
- Size report: `docs/task-cycles/wyglad-wspolny/plan-size.md` — exit 0, every slice fits; slices 3-11, 13 and 15 fit by ranges of one file.
- No test, gate, build or walk was run. No open design choice and no reserved choice was found. No slice has a *Risk* other than `none`: none changes a file the part map names as a trust boundary of `browser-view`, and none holds an operation that cannot be undone.

## Concerns

1. A `browser-view` slice cannot read the styleguide whole: with `guidelines/testing.md` (about 104 000 characters) and `guidelines/coding-browser-module.md` it is over the limit of one agent before any code. The plan names ranges (Choice „styleguide by ranges”). `AGENTS.md` of the repository says to read the styleguide before changing a file of `browser-view`, so the handoffs of the slices should say that the ranges stand. The ranges are lines at the base; Slices 1 and 2 rewrite the file, so every later slice finds its rules by their headings.
2. Many slices stand close to the limit: Slice 12 at about 148 000 estimated tokens, 13 at 146 000, 6, 8 and 10 at about 145 000. Walks and the reading of further code are not measured. Likeliest to prove too large: 4, 5, 6, 10.
3. The foundation step breaks quotations in test files. `reports/planner-quotes.txt` lists the quotations of the changed entries that do not stand in the projected wording; it is a candidate list, not a result: where the writer keeps today's sentence (Choice „quoted passages”), the quotation holds. Surely moving: the first sentence of D-44 (about ten files), D-40 on `window-frame` and `hint`, D-42 on `window-frame`, D-274 on „Puść w pętlę”. Each slice moves those of its test files; Slice 17 moves the rest and ends with a clean foundation check.
4. The task worktree holds no `node_modules` and no `.runs/quality-venv`; the first slice that runs a test installs the dependencies (`npm ci`).
5. To do 16 does not name the styleguide rule „Nothing scrolls to the side in the phone layout”, which the bar of tabs of To do 8 would make false; Slice 1 changes it, on the projected D-396.
6. The projected D-276 settles the colour of an unchosen tab only in its *Rationale* (`text-secondary`), and today's styleguide says `text-label`. The plan takes `text-secondary` (Choices); the writer of Foundation entries, row 7 should not word the entry otherwise.
7. Slice 17 may change `src/browser/styles.css` and two test files alone; a fault its walk finds in another stylesheet comes back to the orchestrator for an owner.
8. The contrast of the menu bar's text beside the shadow of the end-of-run window is computed in the task, not measured; Slice 10 checks it in a browser (To do 3).

## Guidelines

- Read whole: `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`, `src/browser/AGENTS.md`.
- Missing: none. Uncertain: concern 5. The styleguide holds no rule yet for the states of a collapser, a switch of a setting or a bar of tabs; Slice 1 writes them.
- Order against the styleguide's order-of-work example (environment, values at their source, one screen, its states; an example, no rule): the plan writes the styleguide first, then the values in the token file, then the shared controls, then screen by screen. There is no step of environment.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-41 whole (lies between named entries), D-425 whole (size of functions and files), the ranges of D-285 and D-294 located for the *Read* of slices.
- `foundations/invariants.md`: `icon-file-content`, `icon-credits`, `function-and-file-size`, `content-identifiers` and the source-rule invariants, for the checks of slices.
- Product code and tests under `src/browser/` and `tests/`, in part, to cut the slices and measure two functions near the limit of D-425 (`TripPlanView` about 199 lines, `EndWindowView` about 185, counted by a rough script, not by ESLint).
- `.the-way/task-cycle/slice_size.py`, `.the-way/task-cycle/remarks_check.py` (head), `.the-way/task-cycle/plan/too_large.md` (head), `.the-way/product-guidelines/reading.md`, `.the-way/product-guidelines/styleguide/SKILL.md`; the file listings and sizes of `product-guidelines/styleguide/` and `product-guidelines/coding/`.
- The plan, size report and planner report of the cycle of `specjalizacja-w-drzewach` from commit 34735188, in part: another task's record, read for how this repository sizes the reading of the styleguide and treats quoted passages.

## Working copies

`.runs/planner/` held short scripts (character counts, the list of quotations, function sizes, edits of the plan), their outputs and an extract of the earlier plan. The list of quotations was kept as `reports/planner-quotes.txt`; the directory was then removed. No worktree, clone or screenshot was made.

## Open questions

None that blocks the plan.

**Unread material:** the project definition — read in part: the projected entries on the accent, D-39, D-44, D-274, D-276, D-277, the collapser, the shared controls, the three terms and the invariant `design-token-contrast`; D-40 and D-42 only in their first lines (their binding parts as the task quotes them); D-27, D-180, D-199, D-261, D-275, D-279, D-298, D-311 and D-396 not read there beyond what the task quotes and a script compared with the quotations of tests. `.claude/skills/loop2-play/SKILL.md` — its headings alone; it is named in the *Read* of every slice with a walk.

**Searches not found or unclear:**

- Unclear: `.the-way/product-guidelines/reading.md` gives each guideline file whole, and `task-cycle/slice_size.py` limits a slice to 150 000 tokens; for the browser view of loop2 the two cannot both hold, and no rule says which yields.
- Unclear: To do 5 gives a closed list of section headings that names neither the heading of a form on the login card, nor the name of a map on its card, nor „Zabierz” and „Wynieś”, nor the headings of the sections of a pick; the plan's choices for them stand under *Choices*.
- Unclear: whether the projected D-276 settles the colour of an unchosen tab (concern 6).
- Not found: `node_modules` and `.runs/quality-venv` in the task worktree.
