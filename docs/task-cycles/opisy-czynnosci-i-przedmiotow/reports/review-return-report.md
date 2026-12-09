PASS acda13e728df92d6c6683cd642603cb11ef9689e

# Review of the return step — opisy-czynnosci-i-przedmiotow

Range: `f9ad7c48fd18b0b87f947d9720b77b74d7f94d2e..acda13e728df92d6c6683cd642603cb11ef9689e` (one commit, `acda13e7`). `git rev-parse HEAD` in the worktree is `acda13e728df92d6c6683cd642603cb11ef9689e`, the head given. `.the-way` stands at `1c4e3df4f2b9d2e30ab8a93d5345ad27b0ef5178`, the commit the gitlink records. The commit changes `foundations/decisions.md` (D-416 *Verification*, D-486 *Verification*) and `guidelines/styleguide-browser-view.md` (one re-wrap in "The screen Wiedza", one sentence in "The window of a rule and of a rule group"). No code, no test, no screenshot file.

Blocking: 0. Minor: 3. Out of scope: 0.

## Critical

none

## Important

none

## Minor

### M1 — D-486's pair no longer names what a tap on „Opisy” does in the phone layout

Place: `foundations/decisions.md:11050-11051` (D-486, *Verification*, the pair).

What changed: the old *complies* held "a tap on „Opisy” taking the descriptions out of the cells of the open pick and a second tap bringing them back" at 360 px with touch; the old *violates* held "a tap on „Opisy” that picks a cell or moves the window to another field". The new pair keeps "„Opisy” standing in the heading of the window with the touch target of the phone layout" and drops what the tap does.

Why it matters, and why it is only Minor: the return-step rule (`.the-way/task-cycle/skill/return_step.md`) asks to drop from the pair the parts a test holds. The effect of the switch — off, on again, no rule changed, no window closed, the same field open — is held by `tests/view/rule-panel-descriptions.test.mjs:217-258` through a click, and the phone layout of the window is CSS only (no `matchMedia` or layout branch in `src/browser/view/rule-panel.tsx` or `rule-window.tsx`), so the click path is the tap path. What no test holds is the physical reach of a tap at 360 px: the test file says so itself (`tests/view/rule-panel-descriptions.test.mjs:4-5`: "the touch of the phone layout are the browser check's (D-88)"), and D-486 still says the pair is "for the phone layout and the touch". The new *complies* covers that reach only by implication ("with the touch target of the phone layout"); a phone heading where the touch target of „✕” overlaps „Opisy”, so that a tap closes the window, would be caught only by a reader who reads "standing with the touch target" as "a tap reaches it". The part stays covered by the pair, more loosely, so WAY-419 does not apply. Suggested wording for *complies*: "…„Opisy” standing in the heading of the window with the touch target of the phone layout, a tap on it turning the descriptions off and a second tap on again, and each description…".

Evidence: the diff of `acda13e7` at D-486; `tests/view/rule-panel-descriptions.test.mjs:1-5, 217-258`; grep of `matchMedia|phone|narrow|touch` in `src/browser/view/{rule-panel,rule-window,program-panel*,descriptions-setting}*` (only comments on the bottom bar, which the stylesheet shows).

### M2 — D-416's *Verification* names the no-break space, which its binding sentences do not hold

Place: `foundations/decisions.md:4911-4912` ("each number joined to its unit or noun by a no-break space").

What is wrong: the author's report says "D-416's binding sentences already cover both" (the campfire's making minutes and the no-break space). The first holds — "each number the game's data hold for the thing that the player feels" covers the making minutes. The second does not: no sentence of D-416 (`foundations/decisions.md:4890-4898`) speaks of how a number is joined to its unit; that rule is the styleguide's (`guidelines/styleguide-browser-view.md:1230-1231`, „złączone twardą spacją”). The test does hold it (`tests/view/knowledge-facts.test.mjs:34-35, 118-188`), so the clause is true of the test, and the code agrees; but a reader of D-416 now finds in its *Verification* a requirement its sentences do not set.

Why Minor: the entry agrees with the code and with the test; no reader would build the wrong thing from it. Either the clause names the styleguide rule as the source of that part, or the part leaves the clause.

### M3 — The styleguide re-wrap leaves one line over the wrap width and one ragged

Place: `guidelines/styleguide-browser-view.md:1554` (127 characters) and `:1234` (71 characters).

What is wrong: the commit fixed the earlier overrun at the Wiedza rule (now 1232-1233, 101 and 105 characters) but left the next line short (1234: „„Leży tu” na karcie mapy; przedmiot, którego dane nie trzymają”, 71 characters), and the edited sentence of the window's rule now runs to 127 characters at 1554 („i wyłączenie wierszy pod nim — stoi w `src/browser/view/rule-window.tsx`, a jego wygląd w `src/browser/program-panel.css`.”), where the prose around it wraps at about 100–114. The same kind of finding the return step was asked to clear.

Why Minor: polish of the source text only; the rendered text and its meaning are unchanged.

