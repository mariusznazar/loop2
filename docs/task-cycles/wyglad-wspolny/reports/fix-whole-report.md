# Report — the fix of the whole-change review's findings

**Status:** done

Worktree ``, branch `task/wyglad-wspolny`. Range
`f33d8fb1..7d58498a`. All six findings (I-1, M-1 to M-5) are fixed; none is contested.

## Commits

| Commit | Finding | Files |
|---|---|---|
| `d332de9b` | I-1 | `tests/view/rule-editor.test.mjs` (+3 -3) |
| `1d91416b` | M-1 | `guidelines/coding-browser-module.md` (+6 -6) |
| `e35a9b67` | M-2 | `src/browser/tokens.css` (+4 -4) |
| `13862e12` | M-3 | `src/browser/view/catalog-lines.ts` (+19 -8), `src/browser/view/map-catalog.tsx` (+4 -2), `src/browser/maps-screen.css` (+8 -1), `tests/view/catalog-lines.test.mjs` (+31 -3), `tests/view/map-catalog.test.mjs` (+22 -4) |
| `7d58498a` | M-4, M-5 | `foundations/decisions.md` (+4 -4), `tests/view/end-window.test.mjs`, `tests/view/rule-window.test.mjs`, `tests/view/shared-controls.test.mjs` (+1 -1 each, the quotation of D-40) |

## Findings, each as fixed

**I-1.** In the case „the panel of a map run draws „Zapisz w programie” …” the expected class of „Zapisz” of
the name field is now `"button main small"`; the case's name, and its comment on what it catches, say that
„Zapisz” of the name field is a small main button. Cause of the changed expectation: D-274, „the button
that sends a form, one to a form” (rule „Changing an existing test” of `guidelines/testing.md`); the
`decision:` line of the case quotes D-274 as before. Check: `node scripts/test-node-file.mjs
tests/view/rule-editor.test.mjs` — 92 pass, 0 fail (it failed 1 of 92 at the head, as the review gives).
The other files that name the buttons of the program panel, `program-panel.test.mjs` and
`program-list.test.mjs`, pass (63 and 27).

**M-1.** `guidelines/coding-browser-module.md`, the example „Kontrolki i ich aktualizacja”: „zakładka w
pasku zakładek”, „kwadratowy przycisk miejsca wyposażenia”, „którego tor wypełnia się kolorem `accent`”, „pasek
zakładek, który przewija się w bok, gdy zakładek jest więcej” (the words the finding suggests; the
lines are re-wrapped). Search of the repository for the old wording (`pasek kart`, `karta w pasku`,
`slotu przekładni`, `ścieżka` of the switch): no other place states it.

**M-2.** The ratios of the new values are computed by the WCAG 2.2 formula with
`docs/task-cycles/wyglad-wspolny/reports/fix-whole-contrast.py` (run from the worktree's root; it reads the
values from `src/browser/tokens.css`). Result, and what the comments now say:

| Token | Pair | Ratio | Comment before |
|---|---|---|---|
| `satiety-fill` `#ff8904` | on `highlight` `#29221c` | 6.59:1 | 6.26:1 |
| `chill-zone` `#00a6f4` | on `panel` `#1c1814` | 6.52:1 | 6.55:1 |
| `scale-marker` `#12100e` | on `chill-zone` | 7.02:1 | 7.35:1 |
| `safe-zone` `#9f9fa9` | on `panel` | 6.73:1 | 6.76:1 |
| `scale-marker` | on `safe-zone` | 7.24:1 | 7.59:1 |
| `warming-frame` `#ffd230` | on `panel` | 12.19:1 | 12.24:1 |

The script also gives `scale-marker` on `danger` 6.57:1; with 6.59, 7.02 and 7.24 these are the numbers of
the task's *Context*. The false clauses are dropped: „the value text-secondary holds” (`--safe-zone`, the
grey of descriptions in loop stays as the source; `--text-secondary` is `#b8a996`) and „the blue the source of
rule-running names” (`--chill-zone`). No other place of the repository states the old ratios (search for the six
numbers in `src`, `tests`, `guidelines`, `foundations`: none). Checks: `design-token-sources`,
`design-token-contrast`, `browser-view-token-values` pass.

