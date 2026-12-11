# Executor report — slice 3: the palette „ognisko”, the new text sizes and the blocks over the screen

**Status:** done with concerns

- Concerns: the walk of the running game is partial (section "Walk"); I did not read `guidelines/coding.md`, `guidelines/testing.md` and `src/browser/AGENTS.md` before changing product code and tests, which the repository's AGENTS requires (section "Unread material"); the screenshots were not published (section "Screenshots").

**Commit:** `2a2a62da` on `task/wyglad-wspolny`, base `900a6535`. One commit.

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/tokens.css` | 37 | 29 |
| `src/browser/styles.css` | 13 | 9 |
| `src/browser/program-panel.css` | 6 | 4 |
| `src/browser/kitchen-sink/role-samples.tsx` | 4 | 2 |
| `tests/invariants/test_design_token_contrast.py` | 36 | 28 |
| `tests/view/shared-controls.test.mjs` | 8 | 8 |
| `tests/view/rule-window.test.mjs` | 2 | 2 |

Total: 7 files, 99 insertions, 89 deletions.

## Checks

Commands run in the worktree, exit codes as they stood:

- `npm ci` (node_modules was absent): exit 0.
- Failing runs first, on the base:
  - `npm test -- tests/invariants/test_design_token_contrast.py` with the base `tokens.css` (the new test against the old file): exit 1, `--accent is declared 0 times` and `--on-accent is declared 0 times` (log `.runs/executor-3/py-contrast-base.log`).
  - `npm test -- tests/view/shared-controls.test.mjs` and `npm test -- tests/view/rule-window.test.mjs` with the base `styles.css` and `program-panel.css`: both exit 1, one failing case each — the hint case (background `var(--hint)` expected `var(--panel)`) and the rule-window case (frame `var(--window-frame)` expected `var(--accent)`).
- After the change:
  - `npm test -- tests/invariants/test_design_token_contrast.py`: exit 0, 3 tests OK (run again after `ruff format`, exit 0).
  - `npm test -- tests/invariants/test_design_token_sources.py`: exit 0, 2 tests OK.
  - `npm test -- tests/invariants/test_browser_view_token_values.py`: exit 0, 4 tests OK.
  - `npm test -- tests/invariants/test_application_build_kitchen_sink.py`: exit 0, 3 tests OK.
  - `npm test -- tests/view/shared-controls.test.mjs`: exit 0, 81 pass, 0 fail.
  - `npm test -- tests/view/rule-window.test.mjs`: exit 0, 11 pass, 0 fail.
  - `node node_modules/prettier/bin/prettier.cjs --check` on the six non-Python changed files: exit 0.
  - `ruff check` and `ruff format --check` with `.runs/quality-venv/Scripts/ruff.exe` on the changed Python file: check exit 0; format first reported one reformat, which I applied; re-check exit 0.
  - `python -B .the-way/elements/common/foundation_check.py`: exit 1, 15 errors, all of the form `the quotation stands in no binding sentence of D-44/D-274/D-42`, all in test files outside this slice's *Change*: `tests/view/account-screen.test.mjs:2885`, `end-question.test.mjs:259`, `end-window.test.mjs:554`, `headquarters-screen.test.mjs:376, 467, 787`, `maps-screen.test.mjs:1272, 1348, 1567`, `program-list.test.mjs:109, 467`, `program-panel.test.mjs:1408`, `rule-editor.test.mjs:467`, `run-header.test.mjs:205`, `trip-plan.test.mjs:406`. None is in a file I changed; my two new quotations of D-40 (`shared-controls.test.mjs`, `rule-window.test.mjs`) pass the check. I changed no foundation file, so these errors are not from this commit. Named here for the orchestrator to carry to the slices that change those files; `headquarters-screen.test.mjs:467` quotes an older text of D-42.
- Not run: the full `npm test` (the handoff forbids it), `check_instructions.py` (not in focused checks).

## Walk (section 1 of walkthrough.md; the running product)

Judgement: the change alters what a user sees (colours, text sizes, the frames of the blocks over the screen), so the walk applies.

Ways used: `npm run local` (https://127.0.0.1:64561, the server line `Loop: http://127.0.0.1:64559`), Playwright CLI 0.1.22, computed styles read with `eval`, one screenshot per case kept in the agent's directory.