Evidence: `awk '{print length($0)}'` on lines 1228-1236 and 1552-1554 (114, 101, 101, 100, 101, 105, 71, 108, 69; 93, 103, 127).

## What was checked and held

- D-486 *Verification*, the new `tests:` part "in the game, the window of a rule opened on Programy holding the switch pressed and a description in a cell with nothing stored, and the switch off with no description where the browser stored it off": held by `tests/view/descriptions-game.test.mjs:89-104` and `:108-120` (game view built over the window's `localStorage`, window opened by „+ reguła”, `aria-pressed` "true" and at least one `.pick-cell-description`; with `loop2-descriptions-1` = "off", `aria-pressed` "false" and none).
- D-486's earlier `tests:` part, unchanged, held by `tests/view/rule-panel-descriptions.test.mjs` (switch before „✕” in both windows and pressed with nothing stored, 98-121; descriptions in the cells of condition, action, item target and resource target of action and condition, none at a place of the gear, 126-213; turning off in both windows, the same field, `calls` empty, storage read off and on again, 217-258).
- The parts dropped from D-486's pair other than the tap (M1): "a description that stands only after a pick" stays covered by the new *complies* ("at rest, before any pick"); "a tap that picks a cell or moves the window to another field" is held for the click path by the test above (no commit, same field). The kept parts — touch target at 360 px, description at rest and breaking in its cell, the switch not drawn in the computer layout alone — are parts no test holds (layout and touch, which jsdom does not show).
- D-416 *Verification*, the new part "the minutes of a making, the campfire's included": held by `tests/view/knowledge-facts.test.mjs:152-157` („… · wytwarzanie 20 min” for the campfire), and the code says the same (`src/browser/view/knowledge-facts.ts:157`). D-416's other `tests:` parts are unchanged; `tests/view/knowledge-screen.test.mjs:134-178` holds the description, origin and values under each thing with no click.
- The styleguide sentence „nagłówek z przełącznikiem „Opisy” i „✕”” agrees with the code: `RuleWindowTop` in `src/browser/view/rule-window.tsx:110-136` draws `.rule-panel-top` with `.rule-panel-top-controls` holding „Opisy” then „✕”, and `rule-panel.tsx:78, 832` uses it.
- The re-wrap of the Wiedza rule changes no word (diff compared word for word).
- Trust boundary: the invariant `descriptions-setting-reading` (`foundations/invariants.md:1488-1496`) is untouched, and D-486 still names it under *Verification*; nothing the commit writes says the setting reads off for any value but the one written for off, or lets a storage error throw. Not weakened.
- Stale statements: `git grep` for the tap wording of the old pair, for the campfire's making minutes left out, and for "making" in `knowledge-facts.ts`/`knowledge-lines.ts` found only current statements (`knowledge-facts.ts:143, 157`).

## Declined to judge

none

## Checks

- `python -B .the-way/elements/common/foundation_check.py` (worktree root) — exit 0, "0 errors".
- `python -B .the-way/instruction-files/check_instructions.py` (worktree root) — exit 0, "0 error, 0 warn, 124 info".
- Manual: the four tests the changed `tests:` clauses name read whole (`tests/view/rule-panel-descriptions.test.mjs`, `tests/view/descriptions-game.test.mjs`, `tests/view/knowledge-facts.test.mjs`) or in their relevant cases (`tests/view/knowledge-screen.test.mjs:134-178`), compared clause by clause with D-486 and D-416.
- Not run: the tests themselves. The commit changes no code and no test, the handoff names CI as the final gate with no full `npm test`, and the earlier reviews ran the tests at `f9ad7c48`; the four test files are byte-identical between `f9ad7c48` and `acda13e7` (the range touches neither). Unverified here: that they pass at the head.
- No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `foundations/invariants.md:1488-1496` (`descriptions-setting-reading`), whole — to check that the corrected entries do not weaken it, as the handoff asks.
- `src/browser/view/rule-window.tsx` (grep of „Opisy”, `RuleWindowTop`, `rule-panel-top`) and `src/browser/view/rule-panel.tsx` (grep) — to check the styleguide's new sentence against the code.
- Grep of `matchMedia|phone|narrow|touch` in the window's code and of `rule-panel-top` in `src/browser/*.css` — to judge whether the phone layout's switch shares the click path (M1).
- `src/browser/view/knowledge-facts.ts:143, 157` (grep "making") — to check the campfire's making minutes in the code.

## Working copies

None made: every check ran read-only from the worktree root, and `.runs/review-return/` was not created.

## Unread material

- `tests/view/knowledge-screen.test.mjs`: read the list of its cases and lines 134-178 (the case D-416's description/origin/values clause names), not the other cases, which the commit's changes to D-416 do not reach.
- `guidelines/styleguide-browser-view.md`: read whole the two rules the commit edits ("The screen Wiedza", 1201-1275; "The window of a rule and of a rule group", 1545-1639), not the rest of the file.

## Searches not found or unclear

- The method's rule that a pair keeps "only a part no test holds" leaves unclear whether a click in jsdom holds the effect of a touch tap in the phone layout; judged as M1 gives (covered by the pair loosely, so Minor).
