# Report — executor 2 (slices 5, 6, 7)

## Slice 5 — item details, the rule explanation, the minus sign (To do 9, 10, 13)

Status: done.

Commit: e9e24d4f (8 files, +73 / -4): `src/browser/item-details.css` (+7), `src/browser/view/body-row.ts` (+6/-1),
`src/browser/view/map-lines.ts` (+2/-1), `src/browser/view/rule-fault-words.ts` (+6/-2), tests
`body-row` (+10), `item-details` (+12), `map-lines` (+7), `rule-fault-words` (+23).

Changes: phone block in `item-details.css` (`.item-details-facts` one column); `coveringCondition` sets brackets
only where two conditions are joined by „i”; new `withMinusSign` exported from `body-row.ts`, used there for
„Otoczenie” and in `terrainRows`.

Checks:
- Failing run first (built base): `node --test --test-concurrency=2 tests/view/item-details.test.mjs tests/view/rule-fault-words.test.mjs tests/view/map-lines.test.mjs tests/view/body-row.test.mjs` → exit 1, 74 pass, 4 fail (the four new cases, each on its assertion).
- `npm run build` 0; the 7 test files of the plan: 105 pass, 0 fail, exit 0; `rule-fault-words` again after the quotation fix 19/0.
- `npm run typecheck` 0; `npx eslint src/browser/view tests/view` 0; `npx prettier --check src/browser tests/view` 0.
- `python -B .the-way/elements/common/foundation_check.py` exit 1: first run 4 errors, one mine (a quotation of D-288 in the new test that did not begin a sentence), fixed before the commit; the 3 left are the D-481 quotations that slice 7 updates.

Walk (Chromium, headless, local start; phone 360×740 with touch, computer 1280×720; state composed with
`.claude/skills/loop2-play/compose-state.mjs`-style script, sent by the save request):

| Case | By what | Verdict |
|---|---|---|
| 9: facts of „Patyk” in the chest, phone: value under name, full width | Siedziba › Skrzynka › „patyk: 3” | reproduced before (columns 232 + 80 px, list 340 px tall); after one column 328 px, 138 px tall |
| 9: computer layout unchanged | same at 1280×720 | pass: 170 + 80 px, 266×340 px before and after |
| 10: covered rule whose only covering condition is „A lub B” has no brackets | run on Las, „!” of rule 1.2 | before with brackets, after without |
| 10: brackets beside an „i” condition | not walked | unit test only (existing case in `rule-fault-words.test.mjs`) |
| 13: table „Teren” of Pustkowie | map page | „— otoczenie -5 °C” before, „−5 °C” after |
| 13: „Otoczenie … °C” | run on Pustkowie, temperature cell | „-5” before, „−5” after |
| side observation | phone measure | nothing scrolls sideways, no text over its frame; the controls the measure lists are those under the open item sheet |

Screenshots in `.runs/task-cycles/zbiorcze-poprawki/reports/screenshots/` (links at the end of this report):
`s5-9-chest-{360,1280}-{before,after}.png`, `s5-10-explanation-360-{before,after}.png`,
`s5-13-terrain-360-{before,after}.png`, `s5-13-otoczenie-360-{before,after}.png`.

Choices and concerns:
- No space was added between the pairs of the stacked facts (rejected: a margin under each value); the name stands in `text-label`, which tells pairs apart. Cost if wrong: one rule.
- The task is the only source of the minus sign; no foundation decision states it, so the two new tests carry the `decision:` line of the sentence about the place (D-327, D-450), not about the sign.
- `away-report.ts` has its own private `MINUS` constant for signed changes; left as it is (a constant, outside my files).

## Slice 6 — tutorial under the tab bar, the end window on a phone (To do 11, 12)

Status: done with concerns (D-536, below).

Commits: 4ab3d96f (item 11), 41630793 (item 12). Files against e9e24d4f: `react-tutorial-step.tsx` (+42/-8),
`end-window.tsx` (+40/-1), `run-screen.css` (+7/-8), tests `tutorial-step` (+37), `tutorial-step-place` (+43),
`end-window` (+45).

