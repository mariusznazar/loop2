# Author report — usuwanie-rzeczy-ze-skrzynki

## Status

`done`

## Commit

`5bbcecf1` — `feat: :sparkles: let the player throw things out of the chest of Siedziba` (branch `task/usuwanie-rzeczy-ze-skrzynki`, on base `3ee3e2ce`, not pushed).

## Files changed (added / removed)

| File | + | - |
|---|---|---|
| foundations/decisions.md | 60 | 15 |
| guidelines/styleguide-browser-view.md | 2 | 1 |
| src/browser/accounts-screen.css | 1 | 16 |
| src/browser/confirm-row.css (new) | 20 | 0 |
| src/browser/headquarters.css | 33 | 0 |
| src/browser/index.html | 1 | 0 |
| src/browser/sim/chest-discard.ts (new) | 66 | 0 |
| src/browser/sim/gear.ts | 7 | 17 |
| src/browser/sim/pieces.ts | 15 | 0 |
| src/browser/sim/trip.ts | 16 | 0 |
| src/browser/view/accounts-screen.tsx | 4 | 2 |
| src/browser/view/chest-discard.tsx (new) | 120 | 0 |
| src/browser/view/chest-grid.tsx | 93 | 10 |
| src/browser/view/controls/react-number-field.tsx | 6 | 1 |
| src/browser/view/headquarters-entry.ts | 8 | 0 |
| src/browser/view/headquarters.tsx | 8 | 0 |
| tests/sim/chest-discard.test.mjs (new) | 104 | 0 |
| tests/view/chest-discard.test.mjs (new) | 248 | 0 |
| tests/view/headquarters-screen.test.mjs | 3 | 2 |
| tests/view/knowledge-kind-tab.test.mjs | 7 | 0 |
| tests/view/shared-controls.test.mjs | 20 | 0 |

## Checks

| Command | Exit | Note |
|---|---|---|
| `git -C .the-way rev-parse HEAD` against `git ls-files --stage -- .the-way` | 0 | both bc3ad67ededbeea53e6687c27bc387b96603abf7 |
| `npm run build` | 0 | a first run failed on a type error in chest-grid.tsx (`Piece \| null` passed as `PieceChoice`), fixed |
| `npx prettier --check` and `npx eslint` on the changed source and test files | 0 | |
| `node --test tests/sim/chest-discard.test.mjs tests/view/chest-discard.test.mjs` | 1, then 0 | first run: the fixtures called `createCharacter` with an archetype that does not exist |
| `node --test --test-concurrency=1 tests/view/*.test.mjs tests/*.test.mjs tests/sim/{chest,gear,trip,loop,saved}*.test.mjs` (queue) | 1 | 5048 pass, 2 fail: two cases of headquarters-screen.test.mjs expected the chest details to hold the button „✕” alone; the task changes that |
| `node --test --test-concurrency=1` on headquarters-screen, both chest-discard files and knowledge-kind-tab, after that update (queue) | 0 | 98 pass |
| `npm test -- tests/quality/<f>.py` for function_and_file_size, guideline_tables, styleguide_length (queue, repeated after the last edit) | 0 | |
| the same for quality_invariants, source_tool_scope (queue) | 0 | |
| `npm test -- tests/invariants/test_<f>.py` for browser_view_focus_outline, browser_view_framework, browser_view_token_values, design_token_contrast, design_token_sources, cross_part_imports, simulation_isolation, simulation_type_check, application_build_output, application_build_kitchen_sink, node_script_rules (queue) | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` (with the files staged) | 0 | 0 errors |

Not run: `npm test` (the full gate, left to CI by the handoff); the other invariant tests, the other quality tests, the other sim and balance tests and `tests/browser/` (untouched areas); `check_instructions.py` (no instruction file changed). No `progression` measurement is needed.

Tests were written after the code, none test-first, and no invariant test was added or changed; I did not run mutations to see the new tests fail. Each new case states in its comment or name the break it catches.

## Own-work check

Requirement most likely to be unmet: the game throws out exactly as many as the button showed at the click, also right after typing without leaving the field. Check: in the running game, typed „15” key by key and pressed „Wyrzuć 15” with no other step; the chest went from 40 to 25 sticks. The same holds in the view test. The loop case (stock shrinks between drawing and click) is checked by a view test with a stand-in store.

## Walk

The change alters behaviour a user sees. Checked in Chromium through Playwright CLI on Windows 11, against `npm run local` (ports picked per start, `https://127.0.0.1:<port>`), at 1280×720 with a mouse and 360×740 with touch (`.playwright/cli.phone.config.json`). State composed by the simulation: 40 sticks, 3 stones, two identical clubs and a third different one. Console: 0 errors.

