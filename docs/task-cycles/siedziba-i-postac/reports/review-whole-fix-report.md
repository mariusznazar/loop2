PASS 617c22d9e5745832908453b66a4b7b347d26c00d

# Review of the fix of the whole-change findings — task `siedziba-i-postac`

Fix range `04236d84749207b00a3236eba08d7c62d602c2ef..617c22d9e5745832908453b66a4b7b347d26c00d`, 14 commits, 19 files,
+248 −86. `git rev-parse HEAD` = `617c22d9e5745832908453b66a4b7b347d26c00d`, the head of the message. Bounded by
`reports/whole-findings.md` (B1, B2 and M1–M10), as `.the-way/task-cycle/review/fix.md` gives.

Counts: 0 findings remain; 0 new Critical or Important findings in the fix diff; 3 Minor notes for the request's list.

## Each finding

- **B1 — fixed.** D-275 (`foundations/decisions.md:5537-5543`, `dd31c5bf`) now names „Autorzy grafiki”, standing
  alone as the last thing of Siedziba and opening the window of the credits, as a second kind of secondary action, with
  a complies/violates pair (`:5553-5560`) and a rationale that names the link and keeps every other action outside forms
  at D-274's levels. The styleguide cites it as that second kind (`guidelines/styleguide-browser-view.md` around
  1041-1046 and 2917-2918, `8834fe5c`). The code, a secondary button at the foot of Siedziba, now does what D-275 says.
  The amendment of an accepted decision outside the task's entries still waits for the human's acceptance at the merge,
  as the orchestrator says.
- **B2 — fixed.** `tests/invariants/test_loop2_container_sprites.py:1-4` now states the invariant's sentence word for
  word (`foundations/invariants.md:1220`), and the reading and *Does NOT cover* say „another picture of the game D-272
  places” (`d8a7836a`); no assertion changed.
- **M1 — fixed.** `guidelines/styleguide-browser-view.md:154-160` says the field, the drawn size of the sheet and its
  shift are tokens of `tokens.css` (`--portrait-card-*`, `--portrait-head-*`) with sources, read by
  `character-portrait.css`, and that `character-portrait.tsx` writes no number; line 126 no longer lists the picture
  among the exemptions (`d20fde2e`). That matches the code.
- **M2 — fixed.** D-42 holds the track at 2:1 against `page`, `panel` and `highlight`, D-40's rationale and pair name the
  three backgrounds, the invariant `design-token-contrast` says the same, and its test checks the three pairs with two new
  controls that fail at 1.925:1 on `page` and on `highlight` (`4e03de30`). The styleguide's Roles row, its contrast
  section and the rule „The screen Postać” say the same (`d20fde2e`, `617c22d9`). D-40's binding sentence still names
  `panel` alone: see N1.
- **M3 — fixed.** The explanation's rules moved to `src/browser/resurrection-plaque.css`, linked in `index.html` after
  `styles.css`, with a test of the file and of the link (`tests/view/resurrection-plaque.test.mjs`); the styleguide names
  the stylesheet in the shared-parts sentence (`44b29287`, `d20fde2e`).
- **M4 — fixed.** D-446 gains the sentence „On its card on Siedziba the field of the picture stands on `panel`, framed in
  `divider`, and stays on `panel` while the card under the pointer takes `highlight`.”, with a test line in its
  *Verification* and a sentence of rationale (`9ea0181f`); `tests/view/character-parts.test.mjs:96` quotes it.
- **M5 — fixed.** Both fixtures of `tests/view/shared-controls.test.mjs` draw „+ nowa postać” (`b9feeabf`); assertions
  unchanged.
- **M6 — fixed**, with the orchestrator's answers: (a) the square of the icon is 40 px in all, `box-sizing: border-box`,
  token `--item-details-icon-square` with the mockup's lines 42 and 134 as source, so the icon is 28 px, and its test reads
  the square, the padding and the frame; (b) „✕” 10 px from the corner, token `--over-screen-close-offset` with source
  line 140; (c) the count `right: var(--space-xs)` (4 px), `bottom: var(--space-2xs)` (2 px), held by two new assertions
  (`ad022b04`).
- **M7 — fixed.** `--font-size-count` cites `.slot .n`; `--radius-pill` reads „Source: Mariusz's” (`eec2a4c9`).
- **M8 — fixed.** `src/browser/knowledge-screen.css:222-228` says the Wiedza branches stand 12 px indented, with no
  comparison with Postać (`b6bc4144`).
- **M9 — fixed.** `guidelines/coding-browser-module.md:352` reads „ze znakiem” (`b6ca2708`).
- **M10 — fixed.** `src/browser/view/over-screen.tsx` treats a focused element with `tabindex="-1"` that is no control
  (the host of a screen) as a place that takes no focus, so the focus goes to the opener (`c175eec1`), with cases in
  `tests/view/over-screen.test.mjs` (27 pass). The three styleguide sentences now describe what the player gets.

