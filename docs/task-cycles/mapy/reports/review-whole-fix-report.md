FAIL 104363e1136fedb55f548b43fbbe737e02bb6239

# Review of the fix of the whole change's findings (`review-change`, `fix.md`: the fix of a review's findings), task `mapy`

Fix range `aa9188df..104363e1` (6 commits, 18 files); `git rev-parse HEAD` = `104363e1136fedb55f548b43fbbe737e02bb6239`, as given; the tree is clean. The findings file `reports/whole-findings.md` bounds this review: B1, B2, B3 and the Minor findings 1–7 within the task. Fix report: `reports/fix-whole-report.md`.

## The findings of the findings file

### B1 — fixed

- **D-506** (`foundations/decisions.md:11836`), new: „The page of a map judges a program for the character picked in the card „Wyślij na wyprawę” (D-329) alone, so for no character in an earning loop or in the manual map run, which takes no pick; here this decision prevails over D-439 …, and over D-287 …”, *Relations* `derives from D-329 · narrows D-439 · narrows D-287` (the log's existing relation, as the entries narrowing D-73 use it), *Verification* naming the new test, *Rationale* stating the cost (a loop stopped first loses what its map run carries, D-245), *Rejected* `unknown`. The precedence the review found missing is now recorded, and the fix report quotes the accepted passages that give the outcome (task *To do* 10, 11, row 5, Q3 2 a); I agree they give it: the human accepted a card whose lines, the button of a judging among them, stand for the picked character alone.
- **The quotation:** the case at `tests/view/send-card.test.mjs:1230` no longer quotes D-439; it keeps the D-287 sentence it really checks. The case at `:1137` quotes only the part of D-439 it holds („… a map not yet solved included”).
- **The new case** (`send-card.test.mjs:1255-1306`) holds D-506: across a loop and a manual map run that goes on, waits and has ended, a click on Ala's dimmed tile leaves one button, Bob's, every judging the page asks for is Bob's, and no button stands where no character takes a pick. It fails for the right reason with `takesPick` broken (`reports/fix-whole-red-run.txt`: „expected ["Oceń na 12 ziarnach: Bob, mapa Las"], got ["Oceń na 12 ziarnach: Ala, mapa Las"]”), and passes at the head (62 of 62, my run).
- D-439's *Verification* no longer promises the button for such a character; the styleguide rule „The screen Mapy” names D-506. The foundation check reports 0 errors.
- The probe's one remaining line (`reports/fix-whole-quotes-probe.txt`) is the base view test's short form of D-439, whose whole sentence the simulation's tests still hold (`tests/sim/judging.test.mjs:383`, `:526`); in the view D-506 now narrows it, so no view test should hold it.

### B2 — remains (blocking)

Nothing changed for it, and the fix report says why: no layout keeps D-327 (the card under the picture, in the right column) and D-504 at once. Its measurement at the head (`reports/fix-whole-b2-measure.txt`, Chromium, 1280 × 720, three characters, Skraj lasu): the card starts at y 298; at scroll 0 „Wejdź jako Ala →” stands at 667–719, inside the window by 1 px, and the row of the line of the practice and „Oceń na 12 ziarnach” at 731–786, below it; the page scrolls 87 px at most while the card would stick only after 286 px, so on this map it is never held; each further character adds 66 px, so a fourth takes the main button below the window at the opening. This corrects my figure (I wrote „cut” for three characters; it is cut from four), and it confirms the finding: D-504 says the upper part „stands whole in the window”, and at the opening it does not.

The finding needs the human's answer; the fix report writes the question with three ways (a — a sentence of D-504 and the styleguide, no code, recommended by the author; b — the card beside the picture, reopening D-327; c — a lower picture or more compact tiles, still needing a for a larger team). I agree with that framing and with a as the cheapest way that makes the log say what the screen does.

Contradiction: yes — D-504 (task *Settlements to record*, row 7; *To do* 10). Slice: spans the plan's *Foundation entries* (D-504, `5f9e7ac0`) and Slice 21 (`4c89f929`).

### B3 — fixed

`guidelines/styleguide-browser-view.md:516` reads „rysuje makieta ekranu Postać (wiersz 81)”. My run of `python -B .the-way/instruction-files/check_instructions.py`: exit 0, „0 error, 0 warn, 128 info”.

### Minor findings within the task

1. **Stale `tests:` clauses — fixed.** D-274 names „Wejdź jako {imię} →” and „Wejdź →” of the bar; D-499 the region headers of the lists and the parts of the page; D-43 the page of a map and „Co tu jest”; D-463 the list „Program” of the card. The fix report names D-463's binding sentence („beside the list „Program:””, quoted by six tests) as left; that sentence was not in the finding.
2. **Comments of the old screen — fixed.** `grep -rn "Kto idzie\|card of a map" src/` finds nothing. Four comments still name „Program:” for the card's list (`judging-record.ts:22`, `:144`, `maps-entry.ts:25`, `team-lines.ts:30`), named by the author; they were not in the finding.
3. **Over-long comment lines — fixed** (`maps-screen.css:517-521`, `character-portrait.tsx`).
4. **Differences from mockup M — three fixed, two contested; I accept the contest.** Fixed: the picked tile's frame drawn twice as wide by an inset line (`styles.css:1140-1142`), the line of the practice at `--font-size-detail`, the region counter at `--font-size-body` on the computer and `--font-size-label` on the phone; the styleguide states the three; the author's walk measured them. Contested: the arrows are the plan's Choice, which a change of D-44 would undo, and the state tag follows D-272's sentence word for word. Both stay before the human in the request; they block nothing.
5. **Hint 1 clears the main button by 3.19 px at 360 px — remains, as a Minor note.** The author measured it again at the head; the rule holds today, and the risk the finding names comes with task 6, which replaces the hint. I keep it for the request so that task 6 knows it.
6. **The condition under a padlock is faint on a lit strip — remains for the human's eye**, as the finding said; the author's screenshot of „Krainy” is the material. No rule is broken; I accept the contest.
7. **D-39's „region” for the approved „land” — I accept the contest.** The log, the code and the glossary use „region” for that thing; writing „land” back gives one thing two names. It stays a request item, not a defect.

## New findings in the fix diff

Minor only; none blocks.

- **N1 — Minor: a comment detached from its rule.** `src/browser/styles.css:1127-1142`. The new comment and rule of the picked tile (`.button.pick-cell.pick-tile.selected:not(.greyed)`) were inserted between the comment that describes the greyed tile („A tile that takes no pick (D-505) is dimmed by its roles …”) and the greyed tile's rule it describes, so that comment now stands over the picked tile's rule. A reader takes the comment for the wrong rule. Fix: move the new block above the old comment or below the greyed rules.
- **N2 — Minor: D-439 does not point to D-506.** The fix changed D-439's *Verification* to fit D-506 but left its binding sentence („… and for a character in an earning loop or in a manual map run …”) and its *Relations* with no mention of D-506. A reader of D-439 alone, or of the index by D-439, still reads the capability for the browser view. The log's pattern for „narrows” (D-73) records the relation in the narrowing entry alone, and the foundation check passes, so this is polish: a `(D-506)` in D-439's *Verification* clause the fix already rewrote would lead a reader there.

Nothing in the fix diff passes a test without meeting its requirement: the new case reads the buttons and the page's calls, and fails with the rule of the pick broken.

## Declined to judge

- D-463's binding sentence with „Program:” and its six quotations: outside the finding and the fix diff (named by the author under *Defects left uncorrected*).
- The over-long comment lines that stood before the fix (`control-samples.tsx:615-621`, the head of `maps-screen.css`): outside the fix diff.

## Checks

| Check | Exit | Result |
|---|---|---|
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn, 128 info |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `node scripts/build.mjs` | 0 | |
| `node scripts/test-node-file.mjs tests/view/<f>.test.mjs`: send-card 62, send-lines 10, maps-screen 5, map-page 13, region-strips 26, shared-controls 152, judging-lines 12, trip 8, hints-maps-screen 8, map-catalog 14, strip-lines 9, account-screen 135 | 0 each | all pass, 0 fail |
| `python -B scripts/test.py tests/invariants/test_browser_view_token_values.py`, `…/test_design_token_contrast.py` | 0, 0 | OK, OK |
| `npx eslint` on the changed `.ts`, `.tsx`, `.mjs` files | 0 | |
| `npx prettier --check` on the changed code, styles and test files | 0 | |
| `grep -rn "Kto idzie\|card of a map" src/` | 1 | no match (Minor 2) |
| reading `reports/fix-whole-red-run.txt` and `reports/fix-whole-b2-measure.txt` | — | the new case fails for the right reason; the B2 figures above |

Not run: the full gate (held back), and a browser walk of my own (B2 is judged on the author's measurement, which agrees with executor 21's and with the stylesheet's geometry). No command ran longer than 15 minutes.

## Working copies

`.runs/review-whole-fix` held the logs of the build and the test runs; removed with `rm -rf` by its full path. The tests ran in the reviewed worktree, changing no tracked file (`git status` clean); the build wrote the ignored `dist/`.

## Unread material

- The fix diff: read whole for `foundations/decisions.md`, `guidelines/styleguide-browser-view.md`, `tests/view/send-card.test.mjs`, `src/browser/styles.css`, `src/browser/maps-screen.css`; not read line by line for the comment-only diffs of `control-samples.tsx`, `knowledge-screen.css`, `game.ts`, `programs.ts`, `types.ts`, `character-portrait.tsx`, `game-view.ts`, `headquarters.tsx`, `hint-moments.ts`, `hint-tracker.ts`, `judging-lines.ts`, `judging-result.tsx`, `trip-lines.ts` (checked by grep for the old names and by eslint and prettier).
- `reports/fix-whole-red-run.txt`: its first lines only. `fix-whole-quotes-probe.py`: not re-run (its output read).
- `.the-way/task-cycle/skill/foundation_step.md` and the decisions element the author followed for D-506: not read; D-506 judged against the template's fields as other entries of the log carry them and against the foundation check.
- The screenshots of the fix: not opened.

## Searches not found or unclear

- How the log marks an entry `the cycle's`: D-504, D-505 and D-506 all carry `- **Origin:** none`; the mark lives in the reports and the request, not in the entry. Not checked against the template.
- Whether hint 1's clearance changes with the 13 px line of the practice: the author's figure (3.19 px) is the same as before; not measured by me.
