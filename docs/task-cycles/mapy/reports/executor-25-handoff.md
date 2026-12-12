# Handoff — slice 25 (executor, `make-change`), task `mapy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; any answer the orchestrator gives is the orchestrator's, never the human's approval.

## Where and how

- Worktree: `the worktree of the task`, branch `task/mapy`. Work from its root. The slice's base is `4490bcb0`; no other agent writes in this worktree while you work.
- Method, read whole: `.the-way/task-cycle/change/SKILL.md`; your variant is „a slice, or the retry of a slice”; then `.the-way/task-cycle/change/slice.md` and the files the method names when the step that names them comes (`ui_check.md`, `walkthrough.md` where your slice changes what a user sees).
- Frozen task: `.runs/task-cycles/mapy/task.md`; the plan: `.runs/task-cycles/mapy/plan.md` (your slice, copied below, and the passages its *Read* names; the rest of the plan and of the task you read only where the slice names it). `cycle.md` and the other files of `.runs/task-cycles/mapy/` — handoffs, reports, findings — are not yours to read.
- Answers of step 4 of the cycle: trust boundary: **yes** (the part map names `assets/sprites/**`, `assets/icons/**`, `src/browser/view/screen-address.ts` and `src/browser/view/judging-cache.ts`); this slice's *Risk*: none; irreversible operation: no.
- Your directory for working copies: `.runs/executor-25/`. Report path: `.runs/task-cycles/mapy/reports/executor-25-report.md` (the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; name it exactly so). A red run you keep goes beside it as `reports/executor-25-red-run.txt`.
- Commits: your commits go to the branch `task/mapy` after `4490bcb0`; `git add <path> …` by path, never `-A`, `.` or `commit -a`; messages in English in the style of the log (`git log --oneline -8`); tests first in their own commit where the method asks; commit before you return (a dirty tree returns to you).
- Tests that fail on the base and that no *Goal* names are not yours; you measure each failing test on the slice's base as `slice.md` gives; the handoff lists none.
- The outside sources: mockup M is `the file mapy.html in the author's private notes`, the notes of the agreed look `ustalenia_makiet_interfejsu_loop2.md` beside it, the sample pictures `a folder of the author's private notes`. Where your *Read* gives a range of mockup M, read exactly that range; where your slice changes a look, measure the game against the mockup's values and say what you measured.

## Limits on running checks

The product's full gate (`npm test` with no file argument, the CI run, `task-cycle/gate_times.py`) is held back until the day advisor's start signal; no agent of this cycle runs it, and your *Checks* name none. Focused checks, the invariant tests your *Checks* name and the walk through the running game are not held back; your slice changes what a user sees, so its walk runs the product as `task-cycle/change/walkthrough.md` gives, with the browser, at both sizes the *Goal* names.

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.

## The foundation as it stands now (after the foundation step; ranges in the worktree at `4490bcb0`)

Agents A–D wrote the entries of the plan's *Foundation entries* before slice 1. Note what differs from the plan's words: D-329's card held in the window is **D-504** and its dimmed tile and the words of its line are **D-505** (D-329 keeps rows 4, 5 and 18); D-40's binding sentences are unchanged (D-40 stood at its 600 words), so the colours of the padlock are quoted from D-149, and the frame and the dot of the picked tile from D-329 and D-499; where your *Goal* says a sentence of D-329 about the card held in the window, the dimmed tile or its words, quote D-504 or D-505 in a `decision:` line. Open whole each entry your slice changes or quotes:

