# Executor report — slice 8 (task mapy): the values of the screen Mapy in the token file, and the dimmed circle's pair

**Status:** `done with concerns`

## Commits (branch `task/mapy`, after base `1726af89`)

- `a93cebb1` — test: the pair of the dimmed circle in the contrast check, its share read from the token file, failing until the file holds the share. Changed: `tests/invariants/test_design_token_contrast.py` (+82, −6).
- `649386cf` — feat: the values of the screen Mapy in the token file, each with its source, and the share of the dimmed circle. Changed: `src/browser/tokens.css` (+57, −0).

## Checks

- Failing run first (on `a93cebb1`, before the token file held the share): `npm test -- tests/invariants/test_design_token_contrast.py`, exit 1, 2 failures with `--dimmed-circle-share is declared 0 times, not once` (in `test_dimmed_circle_keeps_its_pair` and in `test_token_file_keeps_every_pair`). Kept as `.runs/task-cycles/mapy/reports/executor-8-red-run.txt` (exit 1 at its end).
- After `649386cf`:
  - `npm test -- tests/invariants/test_design_token_contrast.py`: exit 0, 5 tests OK.
  - `npm test -- tests/invariants/test_design_token_sources.py`: exit 0, 2 tests OK.
  - `npm test -- tests/invariants/test_browser_view_token_values.py`: exit 0, 4 tests OK.
  - `node node_modules/prettier/bin/prettier.cjs --check src/browser/tokens.css`: first run exit 1 (Prettier broke three long `rgba(...)` declarations); I applied Prettier's own output (only those three declarations changed), then exit 0.
  - `python -B .the-way/elements/common/foundation_check.py`: exit 1 with 186 errors, all of the form "the quotation stands in no binding sentence of `D-nnn`" in test files I did not change (`tests/view/*.test.mjs`). None names `design-token-contrast`, `tokens.css` or the contrast test, so the slice's check "no report about `design-token-contrast`" holds. I did not run the foundation check on the base, so the 186 are not measured as pre-existing; they are unrelated to the two files of this slice.
- Not run:
  - full `npm test` and the CI run, held back by the cycle;
  - ruff format and lint of the test file: `.runs/quality-venv` does not exist in the worktree (created only by a full test run), so the quality check did not run; the file's lines are within 100 characters except lines already there before my edit.