Item 11: `StandingInput` has a new `cover`, the height a bar of tabs stuck at the top of the window takes over the
element (`barCover`: phone layout, a sticky `.tab-bar` before the element in a box holding both). The standing
scroll and its fallback count it, and a step of a later moment scrolls an element that lies under it and fits below it.
Item 12: `end-window.tsx` writes the window's distance from the page top into `--end-window-top` (measured at
opening, at a change of the header or the row of sentences, at a resize); the phone rule is
`calc(100svh - var(--end-window-top, 204px) - var(--space-l))`.

Checks:
- Failing runs first (built base): `node --test --test-concurrency=2 tests/view/tutorial-step.test.mjs tests/view/tutorial-step-place.test.mjs` exit 1, 39 pass, 3 fail (got 0 / 300 / no scroll); `node --test --test-concurrency=2 tests/view/end-window.test.mjs` exit 1, 17 pass, 1 fail (property empty).
- `npm run build` 0; the 8 test files of the plan: 160 pass, 0 fail; after the last test edit `tutorial-step`, `tutorial-step-place`, `end-window`: 60/0.
- `npm run typecheck` 0; `npx eslint src/browser/view tests/view` 0; `npx prettier --check src/browser tests/view` 0.
- `npm test -- tests/invariants/test_browser_view_token_values.py` OK (4 tests).
- `foundation_check.py` exit 1: first run 6 errors, 3 mine (quotations of D-536 in the new tests not starting a sentence), fixed; 3 left, D-481, slice 7.

Walk (Chromium headless, local start, 360×640 with touch and 1280×720; composed states sent by the save request):

| Case | By what | Verdict |
|---|---|---|
| 11: reproduce | map run on Skraj lasu, hint „Pomarańczowy pasek”, player scrolled past the amber row, or the row half under the bar | reproduced: row at 0–75 / 10–85 px under the bar 0–52 |
| 11: after | same two | row at 52–127 px, right under the bar, frame below it |
| 11: steps of the first map run unchanged | new game, all 8 steps | same rectangles as before the change, no element under a stuck bar |
| 11: computer layout | amber hint at 1280×720 | same rectangle before and after |
| 12: death with the trip warning, no „Otwarte” | wasteland | report 159 px -> 223 px; window 140–560 -> 140–624 (16 px left); buttons on screen |
| 12: same with the row „Nie udało się zapisać postępu” (PUT aborted) | same | report 159 px -> 173 px; window 190–610 -> 190–624; buttons on screen |
| 12: completion with two „Otwarte” buttons, with and without the row | Las | report 153 -> 217 px, and 153 -> 167 px; all buttons on screen |
| 12: computer layout | death at 1280×720 | window 112–681 before and after |
| side observation | phone measure on the end window | nothing to the side, no text over a frame, no control under 48 px |

Screenshots: `s6-11-amber-{under,past}-360-{before,after}.png`, `s6-11-amber-past-1280-{before,after}.png`,
`s6-12-end-{death,death-warnrow,done,done-warnrow}-360x640-{before,after}.png`, `s6-12-end-death-1280-{before,after}.png`.

Choices and concerns:
- **D-536 and item 11.** D-536 says a step of a later moment scrolls only where less than half of its element stands in the window (or no room for the frame). Meeting item 11 needs a scroll also where more than half shows but a part lies under the stuck bar; the change does so (an element taller than what the bar leaves stays where it is, per D-536). The entry D-536 and its *Verification* do not say this; a foundation change is not in my slice. The new later-step tests carry a `decision:` line of D-482.
- The frame of a step is not kept off the bar (rejected: the bar among the zones); it may lie over the bar above its element. Cost if wrong: one more zone.
- `barCover` covers any screen's tab bar holding the element on a phone, not only the map run's; walked only on the map run.
- `rule-list.tsx` `stuckBarBottom` not reused: it measures only a bar already stuck.
- The end window measures from the page instead of a layout of CSS (rejected: restructuring the page into a flex column of screen height).
- Test added outside the slice's *Change*: `tests/view/tutorial-step.test.mjs` and `tutorial-step-place.test.mjs` (the helpers and pure cases live there; the plan named `tutorial-step-reach.test.mjs`). `run-screen.tsx` and `rule-list.tsx` not changed.