**M-3.** The header of a region of „Dokąd” and „Postęp” is now the name of the region in `text-strong`
(the `.section-heading`) and its counter „· {m} z {n}” in a `span.maps-catalog-region-count` in
`text-secondary` at the label size, as the count of „Co daje” stands. In `catalog-lines.ts` both region types hold
`count` (the counter with its separator) and `PostepRegion` holds `region`, as `DokadRegion` did; `header`
stays the whole text, and is the accessible name of the list (`aria-label`) and the text of the heading as
before. Tests first: the changed case of `tests/view/map-catalog.test.mjs` (now: the count beside each region
header of every view is in `text-secondary`, the counts and the headings are as many, and the list is
named by the heading's text) and the cases of `tests/view/catalog-lines.test.mjs` (the new fields) failed
against the code of the head (map-catalog 1 fail of 16; catalog-lines 5 fail of 17; command
`node scripts/test-node-file.mjs tests/view/<file>`), then passed with the change (16 and 17 pass).
`maps-screen`, `maps-record`, `hints-maps-screen` pass.

**M-4.** D-40 (`foundations/decisions.md`): (a) the plaque sentence is restored: „and so do the icons of
the drawing of the map, on `tile-revealed`, and so does the icon on each plaque of a discovery in the
scene”; (b) the frame reads „framed in `accent` at 3:1 or more against what it touches (D-42)”. To stay within
the limit the example „such as „Opisy” (D-486)” of the switch's sentence is dropped (the switch stays in
*Verification*'s pair of examples with „Opisy”). The paragraphs now count 175, 182, 161, 44 and 37 words,
599 together; `foundation_check.py` reports 0 errors. The three tests that quote the sentence of the frame
(`end-window`, `rule-window`, `shared-controls`) quote the new wording, as the same change requires.

**M-5.** D-40's *Verification*, clause `tests:`, names again „the block of a hint on `panel` with its text in
`text` and its frame in `accent`, through the real stylesheet” and „the window of a rule framed in `accent` and
casting no shadow, through the real stylesheet”; the tests (`shared-controls.test.mjs`, case „a hint is drawn
on the background panel …”; `rule-window.test.mjs`, the window's frame; `end-window.test.mjs`) stand and
carry the `decision:` lines of that sentence.

## Checks (commands and exit codes)

| Command | Exit |
|---|---|
| `node scripts/build.mjs` (before and after the M-3 change, and at the end) | 0 |
| `node scripts/test-node-file.mjs tests/view/rule-editor.test.mjs` (92 pass) | 0 |
| the same for `program-panel` (63), `program-list` (27), `shared-controls` (129), `end-window` (16), `rule-window` (14), `map-catalog` (16), `catalog-lines` (17), `maps-screen` (58), `maps-record` (10), `hints-maps-screen` (8) | 0 each |
| `npm test -- tests/invariants/test_design_token_sources.py`, `…test_design_token_contrast.py`, `…test_browser_view_token_values.py` | 0 each |
| `python -B .the-way/elements/common/foundation_check.py` (run at the end, after the last commit) | 0 (0 errors) |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 (0 error, 0 warn, 126 info) |
| `npx prettier --check` on the changed `src` files and `tests/view/*.test.mjs`; `npx eslint` on the changed source and test files | 0 each |

The full gate (`npm test` with no file) is not run, by the handoff; CI on the request is the gate. Not run: the
Python tests outside the three invariants above, and the other `tests/view` files that none of the changed
files touches (the review ran all 111 of them at the head and they passed).

## Own-work check

Requirement most likely not met: the words and the accessible name of a region header stay as they were
(„Las · 0 z 15”), while only the colour of the count changes. Check: the case of `map-catalog.test.mjs`
reads the `aria-label` of the list against the heading's text, and the unchanged cases that read
`.maps-catalog-region-header` texts (`map-catalog`, `maps-screen`) pass; in the running game the heading's
`textContent` was „Las · 0 z 15” in „Dokąd” and „Postęp”, the name of the list the same.

## Walk of the screen Mapy (M-3)

Run by `npm run local` in the worktree, an account made through the login card with a made-up address at
`example.test`, Chromium by `playwright-cli`, on Windows; both layouts. The new game has no solved map, so the
counters read „0 z 15”; the colour and the layout of the counter do not depend on its number.

| Case | By what | Verdict |
|---|---|---|
| „Dokąd”, region header in the computer layout (1280 × 720): name „Las” in `text-strong`, counter „· 0 z 15” in `text-secondary` at 13 px, belt kept | `run-code` reading the computed style of the heading and of the counter; a screenshot looked at | right: heading `rgb(251, 244, 234)`, 18 px; counter `rgb(184, 169, 150)`, 13 px; heading text „Las · 0 z 15”, the list's name „Las · 0 z 15” |
| „Postęp”, the same | the same reading | right, the same values |
| „Co daje”, unchanged: count „1 mapa” in `text-secondary` | the same reading | right |
| The phone layout (360 × 740, touch): the header and its counter in one line, nothing scrolls to the side | `phone-measure.js` of the skill; a screenshot looked at | right: `scrollsToTheSide` false, `outsideTheWindow` empty, `controlsSmallerThan48` empty |
| Side observation | the same measurement | `contentWiderThanItsBox` lists `span.maps-catalog-state "Otwarta" content 13 > box 12`: the glyph of the state circle of a map row is 1 px wider than its box; I did not compare it with the base and did not correct it (not within the findings) |

Not checked: a region header with a non-zero count (the run had no solved map; the count's text comes from
`catalog-lines.ts`, whose cases give „· 1 z 15”, „· 9 z 15” and so on); the screenshots were looked at only,
shown to no human, and removed with the working directory.

## Defects left uncorrected

- `src/browser/view/map-catalog.tsx` / `src/browser/maps-screen.css`, the state circle of a map row
  (`span.maps-catalog-state`, „Otwarta”): in the phone layout its content is measured 13 px wide in a 12 px box
  (`phone-measure.js`: `content 13 > box 12`). Not compared with the base, so it is a measurement and not a
  verified defect; no visible fault in the screenshot.

## Reaches beyond the dispatch

- `foundations/decisions.md` D-40: read whole (the handoff names the range 5113-5135). D-42 read at the same
  range, for what its first paragraph says of the frame; D-274 read as the cause of I-1.
- `.the-way/elements/decisions/template.md` and `elements/decisions/skill/read.md`, `SKILL.md` — read whole, as
  `foundation_step.md` gives, for the limits of binding sentences and the form of *Verification*.
- The base version of `foundations/decisions.md` (merge base `a2d43a64`), D-40, to restore the base clauses.
- `tests/quality/eslint-size-rules.mjs` (head of the file): the file limit of `catalog-lines.ts` (800 lines;
  it has 487).
- `guidelines/styleguide-browser-view.md` lines 1205-1290 (the rules „Section headings, group headings and
  cards”, „The screen Mapy”), found by heading. The rule „Every value with its source”: not read in full; the
  comments of `tokens.css` were changed by the form the file's own header gives.
- The `tests/view/` files that name the program panel's buttons: found by search for `button small` and
  `"Zapisz"`.

## Choices

- M-3: `count` carries the separator („· 0 z 15”) so that `header` is built from the name and the counter in
  one place; rejected: splitting `header` in the view (the words would live in two places), or a
  `count` without the separator (the „·” would then be written in the view). Cost if wrong: the two region
  types gained a field and `PostepRegion` the field `region`, which the tests that compare whole region
  objects had to follow.
- M-4: the example dropped to make room within 600 words is „such as „Opisy” (D-486)” in the switch's
  sentence; no test quotes that sentence's start, and „Opisy” stays in *Verification*. Rejected: shortening a
  sentence that a test quotes (`white,`, `a neutral grey`, `dark,`).
- M-4: adding „against what it touches” changed the sentence that three tests quote, so their quotations were
  changed with it (not a change of their expectations).

## Other places that state what changed

- I-1: no other place states the class of „Zapisz” of the name field (search for the case's words and for
  `button small` in `tests/view`): `program-panel.test.mjs` and `program-list.test.mjs` already hold the main
  look.
- M-1: none found, as above.
- M-2: none found, as above.
- M-3: the styleguide's rule „The screen Mapy” says the header is „nazwa regionu i „{m} z {n}””, which the
  header still is; no place says the count stands in the colour of the heading. `.maps-catalog-group-count`
  stays for „Co daje”.
- M-4, M-5: the three tests that quote the frame sentence (changed); the search for the phrase with any
  whitespace between its words (`at 3:1 or more (D-42)`) found no other place.

## Unread material

- `guidelines/styleguide-browser-view.md`: read only by the ranges named above, as the handoff says.
- The report `review-whole-report.md`: not read (the findings file was enough).

## Searches not found or unclear

- none

## Working copies

- `.runs/fix-whole/` (the scripts of the contrast and the count of D-40's words, the copies of the product
  files used for the failing run of the M-3 tests, the log of `npm run local`, the screenshots, the probe):
  removed. `.playwright-cli/` of the worktree: removed. `npm run local:stop` ended the start. Kept in
  `reports/`: `fix-whole-contrast.py` (the input of M-2's computation).
