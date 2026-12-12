PASS 0143c683b3c63e4b681d3fef38d9d31426b0e28e

# Reading of the new and changed tests — correction 1, task `mapy`

Range: `d88545cf..0143c683` (`git rev-parse HEAD` = `0143c683b3c63e4b681d3fef38d9d31426b0e28e`, the head given).
Share: point 3 of the human's remarks (`reports/correction-1-remarks.md`) — the new test files read whole and the
changed hunks of the changed ones, judged by `guidelines/testing.md` and `guidelines/coding.md` (both read whole).

## Remark 3, my share: made

Every new test file of the range and every changed hunk of the changed test files was read (list under "What I read").
No case asserts nothing as a whole, no case was found that cannot fail, every `decision:` quotation stands in its
decision's binding sentences (foundation check, 0 errors), and no removed case left a requirement that still stands
without another case holding it. What I found are seven Minor findings: assertions weaker than the case's name, three
of them shown by a probe that broke the code and left the tests green, and quotations that do not hold what their case
checks. None blocks.

The states the human let through in remark 1 because "zachowanie trzymają testy" are held by tests, as he assumed:
the badge „szczelny: 12 z 12” (`tests/view/send-card.test.mjs:973`, `:1023`), the lines of the seeds
(`send-card.test.mjs:1311`), the sentence of an empty search (`tests/view/map-catalog.test.mjs:582`) and the line of a
suppressed skill „gasi: …” (`tests/view/map-page.test.mjs:471`). No contradiction with items 1, 2 or 4–9 of the remarks
was found.

## Findings

### Critical

none

### Important

none

### Minor

1. **A layout half claimed by the case name that the case cannot see: the bar of a region on the phone.**
   `tests/view/region-strips.test.mjs:177`, „the bar of a region is the solved share in positive on a track in
   highlight, in both layouts”. Within the task. The phone half reads only the plain rules for the class `.phone`
   (`resolved(...)` skips every `@media` block, line 81–96), so a rule in `@media (width < 1280px)` that hides
   `.region-bar` — exactly how the mockup `mapy.html` hides it, and what Q7 way a (To do 2) forbids — leaves the case
   green. Probe: with `.region-bar { display: none; }` added to the `@media (width < 1280px)` block of
   `src/browser/maps-screen.css`, the file passed 26 of 26. `tests/view/shared-controls.test.mjs` already reads `@media`
   blocks (`resolved(document, cell, ["min-height"], [PHONE])`), so the same reading would hold this.

