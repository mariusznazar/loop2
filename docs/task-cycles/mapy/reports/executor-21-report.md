# Report — slice 21, executor (`make-change`), task `mapy`

**Status:** done with concerns (see *Concerns*)

## Commits (branch `task/mapy`, after `a21be41e`)

| Commit | What |
|---|---|
| `dccbcd45` | tests first: the bar of the phone in its states, the card held in the window, the area of the result; three cases of the old bar removed |
| `4c89f929` | the code; `maps-choose-bar.tsx` removed; one case of the old bar removed from `hints-maps-screen.test.mjs` |
| `67bb2791` | test first: a name with no space breaks inside the card's main button (found by the walk) |
| `e121cc6e` | fix of what the walk found: that wrap, the floor of the result area, the bar's gap over it and the weight of its name |
| `098b43e5` | the head comment of `styles.css` |

`git diff --numstat a21be41e` (added / removed): `src/browser/maps-screen.css` 111/36 · `src/browser/styles.css` 9/11 · `src/browser/view/maps-choose-bar.tsx` 0/95 · `src/browser/view/maps-phone-bar.tsx` 70/0 · `src/browser/view/maps-screen.tsx` 57/47 · `src/browser/view/send-card.tsx` 10/8 · `tests/view/hints-maps-screen.test.mjs` 0/52 · `tests/view/maps-screen.test.mjs` 3/156 · `tests/view/send-card.test.mjs` 236/6.

## What the slice does

- Computer layout: `.map-page-side` is as tall as its row, the card is `position: sticky; top: var(--space-m)` with `max-height: calc(100vh - 2 * var(--space-m))` and scrolls in itself; the result of a judging stands in `div.send-card-result`, the card's last, `flex: 1 1 auto`, floor 64px, its own scroll.
- Phone layout: the card is static and whole; `maps-phone-bar.tsx` stands after the screen in the screen's host element, `position: sticky; bottom: 0`, on `panel` with a 1px line in `accent`, name and program of the picked character, „Wejdź →” of the kind `main`.
- `styles.css` (widened by the orchestrator): `.screen.maps-screen` left both selector lists — the two-column rule `grid-template-columns: minmax(200px, 1fr) minmax(320px, 3fr)` and the phone rule `grid-template-columns: 1fr` — with their comments. Programy and Wiedza keep both.

## Changes to existing tests

- Removed, forced by D-329 (the bar of the phone replaces „Wejdź — wybierz postać”) and D-504 (the card is held at all times): three cases of `maps-screen.test.mjs` (the bar stands while the card is out of the window; the focus goes to the heading when the card comes back; the bar comes and goes in its place) and one case of `hints-maps-screen.test.mjs` (with hint 1 standing, the old bar gives the heading the focus). That second file is **outside my *Change***; the case passed on the base and failed after the change. The heading's focus after a loop stays held by the case before it.
- Changed: two cases of `send-card.test.mjs` expected `judging-result` as the card's last child, now `send-card-result` (cause: To do 10 / D-504, the result has an area of its own).
- No invariant test changed.

## Checks (command, exit code)