| Case | By what | Verdict |
|---|---|---|
| sticks details: field 1, „Wszystkie”, „Wyrzuć 1” | screen, both layouts | pass |
| typing 15 changes the button, click throws 15, details stay with 25 and field 1 | screen | pass |
| empty field: „Wyrzuć” inactive; 99 over a stock of 25: „Wyrzuć 25” | screen | pass |
| „Wszystkie” only writes 25; „Wyrzuć 25” closes the details, focus on the tab, counter drops | screen | pass |
| club: „Wyrzuć” asks with the sentence, „Wróć” restores, focus follows, „Tak, wyrzuć” throws one of two identical and closes, focus on a tile | screen | pass |
| the thrown things stay gone after a reload | screen, reload | pass |
| throwing out during a manual map run | screen, phone | pass |
| phone: touch targets of the controls, no sideways scroll, no text over a frame | `phone-measure.js` on the open sheet, measured rectangles | pass (each control 48 px high; the measure lists only what lies under the sheet's layer) |
| layout while typing | screen | failed first: „Wyrzuć {n}” jumped between rows with its width; fixed by two fixed rows (`.chest-discard-counted`), seen again |
| side observation: focus ring of the field | screenshot | failed first: cut at the edge of the scrolling content; fixed in headquarters.css, scoped to the chest details, seen again |

No automated test holds the two layout fixes (a browser scenario would be the level; none added).

What I did not check: an earning loop in the running game (only the stand-in store of the view test); a real phone, above all whether its on-screen keyboard scrolls the page and so closes the sheet (the sheet closes on a scroll of the page) — headless Chromium shows no keyboard; keyboard-only operation in the browser.

Noticed, not changed: in the computer layout the window beside a tile has no height limit, so at 1280×720 the details of sticks run below the screen and the player scrolls the page to reach the controls. The window behaved so before this change (the content alone is taller than the room under the tile); the controls at its bottom make it matter more.

Screenshots (public repository of screenshots, only made-up data):

- ![computer, sticks, field 15](https://github.com/mariusznazar/screenshots/blob/32216513f0b3d85d148c8534d981ba562fcbfef4/loop2/usuwanie-rzeczy-ze-skrzynki/computer-discard-counted.png?raw=true)
- ![phone, sticks, field 15](https://github.com/mariusznazar/screenshots/blob/32216513f0b3d85d148c8534d981ba562fcbfef4/loop2/usuwanie-rzeczy-ze-skrzynki/phone-discard-counted.png?raw=true)
- ![computer, question at a club](https://github.com/mariusznazar/screenshots/blob/32216513f0b3d85d148c8534d981ba562fcbfef4/loop2/usuwanie-rzeczy-ze-skrzynki/computer-discard-piece.png?raw=true)
- ![phone, question at a club](https://github.com/mariusznazar/screenshots/blob/32216513f0b3d85d148c8534d981ba562fcbfef4/loop2/usuwanie-rzeczy-ze-skrzynki/phone-discard-piece.png?raw=true)

## Foundation entries

| Entry | Mark | Meaning (English / Polish) |
|---|---|---|
| D-983 (new) | row 1 | Counted items are thrown out in their details, a chosen number, at once with no question. / Rzeczy liczone wyrzuca się w szczegółach, wybraną liczbę, od razu i bez pytania. |
| D-984 (new) | row 2 | A piece with its own numbers goes only after a confirmation, and it is the piece shown. / Sztuka z własnymi liczbami znika dopiero po potwierdzeniu i jest to sztuka pokazana. |
| D-507, new paragraph | row 3 | „Wyrzuć” and „Tak, wyrzuć” of the chest details are destructive buttons. / „Wyrzuć” i „Tak, wyrzuć” w szczegółach skrzynki to przyciski niszczące. |
| D-507, sentence added to the rationale | the cycle's | Throwing out loses a thing for good, so its buttons are destructive. / Wyrzucenie traci rzecz na zawsze, więc jego przyciski są niszczące. |
| D-985 (new) | row 4 | Throwing out is possible at any time, with no word that a loop then takes less. / Wyrzucać można zawsze, bez ostrzeżenia, że pętla weźmie mniej. |
| D-503, new paragraph | projected | The chest details hold the discard controls; the card of Wiedza does not. / Szczegóły w skrzynce mają kontrolki wyrzucania, karta Wiedzy ich nie ma. |
| styleguide, The screen Siedziba | row 5 | After a single piece is thrown out the details close even where an equal one lies, and the focus returns to the tile or the tab. / Po wyrzuceniu sztuki szczegóły się zamykają mimo drugiej takiej samej, a fokus wraca na kafel albo zakładkę. |

The *Verification* of D-503 and D-507 lost its older `tests:` description, as a change that touches binding sentences removes it: D-503 keeps the unchecked shape of a tile; D-507 names „Porzuć zmiany” as the button no test checks to be destructive (my reading of the tests: „Zacznij od nowa” is held by start-anew-window.test.mjs). D-984 and D-985 name their unchecked parts. The rejected ways of D-983 and D-984 come from the task's source; D-985 has „unknown”. The source's choices are not the user's approval.

## Reaches beyond the dispatch

- `sim/gear.ts`: the finding of an equal piece and the taking of one counted piece out of the chest moved to `placeOfEqualPiece` (pieces.ts) and `withoutCounted` (trip.ts), so that the discard does not repeat them; `chest-grid.tsx` uses the former too.
- The row of a confirmation moved from accounts-screen.css into the shared `confirm-row.css`, used by the list of accounts and by the chest; the list of accounts keeps its old class names beside the new ones.
- The shared number field got an optional `onType`.
- headquarters.css: `.over-screen-content:has(> .chest-discard)` insets the scrolling box of the chest details for the focus ring.
- A push to `github.com/mariusznazar/screenshots`, branch `loop2/usuwanie-rzeczy-ze-skrzynki` (the route of the screenshots, D-418).
- Outside the task: the hook of rules on demand made me read the author's `scripts.md` and `git.md`.

## Choices

| Choice | Rejected | Cost if wrong |
|---|---|---|
| discard goes through `store.act`, so time passes first; the simulation caps at what is held | an act without catch-up | a loop's take between drawing and click would be ignored |
| `onType` on the shared field, the field remounted when „Wszystkie” or a discard sets the text | an input of the screen's own, against D-44 | one optional prop to keep |
| state of the controls in the chest grid, so the block is placed anew when they change | state in the controls | the window would keep a stale place |
| the focus goes to „Wróć” when the question opens and back to „Wyrzuć” when withdrawn | focus left where it was | a keyboard user loses the focus |
| the field and „Wszystkie” in one row, „Wyrzuć {n}” under them | three in one row where they fit | the button jumps while typing |
| the disabled button reads „Wyrzuć” with no number | a stale or zero number | the task names no text for this state |
| the field's accessible name „Ile sztuk wyrzucić”, not visible | a visible label | the player sees a bare field with 1 |
| throwing out raises no count of D-463 (judgings), as it is not an act of the screen Postać | raising it for each character | a remembered judging of „Puść w pętlę” can stay on screen though the chest shrank, as after any other change of the chest |

## Other places that state what changed

Searched the tracked files outside `.the-way` for „wyrzuć”, discarding from the chest, what takes things out of the chest, and the accounts confirmation classes, and `foundations/invariants.md` for „chest”. Changed: D-503, D-507, the styleguide section of Siedziba (and its Decision list), headers of chest-grid.tsx, react-number-field.tsx and accounts-screen.css. Only named: D-484 and `sim/data/actions.ts` (the map action „Wyrzuć”, a different thing); D-189 and the invariants of the trip transfer (speak of map runs, stay true); accounts-screen.tsx header (its class list stays true). Repeats merged: the equal-piece search (chest-grid.tsx, gear.ts), the take of counted pieces (gear.ts), the confirmation row (accounts CSS).

## Unread material

none

## Searches not found or unclear

none

## Working copies

All removed: `.runs/author/` (edit scripts, check scripts, logs, composed state), `.playwright-cli/` (browser scripts, screenshots after their push), `.runs/screenshots/` (clone). The local game was stopped with `npm run local:stop` and the browser closed. The database of the last local start under `.runs/local-start/` stays until the next start removes it, as the play skill gives.

## Problems observed

- A wait loop of mine on a result file that did not exist yet printed shell errors until it reached the 600 s limit of the tool; I stopped it. The checks themselves ran in their own background command.
