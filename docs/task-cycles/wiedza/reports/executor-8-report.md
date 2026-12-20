# Executor report, slice 8 (tokens of the tile, the plaque, the dot and the step tiles)

**Status:** done

**Commits:** `e1639645` on `task/wiedza`, "feat: :sparkles: add the tokens of the tile of a thing, its plaque, the dot of a tab and the step tiles of a branch". Base was `13859697`.

**Files changed:** `src/browser/tokens.css`, +18 / -0. Only the `:root` block gained a comment and 17 declarations, placed at its end, after `--tutorial-step-shadow`. No existing line changed.

**Checks run** (each with its command and exit code, from the worktree root):
- `npm test -- tests/invariants/test_design_token_sources.py`: exit 0, 2 tests OK.
- `npm test -- tests/invariants/test_browser_view_token_values.py`: exit 0, 4 tests OK.
- `npm test -- tests/invariants/test_design_token_contrast.py`: exit 0, 5 tests OK.
- Own check: `git diff --cached -U0` on the file: every added `--` declaration carries `Source:` on its line (0 without it); 0 removed lines.
- Not run: the full gate `npm test` with no file argument, held back by the human's instruction. Not run: `foundation_check.py` and `check_instructions.py`, not in the slice's *Checks*.
- No test was written or changed; no invariant test was seen failing, since the slice adds values only and nothing reads them.

**Values added** (each checked against `.runs/ui-makiety/wiedza.html`, the mockup copy in the worktree's ignored `.runs/`; the plan's line numbers match):
- line 71 `.tile .ic`: `--thing-tile-icon-size: 34px`
- line 72 `.tile .nm`: `--font-size-thing-tile-name: 14px`, `--thing-tile-name-line-height: 1.25`
- line 68 `.tile`: `--radius-thing-tile: 8px`
- line 61 `.badge-new`: `--font-size-thing-tile-plaque: 11px`, `--thing-tile-plaque-padding-block: 0`, `--thing-tile-plaque-padding-inline: 7px`
- line 73 `.tile .badge-new`: `--thing-tile-plaque-offset: 6px`
- line 44 `.newdot`: `--tab-dot-size: 7px`, `--tab-dot-gap: 5px`
- lines 118–120 `.ranks`, `.rank`, `.rank .r`: `--radius-step-tile: 6px`, `--step-tile-padding-block: 5px`, `--step-tile-padding-inline: 10px`, `--step-tile-gap: 6px`, `--font-size-step-numeral: 12px`

**Choices made:**
- Names use the place or the thing (`thing-tile`, `tab-dot`, `step-tile`) rather than the colour or the bare number, as the styleguide's rule "No value in place of a design token" asks. Naming was checked: none of the 17 names exists in the repository before this commit.
- The zero padding of the plaque is written as unitless `0`, which the styleguide's exemptions allow, rather than `0px`. Rejected: `0px`, equally valid; chosen to match the mockup's `padding:0 7px`.
- Spacing-scale values (tile padding 12 px and 8 px, gap 8 px, grid gaps) got no new tokens; they are `--space-m` and `--space-s`, as the plan says. The minimum column of 118 px, the phone columns, the card's 380 px and the step tile's 80 px minimum are layout dimensions and got none either.
- Source text names the mockup and its line, as the plan's Choices give it. The plan's value for the tile name's line height is unitless, which the styleguide does not list among token-bound values; I kept it as a token, as the plan asks. Rejected: leaving it inline; the invariant test passes either way.

**Unread material:**
- `guidelines/styleguide-browser-view.md`: read whole, in three reads (1–926, 927–1756, and the plain read showed the file ends at 1748). Nothing in it was left unread.
- `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`: read whole.
- `src/browser/tokens.css`: read whole (the handoff names only lines 1–11, 66–82, 105–126, 141–161, 310–326; the whole file was in view).
- `.the-way/task-cycle/change/SKILL.md` and `slice.md`: read whole.
- Not read: `walkthrough.md` and `ui_check.md`. The slice changes no screen and no behaviour a player sees ("Nothing reads them yet"), so neither applies.
- Not read: `foundations/decisions.md` and `foundations/invariants.md` entries (D-43, D-42, D-499 and the others). The styleguide and the tokens file state the rules I applied; I did not reach for the entries themselves.
- Not read: `task.md`, `plan.md`, `plan-size.md`. The slice's section was given in the handoff word for word; I did not open the plan or the task, per `slice.md`.
- Not read: the file `~/.the-way/locations.json` and the author's private notes. Not needed for the slice.

**Searches not found or unclear:**
- The mockups `makiety_interfejsu/` are not in the repository; the handoff's path resolves to `.runs/ui-makiety/wiedza.html` in the worktree instead. Found there; the lines match the plan.
- The `Source:` lines are read through the styleguide's rule "Every value with its source", which asks each value's source to name the place it was read from. The new values cite the mockup line, as the plan's Choices copied did. Whether the value matches the reviewed choice, I did not verify beyond the mockup lines.
- Existing rules `.tab-dot` and `.thing-tile` appear in `tests/view/shared-controls.test.mjs` (class names used by earlier slices). I did not check whether their CSS in `src/browser/styles.css` hardcodes these values; this slice does not touch them, and the handoff says nothing reads the new tokens yet.

**Other places that state what changed:**
- Search: the 17 new token names, across `src`, `tests`, `guidelines`, `foundations`, `scripts` and `.claude`, with `rg`. Only `src/browser/tokens.css` states them. Hits on `tab-dot` and `thing-tile` in `tests/view/shared-controls.test.mjs` are class names from earlier slices, not tokens.
- Search: mentions of `tokens.css` in `foundations/` and `guidelines/` (`foundations/invariants.md`: 3 files-level hits, `guidelines/styleguide-browser-view.md`: 5). These state the file's rules, not its contents; none states a count or a list of tokens. Nothing to change.
- No other place was changed.
- Not applicable: take-over of code (none) and defects left uncorrected (none found in my search).

**Defects left uncorrected:** none observed in the search.

**Reach beyond the dispatch:** none. Read beyond the dispatch's named list: the whole `guidelines/styleguide-browser-view.md` and the whole `tokens.css`, both named as ranges in the handoff; `testing.md`, `coding.md`, `coding-browser-module.md` and `src/browser/AGENTS.md` read whole as the handoff's *Read* names them.

**Working copies:** I made none that stand. My directory `.runs/executor-8/` held three check logs; it was removed after the checks, and `.runs/` shows no `executor-8`. The worktree's `git status` is clean after the commit.

**Own-work check:**
- Requirement (slice *Goal*): tokens in `src/browser/tokens.css` for the plan's values, each with a `Source:` on its line after `;`; no existing token holds the same value with the same meaning; nothing reads them yet; nothing a player sees changes.
- Check: the three named invariant tests; a grep for each `--` line added lacking `Source:`; a check of each value against the mockup lines; a name grep for collisions.
- Showed: all three tests exit 0; 0 declarations without a source; each value matches the mockup line cited; 0 name collisions; no existing lines changed.
- Not checked: whether a value with the same number and a similar meaning exists under another name (e.g., `--radius-block: 8px` is the frame of a hint block, a different role, so it does not count). Judged by meaning; the test `design-token-sources` checks only that a source is written, not that it is true, as the styleguide says.
- Not checked in the browser: nothing, since the change is invisible. No walkthrough was done, for the reason given under Unread material.

**Questions:** none.