## Slice 7 — chronicle entry of broken clothing (To do 14)

Status: done with concerns (coverage of other test files, below).

Commits: 0b9d4a3b (item 14), baa4d1ff (rename of the slice 6 custom property `--end-window-top` to `--end-window-offset`, so it does not read as the class `.end-window-top`; `useWindowTop` to `useWindowOffset`). Files of 0b9d4a3b: `run.ts`, `worn.ts`, `chronicle-entries.ts` (comments only), tests `chronicle-entries`, `clothing`, `shield`.

`breakingClothing` in `worn.ts` names the pieces that the minute's wear breaks, in the order of the gear slots; `minuteBeforePick` gives one `pieceBroke` event each: after the finished activity and what it did, before the next start, and before `characterDied` in the death minute. The chronicle already words `pieceBroke` with the gender of the name. A shield gives none; no state field changed.

Checks:
- Failing run first: `node --test --test-concurrency=2 tests/view/chronicle-entries.test.mjs tests/sim/clothing.test.mjs tests/sim/shield.test.mjs` exit 1, 46 pass, 3 fail on assertions (no `pieceBroke` event, no entries).
- `npm run build` 0; the 11 test files of the plan: 183 pass, 0 fail. (A first build failed on a wrong import of `ItemId`, fixed.)
- `npm run typecheck` 0; `npx eslint src/browser/view src/browser/sim tests/view tests/sim` 0; `npx prettier --check src/browser tests/view tests/sim` 0.
- `foundation_check.py`: 0 errors; `node tests/quality/eslint-size-rules.mjs`: 0 over a threshold.
- After baa4d1ff: `npm run build` 0, `end-window`, `end-window-game`, `run-screen` tests 73/0, eslint 0, prettier 0, foundation check 0 errors. The browser walk of slice 6 was not repeated after this rename.

Walk (Chromium headless, local start; composed state: Skraj lasu, three pieces with one minute left, empty program, then „Wznów”):

| Case | By what | Verdict |
|---|---|---|
| base state | 360×640 and 1280×720, build of the base `run.ts`/`worn.ts` | chronicle empty: the three pieces break with no word |
| after | 360×640 with touch, 1280×720 | three entries at minute 1: „Czapka z włókna pękła”, „Kaftan z włókna pękł”, „Nogawice z włókna pękły” (newest on top, so in slot order) |
| with a finished action and a next start; death minute | unit tests only | pass |
| side observation | phone measure on the chronicle | nothing to the side, no control under 48 px |

Not walked: a break during an away catch-up; the end window's „Ostatnie minuty” holding such an entry; a break while a map run is led by a loop.

## Own-work check

- Slice 5: most likely unmet — the facts at another width of phone; checked at 360 and 1280×720 only.
- Slice 6: most likely unmet — a warning row or menu height that changes while the window stands, without a change of the header's or sentence row's size; checked by the walk with the row present (window 190–624) and by a unit case of a resize. Not checked: a real phone with the browser bar (`svh`).
- Slice 7: most likely unmet — another test or consumer that counts events and now sees one more; checked: `grep pieceBroke` in `src/` (only `run.ts` and `chronicle-entries.ts`) and the plan's 11 files. Not run: the rest of `tests/sim` and `tests/view`, `npm test`, `progression`; the full gate before the merge covers them.

## Screenshots

Pushed to `mariusznazar/screenshots`, branch `loop2/zbiorcze-poprawki`, commit c2d4d0f5710c73e8b523be9685aab56e506291fd. Link of each (replace `<name>`):
`https://github.com/mariusznazar/screenshots/blob/c2d4d0f5710c73e8b523be9685aab56e506291fd/loop2/zbiorcze-poprawki/<name>.png?raw=true`