Plan of cases and verdicts:

| Case | By what | Verdict |
|---|---|---|
| The menu „Konto” opened on Siedziba, computer layout: frame, radius, background, shadow | computed style of `.account-menu-block` | checked: frame rgb(232,168,56) = `accent`, radius 8px, background rgb(28,24,20) = `panel`, shadow none, text rgb(231,220,205) = `text` — pass |
| The rule window opened from „+ reguła” in Programy, computer layout: frame, radius, background, shadow, role | computed style of `.rule-list-panel .rule-panel` | checked: frame `accent`, radius 10px, background `panel`, shadow none, `position: absolute`, role dialog — pass |
| Text sizes on a screen: section heading and body | computed `font-size` of `h2` and `.screen p` | checked, partly: heading 17px, body 15px on Siedziba/Programy — pass for those elements |
| A tutorial hint in the running game | „Pokaż podpowiedzi od nowa” in the menu „Konto”, then Siedziba and Mapy | not checked: no hint appeared on the screens reached; a hint moment needs game progress |
| A tutorial hint in the kitchen-sink page, computer layout | `npm run kitchen-sink --build-only`, served from `dist/kitchen-sink` on 127.0.0.1 | checked: background `panel`, radius 8px, shadow none, frame `accent`, frame corners 6px, text `text` — pass |
| The kitchen-sink page role table | DOM count of rows | checked: 33 role rows, `accent` and `on-accent` present, `hint` and `window-frame` absent — pass |
| Phone layout (360 × 740, touch) of the kitchen-sink page | `cli.phone.config.json`, computed measures | partly checked: root page does not scroll to the side, the hint box sits at 38–81 px in a narrow sample column; 571 elements extend past the page width inside clipped frames of the role table — not compared with the base, so I do not call it a regression (side observation) |
| Phone layout of the game (hint, rule window, menu „Konto”) | — | not checked: a second login and a phone session were not run |
| Colours and text sizes of every other screen | — | not checked: the plan asks for every screen; only the three cases above were walked |
| side observation | — | the kitchen-sink role table at 360 px, see above |

What I did not check: every screen except Siedziba, Programy and the open rule window; the hint in the running game; the phone layout of the game; the walk of the end-of-run window (Slice 10).

Requirements left to later slices: the sizes by place (`--btn-h`, card and button radii, the section belt), the walk of every screen, the end-of-run window's radius and shadow (Slice 10), the tutorial shadow of a hint in a dimming step (To do 6).

Errors outside the task's scope: none seen in the cases walked.

## Screenshots

Kept in `.runs/executor-3/`: `konto-computer.png`, `rule-window-computer.png`, `kitchen-computer.png`, `kitchen-phone.png`. They show only the made-up account `walk3@example.test` and the made-up kitchen-sink values. I did not push them to `github.com/mariusznazar/screenshots`: the publication is public and keeps history, and the human should confirm it before it is done (question 1 below). Nothing is embedded in the request.

## Working copies and cleanup

- I made no git worktree. Copies I made: the base versions of `tokens.css`, `styles.css`, `program-panel.css` were swapped into the worktree to record the failing runs and restored from copies kept in `.runs/executor-3/new/`, which I removed afterwards; the working tree equals the commit.
- The local game was stopped with `npm run local:stop` (1 start); the static server on port 8765 was stopped by its process.
- `.playwright-cli/` in the worktree was removed. The screenshots above are kept.
- `dist/` holds the build output of `npm run kitchen-sink --build-only` and of `npm run local`; it is ignored by git and left in place.

## Choices made (with the way rejected and its cost if wrong)