- D-325: `foundations/decisions.md:11500-11519`
- D-327: `foundations/decisions.md:11539-11557`
- D-329: `foundations/decisions.md:11578-11602`
- D-331: `foundations/decisions.md:11622-11638`
- D-149: `foundations/decisions.md:6214-6228`
- D-133: `foundations/decisions.md:6103-6142`
- D-134: `foundations/decisions.md:6143-6157`
- D-328: `foundations/decisions.md:11558-11577`
- D-333: `foundations/decisions.md:11656-11680`
- D-464: `foundations/decisions.md:6417-6433`
- D-466: `foundations/decisions.md:6449-6463`
- glossary „page of a map”: `foundations/glossary.md:375-380`
- D-53: `foundations/decisions.md:11472-11499`
- D-330: `foundations/decisions.md:11603-11621`
- D-280: `foundations/decisions.md:4527-4624`
- D-217: `foundations/decisions.md:6793-6823`
- D-39: `foundations/decisions.md:5126-5154`
- D-279: `foundations/decisions.md:5665-5680`
- D-287: `foundations/decisions.md:11937-12018`
- D-243: `foundations/decisions.md:10082-10145`
- D-244: `foundations/decisions.md:10146-10167`
- D-245: `foundations/decisions.md:10168-10205`
- D-282: `foundations/decisions.md:4671-4710`
- D-170: `foundations/decisions.md:9454-9471`
- D-179: `foundations/decisions.md:9657-9678`
- D-180: `foundations/decisions.md:9679-9704`
- D-188: `foundations/decisions.md:9853-9874`
- D-487: `foundations/decisions.md:8872-8888`
- D-489: `foundations/decisions.md:8209-8246`
- D-490: `foundations/decisions.md:10472-10492`
- D-51: `foundations/decisions.md:6483-6501`
- D-54: `foundations/decisions.md:6528-6548`
- D-55: `foundations/decisions.md:5904-5929`
- D-04: `foundations/decisions.md:59-231`
- D-169: `foundations/decisions.md:9433-9453`
- D-173: `foundations/decisions.md:9522-9555`
- D-215: `foundations/decisions.md:6255-6282`
- D-384: `foundations/decisions.md:9578-9598`
- D-441: `foundations/decisions.md:14079-14132`
- D-499: `foundations/decisions.md:5702-5720`
- D-40: `foundations/decisions.md:5155-5177`
- D-42: `foundations/decisions.md:5193-5213`
- D-274: `foundations/decisions.md:5544-5574`
- D-276: `foundations/decisions.md:5616-5645`
- D-272: `foundations/decisions.md:5450-5510`
- D-396: `foundations/decisions.md:5681-5701`
- D-132: `foundations/decisions.md:6040-6102`
- D-64: `foundations/decisions.md:7006-7034`
- D-440: `foundations/decisions.md:14028-14078`
- D-271: `foundations/decisions.md:5312-5449`
- invariant loop2-container-sprites: `foundations/invariants.md:1218-1227`
- invariant design-token-contrast: `foundations/invariants.md:498-507`
- D-504: `foundations/decisions.md:11805-11819`
- D-505: `foundations/decisions.md:11820-11834`

## The slice, word for word (`.runs/task-cycles/mapy/plan.md`)

### Slice 25 — the skill to play the game, the last walk and what is left

- **Goal:** In the two copies of the skill to play the game, `.claude/skills/loop2-play/SKILL.md` and
  `.agents/skills/loop2-play/SKILL.md`, which stay byte for byte equal (`cmp`), the steps that reach a
  first map run say the circle „Skraj lasu” on its strip and „Wejdź jako {imię} →” of the card in
  place of the row „Skraj lasu” and „Wejdź” at the character (Choices, „skill to play”), and the
  section of the measure of the phone layout names the strip of a region among the content wider than
  its box that the measure does not count as a fault (task To do 16). `src/browser/tokens.css` loses
  `--font-size-map-card-title`, which nothing reads since Slice 16. Every state of the screen Mapy —
  „Krainy” with every kind of circle and a strip of padlocks, „Co daje”, „Postęp”, the page, the card
  in each state of its characters, the bar of the phone — stands beside mockup M on screenshots in
  both layouts, differing from it only by the changes the task agrees (acceptance criterion 1), and
  no state shows an element in the old look (acceptance criterion 2); the screenshots go where
  `task-cycle/change/ui_check.md` says. Where the foundation check still reports a quotation in a file
  no slice of this plan owns, the orchestrator adds that file to this slice before it is dispatched,
  and the slice re-points it as Slice 3 does.
- **Change:** `.claude/skills/loop2-play/SKILL.md` · `.agents/skills/loop2-play/SKILL.md` · `src/browser/tokens.css`
- **Read:** `.runs/task-cycles/mapy/task.md:65-72` To do · `.runs/task-cycles/mapy/task.md:86-89` Acceptance criteria ·
  `guidelines/coding.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:878-990` Nothing scrolls to the side to A change is checked in both layouts ·
  `guidelines/styleguide-browser-view.md:1359-1558` The screen Mapy ·
  `.the-way/task-cycle/change/walkthrough.md` · `.the-way/task-cycle/change/ui_check.md` ·
  mockup M:1-363 whole
