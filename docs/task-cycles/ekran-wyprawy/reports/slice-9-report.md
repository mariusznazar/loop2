done

# Slice 9 report — the frame „Teraz / Potem”: the card, the word „Teraz” and the progress bar

Base of the slice: `2cb04f7d`. Branch `task/ekran-wyprawy`, no push, clean tree.

## Commits

- `33bf950b` test: the frame as one card, the word „Teraz”, the bar — failing until the rows draw them (new `tests/view/now-frame.test.mjs`; selectors of `tests/view/world-area.test.mjs` follow the card; `nowProgress` as an empty stub in `src/browser/view/now-lines.ts` so the tests reach their assertions)
- `921e86b1` feat: the card, the word, the bar (`src/browser/view/world-area.tsx`, `src/browser/view/now-rows.tsx`, `src/browser/view/now-lines.ts`)

## Files changed

Over the two commits (`git diff 2cb04f7d..HEAD`): `src/browser/view/world-area.tsx`, `src/browser/view/now-rows.tsx`, `src/browser/view/now-lines.ts`, `tests/view/world-area.test.mjs`, `tests/view/now-frame.test.mjs` (new). Line counts are in `git diff --stat 2cb04f7d..HEAD`; I did not print them.

## What was made

- `world-area.tsx`: the scene place and `NowRows` stand in one `div.now-frame`, with no title; it is the first part of the world area. `underNow` (the hint stack) stays between the two rows, inside the card.
- `now-rows.tsx`: the row „Teraz” begins with `span.now-label` holding „Teraz” (plain text; the capitals are the stylesheet's, Slice 20), in every state of the row. While an action goes on, the row ends with `span.now-bar` (`aria-hidden`) holding `span.now-bar-fill` with the custom property `--progress` from 0 to 1, after `.now-main` and `.now-right`, so inside the one row and under the action and its minutes in the DOM order. No bar in a wait, in the minutes of an attack, after a death, after a completion.
- `now-lines.ts`: `NOW_LABEL` = „Teraz”; `nowProgress(line)` returns the minutes passed of the minutes in all of an action (`minutes - minutesLeft` over `minutes`, clamped to 0..1) and `null` for every other line. It reads only what `nowAndNext` names (`NowLine`); the invariant `rule-state-from-pick` is kept.

## Checks (command and exit code)

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/now-frame.test.mjs` at `33bf950b` (red, with the stub) | 1 | 5 of 5 cases failed on assertions: "the card opens the world: expected null", "the label in an action: expected "now-label", got "now-main"", "precondition: a bar: expected anything but null", "expected 0, got null" |
| `npm test -- tests/view/now-frame.test.mjs` at HEAD | 0 | pass 5 |
| `npm test -- tests/view/world-area.test.mjs` | 0 | pass 21 |
| `npm test -- tests/view/now-lines.test.mjs` | 0 | pass 13 |
| `npm test -- tests/view/run-screen.test.mjs` | 0 | pass 25 |
| `npm test -- tests/view/hints-run-screen.test.mjs` | 0 | pass 8 |
| `npx eslint src/browser/view/world-area.tsx src/browser/view/now-rows.tsx src/browser/view/now-lines.ts tests/view/world-area.test.mjs tests/view/now-frame.test.mjs` | 0 | |
| `npx prettier --check` (same five files) | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors (it first reported 4 errors on my first draft: quotations of `D-334` that did not begin a sentence; fixed before the commit) |
| extra, tests of touched code: `npm test -- tests/view/scene.test.mjs`, `.../chronicle-game.test.mjs`, `.../body-row-cells.test.mjs` | 0, 0, 0 | pass 75, 4, 9 |

The full gate (`npm test` without a file) was not run, as the handoff says. For no failing test is there a base measure to give: no test failed after the change. The `33bf950b` commit stands with a lint error in the stub (`_line` unused); the next commit removes the stub and the error. The red run of that commit is the one above.

## Own-work check (WAY-164)

Requirement most likely unmet: the bar must be absent in a wait, in the minutes of an attack and after the end, and the share must be the minutes passed of the minutes in all, from `nowAndNext`, and not from the fraction of a minute that the scene's bar over the head uses.
- Check: `now-frame.test.mjs` cases "Teraz draws no bar while the character waits, in the minutes of an attack and after a death" and "while an action goes on Teraz draws a bar ..." (share "0", "0.25" at 5 of 20 minutes, "0.75" at 15 of 20, with the hand-written literals) and "the share of the bar is the minutes passed ..." (0, 0.4, 0.75, 1, and `null` for the four other lines). Then the browser (below).
- Showed: passes; in the browser the share followed whole game minutes (0.4 at 12 of 20 left, 0.65 at 7 left, 0.85 at 3 left, 0.75 at 5 left on the phone).
- Mutations considered: share from `minutesLeft` instead of passed (caught: 0.25 and 0.75), bar before the text in the DOM (caught by the order assertion), bar kept in a wait / fight / death (caught), label missing in one state (caught), a heading put in the card (caught), scene or a row left outside the card (caught). Not caught, by design: the aria-hidden attribute of the bar (a choice, below) and the look.

## The walk (`walkthrough.md`)

The change alters what the user sees (a card, a word, a bar, the share), so the walk applies. Where: Windows 11, Chromium through Playwright CLI 0.1.22 (the Playwright MCP failed to connect: `CONNECT_TIMEOUT`), the game from `npm run local` at `https://127.0.0.1:55291`, a made-up account at `example.test`; 1280 × 720 px without touch (default config), then 360 × 740 px with touch (`.playwright/cli.phone.config.json`, `phone: true`, `touch: 1`). The Slice 20 takes over the look (capitals, `running`, `positive`, thickness, smooth growth, the one height, the two lines and the bar on the phone) — the `frozen-task.md:44-48` walk.

| Case | By what | Verdict |
|---|---|---|
| The scene and both rows in one card with no title, first part of the world area | DOM read on the running page at 1280 × 720: parent `world-area`, children `scene-place`, `now-row`, (`hint-place` while a hint stood), `next-row`; 0 headings | right |
| The word „Teraz” opens the row in a wait | same page, `now-label: Teraz` before `now-main: Czeka — żadna reguła nie pasuje` | right |
| The word in an action | `now-label: Teraz`, `now-main: Eksploruj`, `now-right: reguła 1.1 · zostało 12 z 20 min`, `now-bar` last | right |
| The share follows the minutes of the action | three reads at 1280 × 720: left 12 / 7 / 3 of 20, `--progress` 0.4 / 0.65 / 0.85 | right |
| No bar after a death | map run played at 16× to the death: row „Mag zamarzł”, no `now-bar`, row height 21 as in the wait | right |
| No bar in a wait | sampled at 1280 × 720 and at 360 px: no `now-bar` | right |
| 360 px with touch: the card, the word, the bar | DOM read: card children as above, `now-label`, `now-bar` with `--progress: 0.75` at 5 of 20 left, row 48 px high, `Teraz` row 326 px wide | right |
| 360 px: nothing scrolls to the side, no control under 48 px | the measure of `loop2-play`: `scrollsToTheSide` false, `outsideTheWindow` only the scene picture, `controlsSmallerThan48` only the known 40 px zwijak. `contentWiderThanItsBox` lists `div.now-frame` 330 > 318 beside `div.world-area` 330 > 318: the same reach of the scene's place that the skill names for the world area; the card now contains it | right (no new overflow) |
| Screenshot of the phone | taken and read by me; kept nowhere and not pushed (the look is Slice 20's, so nothing worth showing the human; no place was used) | looked at |
| Side observation | the word „Teraz” stands unstyled in the colour of the text, the bar has height 0 (no rule yet), the card has no padding and no frame: all Slice 20's | noted |

What I did not check: a fight in the browser (no wolf met in „Skraj lasu” in the run; the state is covered in jsdom and at the unit of `nowProgress`); a completion in the browser (the map not solved; same cover); the real smooth growth and its stop under reduced motion (Slice 20, row 17); the plaques „teraz” and „potem” and the folded group (rows 11 and 12; `rule-list.tsx` is not in this slice's *Change* and no code of a plaque exists yet in `src/browser/view/`); two lines and the bar fitting the phone row; Firefox, Edge, a real phone. Nothing fell wrong; nothing was corrected after the walk.

Requirements left to a later slice (by the Goal): the look of the words and the bar (capitals, letter-spacing token, size 12 px, `running`, `positive`, bar thickness, rounded ends, smooth growth and the jump under reduced motion, the one height, the card's padding and frame, the scene filling the card at 336 px) — Slice 20; settlements rows 11 and 12 (the plaques at a folded group) and row 17 (smooth growth of the bar) are named in my section but need files outside my *Change* or the look (see the questions below).

Errors outside the task's scope: none seen.

## Choices (with the way rejected)

1. The share is a separate pure function `nowProgress(line)` and not a field of `NowRow`. Rejected: a `progress` field in `NowRow` — `tests/view/now-lines.test.mjs` compares whole rows with `deepEqual` and is a check of this slice but not in its *Change*, so a new key would break it. Cost if wrong: Slice 20, which needs the fraction of a minute for smooth growth, may want `nowProgress` to take more than the line; the function is small and local.
2. The bar is a track `span.now-bar` with a fill `span.now-bar-fill` and `--progress` (the convention of the bar over the mage's head), placed as the last child of the row, `aria-hidden="true"` (the minutes in the text say the same in words). Rejected: `role="progressbar"` (it would announce a number the text already says). Not pinned by a test (the attribute is my choice, not a sentence of a decision).
3. Class names `now-frame`, `now-label`, `now-bar`, `now-bar-fill` are mine; no stylesheet rule names them yet (Slice 20). Cost if wrong: a rename is in this slice's files and the new test only.
4. A test I changed on the strength of the requirement (not by an unfixed failure): in `world-area.test.mjs` the case "Teraz and Potem name the action under way ..." had the assertion "no progress bar in Teraz" and its comment, which D-334 no longer says (the task gives the bar); I removed both and pointed the comment to `now-frame.test.mjs`. The other edits there follow the card: the class lists, the indices of the parts, `rowsOf`, the first-child checks of the scene place.

## Other places that state what changed

Searched, from the repository root with `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n` for `now-row|next-row|next-label|scene-place|first part of the world|progress\s+bar\s+(in|of)\s+.?Teraz|no\s+bar`, and by the words `Teraz`, `bar` in the files of the part.
- `src/browser/run-screen.css:619-730` (comment "The rows „Teraz” and „Potem” under the scene" and the rules of `.now-row`, `.next-row`, `.next-label`): it says the label „Potem” stands in `text-label` and names no word „Teraz”, no bar and no card; outside my *Change*, named, left to Slice 20.
- `src/browser/run-screen.css:1052`, `:1079` (`.scene-place`): its comment says the place reaches the frame of the world area; the place now stands inside the card; outside my *Change*, named, left to Slice 20 (the task's passage names the line).
- `tests/view/run-screen.test.mjs:770-771`, `tests/view/hints-run-screen.test.mjs:204-240`: select `.now-row` / `.next-row` by class from the screen element, not by the parent; no change needed, they pass.
- `foundations/decisions.md` (D-311 text "the scene with the frame „Teraz / Potem” under it in one block") already states the card; the foundation step wrote it.
- Repeated code taken over: none.

## Reach beyond the dispatch

- `.claude/skills/loop2-play/SKILL.md`: sections "Start the game", "Operate the game with Playwright CLI", "Check the phone layout", "Read the console" (not read), "Compose a game state" (read, not used), "Show a screenshot to the human", "End the check" — the handoff names the skill for the walk; read after the code.
- `foundations/invariants.md:1228-1236` (`rule-state-from-pick`): the plan's *Change* cites the invariant by name only; read to be sure `nowProgress` stays inside it.
- `src/browser/view/scene.tsx:168-185`, `src/browser/view/scene-picture.ts:395-425`, `src/browser/run-screen.css:1236-1290` (the bar over the head): read to take its `--progress` convention.
- `tests/view/now-lines.test.mjs:1-120` (whole-row `deepEqual`, the reason of choice 1), `tests/view/run-screen.test.mjs:255-280, 760-800`, `tests/view/hints-run-screen.test.mjs:190-250`, `tests/view/world-area.test.mjs` outside the ranges (grep and the regions 560-700 for the selectors that follow the card).
- `src/browser/run-screen.css:610-735`: read to see the row rules the DOM order must suit.

## Questions and concerns (for the orchestrator)

1. Rows 11 and 12 (the plaques „teraz” and „potem” at a folded group) are named in my section, but the code of a plaque does not exist in `src/browser/view/` and `rule-list.tsx` is not in my *Change*; I made nothing for them. Which slice carries them? Recommended: the slice that changes `rule-list.tsx`; my slice only keeps `onShowRule` and the rows as they were.
2. Row 17 (smooth growth, the jump under reduced motion) needs the look; my bar's share is whole minutes (`nowProgress`) and the bar over the head adds `realMsCarry / 1000`. For Slice 20: if the smooth growth is to be driven by the same fraction, `nowProgress` (or the row) has to take the carry; the stylesheet alone cannot make the two bars equal. I made no choice on it. Recommended: Slice 20 decides after reading `scene-picture.ts:badgeOf`.
3. The stub commit `33bf950b` has an unused-parameter lint error until `921e86b1`; if the cycle checks lint per commit, squash or reorder.

## Unread material

- `.runs/task-cycles/ekran-wyprawy/frozen-task.md` and `plan.md` as wholes: not opened, as the handoff says (the passages copied in the handoff were read).
- `src/browser/sim/now-next.ts:18-36`: read (lines 1-80 of the file).
- `tests/view/world-area.test.mjs`: the ranges 1-60, 160-335, 400-560 read, plus 560-700 and the lines found by grep; ranges 700-1188 (other cases: the stylesheet cases, the table) not read except where grep matched `classesOf|partsOf|scene-place|.world-area >|.children`.
- `guidelines/styleguide-browser-view.md`: lines 1-995 and 996-1659 read, the whole file.
- `.claude/skills/loop2-play/SKILL.md` lines 283-403 and 475-488 (console, saving the console, motion from frames) not read: not needed for this walk.
- `foundations/decisions.md:12321-12484` D-334, D-335, D-336 read whole.

## Searches not found or unclear

- The "Foundation entries, row 8 / row 19" of the handoff: I took them as D-335 and D-334 as the handoff says in its list; the plan's table was not opened.
- No sentence of D-334 states the role of the word „Teraz” in my tests separately from the role `running`; the quotation I could use that begins a sentence holds the `running` part too, so the test line quotes only the part up to „begins with the word „Teraz”” (the foundation check accepts a quotation that begins a sentence and ends anywhere).
- Where the foundation settles a place for the screenshot: `loop2-play` gives `github.com/mariusznazar/screenshots`, branch `loop2/<cycle>`; I did not use it (no screenshot shown).
- The hint with `underNow` stands inside the card between the rows (`hint-place`): D-482 and the tests say "right under the row Teraz", which still holds; whether the card should hold it was not stated anywhere I read.

## Working copies

- `.runs/slice-9/` (my directory): held the copies of the three source files, the logs of the checks, `local.log`, `probe.js`, a snapshot; removed. Rerun logs of the final checks went to `.runs/slice-9/` and were removed too.
- `.runs/slice-9-red.txt`, `.runs/slice-9-red2.txt`, `.runs/slice-9-<test>.txt`, `.runs/slice-9-foundation.txt` (written by mistake directly under `.runs/`): removed.
- `.playwright-cli/` (phone measure script, the screenshot `phone-9.png`, session files): removed; the browser was closed with `playwright-cli close`, the game stopped with `npm run local:stop` ("Local starts stopped: 1"). The database of the start stays under `.runs/local-start/` (the skill says it is no leftover).
- `.runs/probe1.txt` was there before me and is not mine.
