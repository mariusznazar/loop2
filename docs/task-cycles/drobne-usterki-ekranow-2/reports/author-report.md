# Author report — drobne-usterki-ekranow-2

## Status

done with concerns

Concerns:
1. Two browser sessions of the first "before" attempt ran with 5.57 GB and 5.79 GB free, under the 6 GB floor of the computer limits (the command printed the figure and went on). Every later session waited for at least 6 GB. Nothing failed and their screenshots were discarded.
2. One test failed once under load and passed alone: `tests/http.test.mjs`, "one client address creates five accounts per rolling hour, and refused registrations take no slot". The change touches nothing it covers.

## Commits and files

Base b6d9a9f5d7ff489e693b4cc6857061964208f2c1.

- b6a3eac8d053dbe88ab1a16c60a4416acb0bf980 `fix: :bug: name what the character does from the minute an attack resolves`
- fdfdae84bea4db5a7309dc1aedd000605c286687 `fix: :bug: keep the close button of the credits window clear of its list`

| File | + | - |
|---|---|---|
| foundations/decisions.md | 18 | 19 |
| guidelines/styleguide-browser-view.md | 2 | 0 |
| src/browser/credits.css | 19 | 2 |
| src/browser/sim/now-next.ts | 4 | 7 |
| src/browser/sim/run-readouts.ts | 3 | 11 |
| src/browser/view/credits-section.tsx | 2 | 1 |
| tests/browser/credits-window.test.mjs (new) | 90 | 0 |
| tests/sim/encounters.test.mjs | 33 | 6 |
| tests/sim/rule-signs.test.mjs | 46 | 20 |
| tests/view/now-frame.test.mjs | 1 | 1 |
| tests/view/now-lines.test.mjs | 9 | 9 |
| tests/view/world-area.test.mjs | 4 | 4 |

## The change

- `nowLine` names the fight only while `activeCombat` stands; the fallback to the resolved encounter in its resolution minute is gone.
- `nextLine` loses its special branch for the resolution minute. The pick has already put the new action or wait in `current` by then, so both rows and both plaques follow from the general rule.
- The window "Autorzy grafiki": the content of the block no longer scrolls, the list does; the space under the heading is `--space-l`, which brings the list below "✕" in both layouts.

## Rows of Settlements to record

- row 1, D-147. EN: „Teraz” speaks of the fight only up to the minute before the resolution; from the resolution minute it says what the character does, death and map completion coming first. PL: „Teraz” mówi o walce tylko do minuty przed rozstrzygnięciem; od minuty rozstrzygnięcia mówi, co postać robi, a śmierć i rozwiązanie mapy mają pierwszeństwo.
- row 2, D-334. EN: the resolution minute is not among the minutes in which „Teraz” reads „Walczy z …”. PL: minuta rozstrzygnięcia nie należy do minut, w których „Teraz” mówi „Walczy z …”.
- row 3, D-335. EN: „Potem” has no exception in the resolution minute: it names the rule picked after the action in „Teraz”. PL: „Potem” w minucie rozstrzygnięcia nie ma wyjątku: nazywa regułę wybieraną po czynności z „Teraz”.
- row 4, guidelines (no entry): a paragraph added to the styleguide rule "A block over the screen closes where the click lands".

