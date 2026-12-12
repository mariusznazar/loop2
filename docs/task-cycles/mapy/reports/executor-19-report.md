# Executor report — slice 19 („the card „Wyślij na wyprawę”: the judging”), task `mapy`

**Status:** done with concerns (the concerns are at the end: the row of the practice line and the button wraps in the 380 px column; the old cases of the judging were already out of `maps-screen.test.mjs`; one reach beyond the dispatch).

## Commits (branch `task/mapy`, after base `542d5cae`)

- `4fc424f2` test: the cases of the judging in `tests/view/send-card.test.mjs`, the case of the entry in `tests/view/judging-cache-gear.test.mjs` and the three cases of `tests/view/maps-record.test.mjs` reaching the button and the mark through the card; failing until the card draws the judging.
- `c62144e2` test: one assertion more in the case of a click whose judging is not made when another map opens or another character is picked (found by a mutation, see Own-work check).
- `5310ee2b` feat: `send-card.tsx`, `maps-screen.tsx`, `maps-screen.css`.

## Files changed (`git diff --numstat 542d5cae..HEAD`)

| File | Added | Removed |
|---|---|---|
| `src/browser/view/send-card.tsx` | 74 | 10 |
| `src/browser/view/maps-screen.tsx` | 120 | 7 |
| `src/browser/maps-screen.css` | 22 | 5 |
| `tests/view/send-card.test.mjs` | 794 | 17 |
| `tests/view/judging-cache-gear.test.mjs` | 2 | 2 |
| `tests/view/maps-record.test.mjs` | 4 | 3 |

`tests/view/maps-screen.test.mjs` (in the *Change*) is unchanged: Slice 18 had already removed the judging's cases from it (see Searches); the cases I moved are written anew in `send-card.test.mjs` from the base file `git show bd4dffed:tests/view/maps-screen.test.mjs`. `tests/view/maps-record.test.mjs` is outside the plan's *Change* and in the orchestrator's note after Slice 18.

## What the slice does

- Under the main button the card holds a row, `.send-card-foot`: the line of the practice of the map (it stood alone under the button before) and, at its right, `.send-card-judge` with „Oceń na 12 ziarnach”, the shared button of the kind `action` (D-274), labelled „Oceń na 12 ziarnach: {imię}, mapa {mapa}”. The row stands only where a character is picked (D-329 lists the button among the lines a card with no pick does not hold); the button is active on a map solved or not and while another character is in an earning loop or a manual map run (D-439).
- A click draws the button disabled as „Oceniam…” (`waitingText`, `aria-busy`); the page is asked after a frame and a task, as the old section did; the result (`JudgingResult`, unchanged) unfolds as the last child of the card, under the row.
- The judging lives in `maps-screen.tsx`, in a hook `useJudging`: what waits and what stands are each a triple (character, program, map); what stands is shown only while the card stands for that triple, and is taken away in the render where it stops (as the pick of `pickAfter` is adjusted), so it goes where another program or another character is picked, where the pick passes on, where another map opens and where the player leaves the page for the catalog; a new judging replaces it. A click whose judging is not yet made when the triple changed asks the page for nothing. The button that held the focus at the click gets it back with the result (`focusClearOfHints`, as the old section did).
- The mark beside the list is unchanged from Slice 18 (`markOfRecord` of the cache read at each draw); the judging is the entry's `controls.judge`, which gives the record to the cache and the damage to the record of the map (D-409, D-440, D-441); `maps-entry.ts` and `judging-cache.ts` are not changed.

## Checks (command → exit code)