- Measurements of the dimmed pair (independent script in `.runs/executor-8/`, removed later), accent and positive mixed with panel `#1c1814`: accent 5.856:1 at 0.8, 4.780:1 at 0.7; positive 4.965:1 at 0.8, 4.505:1 at 0.75, 4.077:1 at 0.7. The file's share 0.8 passes for both; the control case uses 0.7 for the failing case, where positive falls under 4.5:1.
- No walk: no screen reads the new values before Slice 11 (the slice's *Checks* and *Goal* say so). `ui_check.md` and `walkthrough.md` were not needed: the change alters no screen.
- Long checks: none over 15 minutes.

## Files changed

- `src/browser/tokens.css`: 57 lines added, none removed: one declaration per line, each with its `Source:` comment on the line of its `;`, in a new block of the `:root` rule before the glow of Otulina. The values are listed below.
- `tests/invariants/test_design_token_contrast.py`: the dimmed pair (`dimmed_findings`, `share_value`, `ratio_of_luminances`, `luminance_of`, `channels`), the constants `DIMMED_SHARE`, `DIMMED_ROLES`, `DIMMED_BACKGROUND`, `SHARE`, a made-up `DIMMED_SHARE: "1"` in `PASSING`, and two tests: `test_dimmed_circle_keeps_its_pair` (on the file) and `test_control_dimmed_circle_at_its_share_and_below` (0.8 passes, 0.7 flags `--positive` at 4.077:1).

Values added (names as in the file), each read from mockup M at the line the source gives, except where noted:

- strip: `--realm-strip-height` 200px, `--realm-strip-height-phone` 180px (mapy.html 193–194); `--realm-fade-width` 56px (199); `--realm-picture-brightness` 0.5 (195); `--realm-picture-brightness-locked` 0.3 (agent's choice, row 12); counter: `--realm-count-background` rgba(0,0,0,0.6), `--realm-count-text` #ffffff, `--realm-count-padding-block` 2px, `--realm-count-padding-inline` 10px (202);
- region bar: `--region-bar-width` 140px, `--region-bar-height` 6px (184); requirement: `--requirement-bar-height` 6px (111), `--requirement-label-width` 120px (311);
- page top: `--map-hero-height` 180px, `--map-hero-height-phone` 120px (97–98), `--map-hero-shade` rgba(0,0,0,0.85) (99); `--map-side-column-width` 380px (102);
- circle and label: `--map-node-size` 48px, `--map-node-size-phone` 40px (159, 169), `--map-node-frame-width` 3px (160), `--map-node-label-width` 120px, `--map-node-label-width-phone` 84px (203–204), `--map-node-label-size` 12px, `--map-node-label-size-phone` 11px (165, 169);
- path: `--map-path-colour` rgba(255,240,220,0.5), `--map-path-width` 2px, `--map-path-dash` 6 5 (281);
- phone bar: `--map-phonebar-padding-top` 10px, `--map-phonebar-padding-inline` 12px, `--map-phonebar-padding-bottom` 14px (128);
- character tile: `--character-tile-picture-size` 40px, `--character-tile-sheet-width` 240px, `--character-tile-sheet-height` 60px, `--character-tile-shift-x` −10px, `--character-tile-shift-y` −20px (Choices, "picture on the tile", and mapy.html 117); `--character-tile-picture-dim` 0.5 (agent's choice, row 11); `--character-mark-size` 18px, `--character-mark-frame-width` 2px (119);
- dimmed circle: `--dimmed-circle-share` 0.8 (Q6.1 c1, accepted 2026-12-11).

## Other places that state what changed

- Searched the repository's tracked files (outside `.the-way`) for the new token names `dimmed-circle-share`, `realm-strip-height`, `map-node-size`, `character-tile-sheet`: the hits are only `src/browser/tokens.css` and `tests/invariants/test_design_token_contrast.py`. No other file states these values or the contrast pair. Nothing outside my *Change* was changed.
- The invariant `design-token-contrast` in `foundations/invariants.md:498-507` already states the dimmed pair (this slice does not edit it); the test now implements it.

## Choices made and their cost

- **Values the Goal said to read from an existing token.** The Goal says a value an existing token already holds is read from it and not written again. I applied that to the tile's gap and paddings (8 px and 12 px: `--space-s`, `--space-m`) and its radius (8 px: `--radius-character-card`) by not writing them. I did not apply it to these equal values, which I wrote as new tokens, each for its own element: the two 6 px bars (`--chest-bar-height` holds 6 px), the round mark's 18 px (`--gear-wear-icon-size` holds 18 px), its 2 px frame (`--bar-width`, `--focus-width`), the counter's 2 px and 10 px (`--explain-padding-*` hold them), and the bar's 12 px and 14 px. Cost: if the reviewer reads the Goal's rule literally, these six-odd tokens must be deleted and their users pointed to the existing names; the screens of Slices 9–21 would then name a chest or gear token for a region bar. Please say which reading holds.
- **Padlock strip darkness 0.3 and the tile's dim 0.5** are the agent's choices (rows 12 and 11). Nothing bounds them but "darker than the open strip", and no one has looked at them in the game: no walk before Slice 11. Cost: if they look wrong in Slice 11, they change one value each.
- **Path colour as `rgba(255, 240, 220, 0.5)`** is taken from the mockup as written; it is a translucent colour, not a role. It is outside the contrast check (no pair).

## Unread material

- `guidelines/styleguide-browser-view.md` ranges of the *Read* that I did not read: `12-168` (Roles, "No value in place of a design token"), `198-290` (Contrast of every pair), and `1359-1558` (The screen Mapy). I read `673-786` (Every value with its source and the start of the kitchen-sink section) only.
- `guidelines/testing.md`: I read lines 1–335; lines 336–511 (the rest of the rules, including the test-level and behaviour rules after "Trust boundaries") were not read.
- Plan's *Foundation entries* rows 35–37 and 47–49: I did not read these rows as text (I found them by search only). I read the entries they name whole: D-499, D-40, D-42, the invariant `design-token-contrast` and the invariants `browser-view-token-values` and `design-token-sources`. D-149, which row 49 names through *Settlements* row 12, is not read.
- The task's *To do* list (`task.md` 29–63), read through; the *Questions carried to cycle* at `task.md` 245–248 and the *Settlements to record* rows 3, 11–14 at `task.md` 614–625 read as the slice gives them.
- `.runs/task-cycles/mapy/task.md` 137 (the Q6.1 c1 text the slice quotes): I read the slice's own quote and the *Settlements* row 9 instead.
- `.the-way/task-cycle/change/ui_check.md` and `walkthrough.md`: not read; the change alters no screen.
- `src/browser/AGENTS.md`: read in full (the hook's rules and the file's rule on tokens).

## Searches not found or unclear

- A search for the plan's rows 35–37 by the table format `| 35 |` matched nothing; the plan writes them as `| 35. D-499 …`. Found by searching `Foundation entries` instead.
- The text "picture on the tile" is quoted in the plan (`plan.md` lines 134–138), not in `task.md`; I could not locate the *Choices* section of the task as a heading.
- The page's text colours on the picture (`#ffffff` and `#e9e1d6` in mockup M lines 99–101) and the gradient's stop (50%) are not in the Goal's list and not in the token file. The screen of Slice 15 will need them; I did not add them. This is the one gap I see in the slice's own list: please decide whether they go into this slice or a later one.
- The tile's picture sheet is 240/256 = 0.9375 of its native size (fractional scale, as the mockup draws it, and as the *Choices* sentence states). Settlements row 3 forbids a fractional scale only for the region pictures, so I did not change it; I flag it for the reviewer.

## Own-work check

- Requirement: the dimmed circle's pair holds on the file (accent and positive mixed with panel at the file's share reach 4.5:1 against panel), the share is in the file with its source, and every new value has a `Source:` on its `;` line.
- Check: `test_dimmed_circle_keeps_its_pair` and `test_token_file_keeps_every_pair` on the file, `design-token-sources` and `browser-view-token-values`, plus the Prettier check.
- Showed: all pass after the token commit; the failing run before it failed on the missing share, for the expected reason.
- Mutation thought: a wrong channel mix (e.g. the share applied to the panel) changes the ratio of positive from 4.965 to a different value and flips the 0.8/0.7 control; a dropped share declaration is caught by the "declared 0 times" check.

## Working copies

- `.runs/executor-8/` (scratch: `dimmed.py`, `tokens.pretty.css`, `tokens.base.css`, `checks.txt`, `sources2.txt`, `contrast2.txt`): removed before return (see the final step of my run).
- No worktree or clone was made.
