PASS 7d58498ad6b3a1b0b81fc2f5a9914897f8717e83

# Review of the fix of the whole-change findings — wyglad-wspolny

Range `f33d8fb1c5bf38f29609e2de9a0294c5034a4f15..7d58498a`, five commits, 12 files (+104 −38).
`git rev-parse HEAD` is `7d58498ad6b3…`, the head given. The findings file holds I-1 and M-1 to M-5; I
read the fix report and the whole diff of the range. All six are fixed, and the fix breaks nothing I
found: no new finding.

## Findings of the findings file

| Finding | Verdict | Evidence |
|---|---|---|
| I-1 — `tests/view/rule-editor.test.mjs` expected „Zapisz” of the name field plain | **fixed** (`d332de9b`) | The expectation is `"button main small"`, the case's name and comment say so, the `decision:` line quotes D-274 as the cause. `node scripts/test-node-file.mjs tests/view/rule-editor.test.mjs` at `7d58498a`: exit 0, 92 pass, 0 fail (exit 1, 1 fail at `f33d8fb1`). |
| M-1 — words of `guidelines/coding-browser-module.md` | **fixed** (`1d91416b`) | „zakładka w pasku zakładek”, „kwadratowy przycisk miejsca wyposażenia”, „tor”, „pasek zakładek … gdy zakładek jest więcej”; the rest of the paragraph unchanged, only re-wrapped. |
| M-2 — stale source comments of `src/browser/tokens.css` | **fixed** (`e35a9b67`) | The ratios are now 6.59, 6.52, 7.02, 6.73, 7.24 and 12.19:1; 6.59, 7.02 and 7.24 are the task's *Context* numbers; „the value text-secondary holds” and „the blue the source of rule-running names” dropped. Invariants `design-token-sources`, `design-token-contrast`, `browser-view-token-values` pass. |
| M-3 — the count of a region header of Mapy in `text-strong` | **fixed** (`13862e12`) | `catalog-lines.ts` gives each region of „Dokąd” and „Postęp” `count`, and `header` is still built from the name and that count, so the heading's text and the list's `aria-label` read „Las · 0 z 15” as before; `map-catalog.tsx` draws the count in `span.maps-catalog-region-count`, which `maps-screen.css` sets in `text-secondary` at the label size, as the count of „Co daje”. The changed case of `map-catalog.test.mjs` checks each count beside each heading in `text-secondary`, one per heading, and the list named by the heading's text; it would fail on a count in the heading's colour. The fix report's walk of Mapy in both layouts measured the colours. |
| M-4 — two sentences of D-40 | **fixed** (`7d58498a`) | (a) „and so does the icon on each plaque of a discovery in the scene” is restored word for word from the base; (b) „at 3:1 or more against what it touches (D-42)”. The room came from dropping „such as „Opisy” (D-486)” from the switch's sentence, an example that *Verification* still carries; the meaning stays. The three test quotations of the changed sentence follow it, and `foundation_check.py` reports 0 errors. |
| M-5 — D-40's *Verification* did not name its tests | **fixed** (`7d58498a`) | The clause `tests:` names again the block of a hint on `panel` framed in `accent` and the window of a rule framed in `accent` with no shadow, both through the real stylesheet; the cases stand in `shared-controls.test.mjs` and `rule-window.test.mjs` with the `decision:` line of that sentence. |

No finding was contested.

## The fix diff itself

- The changed types `DokadRegion` and `PostepRegion` have one reader each in the product
  (`map-catalog.tsx`) and one test file (`catalog-lines.test.mjs`) that compares whole regions; a search
  of `tests/` for `catalogLines` and for whole headers finds no other. The build compiles.
- The heading's words, the accessible name of the list and the styleguide's sentence „nagłówek to nazwa
  regionu i „{m} z {n}”” stay true; the comment of `.maps-catalog-region` now says where the count stands.
- The test changes in `end-window`, `rule-window` and `shared-controls` change quotations alone, after the
  entry they quote; no expectation changed but I-1's, whose cause is named.
- No code passes a test without meeting the requirement; no value outside `tokens.css`; no file grows past a
  threshold (`catalog-lines.ts` 487 lines).

The fix report's *Defects left uncorrected* (the state circle of a map row, 13 px in 12 px at 360 px) is
finding C of slice 17, which I declined in the review of the whole change; nothing new.

## Declined to judge

- The state circle of a map row at 360 px (fix report, *Defects left uncorrected*): outside the fix diff
  and the task, as before.

## Checks

| Command or method | Exit / result |
|---|---|
| `git rev-parse HEAD` (reviewed worktree) | `7d58498a…` |
| `python -B .the-way/elements/common/foundation_check.py` (reviewed worktree) | 0 — 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` (reviewed worktree) | 0 — 0 error, 0 warn, 126 info |
| `node scripts/build.mjs` (worktree of `7d58498a`) | 0 |
| `node scripts/test-node-file.mjs tests/view/<file>.test.mjs` for `rule-editor` (92), `program-panel` (63), `program-list` (27), `catalog-lines` (17), `map-catalog` (16), `maps-screen` (58), `maps-record` (10), `hints-maps-screen` (8), `end-window` (16), `rule-window` (14), `shared-controls` (129) | 0 each, 0 fail |
| `python -B scripts/test.py tests/invariants/<file>` for `test_design_token_sources.py`, `test_design_token_contrast.py`, `test_browser_view_token_values.py` | 0 each |
| `node node_modules/prettier/bin/prettier.cjs --check` on the changed `src` and `tests` files | 0 |
| `node node_modules/eslint/bin/eslint.js` on the changed `.ts/.tsx/.mjs` files | 0 |
| Reading of the whole diff of the range, the foundation part by word diff | done |

Not run: the full gate (`npm test` with no file), by the handoff's limit — CI on the request runs it; the
other `tests/view` files, which no file of the fix reaches and which all passed at `f33d8fb1`; a walk of
Mapy (the fix report's walk measured the colours in both layouts, and the case of `map-catalog.test.mjs`
holds them). No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.the-way/task-cycle/review/fix.md` — named by the method for a fix.
- `foundations/decisions.md`, D-40, by word diff of the range — to judge M-4 and M-5.

## Working copies

A detached worktree of `7d58498a` stood at
`.runs/review-whole-fix/head`, with `.the-way`
initialized and a junction `node_modules` to the reviewed worktree's own; the junction was removed as a
link, the worktree by `git worktree remove --force` and `git worktree prune`, and the directory
`.runs/review-whole-fix/` deleted. Nothing remains; nothing is kept in `reports/`, since no finding needs a
probe.

## Unread material

The review of the fix reads the findings file, the fix report and the diff of the range; all three read
whole. `guidelines/styleguide-browser-view.md` was not read again beyond the sentence of „The screen Mapy”
on the region header, which I had read in the review of the whole change.

## Searches not found or unclear

none