- The failing run first: `npm test -- tests/view/send-card.test.mjs` before the card drew the judging → exit 1, 14 failing on their assertions (`one button, the picked character's: expected 1, got 0`, `what the case presses stands: expected a true value, got null`, the order of the children of the card), 23 passing (the cases of the mark, which stood since Slice 18, and the older ones). `npm test -- tests/view/judging-cache-gear.test.mjs` → exit 1, 1 failing (the case of the entry), 11 passing. `npm test -- tests/view/maps-record.test.mjs` → exit 1, 3 failing, 7 passing. All three outputs are in `.runs/task-cycles/mapy/reports/executor-19-red-run.txt`. The case of the invariant's boundary (`judging-cache-gear`, the entry's case) was seen failing there, and passes after the card.
- After: `npm test -- tests/view/send-card.test.mjs` → exit 0, 37 pass. `…/maps-screen.test.mjs` → 0, 8. `…/judging-cache-gear.test.mjs` → 0, 12. `…/judging-cache.test.mjs` → 0, 118. `…/judging-lines.test.mjs` → 0, 12. `…/maps-record.test.mjs` → 0, 10. `…/map-page.test.mjs` → 0, 13. `…/send-lines.test.mjs` → 0, 10. `…/shared-controls.test.mjs` → 0, 152. `…/character-parts.test.mjs` → 0, 10.
- `npm run typecheck` → exit 0. `npm test -- tests/quality/test_function_and_file_size.py` → exit 0 (2 tests OK). `npm test -- tests/invariants/test_browser_view_token_values.py` → exit 0 (4 OK). `node node_modules/prettier/bin/prettier.cjs --check` on the six changed files → exit 0. `node node_modules/eslint/bin/eslint.js` on the five TypeScript and test files → exit 0 after a fix (the first run reported `@typescript-eslint/unbound-method` at `controls.judge` passed to the hook; I pass an arrow now).
- `python -B .the-way/elements/common/foundation_check.py` → exit 1, 27 errors, none in a file of mine; all 27 stand in `tests/view/account-screen.test.mjs` (Slice 22's; the same 27 that Slice 18's report names). Run after `git add` of every changed file.
- Tests that still fail and that no *Goal* of mine names, measured by running each file on the head (the base `542d5cae` has the old selectors, so they fail there too, for the reasons Slice 18's report gives): `tests/view/hints-maps-screen.test.mjs` 3 pass / 5 fail (Slice 20's), `tests/view/account-screen.test.mjs` 125 / 10 (Slice 22's), `tests/view/uncaught-failure.test.mjs` 18 / 1 and `tests/view/chronicle-game.test.mjs` 3 / 1 and `tests/view/judging-cache-page.test.mjs` 3 / 3 (Slice 23's). The counts are Slice 18's, except `judging-cache-page`: 3 fail, fewer than Slice 18 left, since the judging cases it needs now work. I did not measure them on the base again; their failing list is Slice 18's measure.
- Not run: the full gate (`npm test` with no file), CI, `gate_times.py` (held back by the handoff). The size check is the focused test above.

## Own-work check