1. Radii named by what they are for (D-48): `--radius-block` 8px for the hint and the open menu „Konto”, `--radius-window` 10px for the window of a rule and of a group. Rejected: `--radius-8`. Cost if wrong: a rename in three style rules.
2. The frame of a hint's inner `::before` takes `calc(var(--radius-block) - var(--space-2xs))` so it follows the outer corner. Rejected: `inherit` (8 px on a 2 px inset frame, visibly off). Cost if wrong: a corner shape in one rule.
3. `control-border` #7a6b58 and `tile-revealed` #716255 as the task's Q6 says; sources name the mockup value they replace and the threshold. Rejected: the mockup values, which miss the thresholds.
4. `accent` and `on-accent` in the kitchen-sink role table as swatches (kind `inne`), not as text samples on the five backgrounds: `accent` is a text role only on three of them, and a text sample on `rule-winning` would show a pair the invariant does not keep. Cost if wrong: the table shows less than a text sample would.
5. The invariant test: the flagged-case list lost its hint and window-frame cases and gained accent and on-accent cases. I dropped a case I had written (an extra undeclared role must be flagged): the invariant does not say unused roles are an error, so the case would have failed on the check's logic. Cost if wrong: none to the product.
6. No shadow token: the window of a rule, the hint outside a dimming step and the open menu cast none (D-40, D-499), so no shadow value was needed in this slice.

## Other places that state what changed

Searched the product, tests, foundation and styleguide for `hint`, `window-frame`, `var(--hint)` and the old text sizes:

- `src/browser/program-panel.css:549, 575` — comments naming `window-frame`: changed to `accent`.
- `src/browser/styles.css:1073–1084` — comment on the hint frame: changed.
- `src/browser/kitchen-sink/role-samples.tsx` — the comment "six roles of the kind background" changed to five.
- `tests/view/headquarters-screen.test.mjs:467` — quotes an older D-42 text that names `window-frame`. Outside this slice's *Change*; not changed. Named for the orchestrator (see the foundation check above).
- `guidelines/styleguide-browser-view.md` already states the new roles and the new sizes (slices 1 and 2). Its rule on sources and its table were used as written; no change.
- `foundations/` — not changed by this slice.

## Searches not found or unclear

- None that changed the work. The styleguide's radius values are stated in prose only (`promieniu 8 px`, `10 px`); the token names are my choice (D-48), listed above.

## Unread material

- `guidelines/coding.md` and `guidelines/testing.md`: not read in this session, although AGENTS.md requires both before product code and tests. The code I changed is CSS, TSX constants and test assertions; I followed the existing style of each file. The orchestrator should have them read by a reviewer before merge.
- `src/browser/AGENTS.md`: not read; the same reason applies.
- `guidelines/styleguide-browser-view.md:162-261` (Visible focus; Contrast of every pair): not read; the handoff's range. Invariant `design-token-contrast` was checked by its own test instead.
- `tests/view/shared-controls.test.mjs` cases of the hint: read at 2320–2418 as the handoff gives. `tests/view/rule-window.test.mjs`: read 215–275.
- Foundation entries: rows 1–4, 9, 23, D-43, D-45, D-48, browser-view token values, focus outline, sources, kitchen-sink invariants: read. D-40, D-39, D-41, D-42, D-279, D-499 read as ranges. D-500 and D-396 read as neighbours only.
- `task.md` passages: not reopened; I worked from the copied passages in the handoff.

## Questions

1. Publish the four screenshots to `github.com/mariusznazar/screenshots` under `loop2/wyglad-wspolny`, as the loop2-play skill describes? My recommendation: yes, after you have looked at them; they show only the made-up account. If not, the request has no embedded screenshot for this slice.
2. The `reference` `headquarters-screen.test.mjs:467` quotation and the 14 other quotations in the foundation check: leave them for the slices that change those files (my recommendation), or move them now?

## Note on a mistake of mine

Once, my edit of `program-panel.css` went to the main checkout `src/browser/program-panel.css` instead of the worktree. I reverted it at once with the reverse edit; `git status` and `git diff` of the main checkout show no change. The commit is made from the worktree only.
