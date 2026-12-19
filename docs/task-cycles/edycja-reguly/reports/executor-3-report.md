# Executor report — slice 3, "Two roles of a bracket in the tokens"

**Status:** `done with concerns`

Concerns: the kitchen-sink page was not looked at in a browser (see own-work check), and the foundation check exits 1 on errors in files this slice does not change.

## Commits

- `7ae1ad04` feat: :sparkles: give a bracket of a condition its two roles in the tokens (branch `task/edycja-reguly`)

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/tokens.css` | 2 | 0 |
| `tests/invariants/test_design_token_contrast.py` | 22 | 2 |
| `src/browser/kitchen-sink/role-samples.tsx` | 4 | 2 |

What changed:

- `tokens.css`: `--bracket: #332a22` (background, the mockup's value from `makiety_interfejsu/program.html` lines 10 and 101) and `--bracket-border: #82725d` (frame), each with a `Source:` comment after its `;`.
- `--bracket-border` value: the first step of the hue and saturation of `#6e604f` (HSL, H 32.90, S 0.1640) that reaches 3:1 on all three of `bracket`, `highlight` and `panel`. The step is `#82725d`, with ratios 3.019:1, 3.369:1 and 3.793:1. The handoff said "about #82725e"; `#82725e` gives 3.022:1, which also passes, so the lightest-passing step `#82725d` was taken. The probe is kept at `a file the executor wrote by a path slip into the main checkout's ignored folder`.
- Contrast test: `bracket` added to the text-role pairs (4.5:1), `focus` on `bracket` (3:1), `bracket-border` on `bracket`, `highlight` and `panel` (3:1). Two made-up-token cases added. The docstring sentence was extended. `PASSING` gained `bracket` (`#000000`) and `bracket-border` (`#808080`).
- Kitchen-sink: `bracket` (kind background, so it is also one of the surfaces for the text samples) and `bracket-border` (kind other, a swatch) added to `ROLES`; the comments now say 36 roles and six background roles.

## Checks

Test first (written before the tokens):

- `npm test -- tests/invariants/test_design_token_contrast.py`, run before the tokens, **exit 1**. Failure for the expected reason: `--bracket is declared 0 times, not once` and `--bracket-border is declared 0 times, not once`, from `test_token_file_keeps_every_pair`.

After the change:

- `npm test -- tests/invariants/test_design_token_contrast.py`, **exit 0** (5 tests OK).
- `npm test -- tests/invariants/test_design_token_sources.py`, **exit 0** (2 tests OK).
- `npm test -- tests/invariants/test_browser_view_token_values.py`, **exit 0** (4 tests OK).
- `npm test -- tests/invariants/test_application_build_kitchen_sink.py`, **exit 0** (3 tests OK, 13.9 s).
- `npx prettier --check src/browser/tokens.css src/browser/kitchen-sink/role-samples.tsx`, **exit 0**.
- `python -B .the-way/elements/common/foundation_check.py`, **exit 1**, 204 errors. None names `src/browser/tokens.css`, `tests/invariants/test_design_token_contrast.py` or `src/browser/kitchen-sink/role-samples.tsx`. The errors are in other files, such as `tests/sim/condition-marks.test.mjs`, `tests/view/condition-lines.test.mjs` and `foundations/invariants.md:1488`, and are later slices'.

Not run: the full `npm test` (held back by the cycle, per the handoff).

## Own-work check

- Requirement: the two roles exist in `tokens.css` with sources, every pair of foundation row 21 and the name test of row 31 hold, and the kitchen-sink page shows both roles.
- Check: the contrast test reads both roles by their own names (row 31 path, `role_values`), checks all pairs, and fails when a role is missing (the run before the tokens). The kitchen-sink build test passes.
- Not performed: a browser look at the kitchen-sink page with a screenshot. `ui_check.md` asks for one when a screen changes. The slice's *Checks* do not list a browser check, the page is a developer page and not a player screen, and no screenshot was taken. The orchestrator should decide whether this needs a check.

## Walkthrough

`walkthrough.md` not read. The change alters no behaviour a user sees in the running product: `--bracket` and `--bracket-border` are not used by any player screen yet, and the kitchen-sink page is a developer page.

## Reaches beyond the dispatch

- Read whole: `guidelines/styleguide-browser-view.md` (1–1746, in two reads), `guidelines/coding.md`, `guidelines/testing.md`, `src/browser/AGENTS.md`, `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `ui_check.md`, and the full test and source files this slice changes.
- Read by range: `foundations/invariants.md` 476–517 (rows `browser-view-token-values`, `design-token-contrast`, `design-token-sources`), `foundations/decisions.md` 5166–5192 (D-40), 5208–5228 (D-42), 5312–5326 (D-48), `task-frozen.md` 45–55, 94–95, 164–188, 299–306.
- Read outside the handoff, because a rules hook required it: `a note of the author's private notes` (before the probe script) and `a note of the author's private notes` (before the commit). The git rule's message convention and explicit-path `git add` were followed. The commit author shows `the owner's private commit address`, the rule's address for this account; it was not changed.

## Other places that state what changed

Searched the tracked files (excluding `.the-way`) for the role count, "34 roles" and "table Roles":

- `src/browser/kitchen-sink/role-samples.tsx` lines 3, 9 and 12: the table-Roles comments, changed (count 34 to 36).
- `src/browser/kitchen-sink/kitchen-sink.tsx` line 5: names "every role of the styleguide's table Roles". Not changed; it stays true.
- `tests/invariants/test_browser_view_token_values.py` lines 54 and 302: refers to the styleguide's table Roles. Not changed; the test passes.
- **Named, not changed (outside the *Change*):** `guidelines/styleguide-browser-view.md`, table Roles (around lines 14–49). It has no rows for `bracket` and `bracket-border`. The task's Q7 answer expects those two rows. The file is not in this slice's *Change*; the orchestrator should send it to a later slice or to the foundation step.

## Defects left uncorrected

none

## Unread material

- `walkthrough.md` (see above).
- Nothing else named by the handoff was left unread.

## Searches not found or unclear

- No test named in the plan checks the styleguide's table Roles against `tokens.css`; the row 31 name check is inside `test_design_token_contrast.py` (`role_values`). Noted only; the check works.
- The foundation check's 204 errors were not all traced to a cause; the three files of this slice show none.

## Working copies

- The probe script and the run outputs were made under `.runs/executor-3/` in this worktree. The probe script was kept as `a file the executor wrote by a path slip into the main checkout's ignored folder`. The directory `a scratch folder of the main checkout` was removed (`rm -rf` by its full path, confirmed gone). No git worktree was made, so none needed removing.
