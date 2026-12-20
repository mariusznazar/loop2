FAIL 189f0ce60fd13668672a2f5d5287d0c4750cac27

# Review of the whole change — Wiedza (`review-whole`, stage `review-change`)

- Range: `4ab88401..189f0ce6`, 38 commits, 24 slices and the plan's *Foundation entries* (`00b5a86b`). `git rev-parse HEAD` = `189f0ce60fd13668672a2f5d5287d0c4750cac27`, the head given. `.the-way` stands at `fad4c659`, the commit the gitlink records.
- Counts: blocking 6 (all Important) · Minor 22 (all within the task) · out of scope 0 findings (4 lines under *Declined to judge*).
- One-line check result: `tests/quality/test_mutation_test_selection.py` FAILS at the head (B1); every other focused check passed; `foundation_check.py` (with test citations) 0 errors; `check_instructions.py` 0 errors, 0 warnings; the full gate (`npm test` with no file) was not run (held back by the human's instruction), so nothing but the focused runs below has checked this head.

## Blocking findings

### B1 (Important) — the new simulation test `tests/sim/understanding-order.test.mjs` is not registered with the mutation runner, so the gate fails

- Place: `stryker.config.json` (`tap.testFiles`); the file added by slice 3.
- What is wrong: the invariant `mutation-test-selection` (`foundations/invariants.md:618-626`): „The StrykerJS configuration lists every `tests/sim/*.test.mjs` file except `rules.test.mjs`.” Slice 3 added `tests/sim/understanding-order.test.mjs` and no slice lists it. This is the same defect review 1 found for `knowledge-seen.test.mjs` (I1); the fix of slice 1 registered only that file.
- Why it matters: the one command fails before the merge; and a mutation run of `discover` or of `game.ts` does not run the test of the invariant `understanding-order`, so a surviving mutant that reorders a list is not caught by it.
- Evidence: `npm test -- tests/quality/test_mutation_test_selection.py` at the head, exit 1: `AssertionError: Items in the second set but not the first: 'tests/sim/understanding-order.test.mjs'`.
- Slice: 3 (`382f7c99`).
- Contradiction: yes — invariant `mutation-test-selection`.

### B2 (Important) — the card of a creature lists every map whose attackers name it, not the open maps

- Place: `src/browser/view/knowledge-card.tsx:77` (`facts: creatureFacts(thing.id)`, no solved maps passed); `src/browser/view/knowledge-card-facts.ts:102-108` (`sendMaps(solvedMaps)` gives every map of the data when `solvedMaps` is undefined, `src/browser/view/map-lines.ts:19-24`); `src/browser/view/knowledge-view.tsx:33-37` (the view takes the state but passes no solved maps down; `knowledge-kind-tab.tsx` and `KnowledgeCard` have no way to receive them).
- What is wrong: D-416, binding: „for a creature the open maps it attacks on, „Skąd””; task *To do* 5: „przy stworzeniu „Skąd” (otwarte mapy, na których atakuje)”; plan slice 14: „the open maps (`sendMaps` of `map-lines.ts`) whose attackers name it”; plan slice 17: „The frame takes the Understanding, the solved maps and the counts held before the entering”. The executor of slice 17 asked whether the frame needs the solved maps (its question 3); nothing wired them, so the card always shows every map of the data.
- Why it matters: a player who has solved Skraj lasu and Las sees on the card of the wolf eighteen maps where only one, Las — głębiej, is open to them; the card says the creature attacks on maps the player cannot enter. Every map that names the wolf opens only after another map (`src/browser/sim/data/maps.ts`, `opensAfter` beside each `attackers` of the wolf), so the error shows for every player before the late game.
- Evidence: a scratch probe against the built head: `creatureFacts("wolf")` (what the card draws) gives 18 maps in „Skąd”, `creatureFacts("wolf", ["forestEdge", "forest"])` gives 1. The tests do not catch it: `tests/view/knowledge-card.test.mjs:17-19, 189-203` computes its expected value as every map of the data whose attackers hold the creature, under the test name „the card of a creature shows its open maps as Skąd …”, so the test asserts the wrong behaviour; `tests/view/knowledge-card-facts.test.mjs:171` tests the pure function with `[]` only.
- Slices: spans 14 (`14f408dd`, the default to every map), 15 (`480bc656`, the card calls it with none) and 17 (`2cece7d1`, the frame takes no solved maps), with 19 (`a2fbc6de`) drawing it.
- Contradiction: yes — D-416, second paragraph („the open maps it attacks on”).

### B3 (Important) — the chest's details and the card of Wiedza disagree on where an item comes from, through two copies of `itemFacts`

- Place: `src/browser/view/chest-lines.ts:81-91` (`itemFacts`, used by `ItemDetails` of the chest through `src/browser/view/item-details.tsx:104-115`) and `src/browser/view/knowledge-card-facts.ts:38-44, 76-86` (`factOf` and `itemFacts`, used by the card), the same split at the first colon written twice, the card's copy adding `joinNumbers`.
- What is wrong: task *To do* 5: „Szczegóły przedmiotu skrzynki biorą pochodzenie i wartości bazowe tak, jak Wiedza je daje (D-503), więc zostają z kartą Wiedzy zgodne.” D-503: the details hold „where it comes from and its base values as the screen Wiedza gives them for that item (D-416)”. Before the change both took the same lines from `knowledge-facts.ts`; now the card joins each number of the line „Skąd” to its noun with a no-break space and the chest does not. The executor of slice 15 reported it as its first concern; no slice merged the two.
- Why it matters: the same item reads differently in the two places D-503 binds together (in the chest's narrow details window „Wytwórz (1 kamień, 1 patyk, 1 sznur)” may break between a number and its noun, in the card it may not), and the next change of one copy will not reach the other, since nothing ties them — the drift D-503 and the plan's *Choices* („which would let the chest and Wiedza drift apart (D-503)”) set out to prevent.
- Evidence: a scratch probe over every item of the data at the head: 18 of the 28 items give different facts from the two functions, e.g. `club`: chest „Wytwórz (1 kamień, 1 patyk, 1 sznur)”, card „Wytwórz (1␣kamień, 1␣patyk, 1␣sznur)” (␣ = U+00A0); the base values agree. `tests/view/item-details.test.mjs` compares the chest's details with `ThingDetails` fed by `chest-lines.js`'s `itemFacts`, so no test compares the chest with the card.
- Slices: spans 14 (`14f408dd`) and 15 (`e284325e`, `480bc656`); a gap of the plan too, whose slice 11 kept `ItemDetails` drawing „as before”.
- Contradiction: yes — D-503 (and task *To do* 5).

### B4 (Important) — the tile of a thing has 2 px of padding and 2 px between icon and name, where the mockup and the plan give 12 px and 8 px

- Place: `src/browser/styles.css`, rule `.button.thing-tile` (added by slice 9): `gap: var(--space-2xs); … padding: var(--space-2xs);` (`--space-2xs` is 2 px, `src/browser/tokens.css:183`).
- What is wrong: the mockup the human chose, `wiedza.html:68`: `.tile { … padding:12px 8px; … gap:8px; … }`; the plan's *Choices* (binding): „The padding of the tile, 12 px and 8 px, its gap of 8 px and the gaps of the grid and beside the card take the steps of the spacing scale” — that is `var(--space-m) var(--space-s)` and `var(--space-s)`. No report names the departure.
- Why it matters: every tile of every tab of Wiedza stands about 26 px lower than the mockup's (about 58 px against 84 px), the icon 2 px under the frame and the name 2 px under the icon; the definition's first success criterion is that the screen looks like the mockup, and this is the element the screen is made of. The tests read the frame, the background and the plaque but no padding (`tests/view/knowledge-controls-look.test.mjs`).
- Evidence: the rule as quoted; `wiedza.html:68`; plan, *Choices*, the row of the new tokens.
- Slice: 9 (`4d3a73ac`).
- Contradiction: no.

### B5 (Important) — D-421 still says `styles.css` holds the columns of Programy and Wiedza, which the change removed

- Place: `foundations/decisions.md:4894` (D-421, second paragraph, binding: „the place of the screens (`.app-main`, `.screen`, `.screen-area`) and the columns of Programy and Wiedza with their `@media`”, and „which today are, besides those columns, …”), against `src/browser/styles.css:253-267`, which after slice 24 names `.screen.programs-screen` alone.
- What is wrong: the change rightly took the dead selector `.screen.knowledge-areas` out of the shared stylesheet (task *Acceptance criteria*, the old look), and slice 23 rewrote the styleguide rule „A stylesheet of its own for each screen and each shared part” to „kolumny ekranu Programy”, but the binding sentence of D-421 was left saying the opposite. The executors of slices 23 and 24 named it; nothing in the cycle amends it.
- Why it matters: D-421 is what a later change of the stylesheets reads; it now tells that change that the shared stylesheet holds columns of Wiedza, so an agent can bring the selector back as the decision's due, and a review of a later change reads a binding sentence the code contradicts.
- Evidence: the two passages above; `git grep -n "knowledge-areas" -- src` finds nothing in `src/browser/*.css`.
- Slice: 24 (`189f0ce6`), which removed the selector (slice 18, `18c0ef77`, removed the last element that carried it).
- Contradiction: yes — D-421.

### B6 (Important) — D-499 says no test holds the step of the tutorial framed in `accent`, while one does, and the task asks this change to name it

- Place: `foundations/decisions.md`, D-499, *Verification*: „For the step and the window of the tutorial framed in `accent`, the small heading of a window of the tutorial and the chip beside a heading, an agent compares a change with the part no invariant and no test holds”.
- What is wrong: `tests/view/tutorial-step.test.mjs:386-405` („the frame holds the small heading in `text-label` and the title in `text-strong`, on `panel` framed in `accent`”) holds the step's frame in `accent` through the real stylesheet (under a line `decision: D-40`). The task, *Out of scope*: „Krok i okno samouczka w ramce `accent` i mały nagłówek okna samouczka — stawia zadanie 6; to zadanie zachowuje tę część D-499 i nazywa jej testy.”; *To do* 12: „Każde „TODO” w *Verification* i *Relations* tych wpisów cykl zastępuje nazwą testu, który zdanie trzyma”. The projected TODO named exactly „the tests of the step and the window of the tutorial framed in `accent`”. The foundation step moved that part to the agent's comparison instead of naming the test; for the window and the small heading no test was found (search below), so for them the comparison is honest.
- Why it matters: a missed requirement of the task, and the entry now misstates its own protection: a reader of D-499 is told the step's frame has no test, while a change that breaks it will fail one.
- Evidence: the test quoted; a search of `tests/view/*.mjs` for tests that read `accent` on the window of the tutorial or its small heading found none.
- Slice: none — the plan's *Foundation entries* (`00b5a86b`).
- Contradiction: no.

## Minor findings within the task

Each lies within the task; none lies outside it.

1. `src/browser/sim/types.ts:708` — the comment „What the Understanding held at the player's last entering of Wiedza (D-531); only `enterKnowledge` sets it.” is narrower than the code: `newGame` (`src/browser/sim/game.ts:426`) and the load set it too. Wording such as „a new game starts it at what its Understanding holds, and only `enterKnowledge` changes it”. (Review 1, M1, kept.)
2. `guidelines/testing.md:174` — „a dla każdego z pięciu kluczów”: the genitive plural of „klucz” is „kluczy”. (Review 1, M2, kept.)
3. `tests/sim/knowledge-seen.test.mjs:66` — the comment „A list of the Understanding that grew by one thing beyond the counts of a new game, for each kind.” — trees and items grow by two. (Review 1-fix, N1, kept.)
4. `tests/sim/saved-game-pieces.test.mjs:279-283` — the comment chains every earlier version („version 22, which is one before version 23, which is one before the current version 24”), the history the rule „Comments” of `guidelines/coding.md` keeps out of comments; each raise adds a link. (Review 2, kept.)
5. `tests/sim/tutorial.test.mjs:1-3` — the header says the mark lasts „until it leaves that pause”; bringing the hints back now takes it off while the pause stays. (Review 4, M1, kept.)
6. `src/browser/sim/types.ts:538-541` — the doc of `pausedForTutorial` lists „dropped by „Wznów” and by the first game minute passed” and leaves out bringing the hints back, which D-519 now names. (Review 4-fix, N2, kept.)
7. `foundations/decisions.md`, D-519, *Verification* — „(`tests/sim/hints.test.mjs`, „restoring the hints takes the tutorial's mark off a first map run waiting in its pause, and the pause stays”)”: the template forbids a path and a test name in the clause `tests:`; the line `decision:` is the link. (Review 4-fix, N1, kept; Minor by WAY-364.)
8. `foundations/decisions.md`, D-519, second paragraph — „takes the mark off such a map run too”: the nearest map run before it is the one „without it”; „a map run that carries it” removes the doubt. (Review 4-fix, N3, kept.)
9. `src/browser/view/knowledge-trees.tsx:87` — `<span className="plaque-new">nowe</span>` writes the plaque's word a third time; slice 24's goal was that `NEW_PLAQUE_WORD` stands once, and `knowledge-trees.tsx` should import it as `item-details.tsx` now does.
10. `src/browser/view/knowledge-kind-tab.tsx:162-186` — `createKnowledgeKindTab`, a React root boundary of its own, has no user in the product (only `tests/view/knowledge-kind-tab.test.mjs` calls it; the view renders `KnowledgeKindTab` directly), and `src/browser/view/knowledge-screen.tsx:45-62` is a pass-through of `createKnowledgeView` with no behaviour of its own. Code kept for tests and a duplicated boundary (WAY-420); structure, under the size threshold.
11. `src/browser/view/knowledge-lines.ts:33-41, 104-150` and `:1-8` — every tile still carries `description`, `origins` and `values`, computed from the data at each draw and read by no product code (the card computes its facts in `knowledge-card-facts.ts`; only the test „an action and a creature give no line of where they come from …” reads them); the module comment still says „each with its description and, for an item and the campfire, where it comes from and its base values … and the line of the steps”.
12. Stale comments: `src/browser/styles.css`, the comment over `.button, .select-list, .input-field input` (about lines 411-418) counts „thirteen looks beside the plain one” and lists the kinds without the tile of a thing; `src/browser/knowledge-screen.css:28-33` says „{n} gałęzi” stands „in `text-secondary`, a note”, while the rule `.knowledge-tree-branches` gives `text-label` (as the task and the mockup ask); the title of `tests/view/tutorial-step.test.mjs:791` („scrolls the page only where its element stands wholly out of the window”) is narrower than the behaviour after slice 22.
13. `src/browser/tokens.css:207` — `--knowledge-tile-min: 118px` departs from the plan's *Choices* („the minimum column of 118 px … are dimensions of the layout and no token”) and from the styleguide's new rule of the screen („Powód: wymiar poza D-43”), stands under the comment group „Touch target”, and its `Source:` ends „for Mariusz to confirm as his choice of that review”, unlike every other value of the same review. No effect on the player.
14. `src/browser/knowledge-screen.css`, `.knowledge-kind-body.with-card` — the card's width reads `--map-side-column-width`, the token of the right column of the page of a map; a change of that column will silently change the card of Wiedza. The plan's *Choices* call 380 px a layout dimension, which needs no borrowed token.
15. `src/browser/knowledge-screen.css`, `.knowledge-view { --knowledge-bar-height: calc(var(--tab-height) + var(--space-xs)); }` repeats the sum `styles.css` gives as `--tab-bar-height` in the phone layout; the two drift if the bar's makeup changes.
16. Source fidelity beyond B4: `.knowledge-step` lacks the mockup's `min-width:80px` and `text-align:center` (`wiedza.html:119`; the plan's *Choices* name „the step tile's least width of 80 px”), so step tiles stand uneven and left-aligned; the gap beside the card is `--space-m` (12 px) where the mockup's `.codex` gap is 16 px in the computer layout (`wiedza.html:12, 64`).
17. `tests/view/knowledge-view.test.mjs:60-63, 203` — the data of the cases are picked by place (`Object.keys(ITEMS)` first and second, `Object.keys(SKILLS).slice(1)`), which the rule „Test inputs and expected values” of `guidelines/testing.md` forbids („nigdy po miejscu w danych gry”, with `Object.entries(MAPS)[0]` as its *Bad*). The cases do not depend on which thing it is, so the consequence is small.
18. `tests/sim/understanding-order.test.mjs`, the case „every other function of the simulation that returns a game state leaves the five lists as it found them” — calls thirteen hand-picked functions, not every exported one; the Understanding is written today only by `newGame`, the discovery minute and the load, which the file covers, but the name claims more than the test holds, and `tests/invariants/test_simulation_inputs.py` shows how every export can be reached.
19. `foundations/decisions.md`, D-535, *Verification* — the clause `tests:` names „the tile and its states on the kitchen-sink page”, which no test holds (the kitchen-sink build test only builds the page); it belongs to the part an agent compares, or the return step turns it so.
20. `tests/view/shared-controls.test.mjs:2763` and `:2817` — the line `decision: D-499` stands on the case that checks only the DOM of the chosen pick cell, while the case that holds its dot in `accent` through the real stylesheet (`:2817`) carries only `decision: D-329`; the plan's *Choices* asked the agent of the entries to re-point that line.
21. WAY-406, the walk of slice 18 (`executor-18-report.md`): the requirements slices 6, 7 and 9 left to it — the name of a tile breaking between words and never cut in the running product, the tile unchanged under a real pointer, the words „Coś nowego” of the dot reaching a reader of the screen though drawn at `font-size: 0` (slice 9's choice 3, „to check in the browser walk”) — stand with neither a case nor a reason. Slice 10 checked the name on the kitchen-sink page only; the DOM tests hold the words, so the gap is one of evidence.
22. `src/browser/view/knowledge-kind-tab.tsx:52-68, 109-115` — the tab infers the kind of a thing from its key across `ACTIONS`, `ITEMS` and `CREATURES` and resets the pick by the kind of the first tile; it works because the lists share no key, but a `kind` passed from the view (or a `key` on the tab) would not rest on that.

## Answers to the orchestrator's points of special care

1. D-503 agreement: a finding, B3.
2. `--knowledge-tile-min`: Minor 13; `--map-side-column-width` for the card: Minor 14; the reset by the kind of the first tile: Minor 22 (behaviour correct, tested by „at each entering of a tab the first tile stands picked …”).
3. Slice 18's files outside its *Change*: each change has a cause the report names (the old areas' assertions dropped by *To do* 1, class names, the tree plaque of D-534); no finding of code. The first entering at 360 px was walked in slice 19 („first-entering state at 360 px … passed”).
4. Slice 22's side observation (the first restored step scrolled 0 → 645): not new behaviour. A step whose element stands wholly out of the window went to `standingScroll` with `nearest` before the change (`later && rect.bottom > 0 && rect.top < area.height` false) and goes there after it (`visible > 0` false in `laterScroll`); a step of a first visit is untouched.
5. The chip beside a heading: no code draws one; D-499 puts it in the part an agent compares, which is honest. D-276's dropped complies/violates items: their sentences have tests (`tests/view/map-catalog.test.mjs:114, 319`, `tests/view/map-page.test.mjs:540`), so WAY-419 is not met; no finding.
6. Source fidelity: B2, B4 and Minor 16; the sentence under the title (Q2 b), the counters, the facts of actions (D-293, D-363 forms) and the trees agree with the task. The slice-4 amendment of D-519: Minor 7 and 8.
7. No screenshot file is among the commits of the range (`git diff --stat` lists none); the pushed screenshots stand in the place D-418/D-419 settle.
8. Held-back checks: I ran `foundation_check.py` without `--skip-test-citations` (0 errors) and `check_instructions.py` (0 warnings); the full gate stays unrun.

## Against the task, item by item

- *To do* 1, 2, 3 (but B4), 4, 6, 7, 8, 9, 10, 11, 13, 14 (a) and (b): met by the commits, as read in the code and the tests and walked by slices 18, 19, 20 and 22.
- *To do* 5: not met — B2 (open maps), B3 (agreement with the chest).
- *To do* 12: met but for B6; the TODOs of D-416, D-531, D-534, D-535 and D-533 are replaced; D-04's number of D-532 stands in its second paragraph and in D-531's *Rejected* (F4).
- *Settlements to record*, rows 1-6, 8, 9: written (D-534, D-535, the invariant `understanding-order`, the sentence under the title, the closing sentence, „Zużywa” in the form of D-363); row 7 rejected as the task says.
- Projected entries: D-416, D-531, D-04, D-532, D-499 (but B6), D-276 (task 4's additions kept, „or in `accent`” not brought back), D-184/D-327/D-331 (`narrows D-499`), D-533, compared with the task's wording. D-532's member of the switch matches `src/browser/view/descriptions-setting.ts`; its member of the chronicle is read as the task's *Context* gives.
- Trust boundary `src/browser/sim/saved-game.ts`: sound (below).

## Declined to judge

- The facts of an item in the 380 px card set as a narrow value column beside the long name „Bazowo, bez wprawy i umiejętności” (executor 19's side observation): the grid `auto 1fr` of `item-details.css` is the chest's shared layout from before the change, and the task asks the card to take it.
- A click on the menu link „Wiedza” that did not change the address in one desktop session (executor 18, walk 11): unverified, not reproduced by later walks (slice 20 entered by real clicks), and not compared with the base.
- The yellow dot kept on a disabled tab (executor 10, observation 3): no tab of Wiedza is ever disabled; the styleguide's rule for a disabled tab's dot is a question for the tabs, outside this task.
- „od poziomu {n}” drawn with the class `group-heading`: the look of the base, which the task keeps (D-416, fourth paragraph).

## Structure of the code the change leaves

- `python -B .the-way/task-cycle/change_file_sizes.py 4ab88401 189f0ce6`, exit 0. Largest growths of product code: `src/browser/styles.css` 2262 → 2343, `src/browser/view/controls/react-button.tsx` 470 → 548, `src/browser/view/knowledge-lines.ts` 239 → 300, `src/browser/view/item-details.tsx` 61 → 116; new `knowledge-kind-tab.tsx` 187, `knowledge-view.tsx` 152, `knowledge-trees.tsx` 148, `knowledge-card-facts.ts` 129; `knowledge-screen.tsx` 283 → 63, `control-samples.tsx` 946 → 796.
- `npm test -- tests/quality/test_function_and_file_size.py` on the head (the reviewed worktree; the test only reads), exit 0: no function and no file over a threshold, so nothing was pushed over one; the run on the base was not needed.
- Moves for the threshold (WAY-365, read whole): slice 5 moved the tile samples to `tile-kind-samples.tsx` with an estimate in the plan's *Choices*, the shared reasons to the third file `sample-parts.tsx`, no re-export, and `tile-kind-samples.tsx` imports nothing from `control-samples.tsx`. It complies.
- Findings of structure: B3 (repeated `itemFacts`), Minor 9, 10, 11, 15, 22.

## Checks run

| Check | Result |
|---|---|
| `npm test -- tests/quality/test_mutation_test_selection.py` (reviewed worktree) | exit 1 — B1 |
| `python -B .the-way/instruction-files/check_instructions.py` (reviewed worktree, head) | exit 0, „0 error, 0 warn, 128 info” |
| `python -B .the-way/elements/common/foundation_check.py` (with test citations) | exit 0, „0 errors” |
| `python -B .the-way/task-cycle/change_file_sizes.py 4ab88401 189f0ce6` | exit 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | exit 0 |
| `npm test -- <file>` for each of: `tests/view/knowledge-view`, `knowledge-kind-tab`, `knowledge-trees`, `knowledge-card`, `knowledge-card-facts`, `knowledge-entering`, `knowledge-controls-look`, `knowledge-lines`, `knowledge-facts`, `item-details`, `tutorial-step-place`, `tutorial-step`, `shared-controls`, `account-screen`, `chest-pieces`, `headquarters-screen`, `over-screen`, `tabs-area`; `tests/sim/knowledge-seen`, `understanding-order`, `hints` (`.test.mjs` each) | exit 0 each; run 01:44:37–01:50:49, one after another |
| Guideline size of Q6 (the four files ÷ 2.5) | 126845 ≤ 127000 |
| Scratch probe of the load (`loadSavedGame` of a saved new game with crafted `knowledgeSeen`) | each count −1, 0.5, 2^53, text, `null`, list, object, `true`, one above its list's length, missing: refused as `shape`; 0 and the length: load; extra key, field missing/`null`/list, `__proto__` from JSON beside the five keys: `shape`; version 23 with or without the field and 25: `version`; nothing threw |
| Scratch probe of the chest's and the card's `itemFacts` over every item | 18 of 28 differ — B3 |
| Scratch probe of `creatureFacts("wolf")` with and without solved maps | 18 maps against 1 — B2 |
| Manual: the CSS of `.button.thing-tile` against `wiedza.html:68` and the plan's *Choices* | B4 |
| `npm test` with no file | not run — held back by the human's instruction |
| StrykerJS | not run — the simulation files changed by the range were mutated by reviews 1 and 4 (`knowledge-seen.ts` 28 of 28, `hints.ts:25-34` 12 of 12) and changed no more after them |
| A walk in a real browser | not run — no screenshot or walk of mine was needed for the findings, each of which is shown by code, probe or test |

No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- The mockup `a note in the author's private notes` (named in the handoff's point 6), read whole, for B4 and Minor 16.
- `foundations/decisions.md` D-421 (binding part and *Verification* in part), for B5; `foundations/invariants.md`, `mutation-test-selection`, for B1.
- `.the-way/foundations/decisions.md` WAY-365, read whole, as `whole_change.md` gives.
- `src/browser/view/state-store.ts:119-200`, `src/browser/view/map-lines.ts:1-40`, `src/browser/view/chest-lines.ts:76-91`, `src/browser/sim/data/maps.ts` (attackers and `opensAfter` by search), `src/browser/sim/game.ts:142-150` (`canSendMap`), to judge B2, B3 and the entering.
- `tests/view/tutorial-step.test.mjs:386-405`, `tests/view/tutorial-window.test.mjs` (search), `tests/view/shared-controls.test.mjs:2755-2830`, `tests/view/map-catalog.test.mjs`, `tests/view/map-page.test.mjs` (test names), for B6, Minor 20 and point 5.
- The base version of D-499 (`git show 4ab88401:foundations/decisions.md`), to compare its *Verification*.

## Working copies

- `.runs\review-whole\`: the index of decisions, the list of sections, the outputs of the checks and the three probe scripts with their outputs. Removed whole before returning. No worktree or clone was made. The focused runs rebuilt the ignored `dist/` of the reviewed worktree (build output, not a copy); `git status --short` is empty.

## Unread material

- Decisions read whole: 9 — D-416, D-531, D-534, D-535, D-499, D-276, D-533, D-519 and, of the-way, WAY-365. The index of my selection (`decision_index.py` with the sections „Browser view: screens, navigation and their code”, „Look of the browser view …”, „Saving the game state and the previous save”, „Discovery and the Understanding”, „Tutorial”, the parts `browser-view`, `simulation`, `build-tools`, `agent-workflow`, `product-foundation`, and the decisions the task names) lists 106 decisions in full and 379 by heading: I read the headings of the 106 and in full only D-04, D-532 and D-425 among them; the 379 headings were not run through. Decisions that bear on the change and stayed unread whole: D-04 and D-532 (binding parts read in the index and the task), D-421 (binding part and part of *Verification*), D-44 (*Verification* line), D-503, D-40, D-39, D-42, D-207, D-206, D-386, D-293, D-363, D-500, D-508 (their binding sentences read as the task quotes them).
- Guidelines: `guidelines/coding.md` and `guidelines/coding-browser-module.md` read whole; `guidelines/coding-simulation-module.md` read in its rules; `guidelines/testing.md` read in lines 1-154 and the rows 171-175 of „Trust boundaries” (not whole); `guidelines/styleguide-browser-view.md` read only through the diff of the range (not whole; 174 000 characters); `guidelines/coding-saved-game.md` not read. Against WAY-213 these are reads not made whole.
- Reports: every report the handoff lists read whole; the plan read whole; the task read whole.
- Tests: `knowledge-view.test.mjs`, `knowledge-kind-tab.test.mjs` read whole; `knowledge-card-facts.test.mjs`, `knowledge-card.test.mjs`, `knowledge-entering.test.mjs`, `understanding-order.test.mjs` in part; `knowledge-trees.test.mjs`, `knowledge-controls-look.test.mjs`, `knowledge-lines.test.mjs`, `item-details.test.mjs`, `saved-game.test.mjs`, `hints.test.mjs`, `tutorial-step-place.test.mjs` not read beyond searches (they were run).
- The glossary entries and the part-map entries other than the whole `foundations/part_map.md` were not read; the invariant `understanding-order` and `mutation-test-selection` were read whole.

## Searches not found or unclear

- A test that holds the window of the tutorial or its small heading in `accent`: not found (B6 names the step only).
- A test that compares the chest's details with the card of Wiedza: not found (B3).
- A use in the product of `createKnowledgeKindTab`: not found (Minor 10).
- A product reader of the tile fields `description`, `origins`, `values`: not found (Minor 11).
- Whether the cycle's return step is meant to correct D-535's clause `tests:` and the lines `decision:` the foundation report left in pairs: unclear from the material; Minor 19 and 20 are listed so it can.
