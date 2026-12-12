# Report — the fix of the review of the whole change (`make-change`, the fix of a review's findings), task `mapy`

**Status:** done with concerns

Worktree `the worktree of the task`, branch `task/mapy`, from `aa9188df` to `104363e1`. The pin of `.the-way` (`c81d2fa3`) equals the gitlink. B2 holds no code: it is a question for the human (below).

## Commits

| Commit | What |
|---|---|
| `32c24851` | B3: the styleguide names the mockup of the screen Postać in words, not as a path |
| `4d645042` | B1: D-506 (new), D-439's `tests:` clause, the re-pointed quotation and a new case in `send-card.test.mjs`, the styleguide rule „The screen Mapy” |
| `ab674eaa` | Minor 1: the `tests:` clauses of D-274, D-499, D-43 and D-463 |
| `df0dcb2c` | Minor 3: the comment of `character-portrait.tsx` wrapped |
| `03aaf110` | Minor 2 (and Minor 3's line of `maps-screen.css`): comments that named the old screen |
| `104363e1` | Minor 4: the double frame of the picked tile, the line of the practice at 13 px, the region counter at 15 px on the computer, the styleguide sentences |

Files changed (`git diff --numstat aa9188df..HEAD`, added / removed): `foundations/decisions.md` 22/7, `guidelines/styleguide-browser-view.md` 6/6, `src/browser/kitchen-sink/control-samples.tsx` 2/1, `src/browser/knowledge-screen.css` 2/2, `src/browser/maps-screen.css` 17/6, `src/browser/sim/game.ts` 3/3, `src/browser/sim/programs.ts` 6/6, `src/browser/sim/types.ts` 1/1, `src/browser/styles.css` 10/2, `src/browser/view/character-portrait.tsx` 4/2, `src/browser/view/game-view.ts` 3/3, `src/browser/view/headquarters.tsx` 1/1, `src/browser/view/hint-moments.ts` 2/2, `src/browser/view/hint-tracker.ts` 1/1, `src/browser/view/judging-lines.ts` 6/6, `src/browser/view/judging-result.tsx` 2/2, `src/browser/view/trip-lines.ts` 5/4, `tests/view/send-card.test.mjs` 59/6. In all, 18 files, 152 lines added, 61 removed. No file of the trust boundary changed.

## The findings

### B1 — fixed: a new decision, D-506, records the precedence (marked `the cycle's`)

I agree with the orchestrator's note that what the human accepted gives the outcome. D-439 lets a program be judged for a character in an earning loop or in a manual map run. The accepted task has the card judge only for the picked character, and a character in a loop or in the manual map run takes no pick. The passages of what the human accepted that give the outcome, quoted from `.runs/task-cycles/mapy/task.md`:

- *To do* 10: „potem listę „Program” wybranej postaci (D-170) … a pod nim linię wprawy mapy (D-489), „Oceń na 12 ziarnach” i — przy postaci, która sama rozwiązała mapę — „Puść w pętlę””. These are the lines of the picked character.
- *To do* 11: „kafelek postaci w pętli zarobkowej albo w przejściu ręcznym stoi przygaszony i nie daje się wybrać”.
- *To do* 11, the Q3.2 a sub-point, and *Settlements to record* row 5: „Gdy żadnej postaci nie da się wybrać — jedyna albo każda jest w pętli zarobkowej albo w ręcznym przejściu — karta stoi bez wyboru: … lista „Program” i linie postaci („Wejdzie: …”, linia wprawy, „Oceń na 12 ziarnach”, „Puść w pętlę”) nie stoją”.
- Q3, *Answer (wybór człowieka)* 2 a, says the same in its own words: „lista „Program” i linie postaci („Wejdzie: …”, linia wprawy, „Oceń na 12 ziarnach”, „Puść w pętlę”) nie stoją”.

**Where the precedence went, and the way I rejected.** I first wrote the precedence into D-329 as a third sentence of its paragraph on the judging. The foundation check refused it: `D-329 … its binding sentences have 657 words in all (at most 600)`. D-329 stood at 599 words before. So I reverted that and wrote the precedence as a new entry, D-506, „Does the page of a map judge a program for a character in an earning loop or in the manual map run?”. It stands at the end of the section „Screen Mapy and Siedziba”, after D-505, as D-504 and D-505 were split off D-329 before it.

- The binding sentence: „The page of a map judges a program for the character picked in the card „Wyślij na wyprawę” (D-329) alone, so for no character in an earning loop or in the manual map run, which takes no pick; here this decision prevails over D-439, which lets a program be judged for such a character, and over D-287, which keeps active on the screen Mapy what the simulation allows.”
- *Relations*: `derives from D-329 · narrows D-439 · narrows D-287`. Neither D-439 nor D-287 names D-506.
- *Rejected*: `unknown`, as the template gives an entry marked `the cycle's`. No statement of the human names a way weighed. The reviewer's other way, „the card offers the judging at a tile that takes no pick”, is the reviewer's, not the human's.
- Meaning in English: the page of a map judges a program only for the character picked in the card, so a character in an earning loop or in the manual map run cannot be judged there, though the simulation could judge it.
- Meaning in Polish: strona mapy ocenia program tylko dla postaci wybranej w karcie, więc postaci w pętli zarobkowej albo w ręcznym przejściu nie da się tam ocenić, choć symulacja by ją oceniła.
- The cost a wrong choice brings: a player who wants to judge a new program for a character in a loop stops the loop first, which loses the items its map run carries (D-245). The entry's *Rationale* says so.

**Other edits for B1.**

- **D-439 *Verification*:** „the button „Oceń na 12 ziarnach” standing and active there” now reads „… standing and active on a map not yet solved”. The old clause promised the button for a character in a loop or in a manual map run, which D-506 now rules out.
- **`tests/view/send-card.test.mjs`, the case at line 1230:** it checks the picked character's button while another character is in a loop or a run. I removed its line `decision: D-439` and kept its line `decision: D-287`, which is the sentence it checks („keep active what the simulation allows”). I rewrote its comment.
- **`tests/view/send-card.test.mjs`, the case at line 1137:** it checks the button on a map not yet solved and on a solved one, and it quoted D-439's whole sentence. It now quotes the part it holds: „A program can be judged on every map open to the player, a map not yet solved included”.
- **A new case**, „the page judges no program for a character in an earning loop or in the manual map run, while another character is picked and while none is”, holds D-506 by a line `decision: D-506`. Ala is in a loop, or her manual map run goes on, waits or has ended. A click on Ala's tile leaves one button, Bob's. Each judging the page asks for is Bob's (`[2, 2, 2, 2]`). Where no character takes a pick, no button stands. The break it catches: a button of a judging at a dimmed tile, or a click on such a tile that hands the button to its character.
- **Styleguide, rule „The screen Mapy”:** D-506 joins its *Decision*. The bullet on a tile that takes no pick adds „a karta nie ocenia programu dla jego postaci, bo ocenia tylko dla postaci wybranej (D-506)”.

**The failing run of the new test.** I broke `takesPick` in `src/browser/view/send-lines.ts` for a moment, to return true for every character, then built and ran the file:

- `node scripts/build.mjs && node scripts/test-node-file.mjs tests/view/send-card.test.mjs` exited 1. The new case failed with `one button, Bob's, after a click on Ala's tile: expected ["Oceń na 12 ziarnach: Bob, mapa Las"], got ["Oceń na 12 ziarnach: Ala, mapa Las"]`, and 15 other cases of the pick failed with it. The lines are in `reports/fix-whole-red-run.txt`.
- I restored the file from its copy, so `git status` shows nothing for it, and rebuilt (exit 0). The file then passed: exit 0, 62 pass.

**The review's probe of lost quotations, run again at HEAD.** I used an adapted copy, `reports/fix-whole-quotes-probe.py`, which reads HEAD in place of `aa9188df`. It exited 0 and printed `1971 2029 65 1`. The one line left, in `reports/fix-whole-quotes-probe.txt`, is the base view test's short form of D-439's sentence, ending at „… in a manual map run”. The whole sentence is still held by the simulation's tests (`tests/sim/judging.test.mjs:383` and `:526`). No view test holds that form, since D-506 now narrows it in the view.

### B2 — not fixed: no layout keeps both D-327 and D-504; a question for the human

**Evidence.** I measured it at HEAD in a real browser. Chromium through Playwright CLI, window 1280 × 720, three characters at the camp, the page of Skraj lasu, the only open map of a new account. The data and the command are in `reports/fix-whole-b2-measure.txt`.

- The card starts at y 298, under the picture of the region (180 px) and „← Mapy”.
- At scroll 0, „Wejdź jako Ala →” stands at 667–719. It is inside the window by 1 px, so the reviewer's „cut” holds from a fourth character on, at 66 px a tile. The row of the line of the practice and „Oceń na 12 ziarnach” stands at 731–786, below the window.
- The page scrolls 87 px at most. The card would stick only after 286 px, so on this map it is never held. It stands whole in the window (211–720) only at the end of the scroll.
- The upper part of the card, from its top to the end of its foot, is 488 px for three characters. Under the picture there are 422 px of the window. To keep the card under the picture across the right column (D-327, mockup M), the picture, the link or the tiles must lose about 70 px for three characters, and 66 px more for each further one.
- So no sticky rule makes the upper part whole at scroll 0 while the card stands under the picture. Executor 21 reached the same conclusion before Slice 25 (Concern 1).

**The question for the human**, in plain words. On the page of a map, on a computer with a window 720 px high, a player with three characters sees at the opening the main button „Wejdź jako {imię} →” at the very bottom edge of the window. „Oceń na 12 ziarnach” and „Puść w pętlę” stand below the window and come into it after a short scroll, at most 90 px on today's short maps. From a fourth character on, the main button too stands below the window at the opening. The decision written in this change (D-504) promises that this whole upper part of the card stands in the window. Which way?

- **a — say in the decision that this is how it works.** D-504 and the styleguide sentence get a sentence: at the top of the page the card stands under the picture of the region, in the flow of the page, and is held from the moment the page has scrolled it to the top edge of the window; with a large team its foot comes into the window by a scroll.
  - What happens: the screen stays as it is now.
  - Cost: one sentence in D-504 and in the styleguide, and no code.
  - Weakness: a new player with three characters sees „Oceń” and „Puść w pętlę” only after a scroll. From four characters, the main button too is cut at the opening — the complaint the task was made for, „Wejdź … gdzieś na dole”. On short maps the card is never held, since the page does not scroll far enough; there the whole card is in the window at the end of the scroll.
  - My recommendation, since up to three characters the main button stands in the window at the opening.
- **b — the card beside the picture.** The picture of the region spans only the left column, and the card starts at the top of the right column.
  - What happens: the card gains about 200 px, so the upper part of about five characters stands whole at the opening.
  - Cost: a sentence of D-327, „Under the picture the computer layout holds … the card in a right column”, and a layout other than mockup M. Both are an approved definition reopened and approved again, plus a slice of layout with its walk.
  - Weakness: the screen departs from the mockup in its main layout.
- **c — a lower picture or more compact tiles.**
  - What happens: the card gains about 60–80 px.
  - Cost: a departure from mockup M, which acceptance criterion 1 counts unless the human agrees it, and a smaller picture of the region than on the strips.
  - Weakness: it holds for three characters and not for four, so a sentence of way a is still needed for a larger team.

Screenshots of the state above: [the page at the opening](https://github.com/mariusznazar/screenshots/blob/4aeb0a089b7eccbf35d5bd37ee398225d8210e19/loop2/mapy/fix-whole-card-1280-three-characters-top.png?raw=true) and [the page at the end of the scroll](https://github.com/mariusznazar/screenshots/blob/4aeb0a089b7eccbf35d5bd37ee398225d8210e19/loop2/mapy/fix-whole-card-1280-three-characters-end.png?raw=true). Hint 1 of the tutorial stands in the card in both, as it does for a new player.

### B3 — fixed

`guidelines/styleguide-browser-view.md:516` now reads „rysuje makieta ekranu Postać (wiersz 81)”. `python -B .the-way/instruction-files/check_instructions.py` exited 0 with „0 error, 0 warn, 128 info”. At the end of the fix it reported „0 error, 0 warn, 118 info”.

### Minor 1 — fixed

The `tests:` clause of each entry now names the tests that exist:

- **D-274:** „„Wejdź jako {imię} →” of the card „Wyślij na wyprawę” of the kind `main` of the shared button, in the larger size, and „Wejdź →” of the bar of the phone, buttons that send no form”. The cases `send-card.test.mjs:815` and `:2745` hold it.
- **D-499:** „in the region headers of the lists „Co daje” and „Postęp” of the catalog of maps and in the parts of the page of a map”. The cases `map-catalog.test.mjs:606` and `map-page.test.mjs:577` hold it. No test with a line `decision: D-499` checks the headings of the strips.
- **D-43:** „the page of a map” in the clause, and „the icon of a resource in „Co tu jest” of the page of a map” in `complies:`. The mask icons and the absence of pictures are checked in `map-page.test.mjs:301` and `:386`.
- **D-463:** „standing beside the list „Program” of the card „Wyślij na wyprawę””.

The foundation check exited 0 with „0 errors”.

### Minor 2 — fixed

I rewrote every place the finding lists, and `trip-lines.ts:19` and `:34` and `styles.css:459`. Each now names the card „Wyślij na wyprawę”, the page of a map, „Wejdź jako {imię} →”, the line of the practice under it, or the list „Program”. In `judging-lines.ts` I also renamed „Program:” at lines 16 and 114, in the file the finding names. The identifier `mapCard` of a hint's moment is code and stays.

### Minor 3 — fixed

`maps-screen.css:517` and `character-portrait.tsx:6` are wrapped at the width of their neighbours, and so are the lines my own comment edits had lengthened.

### Minor 4 — three values fixed, two contested

**Fixed, each by the value of mockup M (`mapy.html`):**

- **The picked tile:** its frame in `selected` is now drawn twice as wide. This is the mockup's `.whoc.sel` at line 115, `border` 1 px with an `inset` shadow of 1 px. The rule is `.button.pick-cell.pick-tile.selected:not(.greyed) { box-shadow: inset 0 0 0 var(--frame-width) var(--selected); }` in `styles.css`. It uses the existing token, so the content of the tile does not move, and it reaches only the card's tiles and the kitchen-sink samples.
- **The line of the practice:** 13 px, `--font-size-detail`, as the mockup's `muted small` at line 328. It still wraps into three lines at 1280 px. Its area is 159 px wide beside the button, so the wrapping comes from its width, not its size.
- **The region counter:** 15 px, `--font-size-body`, on the computer, and 13 px, `--font-size-label`, in the phone layout. These are the mockup's `.muted` in the heading of a region, and line 208 for the phone.

The styleguide rule „The screen Mapy” states the three. No new token: each is an existing token with its source. I added no test, as Slice 25 added none for such measures. Each is a single value of a stylesheet, and the walk below checks it.

**Contested:**

- **The arrows of a strip.** The plan's *Choices*, „arrows” (`plan.md:1191`), chose the plain shared button `square` with „‹ ›”. The plan names the cost there: „the glyph differs from the mockup's chevron; a new kind later is a change of D-44 and of the shared control”. A new kind of the shared button is a change of D-44, which this task does not carry. The difference goes to the request for the human to agree.
- **The state tag on the picture.** D-272's binding sentence: „at the lower edge of the picture at the top of the page of a map, the map's name, its state tag in `positive` or `accent` (D-327) and the name of its region. Each of them stands with a dark shadow on a part of the picture that a dark layer darkens, the state tag in its own colour”. The code draws exactly that. The mockup's chip would be another reading of D-272. The difference goes to the request.

**Walk** (the check of `ui_check.md`), in Chromium through Playwright CLI, session `fixwhole`, on `npm run local` at the head built with these values:

- Computer, 1280 × 720: the counter „0 z 15 rozwiązanych” at 15px. The picked tile shows `1px` border and `rgb(251, 244, 234) 0px 0px 0px 1px inset`. The line of the practice is at 13px. Nothing crosses its frame in the screenshots.
- Phone, 360 × 740 with touch: the counter „0 z 15” at 13px, the line of the practice at 13px, and the same frame.
- Screenshots: [the card in the phone layout](https://github.com/mariusznazar/screenshots/blob/4aeb0a089b7eccbf35d5bd37ee398225d8210e19/loop2/mapy/fix-whole-card-360.png?raw=true), [„Krainy” at 1280 px](https://github.com/mariusznazar/screenshots/blob/4aeb0a089b7eccbf35d5bd37ee398225d8210e19/loop2/mapy/fix-whole-krainy-1280.png?raw=true), and the two of B2.
- Not checked: the phone measure of side scroll on Krainy, and the state of a tile that takes no pick next to a picked one in the browser. Neither value touches them: the inset shadow is drawn only at `:not(.greyed)`.

### Minor 5 — contested

I measured it again on the phone at HEAD: hint 1's frame ends at 1252.08 and „Wejdź jako Ala →” starts at 1255.27. On the computer the frame ends about 19 px above the button. The rule „Hints of the tutorial” holds today in both layouts.

The finding's risk, a longer text or a larger font, comes with task 6, which replaces this hint (*Out of scope*: „Samouczek Map i okno „Jak myśli Ala”, które zastępują podpowiedź „whoGoes” — zadanie 6”). A cap now, such as a frame that scrolls in itself or a frame anchored at the button, would be a new look of the shared hint control, which the styleguide does not give. Task 6, which redoes the hint, is the place for it. The request should name it there.

### Minor 6 — contested

My screenshot of „Krainy” shows the same: „? · po: Skraj lasu” on the lit strip of Las is faint. The finding itself says D-42 leaves the short labels on a picture to the eye, and that the human judges it from the screenshots. D-149 gives the condition `text-label` with a dark shadow. No rule is broken, and a stronger shadow or a darker layer under the conditions would be a value I would choose by eye in the human's place. The screenshot above is the material for that judgment.

### Minor 7 — contested: „region” stays

The term „region” is the one word of the log and of the code for that thing. D-24: „The region a map belongs to”. D-325 and D-331 say „the strip of a region”, and so do the glossary entry of the page of a map and the styleguide.

„Land” stands nowhere else in the log. No test quotes D-39's sentence with either word. Writing „land” back would give one thing two names, and a search for the strip of a region would miss D-39.

The meaning is the approved one. The departure is two words, which the request names for the human, as the finding says.

## Checks

| Command | Exit | Result |
|---|---|---|
| `python -B .the-way/instruction-files/check_instructions.py` (after B3) | 0 | 0 error, 0 warn, 128 info |
| `node scripts/build.mjs` (after each change of code) | 0 | |
| `node scripts/test-node-file.mjs tests/view/send-card.test.mjs` (first run of the new case) | 1 | a `waitFor` of the judging was missing from the case itself (`got ["Oceniam…: Bob, mapa Las"]`), so I added `until` |
| the same | 0 | 62 pass |
| the same with `takesPick` broken (the failing run above) | 1 | the new case fails for the expected reason |
| `python -B .the-way/elements/common/foundation_check.py` (D-329 with the sentence) | 1 | `D-329 … 657 words in all (at most 600)`; reverted, D-506 written |
| the same, after D-506 | 0 | 0 errors |
| `npx prettier --check tests/view/send-card.test.mjs` | 1, then 0 after `--write` | one array put on one line |
| `npx eslint tests/view/send-card.test.mjs` | 0 | |
| the foundation check after Minor 1 | 0 | 0 errors |
| `npx prettier --check` and `npx eslint` on the 15 files of Minor 2 and 3 | 0, 0 | |
| `node scripts/test-node-file.mjs tests/view/<f>.test.mjs` for judging-lines, trip, hints-maps-screen and send-card, after Minor 2 | 0 each | 12, 8, 8 and 62 pass |
| `npx prettier --check src/browser/maps-screen.css src/browser/styles.css` | 0 | |
| `node scripts/test-node-file.mjs tests/view/<f>.test.mjs` for send-card, region-strips, maps-screen, map-catalog, map-page, shared-controls and strip-lines, after Minor 4 | 0 each | 62, 26, 5, 14, 13, 152 and 9 pass |
| `python -B scripts/test.py tests/invariants/test_browser_view_token_values.py` | 0 | OK |
| `python -B reports/fix-whole-quotes-probe.py` (run from my working copy) | 0 | `1971 2029 65 1`, the line under B1 |
| `python -B .the-way/elements/common/foundation_check.py` (final) | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` (final) | 0 | 0 error, 0 warn, 118 info |
| `npm run local`, then `npm run local:stop` | 0, 0 | „Local starts stopped: 1” |

Not run: the full gate (`npm test` with no file argument, CI, `gate_times.py`), held back by the handoff until the day advisor's start signal. No command ran longer than 15 minutes.

## The own-work check

- **The requirement my work most likely misses:** D-506 — that no other path of the view judges for a character that takes no pick. „Puść w pętlę” first judges anew (D-243, D-490), and it stands at the picked character too.
- **The check:** the new case collects every judging the page is asked for across the four states, a loop and a manual map run that goes on, waits or has ended, after a click on the dimmed tile.
- **What it showed:** each judging is the picked character's (`[2, 2, 2, 2]`). With `takesPick` broken the case fails.
- **The second check, for B3:** the instruction check ran again: 0 warn.

## Reaches beyond the dispatch

- **`foundations/decisions.md`:**
  - D-245 (`:10168`), to name in D-506's *Rationale* what stopping a loop loses.
  - D-463 (`:14347`), whole for Minor 1.
  - D-440's heading, to see the list's name „Program”.
  - The numbers of the log and the list of withdrawn identifiers, for D-506.
- **The decisions element of the-way:** `.the-way/elements/decisions/template.md` whole, and `skill/SKILL.md`, `decide_entry.md`, `read.md` and `projected.md`, to write D-506 as `foundation_step.md` gives.
- **The styleguide element of the-way:** `.the-way/product-guidelines/styleguide/SKILL.md` and `.the-way/product-guidelines/template.md`, for the edits of the styleguide.
- **`reports/foundation-b-report.md`, `-c-` and `-d-`, the concerns:** for Minor 1 and Minor 7.
- **`plan.md:1191`:** for the arrows.
- **Mockup M, `mapy.html` lines 12, 43, 52–56, 114–120, 183–208, 263, 300–335:** for Minor 4.
- **`.claude/skills/loop2-play/SKILL.md` lines 1–161 and 489–541:** for the walk and the screenshots.

## Working copies

- `.runs/fix-whole` held:
  - the copy of `send-lines.ts` for the failing run, the logs of the checks and the copy of the test file before Prettier;
  - the adapted probe and its output, and the four screenshots;
  - the clone of `mariusznazar/screenshots` (`.runs\fix-whole\screenshots`).

  I removed it whole with `rm -rf` by its full path, and nothing of it remains.
- The working files of my Playwright CLI session in `.playwright-cli` (two console logs and two page snapshots of 14:03–14:04) — removed by the full path.
- `.runs\local-start\` stays: it is the database `npm run local` makes for itself, removed by the next start.
- The browser session `fixwhole` is closed, and the local start is stopped.
- **Kept in `reports/`:**
  - `fix-whole-red-run.txt`, the failing run of the new case;
  - `fix-whole-quotes-probe.py` and `fix-whole-quotes-probe.txt`, the probe with its output;
  - `fix-whole-b2-measure.txt`, the measurement of B2 with its command and the screenshot addresses.

## Other places that state what changed

- **B1, the precedence.**
  - Searched: `D-439` and `judg\w*\s+(a\s+program\s+)?(for|at)\s+(a|the|every|each)\s+character` and `ocen\w*\s+.{0,40}pętl` over the files git lists outside `.the-way`, with `rg -U`.
  - Changed: D-439's *Verification*, the styleguide rule „The screen Mapy”, and the two quotations and one comment of `send-card.test.mjs`.
  - Found and left, true as they stand: `maps-screen.tsx:91`, `:177`, `send-card.tsx:8`, the styleguide lines 349, 418 and 1467, and `judging-lines.ts:28` and `:34`. Each speaks of the judging of the picked character or of the simulation.
- **D-506, a new identifier.** Searched `D-505` to find lists of the decisions of the screen. Only the *Decision* of the rule „The screen Mapy” lists them, and it is changed. The other hits are references to D-505 alone.
- **Minor 1, the old names in the log.**
  - Searched: `awk '/^### D-/{h=$2} /Kto idzie|card of a map|Program:”/{print h" "NR}' foundations/decisions.md`.
  - Changed: what Minor 1 names.
  - Left: the *Rationale* of D-274 and D-499 and the *Rejected* of D-329, which tell why and stay. D-168, D-174 and D-324 name the list „Program:” of the program panel, another control. D-463's binding sentence is under **Defects left uncorrected**.
- **Minor 2, the old names in the code.**
  - Searched: `Kto\s+idzie|card\s+of\s+a\s+map|Leży\s+tu` over the files git lists outside `.the-way` and the log, and `„Program:”` in `src` and `tests`.
  - Changed: the places of the finding, and the two lines of `judging-lines.ts`.
  - The rest is under **Defects left uncorrected**.
- **Minor 4, the three values.** The styleguide rule „The screen Mapy” states them now: the counter at line 1417, the picked tile at 1461 and the line of the practice at 1466. No decision states a size or a width of these, and D-329's „the tile of the picked character framed in `selected`” stays true.

## Defects left uncorrected

- **`foundations/decisions.md:14349`, D-463's binding sentence:** „the judging stands beside the list „Program:””. The list of the card is „Program” now. Six tests quote that sentence with „Program:”, so the rename changes a binding sentence and those six quotations. That is no Minor finding, and I left it.
- **„Program:” of the old card in four comments:** `src/browser/sim/judging-record.ts:22` and `:144`, `src/browser/view/maps-entry.ts:25` and `src/browser/view/team-lines.ts:30` still name „Program:” for the list beside which the judging stands. The finding did not name them.
- **Tests that still name „the card of a map”:** `tests/sim/map-card.test.mjs:1`, and `tests/view/state-store.test.mjs:452` and `:454`.
- **Over-long comment lines that stood before the fix:** `src/browser/kitchen-sink/control-samples.tsx:615`, `:619`, `:621`, and the long lines of the head of `src/browser/maps-screen.css` (for example `:3`, `:11`, `:16`).

## Unread material

- **`guidelines/testing.md`:** read lines 1–160, and not the rest. I did not read „Mutation testing” onward.
- **`guidelines/coding-browser-module.md`:** headings only. My changes there are comments and stylesheet values.
- **`guidelines/styleguide-browser-view.md`:** read the rule „The screen Mapy” whole (1402–1478), lines 505–524, and the head of „Hints of the tutorial”. Not the rest.
- **`task.md`:** read lines 1–185 and 593–639. Not lines 186–592; the parts I needed were found by search.
- **`plan.md`:** only line 1191 and lines found by search.
- **D-287 and D-329:** read whole. D-39, D-43, D-274, D-439, D-463, D-499, D-504 and D-505: read whole. D-272: its binding sentences and the start of *Verification*.
- **The executors' reports:** only Concern 1 and the walk table of `executor-21-report.md`, and the concerns of the foundation agents B, C and D.

## Searches not found or unclear

- The review's probe writes to `.runs/review-whole/`, which no longer exists, and reads the fixed head `aa9188df`. I ran an adapted copy, `reports/fix-whole-quotes-probe.py`.
- The handoff's range for D-463 (`14334-14362`) pointed at another entry once D-506 stood before it. I found D-463 by its heading at `14347`.
- **Mismatch with the method:** `make-change` section 3 says the full suite is the cycle's run. The handoff holds it back too, so the two agree, and it did not run.

## Questions

1. **B2, for the human:** the question and its three ways under B2 above. I recommend a.
2. **For the request, the parts marked `the cycle's`:** D-506 — its binding sentence, *Rationale* and *Rejected* `unknown` — and the D-439 clause change, which follows from it. The human accepts them at the merge.
3. **For the request, the differences from mockup M:**
   - From Minor 4: the arrows and the state tag.
   - From Minor 7: „region” in place of the approved „land” in D-39.

   These are the differences criterion 1 counts until the human agrees them.
