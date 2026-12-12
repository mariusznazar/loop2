PASS f7a0f1dd1ace8eb0a476a2154541b90a027264ee

# Review — correction 1 for the human's remarks, task `mapy`

Range: base `0143c683`, head `f7a0f1dd` (`git rev-parse HEAD` = `f7a0f1dd1ace8eb0a476a2154541b90a027264ee`, the head given); four commits `e1c06e0c`, `51a67bbb`, `90dfead8`, `f7a0f1dd`. Read: `reports/correction-1-remarks.md`, `reports/reading-findings.md`, `reports/correction-1-report.md`, `correction-1-probe.patch`, `correction-1-probe-run.txt`, `git diff 0143c683..f7a0f1dd` whole, `.the-way/task-cycle/review/SKILL.md` and `fix.md`. I wrote findings A1–A8 myself (`reports/review-reading-decisions-report.md`); B1–B7 are the tests reader's.

## Each remark of the human

- Remark 1 (states not seen in the running game) — asks for no work; none made. Made.
- Remark 2 (three small things for later) — asks for no change here; the colour of the condition under a padlock stays `text-label`, finding A2 met by wording alone. Made.
- Remark 3 (the unfinished reading) — the reading ran (decisions and new tests) and every finding of `reading-findings.md` is fixed or answered in this round, as below. Made.
- Remarks 4–9 — accepted by merging; no work. Made.

## Each finding of `reading-findings.md`

| Finding | Verdict | Evidence |
|---|---|---|
| A1 D-421 names Mapy's columns in `styles.css` | fixed | `foundations/decisions.md:4931` now "the columns of Programy and Wiedza with their `@media`", matching `src/browser/styles.css:251-266` and the styleguide `:673`. |
| A2 D-272 light text vs D-149 `text-label` | fixed (way a) | D-272 `:5465-5468` names the condition under a padlock in `text-label` (D-149) and the counter on its pill; its complies example `:5487-5488` says `text-label`; its *Rationale* `:5504` no longer counts the condition among light letters. Code (`.region-condition`, `text-label`) unchanged, as remark 2 and the orchestrator's note ask. |
| A3 D-149 *Rationale*: conditions keep D-42's thresholds | fixed | `:6235` "the padlocks keep on their circles the threshold of D-42 … and their conditions keep their full colour"; the styleguide's *Bad* (`:1407`) and the comment `src/browser/maps-screen.css:1050-1057` follow. |
| A4 D-272: the counter with a dark shadow | fixed | D-272 "The counter stands in light text on a dark pill of its own"; agrees with `.region-more` (`maps-screen.css:1027-1038`, no shadow, `--realm-count-background` / `--realm-count-text`). |
| A5 D-243 "the pick clears" | fixed | `:10097` and *Verification* `:10120` "the pick of the program for that character"; `tests/sim/loop.test.mjs:277-278` title and quotation follow, and the case asserts the program pick dropped. |
| A6 D-329 warning of seeds "beside" | fixed | `:11589` "… (D-326) beside it and the warning of seeds left unsolved (D-243) above it"; agrees with D-243, `send-card.tsx:262-268` and the styleguide `:1468`. |
| A7 D-27 one icon short | fixed | `:5058-5060` names the padlock after the magnifying glass, as `credits.ts` (`INTERFACE_ICONS`) and `tests/view/icons.test.mjs:522`, `:542` hold. |
| A8 D-271 region pictures with no test or pair | fixed | complies and violates examples added (`:5373-5377`), consistent with the binding paragraph and the *Rejected* ways (filter-recoloured forest, Pustkowie on snow). |
| B1 bar of a region on the phone reads no `@media` | fixed | `resolvedIn` over the phone blocks; the probe (bar hidden in `@media (width < 1280px)`) fails the case — re-run by me. |
| B2 phone bar "drawn only in the phone layout" unchecked; wrong quotation | fixed | `declaredIn` reads the phone block (`display` not `none`, `sticky`, `bottom: 0`); D-499's quotation now names the bar's sentence, D-329's bar sentence added. The probe (no `display: flex`) fails it — re-run by me. |
| B3 "the others in light text" unchecked | fixed | name expects `var(--map-hero-name-colour)`, region `var(--map-hero-region-colour)` (what `maps-screen.css:352`, `:371` declare). The probe (name in `danger`) fails — re-run by me. |
| B4 lair loops with no row check | fixed | `lairRows` asserts a row before returning (`tests/view/maps-record.test.mjs:139-145`); the probe (lair dropped from the open maps) fails seven cases — re-run by me. |
| B5 duplicate case that cannot catch the dot | fixed | the view case in `send-card.test.mjs` checks no „●” on Ala's greyed tile in a loop and in a run that goes on, waits and has ended, quoting D-329; the duplicate in `send-lines.test.mjs` is removed with a stated reason (it repeated `:139-141`; D-329's sentence is now held by the view case). The probe (a „● ” span on a greyed pick cell) fails it — re-run by me. |
| B6 quotations that do not hold their case | fixed (a, c, d), answered with evidence (b) | (a) `maps-screen.test.mjs` quotes D-40 and D-329 and adds the `panel` background and frame-colour checks; (b) `catalog-lines.test.mjs:267-300` does deep-compare the row of Las under moss with its facts and numbers, which the D-325 quotation names, and the comment now says the group order comes from the styleguide alone — I accept the answer; (c) the bar click quotes D-329's bar sentence; (d) `send-lines.test.mjs` adds a paused run and a death, and the probe (`enterActive` true over a paused run) fails it — re-run by me. |
| B7 card frame stated as `divider` | fixed | `map-page.test.mjs` splits the parts (`divider`) from the card that sends (`border-color` `accent`), `maps-screen.test.mjs` reads the frame colour per card; the probe (no `border-color: accent`) fails both — re-run by me. |