## New in the fix diff

Nothing Critical or Important. Minor notes, for the request's list (all within the task):

- **N1.** D-40's binding sentence of the bar of practice („its track in `text-disabled`, at a contrast ratio of at least
  2:1 against `panel` (D-42)”) still names `panel` alone, while the fix moved D-42, D-40's pair, the invariant and the
  styleguide to `page`, `panel` and `highlight`. It is not false (2.36:1 on `panel`) and it points to D-42, which holds
  all three, so no reader is led wrong about a threshold. I agree to leave it to the return step, not graded higher.
- **N2.** `tests/view/headquarters-screen.test.mjs:398-402`, the case of „Autorzy grafiki” as a secondary action, quotes
  D-27 and D-502 but not the new sentence of D-275 it checks (the fix report's own defect). D-275's new part has a
  complies/violates pair, so no part of it is left with neither a test nor examples. Fix: add a `decision: D-275` line
  quoting „The link „Autorzy grafiki”, which stands alone as the last thing of Siedziba …”.
- **N3.** `isScreenHost` in `over-screen.tsx` treats any focused non-control with `tabindex="-1"` as a screen host, which
  also covers, for example, the name heading of the screen Postać (`h2 tabIndex={-1}`); a click on it while a block is
  open now gives the focus to the opener. That is what the player expects of plain text, and no list or roving-focus
  control with `tabindex="-1"` stands on these two screens today; a later screen that uses the part with such a control
  would see its focus moved.

## Checks

| Check | Command or method | Result |
|---|---|---|
| Head | `git rev-parse HEAD` | `617c22d9…` |
| Foundation | `python -B .the-way/elements/common/foundation_check.py` (reviewed worktree) | exit 0, „0 errors” |
| Instruction files | `python -B .the-way/instruction-files/check_instructions.py` (reviewed worktree) | exit 0, 0 error, 0 warn, 128 info |
| Dependencies | `npm ci --no-audit --no-fund` in a worktree of `617c22d9` with `.the-way` populated | exit 0 |
| Invariant and quality tests (that worktree), `npm test -- <file>` | `tests/invariants/test_design_token_contrast.py`, `test_browser_view_token_values.py`, `test_design_token_sources.py`, `test_browser_view_focus_outline.py`, `test_application_build_kitchen_sink.py`, `tests/quality/test_function_and_file_size.py`, `test_node_test_selection.py` | exit 0 each |
| View tests (that worktree) | `tests/view/` `over-screen` (27 pass), `resurrection-plaque` (2), `item-details` (6), `shared-controls` (139), `character-parts` (10), `headquarters-screen` (65), `character-screen` (46), `knowledge-screen` (12), `account-screen` (135) `.test.mjs` | exit 0 each, 0 fail; 04:27:56–04:29:18 |
| Formatter | `prettier --check` on the changed `.ts/.tsx/.mjs/.css/.html` | exit 0 |
| Linter | `eslint` on the changed `.ts/.tsx/.mjs` | exit 0 |
| Types | `npm run typecheck` | exit 0 |
| Python | `ruff format --check` and `ruff check` (ruff 0.17.1, the pinned version, from the main checkout's `.runs/quality-venv`) on the two changed `test_*.py` | exit 0 each |
| Not run | `tests/invariants/test_loop2_container_sprites.py` (Docker; the fix agent reports it ran and passed, unverified here); the full gate (held back) | unverified |

No command ran longer than 15 minutes.

## Reaches beyond the message

- `foundations/decisions.md:5553-5566` (D-275's *Origin* and rationale): to look for the mark „the cycle's” the message names.
- `the main checkout's .runs\quality-venv\Scripts\ruff.exe` of the main checkout: the Ruff environment for the two Python files, read only.

## Working copies

Worktree `.runs\review-whole\fixhead` (`617c22d9`, `.the-way`
populated, `npm ci`) and its logs, removed by `git worktree remove --force` and `rm`. Remains from the first review:
`…\.runs\review-whole\decision-index.md`. The reviewed worktree is unchanged.

## Unread material

The fix report `reports/fix-whole-report.md` read in its last sections (Searches, Defects left uncorrected, Working
copies); its handoff `reports/fix-whole-handoff.md` and the foundation report's section „Changed after the return to the
agent” not read — each change was judged from the diff. The whole diff of the range read, but for the styleguide hunks
read by word diff only. D-40, D-42 and D-446 read in their changed hunks, not whole. The fix agent's walk not judged.

## Searches not found or unclear

- The mark „the cycle's” on the amendment of D-275: not found in D-275 (its *Origin* reads „none”); unclear where the
  cycle keeps it — the record or the request, presumably.
