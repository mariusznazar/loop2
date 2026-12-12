# Findings of the reading asked by correction 1 (range d88545cf..0143c683; reports `reports/review-reading-decisions-report.md`, `FAIL 0143c683`, and `reports/review-reading-tests-report.md`, `PASS 0143c683`)

The remarks (`reports/correction-1-remarks.md`) bind: what the reading finds goes into the same round of fixes. So every finding below within the task is fixed, the Minor ones too, or answered with evidence.

# A. The reading of the decisions, in the reviewer's words

## Findings

### Important

1. **D-421 says the shared stylesheet holds the columns of Mapy; the change removed them from it.**
   - Place: `foundations/decisions.md:4931` (D-421, second paragraph: "It holds also the common layout of the screens — the place of the screens (`.app-main`, `.screen`, `.screen-area`) and the columns of Programy, Mapy and Wiedza with their `@media` — … which today are, besides those columns, the sentence `trip-warning` …"); code `src/browser/styles.css:251-266` (the selector lists now `.screen.programs-screen, .screen.knowledge-areas`, `.screen.maps-screen` taken out of both), comment `src/browser/styles.css:9-10` ("the columns of the screens Programy and Wiedza … one selector list of two screens") and `:235-237` ("Mapy stands in one column of its own (maps-screen.css)").
   - What is wrong: the binding sentence of D-421 names a rule the change deleted. The styleguide rule "A stylesheet of its own for each screen and each shared part" was brought in line (`guidelines/styleguide-browser-view.md:673`, "kolumny ekranów Programy i Wiedza z ich `@media`"), as point 16 of the task's *To do* asked, but the decision it rests on was not. A search for the old words across the repository (`Programy, Mapy (and|i) Wiedza`, outside `.runs/`) finds D-421 alone.
   - Why it matters: D-421 is the entry a later change of a stylesheet is judged by; it now tells the next reader that Mapy's columns live in `styles.css`, and its own violates example ("the rules of a screen written into `src/browser/styles.css`") then reads as allowing them back there. The entry no longer agrees with the code (WAY-263, WAY-364: content not agreeing with the code is Important). The fix is one clause of D-421 through `the-way-record-decision`, "the columns of Programy and Wiedza", and no code.
   - Within the task: yes — the change made the sentence false, and the task's point 16 asked for the same sentence in the styleguide.
   - Contradiction: yes — D-421 (the change's files no longer hold what D-421 says the shared stylesheet holds).
   - Slice: not determined (I did not read the plan's slices; the commit that took `.screen.maps-screen` out of `styles.css` is the one to name).

2. **D-272 puts the condition under a padlock in light text; D-149, the styleguide and the code put it in `text-label`.**
   - Place: `foundations/decisions.md:5458-5463` (D-272: the short labels on a picture, "the label under the circle of a map on the strip of its region, the counter „jeszcze {n} →” …; Each of them stands with a dark shadow on a part of the picture that a dark layer darkens, the state tag in its own colour and every other label in light text") and `:5479-5480` (its complies example: "the label „? · po: Las — głębiej” under the padlock of a closed map in light text with a dark shadow, on the darkened strip of its region"); against `foundations/decisions.md:6217` (D-149: "and under it its opening condition in `text-label`, „? · po: {mapa}”"); code `src/browser/maps-screen.css:1183-1185` (`.region-condition { color: var(--text-label); }`), while the name under a circle takes `--map-node-label-colour` (`:1179-1181`); the token `src/browser/tokens.css:263` names that colour, `#ffffff`, "the light text D-272 asks for"; styleguide `guidelines/styleguide-browser-view.md:1406` and `:1428` ("pod nią jej warunek otwarcia w `text-label`").
   - What is wrong: two entries the change writes (D-272 projected, D-149 with row 12) give the same label two colours. The product's own files read "light text" of D-272 as the white of `--map-node-label-colour`, not as `text-label` (`#a3917c`), so by them the code does not do what D-272 and its complies example require, and an agent judging a change by D-272's example would move the condition to white, while one judging by D-149 would refuse that.
   - Why it matters: whichever entry the next change reads decides the colour of the one label the human already found hard to read ("warunek pod kłódką słabo czytelny na jasnym pasie", remark 2, moved to task 4 point 23). That task will meet two entries saying opposite things. The finding touches remark 2: it is no request to change the colour here; the human's choice for this request can be kept by wording alone. Two ways, for the human to pick: (a) D-272 names the exception — "every other label in light text, the condition under a padlock in `text-label` (D-149)" — and its complies example says `text-label`; the code stays and task 4 later decides the colour (cost: two sentences of D-272; the faint condition stays until task 4). (b) D-149, the styleguide and `.region-condition` take the light label colour of D-272 now (cost: a change the human sent to task 4, a correction of look in this request; it would likely also cure the faintness).
   - Within the task: yes — both entries are written by this change.
   - Contradiction: yes — D-272 against D-149 (and the code against D-272).
   - Slice: from the foundation step (D-272 in `1357edd4`, D-149 in `232466a0`) and the slice that drew the padlock; spans them.

### Minor

3. `foundations/decisions.md:6227` — D-149's *Rationale* says a strip of padlocks is dimmed on its picture alone "so that the padlocks and their conditions keep the thresholds of D-42". The conditions are short labels on a picture, to which D-42 (`:5197`) gives no threshold ("judged by eye in the game, since no check measures the picture under them"), and the token file says so (`src/browser/tokens.css:226`, "no threshold of D-42 bounds the picture, since the labels on it are judged by eye"). The same wording stands in the styleguide's *Bad* (`guidelines/styleguide-browser-view.md:1407`, "przy której kłódka i jej warunek schodzą poniżej progów D-42"). The padlock on its circle has the threshold, its condition has none; a reader looking for the threshold of the condition finds none in D-42 or the contrast test. Within the task.

4. `foundations/decisions.md:5461-5463` against `src/browser/maps-screen.css:1027-1038` — D-272 says each short label on a picture, „jeszcze {n} →” among them, "stands with a dark shadow"; the counter stands on its dark pill (`--realm-count-background`) in white, with no `text-shadow`, as the mockup draws it. The effect on the player is the same or better; the entry does not describe what the code does. Within the task.

5. `foundations/decisions.md:10087-10089` — D-243: "For that list the start counts as a send: … and the pick clears. A character in an earning loop takes no pick in that card (D-329)". "The pick" of the first sentence is D-170's pick of a program; the change added the next sentence, in which "pick" is D-329's pick of a character, so the first now reads as "the character pick clears", against D-329 (`:11589`), where the pick passes to the first character that takes one. The same in its *Verification* ("and clearing the pick; a character in an earning loop taking no pick in the card", `:10111-10112`). Naming it "the pick of the program for that character clears" ends the double reading. Within the task.

6. `foundations/decisions.md:11581` against `:10095-10096` — D-329 puts the warning of seeds left unsolved (D-243) "beside" „Puść w pętlę”; D-243 puts „Na {k} z 12 ziaren program mapy nie rozwiązuje.” "above the button", and the code (`src/browser/view/send-card.tsx:262-268`, the sentence before the row of the button) and the styleguide (`:1468`, "nad przyciskiem") follow D-243. Within the task.

7. `foundations/decisions.md:5055-5059` — D-27's *Verification* names the magnifying glass as the icon "which no thing of the data names" with its credit after the data's icons; the change adds a second such icon, the padlock (`src/browser/view/credits.ts`, `INTERFACE_ICONS`), credited after the magnifying glass, with tests (`tests/view/icons.test.mjs:522`, `:542`) that quote D-149, not D-27. Nothing is untested; D-27's list of what its tests hold is one icon short. Within the task.

8. `foundations/decisions.md:5326-5329` — the paragraph of D-271 on the pictures of the regions ("composed of sprites of the pack Pixel Crawler, every pixel of them unchanged … the picture of Pustkowie stands on dry ground") has no test in D-271's tests clause and no complies or violates example among its examples (`:5357-5378`), which give such pairs for every other picture of the packs. The pack assignment of the three files is held by the table of `tests/view/icons.test.mjs` (sprite-credits); "every pixel unchanged" and the dry ground of Pustkowie are held by nothing a reviewer can compare with. I did not read the foundation writers' reports, so I cannot tell whether the foundation step gave that part a pair (which would make it Important by WAY-419); graded Minor on what I read. Within the task.

# B. The reading of the tests, in the reviewer's words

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

# Notes of the orchestrator (facts and choices of how; no finding is graded or scoped by them)

- Finding A2 (the colour of the condition under a padlock): the human's remark 2 sends the faintness of that condition to task 4 (`ekran_wyprawy_loop2.md`, *To do* 23) and asks for no change of it in this request, so the colour of the screen stays; bring the record to the colour the game and D-149 give (the reviewer's way a).
- Change no behaviour and no look of the screen. Where a test finding can only be met by changing what the screen shows, answer it with evidence instead.
- The reading of the tests names the probes it ran (`reports/review-reading-tests-probe.patch`): a case you strengthen should fail on the matching probe.
