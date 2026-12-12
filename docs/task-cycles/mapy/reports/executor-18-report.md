# Executor report — slice 18 („the card „Wyślij na wyprawę”: the tiles, the pick, the program and sending”), task `mapy`

**Status:** done with concerns (the concerns are at the end: tests outside my *Change* that fail after this slice and are not in the announced list, and the hint frame over the tiles).

## Commits (branch `task/mapy`, after base `bd4dffed`)

- `419d47f1` test: `tests/view/send-card.test.mjs` (new, 21 cases) and `tests/view/maps-screen.test.mjs` cut down and re-pointed; failing until the card is drawn.
- `45a9a885` feat: `send-card.tsx`, `maps-screen.tsx`, the card's rules in `maps-screen.css`, the size `tile` of the portrait, `resurrectionLine` out of `team-lines.ts`, the cases of `team-lines.test.mjs` and `map-page.test.mjs` re-pointed.
- `77597353` fix: the list „Program” under its label (found in the walk).
- `542d5cae` docs: a comment in `team-lines.ts`.

## Files changed (`git diff --numstat bd4dffed..HEAD`)

| File | Added | Removed |
|---|---|---|
| `src/browser/view/send-card.tsx` (new) | 246 | 0 |
| `src/browser/view/maps-screen.tsx` | 44 | 525 |
| `src/browser/maps-screen.css` | 72 | 128 |
| `src/browser/view/character-portrait.tsx` | 6 | 6 |
| `src/browser/character-portrait.css` | 21 | 2 |
| `src/browser/view/team-lines.ts` | 3 | 29 |
| `tests/view/send-card.test.mjs` (new) | 1071 | 0 |
| `tests/view/maps-screen.test.mjs` | 26 | 2210 |
| `tests/view/team-lines.test.mjs` | 35 | 67 |
| `tests/view/map-page.test.mjs` | 9 | 9 |

`team-lines.ts` and `tests/view/team-lines.test.mjs` are outside the slice's *Change*, added by the orchestrator's note after slice 17; `tests/view/map-page.test.mjs` is outside it and not named by the note (see Concerns 1).

## What the slice does

