# Report of executor-23 — slice 23: the card names the working dish at the camp

**Status:** done

## Commits and files

- `ad2d6673a` test: :white_check_mark: hold the working dish on the camp line and the portions of a cooking in the report — `tests/view/camp-lines.test.mjs` (+76), `tests/view/camp-report.test.mjs` (+14).
- `b4baae52e` feat: :sparkles: name the working dish and its minutes at the end of the camp line — `src/browser/view/camp-lines.ts` (+27, −3).

The change: `campLine` reads `dish` from the character's camp entry (`CampCharacter.dish`, already in the state) and appends `· {note} {minutesLeft} min` after what the character does or why its work stops. The word is `ITEMS[dish.item].dish.note` (the short note „zupa” / „wywar”, the form `body-row.ts` already uses); the minutes are the raw `minutesLeft`, as D-447's example „zupa 140 min” shows. The line is split into `campLine` (adds the dish) and `campWork` (the old text) to keep the function under the size threshold. No change to `camp-report.ts`: the portions test passed on the base.

## Test first

- Written first in `tests/view/camp-lines.test.mjs`: three cases (dish alone / with action / with stop / hungry alone; a cooking under way `cookDish` and `cookPot`; no dish reads as before, and `statusLine` follows the camp).
- `node --test --test-concurrency=2 tests/view/camp-lines.test.mjs tests/view/camp-report.test.mjs` — exit 1 before the change: 18 tests, 15 pass, 3 fail (the three dish cases, „W obozie” without the dish words). Log: `.runs/executor-23-focused-red.log`.
- The portions test in `tests/view/camp-report.test.mjs` (`berrySoup: 3` → „zrobione zupy jagodowe ×3”) passed on the base already, so it is a guard, not a red test. It holds the text only: that a cooking counts its portions is the simulation's count, not checked here.

## Checks run (command → exit code)

