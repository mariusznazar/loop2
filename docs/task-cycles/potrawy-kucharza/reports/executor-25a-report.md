# Executor report — slice 25a (the window of the cook says that he cooks)

**Status:** done with concerns. The code and the tests are done and checked. The browser walk of the Goal did not reach the meeting of the cook, so the window was not seen on screen in either layout.

## Commits

- `b14944028` test: :white_check_mark: hold the cook's window to say that he cooks
- `c6b792192` feat: :sparkles: tell that the cook cooks in his window, not that the dishes come later

## Files changed

- `tests/sim/hints.test.mjs`: +1 −4 (the expected first point of `ARCHETYPE_TEXTS.cookWindow` is now `["Tylko on", " gotuje."]`).
- `src/browser/sim/data/hints.ts`: +1 −6 (`cookWindow`, first point: `{ text: "Tylko on", role: "strong" }, { text: " gotuje." }`; the other points unchanged). Prettier reflowed the point onto one line before the commit.

## Checks run (command, exit code)

- Red run before the code change: `node --test --test-concurrency=2 tests/sim/hints.test.mjs tests/view/tutorial-archetype-window.test.mjs` → exit 1; 29 pass, 1 fail. The failing test is `the window of an archetype holds its small heading…` at `tests/sim/hints.test.mjs:453`; the assertion fails on the first point, which still held the old sentence.
- Build after the text change: `npm run build` → exit 0.
- Green run after the build: the same `node --test` command → exit 0; 30 pass, 0 fail.
- `npx prettier --check src/browser/sim/data/hints.ts tests/sim/hints.test.mjs` → exit 1 first (style warning on `hints.ts`); fixed with `npx prettier --write src/browser/sim/data/hints.ts`; rerun → exit 0.
- `npx eslint src/browser/sim/data/hints.ts tests/sim/hints.test.mjs` → exit 0.
- `python -B .the-way/elements/common/foundation_check.py` (run after both commits) → exit 0, "0 errors".
- Memory before the test runs: 13.98 GB free. Each run used one `node --test` process at a time; the build ran alone.

Not run: `npm test` (the full suite; the cycle's run, not this slice's). `tests/view/archetype-note.test.mjs` was not run (it belongs to slice 25b).

## Walk of the Goal

Judged: the change alters what a user sees (the window „Nowa postać” of the cook), so the walk applies.

- Setup: the composed state (`solvedMaps: ["forest"]`, one character „Agent”, no branch) was sent with the ordinary save request (`200 {"revision":1}`). The game was started with `npm run local` (`https://127.0.0.1:64706`), the account was made through the login card, the tutorial was skipped, and the map „Las — głębiej” was entered with „Wejdź jako Agent →” (the map where the cook is met at its entrance, `maps.ts`, `forestDeep`).
- What I saw: the map run started paused, then ran. At minute 34 the run paused with the hint „Postać marznie” (cold), and the discovery list held only the Eksploruj and Otul items, not the cook. At minute 54 it paused again with the same hint. No window of the cook appeared.
- Why it stopped: the meeting of the cook needs the entrance tile to be revealed by exploring (`revealing-events.ts`, `tileRevealed` at the figure's tile). The character had not reached that tile in the time I gave the walk; cold interrupted the run each time.
- Layout: no cases checked in the browser, desktop or phone layout.
- Helper files written by me (`.playwright-cli/`, the composing script and send script) were removed; the local game was stopped (`npm run local:stop`: "Local starts stopped: 1"); the browser was closed. No screenshots were taken or kept.

Verdict per case:
- Window at the meeting of the cook, desktop layout: unchecked. Reason: the meeting was not reached (above).
- Window at the meeting of the cook, phone layout (360 × 740, touch): unchecked. Same reason.
- The window's text: checked by the tests above (the built game's `cookWindow` text in `tests/sim/hints.test.mjs`, and `tests/view/tutorial-archetype-window.test.mjs`), not by the browser. This is a test of the text, not a walk.

What I did not check: the phone layout; the meeting in the browser; the other points of the window (their text is unchanged).

Requirements left to a later slice: the sentence „Kucharz jeszcze nie gotuje. …” on the card of adding a character and on „Postać” (slice 25b).

## Other places that state what changed

Searched the git-tracked files (excluding `.the-way`) for the old sentence („będzie gotował”, „Potrawy dojdą”) with `rg -U`:
- `src/browser/sim/data/hints.ts`: changed (the first point of `cookWindow`).
- `src/browser/sim/data/archetypes.ts:75`: not changed. The note „Kucharz jeszcze nie gotuje. Potrawy dojdą w jednej z następnych zmian gry.” sits on the card of the cook. It is outside my Change and belongs to slice 25b.
- `tests/view/archetype-note.test.mjs:14`: not changed. Same sentence, tests slice 25b's card; outside my Change.

## Unread material

- `.runs/task-cycles/potrawy-kucharza/task.md`: read lines 50–64 only (the dispatch named 57–57; I read the surrounding item list and the acceptance criteria).
- `.claude/skills/loop2-play/SKILL.md`: read the ranges the handoff gave (31–115, 116–256, 391–465, 756–772).
- `guidelines/styleguide-browser-view.md`: not read. The change is in simulation data (`src/browser/sim/data/hints.ts`), not in the part `browser-view`.
- `.the-way/task-cycle/change/fix.md`: not read (not my variant).

## Reaches beyond the dispatch

- `~/.../.ai/rules/git.md` and `scripts.md` (user rules, read before the commits and the composing script; the hook required it).
- `src/browser/sim/understanding.ts`, `src/browser/sim/game.ts`, `src/browser/view/tutorial-moments.ts`, `src/browser/sim/data/maps.ts` and `revealing-events.ts`: read to find how the cook's window is reached in the game (for the walk).

## Searches not found or unclear

- How to reach the cook's meeting quickly in the browser: the composed state did not get there. I did not find a shorter path than exploring to the entrance tile of `forestDeep`.

## Choices made

- Two commits (test first, then product), matching the branch's pattern (`96c5c888a`, `80da83cdf`). The test commit is red on its own, as the test-first rule expects.
- The first point was written as `{ text: "Tylko on", role: "strong" }, { text: " gotuje." }`, as the handoff asked ("Tylko on" bold, nothing of a later change).

## Problems observed

- None in the product. The cold hint „Postać marznie” stops the composed run every few game minutes, which slowed the walk; that is a property of the game's cold rule, not a defect of this slice.

## Working copies

None left: `.playwright-cli/` and its files were removed. `dist/` and `node_modules/` were already there from the build and were not made as copies.