- Requirement most likely not met: the result „stands until the player picks another program or another character, judges again or leaves the page” (D-329, task To do 10), and the button does not wait for a click the player has left. Checks: the cases „a result stands through draws and goes where …” (both of its pages), „a result stands only while the list shows the program it was judged for and the character is picked …”, „a click whose judging is not yet made when another map opens or another character is picked …”, each naming D-329. Mutations in the worktree, each run on `send-card.test.mjs` and restored: (1) the render-time removal of a result that stands for another triple removed → 2 cases fail; (2) the check that the triple is still the card's when the page is asked removed → 1 case fails; (3) the focus owed to the button removed → 1 case fails; (4) the waiting state not tied to the triple (`waiting !== null`) → no case failed at first; I added the assertion that the button now standing reads „Oceń na 12 ziarnach”, enabled, before the held frames run, and the mutation then fails 1 case (commit `c62144e2`).
- Mental mutations not run: a wrong map in the triple of the judging (the entry's case reads the record of the map judged); `onJudge` handing the first character's program instead of the picked one's (the case with `pickedPrograms` for Bob and the judged program checks the program id the page was handed, `calls`).
- The browser walk below measured the same requirement in the running game: result gone after a pick of another program, after a pick of Bob, after „← Mapy” and back.

## Walk (walkthrough.md)

The change alters what a user sees, so the walk was made. System: Windows 11. The game by `npm run local` (HTTPS, port 64563 of that start); browser Chromium by `playwright-cli` 0.1.22, at 1280 × 720 without touch and at 360 × 740 with touch (`.playwright/cli.phone.config.json`, taps by `locator.tap()`). Account `agent19@example.test` made by the request of the login card (`POST /api/accounts`), the states composed with the simulation's own functions (Ala and Bob, a second program on the list, Skraj lasu solved and Las open, or Las solved with each character having completed it; with an empty program and with `REFERENCE_PROGRAMS.forestBest` and a full Understanding, so the result holds solved rows and deaths) and sent by `PUT /api/saved-game`, as the play skill gives. Verdicts rest on readings of the page (`getComputedStyle`, `getBoundingClientRect`, a `MutationObserver` on the card), not on my reading of a screenshot.

| Case | By what | Verdict |
|---|---|---|
| At the picked character on a map not yet solved, the button stands under the main button, an action of a section: text and frame `rgb(232, 168, 56)` (`accent`), no fill, 15 px, 172 × 40 px at 1280 × 720 and 172 × 48 at 360 × 740, label „Oceń na 12 ziarnach: Ala, mapa Las” | browser, `#/mapy/forest`, both sizes | right |
| The same on a map solved (the line of the practice then reads „Tę mapę już rozwiązała: …”) | browser, both sizes | right |
| A click: the button reads „Oceniam…”, is disabled and loses the focus, then reads „Oceń na 12 ziarnach”, is enabled, holds the focus, and the result stands (the sequence of states of the card read by a `MutationObserver`) | browser, 1280 × 720, on both maps | right |
| The result under the row: heading „Ocena na 12 ziarnach: 9 z 12 rozwiązanych” in `text-strong` (`rgb(251, 244, 234)`), 12 rows (solved in `positive` `rgb(0, 188, 125)`, a death in `danger` `rgb(255, 100, 103)`; „bez rozstrzygnięcia” in `warning` not met, the stylesheet's rule is read by the case of `send-card.test.mjs`), the sentence in `text-secondary` (`rgb(184, 169, 150)`), the result below the row | browser, both sizes | right |
| The mark beside the list follows the judging: „0 z 12” and „9 z 12” in `text` after a judging, none at the other program, back after the first program is picked again | browser, both sizes | right |
| Another program picked → the result goes, and does not come back with the program; another character picked (Bob) → it goes, the button names Bob; a new judging replaces the result (one result stands); „← Mapy” and back → none | browser, 1280 × 720 on both maps and 360 × 740 on both maps (the phone: program, Bob, new judging) | right |
| The phone: the page does not scroll to the side, no text crosses its frame, nothing outside the window, no control under 48 px, the result open | browser, 360 × 740, `phone-measure.js` of the skill, solved and unsolved | right (`scrollsToTheSide: false`, both lists empty) |
| The console | browser | 0 errors and 0 warnings in both sessions (the desktop and the phone console files are in `.runs/checks/executor-19-desktop-console.txt` and `…-phone-console.txt`) |
| The line of the practice and the button in one row, as the mockup draws its foot | browser, 1280 × 720 and 360 × 740 | see Concerns 1: the line (338 px wide, two lines) takes the row, the button stands under it at the right; 1280: line at 905,674, 338 × 42; button at 1072,724, 172 × 40 |
| Side observation | — | the frame of hint 1 lies over the first tile and the heading of the card until closed (Slice 18's concern 2, Slice 20's to re-place); I closed it before each case. The card is not held in the window and its result is not in an area of scroll of its own (Slice 21's): at 1280 × 720 the result runs below the window |

Not checked, left to a later slice: „Puść w pętlę” and its judging, the focus after the loop, hint 1 re-placed (Slice 20); the card held in the window and the result's own area of scroll, the bar pinned at the bottom of the phone (Slice 21). Not checked by me and why: an undecided seed (`bez rozstrzygnięcia po 4000 minutach`) in the running game, since no state composed here gave one (the case of `send-card.test.mjs` gives the row and its role from the real stylesheet); a judging with the chest holding less than the judging took (the note on the stock), which Slice 18's mark cases hold in jsdom.

Screenshots shown (public repository `mariusznazar/screenshots`, branch `loop2/mapy`, commit `cd3effaf262c4c5e321fb3164ce6d35629a3e48a`, directory `loop2/mapy/`; they show the made-up account's game only, no address):

- ![the card with a result, a map not yet solved, 1280 × 720](https://github.com/mariusznazar/screenshots/blob/cd3effaf262c4c5e321fb3164ce6d35629a3e48a/loop2/mapy/slice19-open-desktop-result.png?raw=true)
- ![the card with a result, a map solved, 1280 × 720](https://github.com/mariusznazar/screenshots/blob/cd3effaf262c4c5e321fb3164ce6d35629a3e48a/loop2/mapy/slice19-solved-desktop-result.png?raw=true)
- ![the card with a result, a map not yet solved, 360 × 740](https://github.com/mariusznazar/screenshots/blob/cd3effaf262c4c5e321fb3164ce6d35629a3e48a/loop2/mapy/slice19-open-phone-result.png?raw=true)
- ![the card with a result, a map solved, 360 × 740](https://github.com/mariusznazar/screenshots/blob/cd3effaf262c4c5e321fb3164ce6d35629a3e48a/loop2/mapy/slice19-solved-phone-result.png?raw=true)

## Where the look was measured against the mockup

The slice changes the foot of the card; the mockup's range is line 329 alone (`<div class="foot"><span class="muted small">…</span><button class="btn section">Oceń na 12 ziarnach</button></div>`), which gives the structure — the line of the practice and the button of a judging in one row, the button an action of a section (`btn section`) — and no value (the rules of `.foot`, `.muted`, `.small` lie outside the range I was given and I did not read them). The measured values are the game's own roles and tokens (`accent` frame and text, no fill, `text-secondary` line), as the styleguide's rule „The screen Mapy” gives them; no length of the mockup is compared.

## Reaches beyond the dispatch (SKILL.md section 1)

- `guidelines/styleguide-browser-view.md:1190-1215` (the rule „Focus does not fall to the page”, found by search of its title through the old section's focus case): to keep the judging button's focus as the old section did, since the slice's *Goal* names no focus and Slice 20's names the focus after the loop only. Read, not changed.
- `foundations/decisions.md`: D-439 (`13989-14026`), D-440 (`14028-14031`), D-463 (`14334-14338`), D-170, D-287, D-323, D-409 (their first paragraphs, by search for the number) — to quote their binding sentences in the `decision:` lines, as the old cases quoted them. D-504, D-505, D-329, D-274, D-441, D-04 and the invariant read whole in the ranges the handoff gives.
- `src/browser/view/maps-entry.ts`, `src/browser/view/controls/react-button.tsx`, `src/browser/view/controls/react-hint.tsx` (`focusClearOfHints`), `tests/view/page-document.mjs`, `tests/sim/reference-programs.mjs`, `tests/sim/understanding-fixture.mjs`, `.claude/skills/loop2-play/SKILL.md`, `.claude/skills/loop2-play/compose-state.mjs`, `tests/quality/eslint-size-rules.mjs`, `eslint.config.mjs` (the limit on a test file): read to wire the hook, to write the cases and the walk and to see which limits bind.

## Other places that state what changed

Search: `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n "Kto\s+idzie|maps-who-(judge|program|member)|\.maps-who-judge|under\s+the\s+character|at\s+the\s+character"`, and `rg -U -n "„Oceń\s+na\s+12\s+ziarnach”|Oceniam"` over the files git lists; read the printed matches.

- Changed (files of my *Change*): the comments of `src/browser/view/send-card.tsx` (head: the judging and its row), `src/browser/view/maps-screen.tsx` (head; the `controls` comments say „Program” where they said „Program:”), `src/browser/maps-screen.css` (the card's comment, the judging's comment: the result stands under the buttons of the card, not under a character). In the three files of tests, the selectors of the old section are gone from the cases I touched.
- Named only (outside my *Change*), each says „Kto idzie” or the old section's judging as what stands today:
  - `src/browser/view/judging-lines.ts:2-4` and `src/browser/view/judging-result.tsx:2-5` (comments: „the judging … in „Kto idzie””, „under the character”, „list „Program:””); the class names `maps-who-mark` and `maps-who-mark-note` (`judging-result.tsx:47,53`, rules in `maps-screen.css`) are the old section's names (Slice 18 named the same).
  - `src/browser/view/maps-choose-bar.tsx:3,5,15` (Slice 21 removes the file).
  - `src/browser/sim/programs.ts:499,772`, `src/browser/sim/game.ts:534` (comments: „in „Kto idzie””).
  - `src/browser/view/maps-entry.ts:126-127` (the comment of `startLoop`: the screen asks for it after the judging of „Puść w pętlę”; and the comment of `hints`, „the card of an open map shows hint 1”), true for Slice 20's loop, not for today's screen, which asks neither for `startLoop` nor `stop`.
  - `.claude/skills/loop2-play/SKILL.md:94` and its copy `.agents/skills/loop2-play/SKILL.md:94` (the way into a map run: „then „Wejdź” at the character (its button reads „Wejdź: <name>, mapa Skraj lasu”)”, stale since Slice 18; Slice 25's).
  - `guidelines/coding-browser-module.md:344` (Slice 24's).
  - `tests/view/hints-maps-screen.test.mjs`, `tests/view/judging-cache-page.test.mjs`, `tests/view/account-screen.test.mjs`, `tests/view/uncaught-failure.test.mjs`, `tests/view/chronicle-game.test.mjs` (read the old section; Slices 20, 22 and 23).
- The count of cases of `tests/view/send-card.test.mjs` (21 in Slice 18's report) now stands at 37 in the file; no file states it.

## Unread material

- `guidelines/testing.md`: read whole (1–165 first read, 165–511 with `allow_large`).
- `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`: read whole.
- `.runs/task-cycles/mapy/task.md`: read 30–69 (To do 2–16 with their sub-items; the *Read* named 46–48); not read: the rest.
- `.runs/task-cycles/mapy/plan.md`: read 1–100 (Foundation entries, earlier agents) and 896–1000 (Slices 19–21); not read: the rest.
- `foundations/decisions.md`: D-329, D-504, D-505, D-274, D-441, D-04 whole in the ranges given; D-439, D-440 (`14028-14031` for its first paragraph and the whole of `14032-14077` the card's part), D-463 first two paragraphs, D-170 first paragraph, D-287 first two paragraphs, D-323 and D-409 first paragraphs. Not read: the *Verification* of D-463, D-323, D-409, D-170 and D-287 beyond what the `decision:` lines quote.
- `guidelines/styleguide-browser-view.md:1359-1558`: read 1359–1520 (up to the rule's end at 1478, then the head of „The screen Wiedza”); not read 1520–1558 (the rest of „The screen Wiedza”, which is no part of this slice).
- `tests/view/maps-screen.test.mjs`: the current file read whole (460 lines); the base file of the old cases read at 1–232, 1160–1232, 1230–2030 of `bd4dffed` (the judging's cases); not read: 2030–2644 (the loop's and the focus's cases, Slice 20's), 232–1160 (the catalog, the old section's other cases).
- `src/browser/view/judging-lines.ts`, `judging-result.tsx`, `send-card.tsx`, `maps-screen.tsx`, `maps-entry.ts`, `tests/view/send-card.test.mjs`, `judging-cache-gear.test.mjs`, `maps-record.test.mjs`: read whole. `src/browser/maps-screen.css`: read 480–740 (the card, the judging, the bar, the phone block), not 1–480 and 740–end.
- `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md`: read whole. `.claude/skills/loop2-play/SKILL.md`: read whole (through the saved output of the first read).
- `.runs/task-cycles/mapy/reports/executor-18-report.md`: read whole. Mockup M line 329 only.

## Searches not found or unclear

- Unclear: the *Goal* says „the judging's cases of `tests/view/maps-screen.test.mjs` moved there” and the *Read* names `tests/view/maps-screen.test.mjs:1640-2417`, but Slice 18 had removed those cases from the file; the whole old file is `git show bd4dffed:tests/view/maps-screen.test.mjs` and I read the cases there (the handoff's note says so). `tests/view/maps-screen.test.mjs` has nothing of the judging left, so it is unchanged although in the *Change*.
- Unclear: the *Goal* says the button stands „at every state the simulation allows it in (D-439)” and D-439 names a character in an earning loop or in a manual map run, but in the card a character in either takes no pick (D-329, D-505), so the button of that character cannot be reached in the card, and D-329 lists it among the lines the card holds no longer where no character takes a pick. I read the *Goal* as: active at the picked character on every map open to the player, while another character is in an earning loop or in a manual map run that goes on, waits or has ended; the case stands so.
- Unclear: D-329 and the styleguide say the line of the practice stands „beside” „Oceń na 12 ziarnach”, „w jednym wierszu”; the line is longer than the card's column leaves room for beside a 172 px button (Concerns 1).
- Not found: a sentence in D-329 that says the focus stays on the button of a judging; the case of the focus (`the focus stays on the button of a judging through its waiting …`) has no `decision:` line, as in the old file (the rule is the styleguide's „Focus does not fall to the page”).
- Not found: a way in the foundation check to quote the part of D-329's first sentence that gives the row („and under it the line of the practice … beside „Oceń na 12 ziarnach””): a quotation must begin a sentence, so the case quotes the first sentence from its start up to that clause (long).

## Choices and adaptations

- The judging state is a hook, `useJudging`, in `maps-screen.tsx`, not a module of its own; the *Change* names no new file. The way rejected: `src/browser/view/use-judging.ts`. Cost if wrong: Slice 20 adds the loop's second click to the same hook and `maps-screen.tsx` grows by about 60 lines more (it stands at 394 lines, the limit is 800 for a file and 200 for a function; the size test passes).
- What stands and what waits are triples, and „another program or another character is picked” is read by comparing the triple at each render, not by a clear called from each pick handler. The way rejected: a clear in `onPickCharacter` and `onPickProgram`; it would miss the pick that passes on and the program the list shows after a change the page made (Slice 17's rule for the pick). Cost if wrong: a render between the click and the page's answer that changes the triple and changes it back would take the result away; none exists.
- The check at the moment the page is asked is the whole triple (it was the map alone in the old section): a click whose character or program the player has left asks nothing. Cost if wrong: a click that should judge is dropped — the triple of the card cannot change by a draw alone.
- The row `.send-card-foot` is a flex row that wraps, the button at the right with `margin-left: auto`. Way rejected: the line with `flex: 1 1 0`, so that the line and the button always share the row (the line then breaks into four lines at 360 px). Cost if wrong: Concerns 1.
- The focus after a judging is kept (the old section did it), with `focusClearOfHints`, though the *Goal* does not name it: losing the focus to the page at a click on a button that turns disabled is what the styleguide's rule forbids.
- The practice line moved into the row, so `.send-card-practice` is no longer a child of the card: the case of the order of the card's children changed (`send-card-practice` → `send-card-foot`), forced by D-329 („under it the line of the practice … beside „Oceń na 12 ziarnach””).
- A changed invariant test: none changed in what it checks; the entry's case of `judging-cache-gear.test.mjs` keeps its name and its assertions and reads the card's selectors (`.send-card-program .maps-who-mark`, `.send-card-judge button`), as the testing guidelines' table counts it for `judging-cache-reading`.

## Problems as observed (with evidence)

- The hint frame of Slice 18's concern 2 still covers the first tile and the heading of the card on the first draw (the screenshot before I closed it, seen in the walk at 1280 × 720). Not mine.
- `CharacterPortrait` draws a `div` inside the `span` of the pick cell inside a `button` (Slice 18's problem), unchanged.

## Concerns

1. **The practice line and the button are not in one row in the column of the card.** The styleguide („w jednym wierszu … obok”) and the mockup (line 329) put them in one row; the game's line is longer than the mockup's („Za pierwsze rozwiązanie tej mapy dostanie wprawę.” is two lines at 338 px) and the button is 172 px wide, so the row wraps and the button stands under the line at the right (measured at 1280 × 720 and at 360 × 740; the screenshots show it). Recommended: leave it, since the loop's button and its warning join the row in Slice 20 and a wrapping row takes them; the alternative, the line breaking in the room left beside the button, gives four short lines at 360 px. The styleguide sentence may want „obok, a gdy wiersz jest za wąski, pod” from `maintain-styleguide` — the human's or the orchestrator's choice; I did not touch the styleguide.
2. The slice leaves failing, outside its *Change* and with a later slice named: `hints-maps-screen` (Slice 20), `account-screen` (Slice 22), `uncaught-failure`, `chronicle-game`, `judging-cache-page` (Slice 23); the failing list is Slice 18's measure; I ran each file on the head only.
3. The judging cases of `maps-screen.test.mjs` the *Goal* says to move were already out of the file (Searches).

## Working copies

- `.runs/executor-19/` of the worktree (the composing script and the states, the scripts of the walk, the output of every run, the screenshots, the base file of the old test, the mutation backup, and the clone of the screenshots repository `.runs/executor-19/screenshots`): removed with `rm -rf` on the path written out in full; `ls .runs` shows `checks/`, `local-start/`, `task-cycles/` only. I wrote one file by mistake in `.runs/executor-19 of the main checkout` (the main checkout's `.runs/`) and moved it into the worktree's directory and removed the empty directory at once, before any other work.
- `.playwright-cli/` of the worktree root: removed (the CLI's own files, the screenshots were saved with `--filename` into my directory). The browser was closed (`playwright-cli close`) and the game stopped (`npm run local:stop`: „Local starts stopped: 1”); its database stays under `.runs/local-start/`, as the skill says.
- Kept: `.runs/task-cycles/mapy/reports/executor-19-red-run.txt`; `.runs/checks/executor-19-desktop-console.txt` and `.runs/checks/executor-19-phone-console.txt` (the skill keeps them there until the end of the cycle).