- **Model:** cheaper
- **Risk:** none
- **Checks:** `cmp .claude/skills/loop2-play/SKILL.md .agents/skills/loop2-play/SKILL.md` ·
  `npm test -- tests/invariants/test_design_token_sources.py` · `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `python -B .the-way/elements/common/foundation_check.py` (no broken quotation left) ·
  `python -B .the-way/instruction-files/check_instructions.py` · in Git Bash from the root,
  `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n 'font-size-map-card-title'` (no match, read from
  the printed matches) · the screenshots of every state in both layouts beside mockup M
- **Depends on:** Slice 24

## Coverage

| What the task requires | Slices or entries |
|---|---|
| To do 1 — title, search, tabs in place of the catalog and the card | Foundation entries, rows 1, 39; Slices 1, 12 |
| To do 2 — each region with its heading, counter, bar in both layouts, strip with its picture | Foundation entries, rows 1, 4, 17, 40; Slices 7, 8, 9, 11, 12 |
| To do 3 — circles on a dashed path in zigzag, their colours, icon, name, link | Foundation entries, rows 4, 7, 35; Slices 9, 11, 12 |
| To do 4 — padlocks, no page, the strip of padlocks dimmed by its picture; the case of `screen-address` | Foundation entries, rows 5, 49; Slices 7, 9, 11, 12 (the case passes unchanged), 16 |
| To do 5 — the sideways scroll, arrows, drag, fade, counter, opening place, place kept; vertical places | Foundation entries, rows 1, 4, 41; Slices 9, 13 |
| To do 6 — the search dims circles that still work, at 4.5:1 tested; lists keep found rows; tab and text live | Foundation entries, rows 1, 47; Slices 8, 9, 11, 12, 14 |
| To do 7 — „Co daje” and „Postęp” in the new look, two lines in „Co daje”, the search as today, empty places, D-440 in both | Foundation entries, rows 1, 5, 10, 11, 44; Slices 14, 26 |
| To do 8 — the page's top: picture, name at 24 px, tag, region | Foundation entries, rows 2, 7, 12, 40; Slices 7, 8, 15, 16 |
| To do 9 — „Cel”, „Teren”, „Co tu jest”, „Odbiera” and their layout | Foundation entries, rows 2, 6, 8-10, 44; Slices 15, 16, 26 |
| To do 10 — the card, its tiles, program, mark, „Wejdzie”, warning, main button 52 px, practice, judging, loop, result, empty team; held in the window; the case of `judging-cache-gear`; the tile's look and line, no dot, no „ⓘ”; names breaking | Foundation entries, rows 3, 16, 24-27, 29, 30, 32, 34, 35, 38, 43, 44; Slices 10, 17, 18, 19, 20, 21 |
| To do 11 — the pick, the dimmed tile by roles, `text-disabled` at zero, the pick passing on, no pick | Foundation entries, rows 3, 16, 31, 36, 49; Slices 10, 17, 18, 20 |
| To do 12 — the bar of the phone and its states | Foundation entries, rows 3, 35, 38; Slice 21 |
| To do 13 — inactive buttons and the sentence of D-287, the tile of the map run's character | Foundation entries, rows 3, 19; Slices 17, 18, 21 |
| To do 14 — three PNG files, their pack in the test and `README.md`, served and copied | Foundation entries, rows 45, 46; Slice 7 |
| To do 15 — hint 1 at the list „Program” of the card | Slices 1, 2, 20 |
| To do 16 — the rule „The screen Mapy” and the other rules and the play skill's measure | Foundation entries, rows 48-50; Slices 1, 2, 25 |
| To do 17 — `coding-browser-module.md` | Foundation entries, row 51; Slice 24 |
| To do 18 — the entries written whole and in part, with the tests their *Verification* gives the task that brings the page of a map and the screen Mapy of the new look | Foundation entries, rows 1-46; the tests of Slices 9-23 and 26 |
| To do 18, sub-item — the sentences task 2 wrote in D-217, D-287, D-39 and D-40 kept | Foundation entries, rows 16, 17, 19, 36 |
| To do 19 — D-282 in part | Foundation entries, row 23 |
| The quotations of the changed entries in the tests | Slices 3-6, 10, 12, 14-17, 22, 25, 26 |
| Acceptance criterion 1 — screenshots beside mockup M | Slice 25 (and the walks of Slices 12-14, 16, 18-21) |
| Acceptance criterion 2 — no state in the old look | Slice 25 |
| Settlements to record, row 1 | Foundation entries, row 45; Slice 7 |
| Settlements to record, row 2 | Foundation entries, row 4; Slices 9, 13 |
| Settlements to record, row 3 | Foundation entries, row 48; Slices 1, 8, 11, 16 |
| Settlements to record, row 4 | Foundation entries, row 3; Slices 17, 20 |
| Settlements to record, row 5 | Foundation entries, row 3; Slices 17, 18, 21 |
| Settlements to record, row 6 | Foundation entries, row 19; Slices 17, 18 |
| Settlements to record, row 7 | Foundation entries, row 3; Slice 21 |
| Settlements to record, row 8 | Foundation entries, row 1; Slice 13 |
| Settlements to record, row 9 | Foundation entries, rows 1, 47; Slices 8, 11 |
| Settlements to record, row 10 | Foundation entries, row 2; Slice 16 |
| Settlements to record, row 11 | Foundation entries, row 3; Slices 8, 10, 17, 18 |
| Settlements to record, row 12 | Foundation entries, row 5; Slices 8, 11 |
| Settlements to record, row 13 | Foundation entries, row 49; Slices 1, 10, 11 |
| Settlements to record, row 14 | Foundation entries, row 36 (kept, not written again); Slice 10 |
| Settlements to record, row 15 | Foundation entries, row 16; Slice 17 |
| Settlements to record, row 16 | Foundation entries, row 3; Slice 17 |
| Settlements to record, row 17 | Foundation entries, row 1; Slice 14 |
| Settlements to record, row 18 | Foundation entries, row 3; Slice 17 |

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| strip geometry (Questions carried to cycle, first), word for word: „The strip is 200 px high in the computer layout and 180 px in the phone layout, the top of the page of a map 180 px and 120 px; the picture of the region stands at twice its pixels in both layouts, 1344 × 200 px, centred in height, the part outside the area cut off. The circles stand 140 px apart in the computer layout and 96 px in the phone layout, the first and the last 80 px and 56 px from the ends of the path, the centre of each at 36 % of the strip's height and of the next at 62 %, in turn; these positions are geometry of the drawing, computed in the view's TypeScript.” — the mockup's numbers (lines 97-98, 193-194, 268, 272), the picture kept at twice its pixels where the mockup's 180 px would scale it by a fraction (Settlements to record, row 3) | the picture scaled to the strip's height (`background-size: auto 100%`, the mockup's), a fractional scale on the phone; the positions as tokens | the numbers of a few tokens and of one pure function |
| picture on the tile (Questions carried to cycle, second), word for word: „The picture on the tile is the still first frame of the idle sheet, in a field of 40 px, the sheet drawn at 240 × 60 px and shifted by −10 px and −20 px, as the mockup draws it.” — a still picture at a fractional scale shakes in no motion, as task 2 took for the still pictures; `character-portrait.tsx` gains a size | the frames of the idle sheet in motion, which at a fractional scale shake (D-389) | one size of the shared portrait |
| picture files (Questions carried to cycle, third), word for word: „The file of the picture of each region stands in the data of the regions, beside `REGIONS` in `src/browser/sim/data/maps.ts`: Las `region-las.png`, Zbocze `region-zbocze.png`, Pustkowie `region-pustkowie.png`; the view reads it from there and names no file.” — the names of the sample's files, the data naming a region's picture as the scene's data name its sprites | the file named in the view by the region's name, which the rule „Nazwy treści z danych” forbids | a renamed record and three files |
| dimmed circle (Questions carried to cycle, fourth), word for word: „The circle the search does not find draws its frame and its icon in its colour of D-331 mixed with `panel` at the share the token file gives, 80 %, and its label at the same share.” — the share is one token, the colour mixed in the stylesheet (`color-mix`, as `src/browser/run-screen.css` mixes), and the pair stands in `tests/invariants/test_design_token_contrast.py` with the invariant `design-token-contrast` (Foundation entries, row 47), so a change of the palette fails that test until the share is counted again; the task's numbers (5.86:1 and 4.96:1 at 80 %, 4.51:1 for `positive` at 75 %) are those of the mix with `panel` | two dimmed colours written as tokens, which a change of the palette would not recount; the pair in a test of the screen | one test case and one token moved |
| vertical place of the lists (Questions carried to cycle, fifth), word for word: „The catalog keeps one vertical place while the screen Mapy stands, whatever tab stands: „← Mapy” brings it back, and entering the screen from another opens it at the top.” — the tab picked lives while the screen stands, so one place serves the tab „← Mapy” returns to | one place for each tab; „Co daje” and „Postęp” opening at the top | one remembered number more or less |
| lines of „Co daje” (Questions carried to cycle, sixth), word for word: „A row of „Co daje” holds under the name first the line of the facts of the map, with its short demand, and under it the numbers of the resource of its group.” — the row is now a row of a map (D-325: „the state circle, the name and the short demand of the map”), so the map's line stands right under its name as in „Postęp” | the numbers of the resource first, as today | the order of two lines |
| focus after the loop (Questions carried to cycle, seventh), word for word: „After „Puść w pętlę”, or „Puść mimo to”, starts the earning loop, the focus stands on the tile of the character the pick passed to, and, where no character takes a pick, on the heading „Wyślij na wyprawę” of the card, which takes the focus then and stands in no order of the keyboard otherwise.” — the tile shows the player where the pick went (rule „Focus does not fall to the page”: the element standing nearest in place of the one gone) | the main button, which may stand inactive and then takes no focus; „Puść w pętlę” of the next character, whose second press would start a loop the player did not look at | one focus target and its cases |
| modules (Questions carried to cycle, eighth): `maps-screen.tsx` stays the screen and its boundary and keeps what lives while the screen stands; `map-catalog.tsx` is rewritten to the title, the search, the tabs and the two lists; the strips are a new part `region-strips.tsx` over a new pure module `strip-lines.ts`; the page is a new `map-page.tsx` over `map-lines.ts`, replacing `map-card.tsx`; the card is a new `send-card.tsx` over a new pure module `send-lines.ts`; the bar of the phone is a new `maps-phone-bar.tsx`, replacing `maps-choose-bar.tsx`; `catalog-lines.ts` keeps the lists; the stylesheet stays `src/browser/maps-screen.css`; the tests of the old parts move with them: the card's cases to `tests/view/map-page.test.mjs`, the cases of „Kto idzie” to `tests/view/send-card.test.mjs` | rewriting `maps-screen.tsx` whole in one module, which stands near the rule of size; a stylesheet for each new part | file names |
| tab counters, word for word: „Under the name of a tab of Mapy stands a counter as the mockup draws it: „{n} czeka” in `accent` under „Krainy” while a map waits, nothing at none; „lista po zasobach” in `text-label` under „Co daje”; „{m} z {n}” in `text-label` under „Postęp”, the solved maps over all the maps of the data.” — mockup M line 225 binds, and the projected entry of the accent names the counter of the tabs of Mapy (Foundation entries, row 35) | no counter, which the mockup draws; today's counters of the views | three short texts |
| region counter, word for word: „The heading of a region reads „{m} z {n} rozwiązanych” in the computer layout and „{m} z {n}” in the phone layout.” — mockup M lines 207-209 and 277 | one text in both layouts | one word |
| arrows, word for word: „The arrows at the heading of a region are plain shared buttons in the variant `square` with the sign „‹” or „›”, named „W lewo” and „W prawo”, inactive at the end their strip stands at, and none stands in the phone layout, where the strip scrolls by a drag.” — an existing control (D-44) and no new kind, which would need a sentence of D-44 the task does not carry; the mockup's names and inactive ends (lines 189-190, 278, 291) | a new kind of the shared button with the chevron of the mockup | the glyph differs from the mockup's chevron; a new kind later is a change of D-44 and of the shared control |
| icon of a circle, word for word: „The circle of a map that waits shows the icon of the first creature that attacks on it in the order of the map's data.” — D-331 names one creature | an icon of each creature | one choice in a pure function |
| padlock, word for word: „The padlock is the icon `padlock` from game-icons.net, drawn by its mask in `text-label`.” — D-27 gives every icon of the game from game-icons.net, and the mockup's emoji „🔒” takes no role colour; the icon joins the magnifying glass among the icons of the interface, with its credit | the emoji; a padlock drawn in the code as the shared chevron is, which D-27 does not allow for an icon | a file at the trust boundary of the icons and one credit line; Slice 7 carries the boundary's review |
| tile of a character, word for word: „The tile of a character is the shared pick cell in the look of a tile: the picture of the character, its name and under it its line, and the round mark of the pick at its right.” — D-44 builds every button of a screen from the shared controls, and D-40 gives `selected` to a cell of a picker | a button built by the screen; a new kind of the shared button, which would need a sentence of D-44 | the look of one shared control and its cases |
| hint identifiers: hint 1 keeps `whoGoes`, its moment `mapCard` and its place `whoGoesProgram`; only where they stand changes | renamed identifiers, which reach the saved game's list of shown hints and several tests | a rename later, with its tests |
| quoted passages: the foundation step keeps word for word each passage a test quotes whose meaning does not change, and adds a new meaning as a sentence beside it or where no quoted passage spans the place; so D-40's, D-42's and most of D-274's and D-276's quotations stay | rewording whole entries freely | more quotations to re-point; Slice 25 takes any left |
| quotation slices: Slices 3-6 own the files outside the screen Mapy by the quotations the plan's reading found likely to break; the orchestrator gives each its lines at the foundation step and drops a slice with none | one slice for all, which reads too much | a slice dropped or a file moved to Slice 25 |
| skill to play: the steps of `loop2-play` that reach a first map run are rewritten with the measure the task names, so that the agents that walk later read the new screen | only the measure's entry, as task To do 16 names it | two copies of one skill |
| darkening values: the dark layer of a strip is the mockup's (line 195, brightness 0.5); the darker layer of a strip of padlocks and the darkening of the picture on a tile that takes no pick are the agent's choice that Settlements to record, rows 11 and 12 leave, judged by eye with no threshold (D-42 sets none for a picture) | opacity of the whole strip or tile, which the task rejects | two token values |
| order: the styleguide first, then the quotations, the pictures, the values, the pure modules and the shared control, then the screen part by part — the catalog, the page, the card, the bar — then the tests of other screens, the coding guidelines and the last walk; the styleguide's example „Plan of a user-interface change” (environment, values, one screen, its states) followed, but for the environment, which this change does not touch, and for the styleguide's text first, so that every slice reads the rule it carries out | the screen first and the values after | slices made again |

## From the orchestrator, after slices 7-24

Your *Change* is widened. Besides the three files the slice names:
- `README.md`, about line 92, and the play skill (both copies, about line 95) still name the old „Wejdź” button and label: name „Wejdź jako {imię} →” and what the card is.
- `guidelines/styleguide-browser-view.md`, the sentence about the bar of the phone (about line 1476 at slice 21's base) says its place at the end of the page is a sum of tokens; slice 21 made the bar sticky in the page flow as mockup M draws it, so write the sentence as the code stands.
- Where a screenshot shows a difference from mockup M that the task does not agree and none of the known ones below, you may fix it in `src/browser/maps-screen.css`, `src/browser/tokens.css`, `src/browser/view/send-card.tsx`, `src/browser/view/map-page.tsx`, `src/browser/view/region-strips.tsx`, `src/browser/view/map-catalog.tsx` or `src/browser/view/maps-phone-bar.tsx` (and their tests in `tests/view/`), tests first where behaviour changes; name each fix with the screenshot that showed it. A larger difference you only name.
- Known differences and points, not to be fixed by you, named in your report as they stand: the arrows of a strip are the shared 32 px `square` button and not the mockup's 36 px with a chevron; the card does not stick at 1280×720 (it starts below the picture and the page scrolls less than its offset); the state tag on the page is a short label with a dark shadow, not the mockup's chip (D-272); Zbocze shows the stones twice (a bar and a row); the line of the practice wraps into three or four lines beside its button; hint 1 clears the main button by 4 px at 360 px; the line under a padlock on the open strips is faint (judged by eye, D-42).
- The foundation check reports 0 errors since slice 22; run it as your *Checks* name it.
- The screenshots go to the public screenshots repository on the branch `loop2/mapy`; the record holds addresses only. Every state of the screen in both layouts beside mockup M, the mockup served over HTTP as the notes of the agreed look give.