Names: s5-9-chest-360-before, s5-9-chest-360-after, s5-9-chest-1280-before, s5-9-chest-1280-after, s5-10-explanation-360-before, s5-10-explanation-360-after, s5-13-terrain-360-before, s5-13-terrain-360-after, s5-13-otoczenie-360-before, s5-13-otoczenie-360-after, s6-11-amber-under-360-before, s6-11-amber-under-360-after, s6-11-amber-past-360-before, s6-11-amber-past-360-after, s6-11-amber-past-1280-before, s6-11-amber-past-1280-after, s6-12-end-death-360x640-before, s6-12-end-death-360x640-after, s6-12-end-death-warnrow-360x640-before, s6-12-end-death-warnrow-360x640-after, s6-12-end-done-360x640-before, s6-12-end-done-360x640-after, s6-12-end-done-warnrow-360x640-before, s6-12-end-done-warnrow-360x640-after, s6-12-end-death-1280-before, s6-12-end-death-1280-after, s7-14-chronicle-360-before, s7-14-chronicle-360-after, s7-14-chronicle-1280-before, s7-14-chronicle-1280-after.

The accounts in them are made up and no address shows. The earlier mentions in this report of `reports/screenshots/` mean these files; the local copies are removed.

## Other places that state what changed

- D-536 (`foundations/decisions.md`, about line 16159) says when a step of a later moment scrolls; it does not name the bar of tabs (slice 6, above).
- `src/browser/sim/worn.ts` comment of the shield ("no event and no mark of the break (D-481)") stays true.
- Searched for "no event" / "no entry of the chronicle" about clothing and for `standingScroll`, „less than half”, `calc(100svh - 220` in `src`, `tests`, `foundations`, `guidelines`, `.claude`: nothing else found. `decisions.md:15629` (D-481 Verification) already states the new behaviour.

## Unread material

Read after the code of slice 7 was written, not before: the listed invariant ranges, and `guidelines/coding-browser-module.md` (its files table and rule headings with their first lines, not the whole text). `foundations/part_map.md` 3-53 and `tests/...` ranges listed for slice 7 not read in full.

## Searches not found or unclear

None.

## Reaches beyond the dispatch

The push to `mariusznazar/screenshots` (allowed by the handoff). The extra commit baa4d1ff on slice 6 files. For the base screenshots of slice 7, `run.ts` and `worn.ts` were set to their previous content in the worktree for one build and then restored with `git checkout`; no commit holds that state.

## Working copies

`.runs/executor-2/` (scripts, composed states, logs, the clone of the screenshots repository), `.playwright-cli/` (console logs and snapshots of this agent's sessions; the errors in them are the 401 before sign-in, the aborted save of the walk and refused composed states) and `reports/screenshots/` were removed after the push. The local game is stopped and the browser closed. `.runs/local-start/` belongs to the start script and was left.

## Foundation entry D-536 (changed outside the slices' *Change*)

Changed `foundations/decisions.md`, entry D-536, at the orchestrator's instruction: it closes the D-536 concern of slice 6 and the matching point of "Other places that state what changed". Kind: `the cycle's` (no row or projected entry carries it). No new number.

- Meaning in English: on a phone, what a sticky bar of tabs lies over does not count as in the window, so a step counts it as above the window and a later step brings out from under the bar an element that fits below it.
- Meaning in Polish: na telefonie to, co zakrywa przyklejony pasek zakładek, nie liczy się jako widoczne w oknie, więc krok podpowiedzi wysuwa spod paska element, który mieści się pod nim.

Edits: one clause in the sentence on a step of a later moment (the quoted beginnings are unchanged), one new paragraph, one sentence in *Rationale*, "for the bar of tabs, unknown" in *Rejected*. As the template asks of a touched entry, the `tests:` description of *Verification* is gone; each part it named has a `decision:` test, and the unchecked parts are the computer layout with a bar of tabs and the ranking of a first-visit step's scrolls under the bar, with a pair of examples. The three tests of slice 6 that cited D-482 or the first-visit sentence now cite the new paragraph.

Checks: `foundation_check.py` 0 errors; `npm run build` 0; `tutorial-step` and `tutorial-step-place` tests pass with 0 failures; `npx prettier --check tests/view` 0. Working copies (`.runs/executor-2/`, made again for this step) removed.