- `npm run build` → 0 (before the red run, and again after the change; logs `.runs/executor-23-build-1.log`, `.runs/executor-23-build-2.log`).
- `node --test --test-concurrency=2 tests/view/camp-lines.test.mjs tests/view/camp-report.test.mjs` after the change → 0; 18 of 18 pass (`.runs/executor-23-focused-green.log`).
- `node --test --test-concurrency=2 tests/view/character-screen.test.mjs tests/view/headquarters-screen.test.mjs tests/view/send-card.test.mjs tests/view/shared-controls.test.mjs tests/view/page-earning-loops.test.mjs tests/view/page-screens-by-address.test.mjs` → 0; 402 of 402 pass (the files that read the camp line through `statusLine`; `.runs/executor-23/related-tests.log`).
- `npx prettier --check src/browser/view/camp-lines.ts tests/view/camp-lines.test.mjs tests/view/camp-report.test.mjs` → 0.
- `npx eslint` on the same three files → 0.
- `npm run typecheck` (`node scripts/build.mjs --check`) → 0.
- `python -B .the-way/elements/common/foundation_check.py` after the commits → 0 (`0 errors`).
- Not run: the full `npm test` (the cycle's gate, CI on the request; not run on this computer as the common rules say). Not run: `.the-way/instruction-files/check_instructions.py` (part of the one command, which I did not run). No mutation run: the change is in browser-view, outside the StrykerJS part.

## Walk of the Goal (headless Chromium through Playwright CLI 0.1.22; one browser at a time; `npm run local` at https://127.0.0.1:62481)

A state was composed with `reports/executor-23-walk-compose-dish.mjs` (the run's copy of the script; its output went to `.runs/executor-23/state.json`), sent through `PUT /api/saved-game` (200), and read from the page DOM. Cases and verdicts:

1. Siedziba card, character at camp with a dish and the fire out as its stop — „W obozie · praca stoi: ognisko zgasło · zupa 140 min”. **Pass** (desktop session).
2. Screen Postać, header card, the same state — the same line. **Pass**.
3. Cooking under way (`cookDish`, berrySoup) with the dish working — „W obozie · robi: Ugotuj — Zupa jagodowa · zupa 140 min”. **Pass** (desktop); on the phone a minute later it read „zupa 139 min”, so the minutes count down live. **Pass**.
4. Camp report after an absence (`made: berrySoup 3`, 3 hours stood for lack of food) — „W obozie: zrobione zupy jagodowe ×3; praca stała 3 godz.: brak jedzenia”. **Pass**: the portions stand as the things made do.
5. No dish — the first state, stamped six hours back, ran out the dish during the catch-up, and the card read „W obozie · głód” with no dish words. **Pass** (indirect: it shows the reading with no dish; the no-dish unit case is in the tests).
6. Phone layout (360 × 740, touch), Siedziba with the long cooking line — `phone-measure.js`: `scrollsToTheSide` false, `framesThatScrollToTheSide` [], `textOverItsFrame` [], `touchAreasSmallerThan48` []. The first run listed menu controls under the open tutorial window; after „Pomiń” the list was empty, so those were the tutorial, not the line. **Pass**.
7. Phone layout, screen Postać, same state — `phone-measure.js` clean after „Pomiń” of the tutorial step. **Pass**.
8. Screenshot of the phone Postać: read once; the line wraps inside the card, nothing crosses its frame. The copy was removed; it was not shown to the human, so no public place was used. My reading is inspection only; the verdicts rest on the DOM and the measure.

What I did not check: the cooking with a pot (`Ugotuj garnek`) in the game (the unit test covers its text); a real cooking played to the end (the state was composed); Firefox, Edge and Chrome on a phone (manual, per D-396); the phone layout of the Siedziba line in a second state.

**Follow-up from the coordinator: number and unit apart on the phone — corrected.**
- Survey of the view: the campfire's minute lines in Wiedza (`knowledge-facts.ts`, `fireParts`, „pali się 40 min”, „wytwarzanie … min”) join number and unit with a no-break space (`withUnit`, `NUMBER_SPACE`). The camp's stop lines (`camp-report.ts`, `durationText`, „45 min”, „3 godz.”), the body row's dish line (`body-row.ts`, „zupa 140 min”) and the map and catalog facts (`catalog-lines.ts`, `map-lines.ts`) use a plain space; the map facts keep their facts together by CSS `white-space: nowrap` on `.maps-catalog-fact`. The styleguide (`guidelines/styleguide-browser-view.md`, the screen Mapy rule „Fakt nie łamie się w środku, wiersz łamie się między faktami”) says a fact does not break inside. So the game is mixed, and the rule sits in the styleguide.
- Done in the card line: `dishWords` joins the word, the number and „min” with no-break spaces, so the dish fact breaks nowhere inside (the fact-level reading of the styleguide, without markup). Commits `80da83cdf` (test, red first: 3 failing; exit 1) and `96c5c888a` (feat). The expectations of the dish cases now hold `\u00a0`; the decision quotations are unchanged.
- Checks after the change: `npm run build` exit 0; focused `tests/view/camp-lines.test.mjs tests/view/camp-report.test.mjs` exit 0 (18/18); the 402 related view tests exit 0; `prettier --check` exit 0 (after `prettier --write` of `camp-lines.ts`, which reflowed the one long line); `eslint` exit 0; `foundation_check.py` after the commits exit 0 („0 errors”).
- Not re-walked in the browser on the phone after the change (the coordinator asked for tests, prettier, eslint and foundation_check). The body row's „zupa {n} min” (`body-row.ts:160`) keeps plain spaces; it is outside this slice and is named here, not changed.
- One console error was counted when the login card first opened; it was not identified. `playwright-cli console error` later read 0 messages.

## Other places that state what changed

- Search: `git ls-files -z -- ':!.the-way' | xargs -0 rg -l "W obozie"` — 17 files. Those that state the rule of the dish line are `foundations/decisions.md` (D-447 already states it: no change needed). The rest state the line without a dish; the related tests above passed.
- Nothing changed in a count, name, list or path: no other place needed an edit. Code taken over: none.

## Unread material

- `foundations/decisions.md` D-1023 and D-1027 are named by D-447 and by `body-row.ts`; I read only what D-447 and D-1009 say about them. D-1023 whole: not read.
- `src/browser/view/body-row.ts`: I read only the grep hits for `dish` (lines 136–160, 335–365), not the whole file.
- `.claude/skills/loop2-play/SKILL.md` lines 270–385 and 475–750 (console, chronicle, motion, MCP): not read; the walk needed only the sections named by the handoff.
- `task.md`: read lines 40–59 (item 6 at 47–48), as the handoff's range gives.

## Searches not found or unclear

- `campLine` cases with a dish at a cook under way and the „Zjedz” action with a dish: not in the task; the line uses the action sentence as the rule names it (`actionSentence`), which gave „Ugotuj — Zupa jagodowa” for `cookDish`.
- The word of the dish: the task says „the property `dish` of the thing”. I took `dish.note` (short „zupa”), as `body-row.ts` does, since D-447's example „zupa 140 min” needs the short word.

## Choices made

- Raw minutes, not `durationText`: D-447's example reads „zupa 140 min”; `durationText(140)` would give „2 godz. 20 min”. Cost if wrong: a longer line for a dish of three hours or more; dishes last 180 and 240 minutes of slowing, so the number of minutes is up to 240 — shown as „240 min”, readable.
- The dish after „głód” alone: „W obozie · głód · zupa 140 min”, as D-447 says „also where „W obozie” would stand alone”.
- Split into `campLine` and `campWork`: the dish words are a separate function; rejected: one longer function, which pushes `campLine` toward the size threshold of D-425.

## Working copies

- `.runs/executor-23/` holds the walk's state composer (`compose-dish.mjs`), its output (`state.json`), `load-check.mjs` (a loader probe), and the logs of the checks above. These are probes, not repository copies.
- `.playwright-cli/` (the session's send script and state) — removed.
- The phone screenshot copy — removed.
- Kept for the cycle: `reports/executor-23-walk-compose-dish.mjs` (the walk's input).
- The local start's database under `.runs/local-start/` stays until the next start, as the skill says.
