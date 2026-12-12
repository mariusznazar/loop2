FAIL 0143c683b3c63e4b681d3fef38d9d31426b0e28e

# Review — reading of the decisions the whole-change review left unread (correction 1, task `mapy`)

Range: base `d88545cf`, head `0143c683` (`git rev-parse HEAD` = `0143c683b3c63e4b681d3fef38d9d31426b0e28e`, the head given). `.the-way` at `c81d2fa3…`, the commit the gitlink records. Read-only: nothing changed, nothing committed.

Remark 3 of `reports/correction-1-remarks.md` (the decisions half of it, my share): made — every decision of the selection's index listed in full was read whole, those the remarks name first, and the heading-only decisions whose question bears on the change listed under *Unread material* as read or not. The other half of remark 3, "oraz nowe testy", is not my share by the handoff; it stays for whoever the orchestrator gives it.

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

## Each remark of the correction

- Remark 1, 2, 4–9: not my share; nothing found contradicts them, but finding 2 touches the first item of remark 2 (the faint condition under a padlock) and offers a way that keeps the human's choice.
- Remark 3, decisions: made (count below). Remark 3, "nowe testy": not my share by the handoff; not done here.

## Declined to judge

- The legibility of the condition under a padlock on a lit strip — the human sent it to task 4 point 23; only the contradiction between entries is reported (finding 2).
- The dimmed waiting circle keeps its full amber glow (`--map-node-ring`, `src/browser/maps-screen.css:1152`, not overridden by `.region-circle.dimmed.waiting`) — a look detail no entry I read speaks of; left to the eye of a walk.
- `--map-node-ring` writes the accent's value as a literal `rgba(232, 168, 56, 0.25)` in the token file, so it would not follow a change of `--accent` — in the token file with its source, which D-43 and D-48 allow; no entry I read is broken.
- The styleguide's list of what is no value in place of a token (`guidelines/styleguide-browser-view.md:125-127`) names the geometry of the region picture and the zigzag positions, which D-43's list (`foundations/decisions.md:5216`) does not; D-43 counts nothing but colours in TypeScript, so the two agree in effect.
- D-466's clause "after the place each view gives the solved maps among them (D-325, D-331, …)" cites D-325 and D-331, which give solved maps no place of their own now; it holds vacuously for „Krainy” and „Postęp”, and „Co daje” follows the styleguide as the clause says.

## Checks run

- `git rev-parse HEAD` → `0143c683b3c63e4b681d3fef38d9d31426b0e28e`, exit 0; `git -C .the-way rev-parse HEAD` and `git ls-files --stage -- .the-way` → both `c81d2fa3fe762e2ae70ba583d6997a361b1c0e72`.
- `python -B .the-way/elements/common/decision_index.py --output .runs/review-reading-decisions/index.md --section "Screen Mapy and Siedziba" --section "Look of the browser view: styleguide, controls, pictures and fonts" --section "Judging a program" --section "Tutorial" --part browser-view --part simulation --part agent-workflow` with `--decision` for the 55 entries of the task's *Decisions in play* (D-325 … D-271, extracted from its lines 258–606) and D-44, D-282, D-447, D-502–D-506, D-499 → exit 0; "Listed in full: 78. Listed by heading alone: 360." (The earlier review's 76/361 came from its own list of 61 `--decision` entries, which its report does not give; mine adds D-506, recorded since.)
- Manual: each decision read whole compared with the diff, the code it names and the styleguide's rule „The screen Mapy” (`guidelines/styleguide-browser-view.md:1402-1479`); searches by old value — `Programy, Mapy (and|i) Wiedza` over the repository (finding 1), `the pick clears` in the base's log (finding 5), the accent, label and padlock rules of `src/browser/maps-screen.css`, the shared tile rules of `src/browser/styles.css`, `decision: D-<n>` lines in `tests/` for the named decisions (every decision checked has at least one test file citing it).
- No test run: my share is reading, and no finding rests on a behaviour a test would show; the full gate is held back by the handoff.

## Reaches beyond the dispatch

- `.runs/task-cycles/mapy/request.md` lines 1–60 and 113–212 — to know what is already recorded (the handoff names its lists).
- `guidelines/styleguide-browser-view.md:100-139` and `:673` — to compare D-43 and D-421 with their styleguide rules.
- `src/browser/tokens.css` (lines found by search) — the values of the roles and of the label colour for finding 2.
- `.the-way/task-cycle/review/fix.md` and `whole_change.md` — named by the method for a correction and for the index.

## Working copies

- `.runs/review-reading-decisions` held `index.md` (the index above) and `heads.txt` (line numbers of the log's headings); removed before returning. No worktree, clone or screenshot was made. Nothing kept in `reports/` beyond this report; every finding cites lines of tracked files at the head.

## Unread material

**Decisions read whole: 93.** All 78 the index lists in full: D-04, D-24, D-27, D-38, D-39, D-40, D-41, D-42, D-43, D-44, D-45, D-46, D-47, D-48, D-51, D-53, D-54, D-55, D-64, D-132, D-133, D-134, D-136, D-149, D-169, D-170, D-173, D-179, D-180, D-188, D-215, D-217, D-243, D-244, D-245, D-271, D-272, D-273, D-274, D-275, D-276, D-277, D-279, D-280, D-281, D-282, D-287, D-325, D-326, D-327, D-328, D-329, D-330, D-331, D-332, D-333, D-384, D-389, D-396, D-439, D-440, D-441, D-447, D-464, D-465, D-466, D-482, D-487, D-489, D-490, D-499, D-500, D-501, D-502, D-503, D-504, D-505, D-506 (the twelve the earlier review read are among them, read again). Of the 360 by heading, read whole because their question bears on the change or they sat between entries read: D-52, D-58, D-135, D-174, D-187, D-265, D-283, D-284, D-395, D-407, D-408, D-421, D-462, D-463, D-485.

Bearing on the change and not read whole (by heading only): D-36 (exemplar of browser modules), D-264 (tests of React screens), D-75, D-87, D-88 (real-browser and SVG checks), D-142 (spacing of attacks, which the page writes out through D-333), D-148, D-416 and D-446 (screens the styleguide compares Mapy with), D-418 and D-419 (screenshots), D-425 (size of a function and a file).

Not read whole otherwise: the task `task.md` — lines 1–105 and its *Decisions in play* (258–606) by search; `plan.md` — searched only; `guidelines/styleguide-browser-view.md` — only `:100-139`, `:1402-1491` and lines found by search, not whole; `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md` — not read; the new tests — not my share, read only at the passages cited above (`tests/view/region-strips.test.mjs:170-219`, the `decision:` lines found); code — `src/browser/maps-screen.css:330-377` and `:940-1225`, `src/browser/view/maps-screen.tsx:140-469`, the diff of `src/browser/styles.css`, the diffs of `src/browser/view/credits.ts` and `src/browser/kitchen-sink/control-samples.tsx`, and lines found by search in `send-card.tsx`, `send-lines.ts`, `map-catalog.tsx`, `region-strips.tsx`, `map-page.tsx`, `tokens.css`; the foundation writers' and executors' reports — not read.

## Searches not found or unclear

- The list of 61 `--decision` entries the earlier review used is not in its excerpt; I rebuilt the selection from the task's *Decisions in play* and the handoff, which gave 78 in full where it had 76.
- Whether the foundation step gave D-271's paragraph on the pictures of the regions a test or a pair of examples (finding 8) — not found in what I read.
- Whether "light text" of D-272 may cover `text-label` — unclear in the log; the token file reads it as `#ffffff` (finding 2).