| Check | Exit | Result |
|---|---|---|
| `npm test -- tests/view/send-card.test.mjs` at `dccbcd45` | 1 | 8 fail on assertions (6 new, 2 changed); `reports/executor-21-red-run.txt` |
| the same with the case of `67bb2791` | 1 | 60 pass, 1 fail; appended to the same file |
| `npm test -- tests/view/send-card.test.mjs` | 0 | 61 pass |
| `npm test -- tests/view/maps-screen.test.mjs` | 0 | 5 pass |
| `npm test -- tests/view/hints-maps-screen.test.mjs` | 0 | 8 pass (1 failed before its obsolete case was removed, exit 1) |
| `npm test -- tests/view/map-page.test.mjs` | 0 | 13 pass |
| `npm test -- tests/view/maps-scroll.test.mjs`, `map-catalog.test.mjs` (at `4c89f929`'s tree) | 0 | 3, 14 pass |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 | 4 pass |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 pass |
| `npm run typecheck` | 0 | |
| `prettier --check` on the changed files; `eslint` on the changed `.ts`/`.tsx`/`.mjs` | 0, 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 27 errors, all in `tests/view/account-screen.test.mjs`; neither that file nor `foundations/` differs from `a21be41e`, so they stand on the base (read from the diff, not from a run on the base). My four first `decision:` lines that did not begin a sentence were corrected |

Not run: the full gate, CI, `gate_times.py` (held back by the handoff). No command ran longer than 15 minutes.

## Own-work check

**Requirement most likely unmet:** the result takes the rest of the window's height and scrolls in its own area, and the card itself scrolls only where the upper part does not fit (D-504). jsdom lays nothing out.

**Check:** `getBoundingClientRect`, `scrollHeight`/`clientHeight` in Chromium at 1280 × 720, forest map, three characters, result unfolded. It **failed at first**: with a floor of 120px the card's `scrollHeight` was 721 against 694 although the upper part (570px) fitted, and the result ran below the card's edge. With a floor of 64px: card 694/694, result area 93px high over 340px of content, the wheel over it scrolls it (`scrollTop` 120).

## The walk

The change alters what a user sees. Windows 11, Chromium through Playwright CLI 0.1.22 (session `ex21`), `npm run local` at `https://127.0.0.1:52080`, account `agent21@example.test`, states composed with the simulation's functions and sent by the ordinary save request. 1280 × 720 with a mouse, 360 × 740 with touch.

| Case | By what | Verdict |
|---|---|---|
| Card at 1280 × 720, result unfolded, short left column (Skraj lasu 335px; Las 411px) | rects at scroll 0, middle, end | at the end of the scroll the card stands at 24–720, tiles to „Puść w pętlę” (foot 483–594), result 606–699. At scroll 0 it lies in the flow from y 306, so the row of the buttons is below the window (765–876): see Concern 1 |
| Long left column (Zbocze, 614px, the longest of the open maps) | the same | passes: card 516px without result, 694px with it, 24–720 at the end |
| The hold itself | window 1280 × 500 on Zbocze (below the supported height, to make the page long enough) | passes: card held at 12–488 while the left column's top is at −114; upper part does not fit, so the card scrolls in itself (617/474) |
| Team of 12 at 1280 × 720 | rects, screenshot | passes: card scrolls in itself (1259/694), result reached at its end |
| No side scroll in the computer card | `scrollWidth` | passes; bar `display: none` |
| Phone: card last, in the flow, result whole | computed style, rects | passes: static, 966/966, result 340/340 |
| Bar, a character picked | rects, computed style, screenshot | passes: 0–360, bottom of the window, 73px; 1px `accent` line, `panel`, padding 10/12/14, name 15px 500, program 13px secondary, gap over it 16px, button 48px |
| Bar's „Wejdź →” | tap | passes: opens `#/postac/1/przejscie` |
| Bar with a manual map run waiting, and ended in death | composed states | passes: Bartek with his program, „Wejdź →” disabled; Ala's tile „Przejście: Las · (postać zginęła ·) wskrzeszenia 3 z 3” |
| Bar with all three in an earning loop, and with an empty team | composed states | passes: no name, no program, disabled |
| End of the page out from under the bar | rects at the end | passes: card bottom 651, bar top 667; with a two-line name and program the bar is 103px, card bottom 620, bar top 637 |
| Hint 1 and the bar | scroll the frame under the bar, `elementFromPoint` | passes: the bar lies over the frame; at the page's end it covers neither the frame nor a control |
| A long name and program with no space, 360px | screenshot, measure | **fell wrong**: the card's main button did not break the name and the page grew to 407px with a side scroll. Corrected (`67bb2791`, `e121cc6e`); after it no side scroll. The button existed before this slice |
| Phone measure | the skill's measure | no side scroll, nothing outside the window, no control under 48px but the link inside the run sentence (exempt); `contentWiderThanItsBox` lists three ancestors, 352 > 344 (Concern 2) |
| Console | `console debug` and the CLI's console files | only the 401 of `/api/account` before sign-in; no `uncaught` |
| Side observation | | „Zapis był uszkodzony…” appeared for two states I composed wrongly (a team emptied by hand; a death with no `settleDeath`); both my error. The second was then composed with `settleDeath` and walked |

**Not checked:** keyboard focus on a control that lies behind the bar (a narrow computer window, Concern 4); Firefox, Edge, a real phone; a map with a left column longer than the window (none exists).

**Measured against the mockup** (lines 112–130): `top` 12px, the bar's padding, line, background, text sizes, colours, weight and `margin 16px -8px` as drawn; the gap between text and button is 12px (`--space-m`) where the mockup draws 10px, which the spacing scale lacks.

**Screenshots** (branch `loop2/mapy`; the two phone pictures of the result and the waiting run were taken before the name got its weight 500):

- ![card held, computer](https://github.com/mariusznazar/screenshots/blob/1ea773967587bffee1776cc3705660c23ee616c7/loop2/mapy/slice21-computer-card-held.png?raw=true)
- ![bar of the phone](https://github.com/mariusznazar/screenshots/blob/1ea773967587bffee1776cc3705660c23ee616c7/loop2/mapy/slice21-phone-bar.png?raw=true)
- ![end of the page on the phone](https://github.com/mariusznazar/screenshots/blob/1ea773967587bffee1776cc3705660c23ee616c7/loop2/mapy/slice21-phone-end.png?raw=true)
- ![bar while a map run waits](https://github.com/mariusznazar/screenshots/blob/1ea773967587bffee1776cc3705660c23ee616c7/loop2/mapy/slice21-phone-waiting.png?raw=true)

## Choices (the way rejected, the cost if wrong)

1. **The bar is sticky in the flow after the screen.** Rejected: fixed, with a place at the end as tall as a sum of tokens (the styleguide's words): a name or program on two lines makes the bar taller than that place and it covers the card's last controls. Cost: on a page shorter than the window the bar would rest at the page's end; every page of a map measured is taller (the shortest, an empty team, scrolls 358px).
2. **Floor of the result area 64px.** Rejected: 0, where a card whose upper part does not fit shows no result at all; 120px, which made a fitting card scroll. Cost: with less than 64px left the card scrolls by the difference.
3. **The result's area is a wrapper in `SendCard`,** so `judging-result.tsx` stays as it is.
4. **The column stretches and the card sticks.** Rejected: a fixed card. Cost: Concern 1.
5. **The bar reaches the window's edges by a negative margin,** as the mockup. Rejected: a bar inside the page's side space (no measure flags, but not the mockup's bar).
6. **The bar's button has no `aria-label`;** a name such as „Wejdź jako Ala →” would not contain the visible „Wejdź →”.
7. The prop `sectionRef` of `SendCard` is gone with the bar that watched the card.
8. One case holds only what the stylesheet declares (sticky, `100vh`, the two scrolls, `stretch`); where the card lies is the walk's.

## Concerns

1. At 1280 × 720 the card **never actually sticks** on today's maps: it starts at y 306 under the picture, would stick after 294px of scroll, and the page scrolls 282px at most. So at the top of the page the row of the buttons is below the window, and it comes into it as the page scrolls; the card is whole in the window at the end of the scroll. No CSS of a sticky card does better with the picture above it. If „stoi w oknie w całości” is meant at scroll 0 too, that needs a decision.
2. The bar's bleed makes `main.app-main`, `.game-view` and `.maps-screen-host` report content 352 > box 344 in the phone measure; the page does not scroll to the side.
3. The styleguide's paragraph „Pasek telefonu” still says the bar's place is a sum of tokens (below).
4. Guess, not checked: in a narrow computer window the browser may not scroll a focused control that is in view behind the sticky bar.

## Reaches beyond the dispatch

`ui_check.md` (the method); `executor-20-report.md` (named as mine to read); D-43 and the head of D-287 in `decisions.md` (the floor's length, a `decision:` line); `map-page.tsx`, `send-lines.ts`, `tokens.css` (grep), `.card` and `.button` rules of `styles.css`; `saved-game.ts`, `state-store.ts`, `tests/sim/reference-programs.mjs` (composing the walk's states).

## Other places that state what changed

Searched (`rg -U` over git's files, `.the-way` left out): `wybierz\s+postać|maps-choose|ChooseBar|choose-bar|choose-dock|IntersectionObserver`; `Miejsce\s+paska|suma\s+tokenów|Mapy\s+and\s+Wiedza|two\s+columns|sectionRef|judging-result`; `pasek\s+(telefonu|przypięty)|bar\s+of\s+the\s+phone|phone\s+bar`.

- Changed: the head comments of `maps-screen.tsx`, `send-card.tsx`, `styles.css`, `send-card.test.mjs`, `maps-screen.test.mjs`; the comments of `maps-screen.css` (its head, the heading, the phone block); a case's comment in `send-card.test.mjs`.
- Named, outside my *Change*: `guidelines/styleguide-browser-view.md:1476` („Miejsce paska stoi na końcu strony… wysokość miejsca to suma tokenów” — the bar now holds its own place in the flow); `src/browser/view/judging-result.tsx:1-6` (still says the result unfolds under the character in „Kto idzie”, one of the places slice 20's report already names).

## Unread material

- `send-card.test.mjs`, `styles.css`, `maps-screen.css`, `hints-maps-screen.test.mjs`: changed, read in the parts around what I changed, not whole.
- `tests/view/maps-screen.test.mjs:758-871`: the file has fewer lines; I read it whole (1–457 before my change).
- `executor-18-report.md`, `executor-19-report.md`: not read.
- Everything else the dispatch names: read as named (`testing.md` in two reads, whole).

## Searches not found or unclear

- The styleguide („the place is as tall as the bar, a sum of tokens”) and the mockup (a sticky bar in the flow) describe the bar's place differently once a name wraps.
- D-504 and the task do not say whether the card must stand whole in the window before the page is scrolled (Concern 1).

## Working copies

`.runs/executor-21` (compose and probe scripts, states, screenshots, console logs, the local start's log, a clone of the screenshots repository) and `.playwright-cli` were removed; a copy of the console I had first written to `.runs\checks\executor-21-console.txt` was removed too. The local start was ended with `npm run local:stop` and the browser closed.