2. **„Is drawn only in the phone layout” is not checked for the phone, and the quotation names the wrong sentence.**
   `tests/view/send-card.test.mjs:2847`, „the bar of the phone stands on panel with a line in accent at its top, … and is
   drawn only in the phone layout”. Within the task. The case reads `display: none` outside `@media` (line 2859) and
   never the `@media (width < 1280px)` rule that shows the bar. Probe: with `display: flex;` removed from that rule (so
   the bar never shows on a phone), the file passed 62 of 62. Its `decision:` line quotes the first sentence of D-499's
   second paragraph ("… a sheet that slides in from the bottom among them"), which does not name the bar; the sentence
   that does is the next one ("… and as the line at the top of the bar pinned to the bottom of the screen in the phone
   layout").

3. **„The others in light text” is not checked.**
   `tests/view/map-page.test.mjs:205`, „the name, the tag and the region stand with a dark shadow … the tag in its own
   colour and the others in light text”. Within the task. Lines 228–230 only check that the name and the region differ
   from the tag and that the name is not `var(--text)`; the region's colour is not checked against anything but the tag,
   and any other colour passes. Probe: with `.map-page-name` set to `color: var(--danger)`, the file passed 13 of 13.
   Expected value to write instead: the token the light text is (`var(--map-hero-name-colour)`, the one the name rule
   declares), for the name and the region.

4. **Loops over the rows of the lair with no check that a row is there: the base's checks would have failed on a missing
   row, the new ones pass.**
   `tests/view/maps-record.test.mjs:275`, `:299`, `:365`, `:437`, `:495`, `:524`, `:537` — `for (const row of
   lairRows(instance)) assert…` with no `rows.length > 0` before it (only the first case, line 162, and `shows`, line
   234, have one). At the base the same checks went through `lairRow(...)`, a single `find`, and `factsOf(undefined)`
   would have thrown. Within the task. Under the rule "Changing an existing test" of `guidelines/testing.md` this is a
   weakening without a stated reason. Low risk today: a lair row missing from „Co daje” is caught by
   `tests/view/map-catalog.test.mjs:508` („the lair holds a resource”) and by the first case of the file.

5. **A case that duplicates another and cannot catch the failure its `decision:` line names.**
   `tests/view/send-lines.test.mjs:156`, „the line of a tile that takes no pick has no dot before it, …”. Within the
   task. It joins the parts of `tileLine` for a map run that goes on and compares the same text that line 139–141 of the
   case before already compares. It fails only if `tileLine` itself writes „●”. A dot the view put before the line of a
   tile that takes no pick — the case D-329's sentence it quotes speaks of — is held by no view case:
   `send-card.test.mjs:291` checks for „●” on tiles in the camp alone, and the cases of dimmed tiles (`:230`, `:394`)
   check the line's text but not „●” in the tile. A check that no greyed tile's text holds „●”, in `send-card.test.mjs:394`,
   would hold it.

6. **`decision:` quotations that do not hold what their case checks.** Within the task. They pass the foundation check
   (the quote stands in the decision) but a reader is told the case holds something else:
   - `tests/view/maps-screen.test.mjs:268` quotes D-499 "…under the chosen tab … at the left of a section heading";
     the case checks that the catalog is no card, one column, and the frame, corners and padding of the cards.
   - `tests/view/catalog-lines.test.mjs:312` („„Co daje” lists the resource the fewest open maps give first …”) quotes
     D-325's sentence on the two lines of a row; the case checks the order of the groups and of the maps in a group.
   - `tests/view/send-card.test.mjs:2785` (the click of „Wejdź →” of the bar) quotes D-329's sentence on
     „Wejdź jako {imię} →”, „Puść w pętlę” and the empty team; the sentence that holds the bar's button ("„Wejdź →” in
     the main look, which does what „Wejdź jako {imię} →” does") is the one `:2743` quotes.
   - `tests/view/send-lines.test.mjs:174` is named „… inactive while a run waits or has ended” but builds a run that goes
     on (`running`) and one that completed; no paused run. The function reads only `state.run !== null`, so the
     behaviour is the same; the view case `send-card.test.mjs:531` covers the paused run.

7. **An assertion that states the opposite of the card's frame.**
   `tests/view/map-page.test.mjs:595–598` and `tests/view/maps-screen.test.mjs:296–299` assert for every `.card`, the
   card „Wyślij na wyprawę” included, that the rules declare `border: var(--frame-width) solid var(--divider)`. They
   pass only because the reader takes the `border` shorthand and the accent frame of the card comes from a later
   `border-color` rule. The card is framed in `accent` (D-329, held by `send-card.test.mjs:846`), so the line reads as a
   requirement it is not. Within the task. Exclude `.send-card` from the loop, or read `border-color` and expect `accent`
   for it.

Contradiction marks are not given: no finding blocks.

## Remarks of correction 1

- Remark 3 (my share, the new tests): made — read whole, findings above.
- Remarks 1, 2, 4–9 and the reading of the decisions: not my share.

## Declined to judge

- The `decision:` lines `D-397`/`D-388` „Las is a grid of 4 × 4 tiles” on cases of `tests/view/maps-screen.test.mjs:74–75`
  and `:173–174`, which do not check the grid: carried from the base unchanged (base lines 236–237, 331–332), not this
  change's.
- `tests/view/catalog-lines.test.mjs` „importing the catalog touches no DOM” (`typeof globalThis.document`), which can
  hardly fail: the case is at the base, only its second half was removed with the views.
- The second half of `tests/view/hints-maps-screen.test.mjs` „after „Puść w pętlę” with hint 1 standing …”: with no
  character picked no list stands, so no frame stands and „not to the frame's ✕” holds trivially; the part that matters,
  the focus on the heading, is checked.

## Checks run

- `python -B .the-way/elements/common/foundation_check.py` in the reviewed worktree — exit 0, "0 errors"; every
  `decision:` and `invariant:` line of the tests read stands in its entry.
- Probe worktree of `0143c683` (detached, `.the-way` initialised at the pinned `c81d2fa3`, `node_modules` a junction to
  the reviewed worktree's): `npm test -- tests/view/region-strips.test.mjs` at the head unchanged — exit 0, 26 of 26.
- The same worktree with the patch `reports/review-reading-tests-probe.patch` (three changes of
  `src/browser/maps-screen.css`: `.region-bar { display: none; }` in `@media (width < 1280px)`, `display: flex;` taken
  out of `.maps-phone-bar` in that block, `.map-page-name` coloured `var(--danger)`), each with `npm test --
  <file>`: `tests/view/region-strips.test.mjs` exit 0, 26 of 26; `tests/view/map-page.test.mjs` exit 0, 13 of 13;
  `tests/view/send-card.test.mjs` exit 0, 62 of 62 — the probes of findings 1, 2 and 3. Together about 1 minute
  (15:04:34–15:05:29).
- Manual: a script listing the test titles removed and added per file between base and head, which the removed cases
  were compared against (58 of `maps-screen`, 14 of `map-catalog`, 7 each of `catalog-lines`, `map-lines`,
  `account-screen`, `hints-maps-screen`, 6 of `maps-record`, 4 of `team-lines`, 1 each of `end-window-game` and
  `state-store`). Each removed requirement either changed by the task's decisions (the views „Dokąd”, the fold of
  solved maps, the picked row, „Kto idzie”, „Wejdź — wybierz postać”, the old resurrection line, the opener in the
  heading, the creature icon at the attacks) or is held by a new case; the `screen.focus()` check dropped from the old
  „update draws the screen anew …” is held by `tests/view/account-screen.test.mjs:4455`.
- Not run: the full gate (`npm test` with no argument), held back by the handoff; the focused files other than the
  three probed, which the probe did not need.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `foundations/decisions.md` lines 5703–5720, D-499 whole: to judge which of its sentences holds the bar of the phone
  (finding 2).
- `src/browser/view/send-lines.ts`, `strip-lines.ts`, `send-card.tsx`, `region-strips.tsx` whole,
  `src/browser/view/maps-screen.tsx` 488–517, `src/browser/maps-screen.css` 815–914, the diff of
  `src/browser/view/team-lines.ts`, `tests/view/game-stylesheets.mjs`: to judge what the cases can catch.
- The base versions of `tests/view/maps-screen.test.mjs` and `tests/view/map-catalog.test.mjs`: for the removed cases.

## Working copies

- `.runs/review-reading-tests` with the worktree `wt\` (detached at
  `0143c683`), the diffs, the title script and the probe logs: removed (`git worktree remove --force`,
  `git worktree prune`, the junction removed first so `node_modules` of the reviewed worktree stays). The reviewed
  worktree's `git status` is clean.
- Kept beside this report: `reports/review-reading-tests-probe.patch`, the input of the probes.

## What I read

- Whole: `guidelines/testing.md`, `guidelines/coding.md`, `.the-way/task-cycle/review/SKILL.md`,
  `.the-way/task-cycle/review/fix.md`, the handoff and the remarks.
- New test files, whole: `tests/view/send-card.test.mjs`, `region-strips.test.mjs`, `map-page.test.mjs`,
  `maps-scroll.test.mjs`, `send-lines.test.mjs`, `strip-lines.test.mjs`, `strip-layout.mjs`; and, rewritten,
  `maps-screen.test.mjs` and `map-catalog.test.mjs` whole at the head.
- Changed hunks, whole: `catalog-lines`, `map-lines`, `maps-record`, `hints-maps-screen`, `shared-controls`,
  `account-screen`, `icons`, `judging-cache-gear`, `character-screen`, `chronicle-game`, `end-question`,
  `end-window-game`, `end-window-lines`, `headquarters-screen`, `hint-frame`, `judging-cache-page`,
  `judging-cache-record`, `judging-lines`, `knowledge-facts`, `state-store`, `trip`, `uncaught-failure` (all
  `tests/view/`), `tests/sim/completion`, `data`, `judging-record`, `loop`, `map-card`, `trip`, and
  `tests/invariants/test_design_token_contrast.py`, `test_icon_credits.py`.
- `task.md` lines 1–90 (*Need*, *To do*, *Acceptance criteria*).

## Unread material

- `task.md` beyond line 90: *Questions to settle*, *Questions carried to cycle*, *Decisions in play*, *Settlements to
  record*; `plan.md` not opened. I judged the cases by their own names, their `decision:` lines and the *To do*.
- Decisions not read whole, D-499 apart: the quotations were taken as standing by the foundation check, and judged
  only against what their case checks; whether a decision says more than its tests hold is the share of the reader of
  the decisions.
- `tests/view/maps-screen.test.mjs` at the base: read only the case „update draws the screen anew …” and searched;
  `tests/view/map-catalog.test.mjs` at the base: only its first two cases read; the other removed cases were judged by
  their titles and by the new cases.
- Unchanged parts of the changed test files (outside the hunks): not read, save their helpers where a hunk used them.

## Searches not found or unclear

- A foundation entry that settles the order of the groups of „Co daje” (the resource of the fewest maps first): not
  found in `foundations/decisions.md` or `guidelines/styleguide-browser-view.md` by „fewest”, „rarest”, „rzadk”; it may
  be worded otherwise.
- A view case checking that no „●” stands on a tile that takes no pick: none found (`grep "●"` in
  `tests/view/send-card.test.mjs` finds line 292 alone).
- A test of the line breaking of the name and the program in the bar of the phone (To do 12): none found by
  `overflow-wrap` in `tests/view/`; the rule stands in `src/browser/maps-screen.css:794`. Not graded, as the tile name
  is held by `shared-controls.test.mjs` and the bar's wrapping is a layout the browser check sees.