- The right column of the page of a map draws `SendCard` (`send-card.tsx`) in place of „Kto idzie”: heading „Wyślij na wyprawę”, a tile for each character in the order of D-54 (the shared pick cell in the look of a tile, `CharacterPortrait` with the new size `tile`, the name, the line of `tileLine` in parts with their roles, the round mark), then for the picked character the list „Program” under its label with the remembered mark beside the list, „Wejdź: …”, the clipped-plan warning, the main button (`kind="main"`, `variant="large"`) with the sentence of D-287 and its link under it, and the line of the practice. No pick: the tiles dimmed, no list and no lines, the inactive „Wejdź →”; an empty team: the sentence of D-329 in place of the tiles.
- The pick lives in `MapsView` (`useState`), so it stands under both addresses and ends with the screen. It is adjusted during render (`pickAfter` of `send-lines.ts`, then `setPick`): the pick passes to the first character that takes one and the pick kept is that one, so it does not go back to a character that takes a pick again.
- Hint 1 (`whoGoes`) is still drawn over the list „Program” of the picked character (`WhoHint`, kept in `maps-screen.tsx`, with `controls.hints`); `hints.ts` is untouched, as the orchestrator said.
- The bar „Wejdź — wybierz postać” (`maps-choose-bar.tsx`) stays and now watches the card and brings its heading to the top; Slice 21 removes it.
- Out of `maps-screen.tsx` with „Kto idzie”: `CharacterRow`, `RunWaitingNote`, the judging plumbing (`JudgingPlumbing`, `ShownJudging`, `resultKept`, `without`), the focus owing (`FocusPlumbing`, `OwedFocus`), `controls.judge`/`startLoop`/`stop` are no longer asked by the screen (the types of `MapsScreenControls` are unchanged, since `maps-entry.ts` is not in my *Change*).
- The size `tile` of the portrait: `.character-portrait-tile` reads the tokens `--character-tile-*` that already stood in `tokens.css`; no new token. The corners use `--radius-item-tile` (6 px, the mockup's `border-radius:6px`) — see Choices.

## Cases of `tests/view/maps-screen.test.mjs` that left, each with the entry that forces it

| Cases (titles of the base file) | Where they went | Entry that forces it |
|---|---|---|
| a team with no character reads the sentence under the heading of „Kto idzie” | `send-card.test.mjs`, the empty team | D-329 (the card in place of the section, the sentence in the card) |
| each character reads whether its completion would still pay practice … | the practice case (the picked character's) | D-489, D-329 |
| the characters stand in the order of their creation, each with its lines from the top | the tiles case | D-329, D-54, D-217, D-505 (a tile, not a block of lines) |
| a resurrection at zero uses reads the time to the next use in danger at each character | the case of the roles of a tile's line | D-217, D-505 (the long line of D-217's older wording is gone from the card) |
| the list „Program:” …, „Wejdzie: …” …, the height of the backpack …, a map that cuts the plan … | the same four cases, for the picked character | D-170, D-180, D-188, D-64 |
| „Wejdź” is the main button …, and both hand the page the row's program | the main button case (the part of „Puść w pętlę” leaves) | D-274, D-329; D-243, D-490 for the part that leaves until Slice 20 |
| an empty list „Wynieś” puts „Pętla nic nie zarobi do skrzynki” … | leaves | D-329: the card lacks „Puść w pętlę” until Slice 20 |
| a character in an earning loop shows its line and „Zatrzymaj” … | the tile-words case | D-505, D-329 (an earning loop is stopped on Siedziba and on the screen Postać, not on the page) |
| a manual map run going on, waiting and ended …; the second part of the sentence … is a link | the two cases of a manual map run | D-287, D-55 |
| „Oceń na 12 ziarnach” stands beside „Wejdź” …, the focus stays on the button of a judging …, a result stands …, a screen taken down while its button waits …, the parts of the judging take the role … (the result and the button) | leave | D-329, D-439: the card lacks „Oceń na 12 ziarnach” until Slice 19 |
| beside the list „Program:” stands the badge …, where the chest holds less than the judging took … | the two cases of the mark | D-440 |
| the cases of the entry and the judging cache (a judging remembered is shown again …, no mark stands after an edit …, another tab, a store that halted, no storage) | leave | D-440, D-441, D-329: they make the judging through the button, which the card lacks until Slice 19 |
| the cases of „Puść w pętlę” and of the focus after it | leave | D-243, D-329: the card lacks „Puść w pętlę” until Slice 20 |
| update draws the screen anew and keeps the controls … | `send-card.test.mjs`, the same case for the card | D-329 |
| the three cases of the bar and the case of the cards | stay in the file, re-pointed to the card | D-329 (the heading and the class of the card) |

## Checks (command → exit code)

- Red run of the cases written first: `npm test -- tests/view/send-card.test.mjs` against the old screen → exit 1, 21 of 21 failing on their assertions (`expected "Wyślij na wyprawę", got undefined` and the like), saved as `.runs/task-cycles/mapy/reports/executor-18-red-run.txt`. The last case passed vacuously in the first red run (both sides null); I made it assert its precondition and the second red run is the recorded one.
- `npm test -- tests/view/send-card.test.mjs` → exit 0, 21 pass.
- `npm test -- tests/view/maps-screen.test.mjs` → exit 0, 8 pass.
- `npm test -- tests/view/send-lines.test.mjs` → exit 0, 10 pass.
- `npm test -- tests/view/character-parts.test.mjs` → exit 0, 10 pass.
- `npm test -- tests/view/team-lines.test.mjs` → exit 0, 19 pass. `npm test -- tests/view/map-page.test.mjs` → exit 0, 13 pass.
- `npm test -- tests/invariants/test_browser_view_token_values.py` → exit 0 (4 tests OK).
- `npm run typecheck` → exit 0.
- `npm test -- tests/quality/test_function_and_file_size.py` → exit 0 (2 tests OK).
- `node node_modules/prettier/bin/prettier.cjs --check` on the ten changed files → exit 0; `node node_modules/eslint/bin/eslint.js` on the TypeScript and test files → exit 0.
- `python -B .the-way/elements/common/foundation_check.py` → exit 1, 27 errors; none names `send-card.test.mjs`, `maps-screen.test.mjs`, `map-page.test.mjs`, `team-lines.test.mjs`. All 27 are in `tests/view/account-screen.test.mjs` (Slice 22's). The base `bd4dffed` had 86 errors, 59 of them in `maps-screen.test.mjs`.
- Not run: the full gate (`npm test` with no file), CI, `gate_times.py` (held back by the handoff).
- Failing tests of other files, measured on the base `bd4dffed` in a worktree of my directory (removed): see Concerns 1.

## Own-work check

- Requirement most likely not met: „the pick lives while the screen stands, passes to the first character that takes a pick and does not go back” (task To do 11, rows 4 and 5). Check: the cases „the pick lives while the screen stands…” and „where the picked character stops taking a pick …, and it does not go back”, plus a mutation: with `if (picked !== pick) setPick(picked)` removed from `MapsView`, 1 case fails (the one that says the pick does not go back); restored. A second mutation, `greyed={false}` on every tile, fails 4 cases; restored.
- Requirement: the tile of a character that takes no pick is dimmed by roles, no opacity (row 11), and the line is in `text-disabled` whole, also at zero uses (row 15). Check: the cases on the roles, run against the real stylesheet. In the browser: color and frame `rgb(94, 83, 72)` (`text-disabled`), `opacity: 1`, the picture `brightness(0.5)`, the same background `rgb(41, 34, 28)` as a tile that takes a pick.
- Requirement: the picture on the tile is as the mockup draws it, 40 px field, sheet 240 × 60, shift −10/−20 (Choices). Measured in the running game: 40 × 40, `240px 60px`, `-10px -20px`.
- Requirement: the main button is 52 px / 17 px (To do 10). Measured: height 52 px, font 17 px, at both sizes.
- Mental mutations not run: a wrong `mapPracticeLine` branch (the practice case reads Ala's and Bob's own completion), a wrong map in the mark triple (the mark case reads another map).

## Walk (walkthrough.md)

The change alters what a user sees (the card), so the walk was made. System: Windows 11; the game by `npm run local` (HTTPS, port 58489 of that start); browser: Chromium by `playwright-cli` 0.1.22, at 1280 × 720 without touch and at 360 × 740 with touch (`.playwright/cli.phone.config.json`); the account `agent18@example.test`, made through the login card. The states were composed with the simulation's own functions (`.claude/skills/loop2-play/compose-state.mjs` as the model) and sent by the page's save request.

What I did not check: the card held in the window and its areas of scroll (Slice 21's); the bar pinned at the bottom of the phone (Slice 21's); „Oceń na 12 ziarnach” and „Puść w pętlę”, their result, warnings and focus (Slices 19 and 20's); hint 1 re-placed (Slice 20's); the line of the mark beside the list in the running game (no judging can be made until Slice 19: the mark was checked in jsdom only); the console of the phone session was not saved, since it was closed before I read it (the desktop console had 0 errors, 0 warnings after the whole desktop part).

| Case | By what | Verdict |
|---|---|---|
| one character, in the camp: tile picked, picture 40 px, line, list under its label, „Wejdzie: nic”, „Wejdź jako Ala →” 52 px / 17 px, line of the practice | browser, `#/mapy/forestEdge` and `#/mapy/forest`, 1280 × 720 and 360 × 740 | right; the list stood beside its label before the walk (fell wrong, corrected, see below) |
| two characters, one in an earning loop: its tile dimmed by roles, a click on it picks nothing, the pick on the first character that takes one | browser, 1280 × 720 (a click forced on the tile) and 360 × 740 | right: `aria-pressed` stays on Ala, colours as measured above |
| the character of a waiting manual map run: its tile „Przejście: Las · wskrzeszenia 3 z 3”, the other character picked, „Wejdź jako Bob →” inactive, the sentence and its link `#/postac/1/przejscie` under the button | browser, both sizes | right |
| every character in a loop: no list, no lines, „Wejdź →” inactive | browser, both sizes | right |
| empty team: the sentence of D-329, „Wejdź →” inactive | browser, both sizes | right |
| six characters, one with a long name with no space and one in a loop | browser, both sizes | right: the name breaks in its row (tile height 99 px), no tile wider than its row, the page does not scroll to the side |
| a send through „Wejdź jako Ala →” | browser: a click at 1280 × 720, a tap at 360 × 740 | right: the address becomes `#/postac/1/przejscie`, „Minuta 0”; back on the page the character shows „Przejście: Las …” and the button „Wejdź →” stands inactive with the sentence |
| phone measure (`phone-measure.js`) in each state | browser, 360 × 740 | `scrollsToTheSide: false`, `contentWiderThanItsBox: []`, `outsideTheWindow: []`; the list of controls under 48 px holds only `a.send-card-run-link` of the running sentence in the state of a waiting map run, which D-396 exempts |
| side observation | — | the frame of hint 1 lies over the tiles and over the heading (see Concerns 2) |

What fell wrong and what I corrected: the list „Program” stood beside its label in a row, as the old „Kto idzie” drew it; D-170 (now „under the label”) and the mockup (line 121) put the list under the label. Corrected in `77597353` with a case in `send-card.test.mjs` (the order of the children of the program block).

Screenshots shown (public repository `mariusznazar/screenshots`, branch `loop2/mapy`, commit `df5fdd8de73a362a1a217bd80ae8ebb02749fe25`, directory `loop2/mapy/`):

- ![the card with an empty team, 1280 × 720](https://github.com/mariusznazar/screenshots/blob/df5fdd8de73a362a1a217bd80ae8ebb02749fe25/loop2/mapy/slice18-c1-empty-desktop.png?raw=true)
- ![the card with one character, 1280 × 720](https://github.com/mariusznazar/screenshots/blob/df5fdd8de73a362a1a217bd80ae8ebb02749fe25/loop2/mapy/slice18-c2-one-desktop-c.png?raw=true)
- ![two characters, one in an earning loop, 1280 × 720](https://github.com/mariusznazar/screenshots/blob/df5fdd8de73a362a1a217bd80ae8ebb02749fe25/loop2/mapy/slice18-c3-loop-desktop.png?raw=true)
- ![a waiting manual map run, 1280 × 720](https://github.com/mariusznazar/screenshots/blob/df5fdd8de73a362a1a217bd80ae8ebb02749fe25/loop2/mapy/slice18-c4b-waiting-desktop.png?raw=true)
- ![the only character in an earning loop, no pick, 1280 × 720](https://github.com/mariusznazar/screenshots/blob/df5fdd8de73a362a1a217bd80ae8ebb02749fe25/loop2/mapy/slice18-c-none-desktop.png?raw=true)
- ![six characters, a long name, 1280 × 720](https://github.com/mariusznazar/screenshots/blob/df5fdd8de73a362a1a217bd80ae8ebb02749fe25/loop2/mapy/slice18-c6-many-desktop.png?raw=true)
- ![a waiting manual map run, 360 × 740](https://github.com/mariusznazar/screenshots/blob/df5fdd8de73a362a1a217bd80ae8ebb02749fe25/loop2/mapy/slice18-c8-waiting-phone.png?raw=true)

Not shown in the screenshots: the shot of the card with one character was taken before the fix of the list; `slice18-c2-one-desktop-c.png` was taken after it (the list under its label). The pushed shots show no address and no password; the menu shows „Konto” only.

## Reaches beyond the dispatch (SKILL.md section 1)

- `foundations/decisions.md:11578-11602` (D-329) was read in the handoff's range; D-440 (`foundations/decisions.md:14028-14049`), D-54 (`6528-6547`), D-55 (`5904-5928`) read by search for their identifier, to quote their binding sentences in `decision:` lines. D-64, D-189, D-51 were quoted as the old tests quoted them (not reported by the check, so still binding), not reopened.
- `src/browser/view/maps-entry.ts`, `judging-result.tsx`, `trip-lines.ts`, `character-status.ts`, `team-lines.ts`, `maps-choose-bar.tsx`, `react-button.tsx`, `react-select-list.tsx`, `character-parts.test.mjs`, `map-page.tsx`, `map-page.test.mjs`, `styles.css:1050-1160` (the pick tile's rules): read to wire the card (none of them in my *Change* except where listed under Files changed).
- `.the-way/elements/common/foundation_check.py` and `foundation_text.py` (`begins_sentence`): read to find why the first quotations were refused (a quotation must begin a sentence, the full stop outside a passage between quotation marks).
- `.runs/task-cycles/mapy/plan.md:896-1030` (the Goals of Slices 19, 20 and 21), to see what they expect of the files I leave.

## Other places that state what changed

Search: `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n "Kto\s+idzie|maps-who|resurrectionLine|ResurrectionLine|Wskrzeszenie\s+drużyny:\s+użycia"`, read, and the same with the words of the old section's classes.

- Changed (files of my *Change*): the comment of `resurrectionPlaque` in `src/browser/view/team-lines.ts` (named `resurrectionLine`); the comments of `src/browser/maps-screen.css` (header, „Program:”, the bar, the phone block); the comment of `src/browser/character-portrait.css` and `character-portrait.tsx` (two sizes → three); the heading comment of `tests/view/maps-screen.test.mjs` and `map-page.test.mjs`.
- Named only (outside my *Change*), each says „Kto idzie” or a class of it as what stands today:
  - `src/browser/view/maps-choose-bar.tsx:3,5,15` (the bar watches „Kto idzie”; it now watches the card; Slice 21 removes the file).
  - `src/browser/view/judging-result.tsx:2` (comment) and `:47,:53` (the classes `maps-who-mark` and `maps-who-mark-note`, which I kept, with their rules in `maps-screen.css:605-613`; their name is the old section's).
  - `src/browser/view/judging-lines.ts:2` (comment).
  - `src/browser/view/game-view.ts:187` (comment: „the line of each character in „Kto idzie””).
  - `src/browser/sim/game.ts:534`, `src/browser/sim/programs.ts:499,772`, `src/browser/sim/types.ts:690` (comments: „the program picked for it in „Kto idzie””).
  - `guidelines/coding-browser-module.md:344` (the example names „Wejdź” in „Kto idzie”: Slice 24's, through `maintain-coding-guidelines`).
  - `foundations/decisions.md` (two places say „Kto idzie”; they are the foundation step's).
  - Tests that fail after this slice and read the old section: `tests/view/account-screen.test.mjs` (many places, Slice 22's), `tests/view/judging-cache-page.test.mjs:78`, `tests/view/judging-cache-gear.test.mjs:355,386` (announced), `tests/view/hints-maps-screen.test.mjs` (many, Slice 20's), `tests/view/maps-record.test.mjs:155,457,470` (Concerns 1).
- The count of sizes of the portrait stated in `tests/view/character-parts.test.mjs`: the case on tokens and rules of the two sizes is unchanged and passes; it has no case of the size `tile` (my `send-card.test.mjs` reads the picture's classes, and the walk measured its size and shift).

## Unread material

- `guidelines/testing.md`: read whole (lines 1–165 in the first read; 166–511 with `allow_large`).
- `.runs/task-cycles/mapy/task.md`: read 40–95 (To do 8–19 in part, Acceptance criteria 88–89); not read: the rest, including the *Questions to settle* the *Read* did not name and rows 5–18 of *Settlements to record* beyond what the handoff copied.
- `.runs/task-cycles/mapy/plan.md`: read 8–100 (Foundation entries and the notes of the earlier agents) and 896–1030 (Slices 19–21); the plan's other slices not read.
- `foundations/decisions.md`: D-04 was read at 59–231; D-499, D-274, D-272, D-504, D-505, D-217, D-287, D-170, D-179, D-180, D-188, D-489 whole. Not read: D-39, D-40, D-42, D-149 (the colours of the padlock are not this slice's), D-244, D-447 (read through D-505's wording and `send-lines.ts`), D-326 and D-490 (the buttons of Slices 19 and 20).
- `guidelines/styleguide-browser-view.md`: read 1174–1239 and 1359–1558 as named; not read: the rest (rules „Every value with its source” read at 695–760 only).
- `.claude/skills/loop2-play/SKILL.md`: read whole. `.the-way/task-cycle/change/ui_check.md` and `walkthrough.md`: read whole.
- `src/browser/styles.css`: read 953–1160 only (the pick cell and the tile), `src/browser/tokens.css`: read the lines of the portrait, radius and character-tile tokens by search.
- `tests/view/maps-screen.test.mjs`: the base file was read 1–1260, 1455–1690 and 2590–2644; the cases at 1260–1455 (judging), 1684–2590 (judging cache, loop, focus) were removed unread beyond their titles, since the card has none of those buttons.

## Searches not found or unclear

- Unclear: the *Goal* removes „the cases of „Kto idzie” in `tests/view/maps-screen.test.mjs` that these cases replace”, but the file also holds about 1500 lines of cases of the judging, the earning loop, the focus after it and the entry that judges through the old buttons, which Slices 19 and 20 name as theirs to move (`maps-screen.test.mjs:1640-2417`, `2418-3008`). The card has none of those buttons after this slice, so those cases cannot pass, and `maps-screen.test.mjs` is in my *Checks*. I removed them; the removal is in `.runs/task-cycles/mapy/reports/executor-18-maps-screen-test-removals.diff` (`git diff bd4dffed` of that file) and the whole old file stands in `git show bd4dffed:tests/view/maps-screen.test.mjs`. Slices 19 and 20 read ranges of a file that no longer holds those cases.
- Unclear: Slice 20's *Goal* says the screen asks the page no more for „Zatrzymaj” and `maps-entry.ts` drops it, but after this slice the screen already asks for none of `stop`, `judge` and `startLoop`; the types in `MapsScreenControls` are unchanged because `maps-entry.ts` supplies them and is not in my *Change*.
- Not found: a sentence of D-287 that the checker accepts for „Wróć do niego i je zakończ, żeby wysłać postać.” being a link: the sentence that says it („Wherever the sentence under „Wejdź jako {imię} →” stands, …”) follows a sentence that ends `.”`, a full stop inside quotation marks, so a quotation cannot begin at it (`begins_sentence`). The link case quotes the sentence before it („Under the inactive „Wejdź jako {imię} →” of that card stands …”) and the first sentence of D-287 (the button is inactive); the third paragraph of D-287 („Where the card holds no picked character …, its link included”) is quoted in the case of the card with no pick.
- Not found: a decision sentence for the card of a map's heading standing outside the order of the keyboard and taking the focus (`tabIndex={-1}`): the styleguide rule „Focus does not fall to the page” says it; the case „the card is framed in accent and its heading is a section heading …” holds D-329 and D-499 only.

## Choices and adaptations

- The judging, loop and focus cases of the old `maps-screen.test.mjs` are removed, not moved (see Searches). The way rejected: keep them failing — they are in my *Checks*. Cost if wrong: Slices 19 and 20 rewrite them from the base file.
- The pick lives in `MapsView` and is adjusted during render (`pickAfter`, then `setPick`), not in an effect. The way rejected: an effect that resets the pick (D-267 says an effect does not transform data for drawing).
- The tile's line parts carry their role as the class (`send-card-line-part {role}`); only `.danger` has a rule of its own, `text-secondary` comes from `.pick-cell-line` and `text-disabled` from the dimmed tile's rule of `styles.css` (Slice 10's). The cost if wrong: a role without a rule of its own is a class that names it and draws nothing.
- Corners of the picture on the tile: `--radius-item-tile` (6 px), the value of the mockup's `border-radius:6px`; `tokens.css` is not in my *Change*, so no new token. The way rejected: a new token `--character-tile-picture-radius`. Cost if wrong: the token is the better name for a corner that belongs to a character's picture.
- The picture on the tile has no frame of its own (`border: 0`), as the mockup draws it; the other two sizes keep their frame in `divider`.
- `RunNote` stands whenever `state.run !== null` (Slice 17's `runNote`), also while the map run goes on; D-287 says „waits in a pause, or has ended”. The way rejected: show it only for the two states, which needs the pause state in `runNote`. Cost if wrong: the sentence stands under the inactive button while a map run goes on, which the old section also did.
- The names of the old section's classes `maps-who-mark` and `maps-who-mark-note` (in `judging-result.tsx`, outside my *Change*) are kept, with their rules, so the card draws the mark through the same component. The way rejected: rename them in `judging-result.tsx`. Cost if wrong: two class names that speak of a section that no longer exists.
- Ported the six rounding cases of `resurrectionLine` in `team-lines.test.mjs` (D-217, and the invariant `resurrection-renewal`) to `resurrectionPlaque`'s explanation (`explanation.next`), in place of deleting them, so that the rounding and the boundary of the renewal stay held.

## Problems as observed (with evidence)

- `HTML` validity: `CharacterPortrait` draws a `div`, inside the `span` of the pick cell inside a `button`. Browsers draw it and React gives no warning (the jsdom run has no console report); a strict HTML validator would flag a `div` in a `button`. Not changed (the component and the pick cell are shared).

## Concerns

1. **Tests that fail after this slice, pass on the base `bd4dffed`, and are not in the announced list** (measured by running each file on a worktree of the base in my directory, removed afterwards, and on the head):
   - `tests/view/maps-record.test.mjs`: base 10 pass; head 7 pass, 3 fail (`a judging on the page offers the largest damage …`, `a change of the program and the loss of the character leave the number as it was`, `a judging after the store has halted leaves no record`). They press `.maps-who-judge button`; Slice 19's *Change* does not name this file.
   - `tests/view/account-screen.test.mjs`: base 133 pass, 2 fail; head 125 pass, 10 fail (cases through „Kto idzie”: the earning loop, „Zatrzymaj”, the manual map run, a change of the chest, the send). Slice 22's.
   - `tests/view/hints-maps-screen.test.mjs`: base 7 pass, 1 fail; head 3 pass, 5 fail. Slice 20's.
   - The announced four: `chronicle-game` (1 fail), `uncaught-failure` (1), `judging-cache-gear` (1), `judging-cache-page` (4). All fail on selectors of the old section.
   - I changed `tests/view/map-page.test.mjs` (two cases, the heading and its class), which Slice 16 wrote with the note „which Slice 18 replaces”; it is outside my *Change* but the case would have failed otherwise. `maps-record.test.mjs` I did not touch (it needs the button of Slice 19).
2. The frame of hint 1 lies over the heading and over the tile(s) of the picked character in the 380 px column (screenshot `c2-one-desktop.png` before closing it; in the phone layout too): it grows upward from the list „Program”, and the tiles now stand above that list. The orchestrator said the frame covers the heading until Slice 20 re-places it; it covers the picked tile too, so the pick cannot be read until the hint is closed.
3. The concerns about `maps-entry.ts` and `MapsScreenControls` (Searches 2): the card calls only `pick` and `enter`; `startLoop`, `stop` and `judge` are asked by nobody until Slices 19 and 20.

## Working copies

- `.runs/executor-18/` (compose and send scripts, the composed states, a copy of the base file of the test, the screenshots, the clone of the screenshots repository, the base worktree and its junction to `node_modules`): removed. The base worktree was removed with `git worktree remove --force` after its junction to `node_modules` had been deleted (not followed), then `git worktree prune`; `node_modules` of the worktree stands.
- `.playwright-cli/` of the worktree root: removed. The game of the walk was stopped with `npm run local:stop` ("Local starts stopped: 1"); its database stays under `.runs/local-start/`, as the skill says.
- Kept in `.runs/task-cycles/mapy/reports/`: `executor-18-red-run.txt` (the red run), `executor-18-maps-screen-test-removals.diff` (the removed cases).