Beside the sentences: *Verification* of D-147, D-334, D-335 follows them; *Rationale* of D-147 and D-334 takes the reason (discovery pause contradicted the picture; in D-147 also the accepted cost, one game minute, 1 s at 1x); *Rejected* of all three takes the two ways of Q1 not chosen; D-335 loses its old rejected way "the rule after the action that starts in the minute an attack resolves", which is now what happens. No pairs of examples added.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm.cmd ci` (queue) | 0 | installed |
| `npm run build && node --test --test-concurrency=2 tests/sim/rule-signs.test.mjs tests/sim/encounters.test.mjs`, before the source change | 1 | test-first: 5 of 85 failed, each on the assertion that expected the action or wait and got the fight |
| `npm test -- tests/browser/credits-window.test.mjs`, before the change | 1 | first run: computer red on "CC BY 3.0" under "✕"; phone failed for a fault of the test (the page scroll closed the sheet), fixed |
| same, second run before the change | 1 | computer: text under "✕"; phone: the heading scrolled away |
| same, after the change | 0 | 2 of 2 |
| `npm run build && node --test --test-concurrency=2 tests/sim/*.test.mjs tests/view/{now-lines,world-area,over-screen,headquarters-screen}.test.mjs` | 0 | 2575 of 2575 |
| `node --test --test-concurrency=2 tests/view/*.test.mjs tests/*.test.mjs` | 1 | 4006 of 4007; the failure of concern 2 |
| `node --test tests/http.test.mjs` | 0 | 101 of 101 |
| `python -B .the-way/gate/run_tests.py tests/quality` | 0 | 113 tests OK |
| `python -B scripts/test.py tests/invariants/test_simulation_isolation.py` | 0 | 6 OK |
| `python -B .the-way/elements/common/foundation_check.py` (after the commits) | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 errors, 0 warnings |
| `npx prettier --check src tests`; `npx eslint` on the changed simulation and test files | 0 | clean |

Not run: the full gate `npm test` (forbidden by the handoff; CI on the request is the final gate), the other files of `tests/invariants`, `tests/balance`, the other browser tests (`screen-layout`, `screen-acts`, `lost-answer`), mutation testing. No command took over 15 minutes.

## Own-work check

Requirement most likely unmet: "Teraz" and "Potem" at the discovery pause of the resolution minute, since discovery and pick happen in one minute. Covered by the test "at the discovery pause of the minute an attack resolves ..." in `tests/sim/encounters.test.mjs` and by the walk below. Second: "✕" lying on text at some scroll position, covered by the browser test in both layouts.

## Walk through the running product

The change alters behaviour a user sees. Windows 11, Chromium of Playwright CLI 0.1.22, headless, `npm run local` over https://127.0.0.1; computer 1280x720, phone 360x740 with touch. States composed with the simulation and sent by the save request: a wolf fight on „Las — głębiej” one minute before its resolution, in three variants.

| Case | By what | Verdict (computer and phone) |
|---|---|---|
| Before resolution: „Teraz” „Walczy z wilkiem”, „Potem” the combat rule | screen read at minute 191 | pass |
| No discovery: at 192 „Teraz” „Wędruj, reguła 1.2 · zostało 5 z 5 min”, „Potem” 1.2, then 4 and 3 of 5 | rows read every 100 ms after „Wznów” | pass |
| Discovery pause after the first beaten wolf (acceptance): „Teraz” does not speak of the fight | screen at „Minuta 192 (pauza)” | pass |
| Waiting in the resolution minute: „Czeka — żadna reguła nie pasuje”, „Potem” none, no plaque | screen | pass |
| Plaques „teraz” and „potem” at the rules the rows name (1.2) | DOM of the program | pass |
| Window „Autorzy grafiki”: heading and „✕” stay, list scrolls, at start, the place of the old screenshot, end | element boxes and screenshots | pass (heading and „✕” boxes equal at each position; list top below „✕” bottom; no sideways scroll) |
| Keyboard: a link of the list by Tab, arrows scroll the list | keys | pass (scrollTop 200 after five arrows) |
| Window closes by „✕”, Escape, click or tap outside | screen | pass |
| Side observation | console lines `uncaught`, `saved-game-load`, `scene-not-drawn` | none appeared |

Nothing fell wrong in the walk. Not checked: death in the resolution minute and completion (held by sim tests, not walked); the credits section of the login card (its rules are untouched); the console and chronicle were not saved to `.runs/checks/` (no failure line appeared).

Also probed on the phone layout with the state holding all knowledge: 29 tile openings (chest and the tabs of Wiedza) — no other block over the screen scrolls its content, so the new styleguide sentence is not broken there. Not probed: the item window of the computer layout, the explanation of the resurrection plaque.

Errors outside the task's scope: none found.

## Screenshots

Public repository, branch `loop2/drobne-usterki-ekranow-2`, commit 0a09bbe745d60cd42e794e527c7deea27cca6e79. "Before" from the base code. Looked at: no account address or secret shows.

![Teraz before, computer](https://github.com/mariusznazar/screenshots/blob/0a09bbe745d60cd42e794e527c7deea27cca6e79/loop2/drobne-usterki-ekranow-2/before-teraz-computer.png?raw=true)
![Teraz after, computer](https://github.com/mariusznazar/screenshots/blob/0a09bbe745d60cd42e794e527c7deea27cca6e79/loop2/drobne-usterki-ekranow-2/after-teraz-computer.png?raw=true)
![Teraz before, phone](https://github.com/mariusznazar/screenshots/blob/0a09bbe745d60cd42e794e527c7deea27cca6e79/loop2/drobne-usterki-ekranow-2/before-teraz-phone.png?raw=true)
![Teraz after, phone](https://github.com/mariusznazar/screenshots/blob/0a09bbe745d60cd42e794e527c7deea27cca6e79/loop2/drobne-usterki-ekranow-2/after-teraz-phone.png?raw=true)
![Autorzy grafiki scrolled before, computer](https://github.com/mariusznazar/screenshots/blob/0a09bbe745d60cd42e794e527c7deea27cca6e79/loop2/drobne-usterki-ekranow-2/before-autorzy-computer.png?raw=true)
![Autorzy grafiki scrolled after, computer](https://github.com/mariusznazar/screenshots/blob/0a09bbe745d60cd42e794e527c7deea27cca6e79/loop2/drobne-usterki-ekranow-2/after-autorzy-computer.png?raw=true)
![Autorzy grafiki scrolled before, phone](https://github.com/mariusznazar/screenshots/blob/0a09bbe745d60cd42e794e527c7deea27cca6e79/loop2/drobne-usterki-ekranow-2/before-autorzy-phone.png?raw=true)
![Autorzy grafiki scrolled after, phone](https://github.com/mariusznazar/screenshots/blob/0a09bbe745d60cd42e794e527c7deea27cca6e79/loop2/drobne-usterki-ekranow-2/after-autorzy-phone.png?raw=true)

## Choices

- The list scrolls inside the block, over a sticky heading in the scrolling content. A sticky heading needs its own background and padding arithmetic in two forms of the block. Cost of the way taken: two rules in `credits.css` that override the shared block for this window.
- Room under the heading by `--space-l`, over a computed minimum height of the heading. It is simpler; if the size of "✕" or of the heading changes, the browser test is what reports an overlap.
- The browser test carries a line `decision:` for D-27 (the list scrolls in the window), D-27 itself unchanged.

## Reach beyond the dispatch

- `tests/view/now-frame.test.mjs`: one quoted line of D-334.
- A comment in `src/browser/view/credits-section.tsx`.
- Entry-writing steps of the decision skill not read whole: `elements/common/rules.md`, the examples of the element, and the part of `way_of_working.md` after "Reading the foundation"; the entries were edited by the template and the skill, and the foundation check passes.

## Working copies

All under `.runs/author/` of the task worktree (scripts, composed states, logs, screenshots, the clone of the screenshots repository) and `.playwright-cli/` of the worktree: both removed. The local game is stopped. `node_modules/` and `dist/` stay in the task worktree; `.runs/local-start/` holds the database of the last start, which the next start removes.

**Other places that state what changed:** changed: D-147, D-334, D-335 in `foundations/decisions.md`; comments in `run-readouts.ts`, `now-next.ts`, `credits-section.tsx`, `credits.css`; quoted lines in the tests. Read and still true, unchanged: D-309 and invariant rule-state-from-pick ("in the minutes of an attack"), D-27 (the list scrolls in the window), the sheet paragraph of the styleguide rule.

**Unread material:** none of what the handoff names; of the decision skill's own reading, as under "Reach beyond the dispatch".

**Searches not found or unclear:** none.