No behaviour and no look of the screen changed: the only product file in the range, `src/browser/maps-screen.css`, changes in two comments alone (`git diff 0143c683..f7a0f1dd -- src/` read whole).

## Findings

### Critical

none

### Important

none

### Minor

1. `guidelines/styleguide-browser-view.md:1432` — „Na ekranie Mapy dwie rzeczy gasną inaczej … i żadna z nich nie bierze przezroczystości, która spycha tekst i ramki poniżej progów D-42:” — said of the tile and of the strip of padlocks together, it still lets a reader take the condition under a padlock for a text with a threshold of D-42, the claim the correction removed from D-149, the *Bad* example and the CSS comment (A3). It is a place stating what the fix altered and left unchanged (WAY-420), so it is a finding of the fix; graded Minor since the sentence is true of the tile and of the padlock's frame and icon, and only a strained reading reaches the condition. The author names it under *Defects left uncorrected*. Within the task. A clause such as „… poniżej progów D-42 tam, gdzie D-42 je daje” would end it.

Blocking: none.

## Declined to judge

- `tests/view/catalog-lines.test.mjs` checks an order of „Co daje” that only the styleguide gives and no decision carries — it stood so at the base, outside this correction's diff; the author names it.

## Checks run

- `git rev-parse HEAD` → `f7a0f1dd…`, exit 0.
- In the reviewed worktree, which they change in no tracked file: `npm test -- tests/view/region-strips.test.mjs` (26 pass), `tests/view/map-page.test.mjs` (13), `tests/view/maps-screen.test.mjs` (5), `tests/view/maps-record.test.mjs` (10), `tests/view/send-card.test.mjs` (62), `tests/view/send-lines.test.mjs` (9), `tests/view/catalog-lines.test.mjs` (17), `tests/sim/loop.test.mjs` (47) — each exit 0, 0 fail; 15:25:36–15:26:55.
- `python -B .the-way/elements/common/foundation_check.py` → exit 0, "0 errors". `python -B .the-way/instruction-files/check_instructions.py` → exit 0, "0 error, 0 warn, 128 info".
- Probes: a detached worktree of `f7a0f1dd`, `npm ci` (exit 0, 40 s), `git apply reports/correction-1-probe.patch` (four product files), then `npm test -- tests/view/<file>.test.mjs` for region-strips (exit 1, 1 fail: the bar case), map-page (exit 1, 2 fail: the light text and the accent frame), maps-screen (exit 1, 1 fail: the frame colour), maps-record (exit 1, 7 fail: "the list holds the row of Las — matecznik"), send-card (exit 1, 5 fail, among them the no-dot case and the phone-bar case), send-lines (exit 1, 1 fail: the paused run). Each strengthened case fails on its probe, as `correction-1-probe-run.txt` says.
- Not run: the full gate (`npm test` with no file, CI, `gate_times.py`), held back by the dispatch. No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/template.md:220-264` ("Relations and precedence") — whether D-272, now naming D-149 in its binding sentence, needs a relation: it does not; it states no collision and the two agree.
- `guidelines/styleguide-browser-view.md:1432` — a search for other places stating the thresholds of the padlock's condition (finding 1).

## Working copies

- `.runs/review-correction/wt` — detached worktree of `f7a0f1dd` with the probe patch applied and `npm ci`; removed with `git worktree remove --force` and `git worktree prune`; the directory `…\.runs\review-correction\` (with its `npm ci` and test logs) removed with `rm -rf` of its full path. Three temporary output files of the focused runs under the Git Bash `/tmp` removed. Nothing remains; no probe of my own was needed, the author's patch stays in `reports/`.

## Unread material

- `guidelines/testing.md` — not read; the tests were judged against the findings and their probes, not against every rule of the testing guidelines.
- The test files — read at the diff and the passages around it (`region-strips.test.mjs` the padlock and counter cases, `catalog-lines.test.mjs:260-320`), not whole.
- `reports/review-reading-tests-report.md` and `reports/review-reading-tests-probe.patch` — not read; the tests reader's findings taken from `reading-findings.md`.
- `guidelines/styleguide-browser-view.md` — the changed line, `:1402-1479` (read in the earlier reading) and `:1432`; not whole.

## Searches not found or unclear

none
