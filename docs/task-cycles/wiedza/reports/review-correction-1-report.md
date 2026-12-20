FAIL 6c5b113a8979bff8b2c2765ce2968334b47c5a3f

# Review of correction 1 (`review-change`, a correction for the human's remarks)

Range `049c416c..6c5b113a` (four commits: `8d5755e1`, `eb5a9b4b`, `86ee5517`, `6c5b113a`); `git rev-parse HEAD` = the head given. Reviewed against `reports/correction-1-remarks.md` (word for word), `reports/executor-correction-1-report.md`, `.the-way/task-cycle/review/SKILL.md` and `fix.md`.

Counts: blocking 1 (Important), Minor 2, out of scope 0.

## Findings

### Important

**I-1. The mapping of a tile to its card's thing is no longer held by any test. Earlier tests held it, and the correction moved the mapping out from under them.**
- Place: `src/browser/view/knowledge-lines.ts:104` (`thing: { kind: "action", id: kind }`), `:116` (`{ kind: "campfire" }`), `:122` (`{ kind: "item", id }`), `:133` (`{ kind: "creature", id }`). Tests: `tests/view/knowledge-kind-tab.test.mjs:34-47`, which now hands every tile a ready-made `thing`.
- What is wrong: Minor 2 moved the choice of a card's thing from `cardThing(key)` in the tab into the four list functions of `knowledge-lines.ts`. At `049c416c` the tab's tests drove tiles keyed `stick`, `berry`, `wolf` and `explore` through the product's `cardThing`. They checked the card names „Patyk”, „Jagoda”, „Wilk” and „Eksploruj” (base `knowledge-kind-tab.test.mjs:117, 135, 144, 161, 165, 176`), so a wrong mapping failed them. After the correction those tests build `thing` themselves. They no longer touch the product's mapping. No test of `knowledge-lines` or of the view checks `thing`. The only card that goes through the real lists is the wolf's (`knowledge-view.test.mjs:244`), and it passes even when every creature maps to the wolf.
- Why it matters: D-416 says a click on a tile „shows its card”. That is the card of the tile's own thing. In the product, a tile could open another thing's card with every test green. The remark that asked for this change gave its reason as a break that „pęknie bez śladu” („breaks without a trace”). The new mapping can break the same silent way. The type system does not stop it, because each mutant below typechecks. This also falls under "Changing an existing test" in `guidelines/testing.md`: the check was weakened (the expected card no longer comes through the product's mapping) with no replacement. WAY-419 applies too: the base gave this part of the binding sentence a test, and the change leaves it without one.
- Evidence (mutants in a worktree of the head, each built and run against the focused files; all typecheck, exit 0):
  - (c) campfire tile → `{ kind: "item", id: "stick" }`: knowledge-lines 9/9, knowledge-view 13/13, knowledge-kind-tab 15/15, knowledge-entering 5/5, knowledge-card 7/7 pass.
  - (d) every non-campfire item → `{ kind: "item", id: "stick" }`: the same four view files all pass.
  - (e) every action → `{ kind: "action", id: "wander" }`: all pass.
  - (f) every creature → `{ kind: "creature", id: "wolf" }`: knowledge-view 13/13 passes.
- Fix it needs: one case, written first, that reads the card's thing through the real lists for an action, an item, the campfire and a creature. Either assert `thing` from `knownTabs` in `knowledge-lines.test.mjs`, or click a tile of each kind in `knowledge-view.test.mjs` and read the card's name. It must fail under mutants (c) to (f).
- Contradiction: no

### Minor

**M-1. D-291's *Verification* names a test of „the icon of an action on its tile … on the screen Wiedza”, but no test holds an action's icon from the data on a tile.**
- Place: `foundations/decisions.md:11060` (the clause `tests:` this correction rewrote).
- What is wrong: `knowledge-kind-tab.test.mjs:85-102` checks that a tile draws the icon it is given, using made-up names (`stick-icon`) and no action. Nothing checks `icon: ACTIONS[kind].icon` in `knowledge-lines.ts:102`. Mutant (b), with the action tile's icon changed, passes knowledge-lines, knowledge-view, knowledge-kind-tab, knowledge-entering and icons. The card half of the clause is held by `knowledge-card.test.mjs:54-60` (`binoculars`).
- Why Minor here: the gap predates the correction. At `049c416c` the clause said „beside its name on the screen Wiedza” and was just as unheld. On `main`, `knowledge-lines.test.mjs:73` (`{ key: "explore", icon: "binoculars" }`) and `knowledge-screen.test.mjs:220` held it. The task's earlier commits removed them (`9e62d207`, `7f207b28` and others). The correction reworded the clause without making it less true. It is outside this diff's substance (fix.md). For the request's list: this may be a WAY-419 gap of the whole change that the earlier reviews did not name.

**M-2. The rewritten binding sentence of D-291 breaks the entry's line wrapping.**
- Place: `foundations/decisions.md:11051-11052`. The second line runs to about 140 characters, where the paragraph was wrapped near 100. The *Verification* line 11060 was already long at the base. This changes no meaning and the foundation check passes.

## Each remark

| Remark | Made? | Evidence |
|---|---|---|
| Fix or let through 1: walk the unchecked parts; fix faults in this PR; replace „Not walked” in the description | Made (walk); the description is not in the range | See "Walk results" below. No code changed, which agrees with "no fault found". The text of the description of the request was not part of my dispatch and I did not check it. |
| Fix or let through 2, Minor 2: the tab gets the kind explicitly from its source list | Made, but its protection is missing (I-1) | `KnownThing.thing` is written in `actionThings`/`itemThings`/`creatureThings`. `cardThing`, `tabKind` and `seenKind` are gone, and the card takes `tile.thing`. No key search remains (`git grep cardThing\|tabKind\|seenKind` finds nothing). |
| Minor 1: remove `createKnowledgeKindTab` with its test if the product does not use it | Made | At `049c416c` the boundary's only callers were its own file and `tests/view/knowledge-kind-tab.test.mjs`. HEAD has no `createKnowledgeKindTab`, type `KnowledgeKindTab` or class `knowledge-kind-tab`, and no stylesheet rule read that class. The test file mounts the component with `createRoot` and keeps 15 of its 16 cases. The 16th, „at each entering of a tab the first tile stands picked, though another was picked there before”, moved to `tests/view/knowledge-view.test.mjs:278` with its `decision: D-416` line. There it goes through the real tab bar. |
| Minor 3: comment of `knowledge-screen.tsx:15` | Made | It now says „its Understanding and its solved maps are read”. The view reads `state.solvedMaps` (`knowledge-view.tsx:114`). The fallback to `state.knowledgeSeen` (`knowledge-view.tsx:134`) never runs through the screen, because `knowledge-entry.ts:34` always passes `seen`. |
| Minor 4: comment of `fresh` in `react-tab-bar.tsx` | Made | It cites (D-416, D-534). D-416 holds „a dot in `discovery`” beside the name of a tab with a new thing, and D-534 puts that dot on „Umiejętności”. D-276 has no word „dot” (0 hits within the entry). |
| Minor 5: sentence of D-291 (on the tile the icon stands above the name) | Made | The sentence says „above its name on a tile and beside its name in its card”. Code: `.button.thing-tile` is `flex-direction: column` with the icon first (`styles.css:957-974`, `react-button.tsx:21-22`). The card head `.item-details-head` is a flex row with the icon square beside the name (`item-details.css:10-14`, `item-details.tsx:65-75`). The six `decision: D-291` lines carry the new wording. The entry was edited in place. The decisions that derive from D-291 (lines 12123, 12188, 13569) concern the rows and the scene and needed no change (record-decision step 4.4). See M-1 and M-2. |
| Minor 6 stays withdrawn | Nothing to do | — |
| Fix or let through 3: let through, no task | Nothing to do | — |

## The explicit kind against what the tab draws (point 2 of the dispatch)

- Drawing: the tiles, their icons, names and plaques are unchanged (`tile.icon`, `tile.name`, `tile.isNew`). The card takes `tile.thing`, which matches what `cardThing(key)` gave for every key of the data. The lists share no key, and the campfire is tested by `id === CAMPFIRE.id` in both versions. The focused files pass (below).
- The tab's key: `knowledge-view.tsx:112` `key={current.kind}` replaces `seenKind`. Leaving one kind tab for another now remounts the component, which forgets the pick and the sheet. Leaving for „Umiejętności” unmounted it before too. Mutant (a), with the `key` line dropped, fails the moved case in `knowledge-view.test.mjs` (12 pass, 1 fail). `knowledge-kind-tab.test.mjs` keeps 15/15 and „a drawing again of the same tab keeps the tile picked” still holds. So the reset is held, and in the right place.
- Not held: the card a tile opens, through the real lists (I-1).

## Walk results (point 3 of the dispatch)

Judged from the executor's report, the code and the screenshots. I did not walk the running game again (the reason is below).
1. Enter on the collapser toggles once per press. This agrees with the code: the collapser has no handler of its own, and its click bubbles to the row's single `onClick={onToggle}` (`knowledge-trees.tsx:80-83`). Enter on a button makes one click, so one toggle. The `aria-expanded` sequence the report gives is what that code does.
2. A tap on the collapser and on the row toggles once. Same code path; the claim agrees with it.
3. Step tiles at 360 px. The screenshot `correction1-steps-phone.png` shows dark tiles with a thin outline and readable head, price and value on the open tree „Eksploracja”. That matches the computed colours in the report. I did not measure the colours myself.
4. The tutorial window after bringing the hints back. The screenshot `correction1-hints-back-paused.png` (1280 × 720) shows „Minuta 0 (pauza)”, „▶ Wznów” and no window. That is the behaviour slice 4 of the plan asks for (`plan.md:64`): the window does not stand on that run after a reload, and the pause stays. The report does not check the second half of the plan's walk (the next map run brings the window back). The remark asked only for the window after the fix, with a screenshot, so I raise no finding.
- Where the screenshots lie: the public repository `mariusznazar/screenshots`, branch `loop2/wiedza`, directory `loop2/wiedza/`, commit `0bba56800a827bb460e4a9472b61dffdb360b522`. Checked with `gh api`: the commit adds the two files, and the branch head is that commit (compare: identical). This is the place D-418 settles. No image is in the range (`git diff --stat 049c416c..HEAD -- '*.png'` is empty).
- Judgment: the evidence shows what the report says for parts 1, 2 and 4. For part 3 the screenshot agrees, and the numbers rest on the executor's reading.

## The Konto menu under the tutorial window (point 4 of the dispatch)

This is older, intended behaviour, not something this change introduced. D-529 says that while a window of the tutorial stands, „the menu bar at the top of the page lies dimmed and out of the reach of the keyboard and the mouse”. `react-tutorial-window.tsx` is modal (`aria-modal="true"`, line 175, D-529). The task's whole diff against `main` (`be1c3c1c..HEAD`) changes none of `tutorial-loop.tsx`, `menu-bar.tsx`, `over-screen.tsx`, `react-tutorial-window.tsx` or `tutorial-layer.tsx`. Its tutorial changes are the step's scroll (`react-tutorial-step.tsx`) and a comment of `over-screen.css`.

## Trust boundary

The handoff names `src/browser/sim/saved-game.ts`. This range touches no file of the simulation or the save (the diff stat holds only view files, view tests and `foundations/decisions.md`). No crafted-input check applies to this range, and earlier reviews judged the boundary.

## Declined to judge

- The description of the request (Checks, point 2) that the remarks ask to change: it is not in the range and not in my dispatch.
- The time of the full gate (Fix or let through 3): the remark lets it through.

## Checks run

| Check | Result |
|---|---|
| `npm run typecheck` (reviewed worktree) | exit 0 |
| `npm run build`, then `node scripts/test-node-file.mjs tests/view/<f>.test.mjs` for knowledge-kind-tab, knowledge-view, knowledge-lines, knowledge-card, knowledge-entering, knowledge-controls-look (what `npm test -- <file>` runs) | each exit 0: 15, 13, 9, 7, 5, 6 pass, 0 fail |
| `npm test -- tests/quality/test_quality_invariants.py` (04:10:46 to 04:11:28) | exit 0, 8 OK |
| `python -B .the-way/elements/common/foundation_check.py` (worktree of the head) | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` (worktree of the head) | exit 0, 0 errors, 0 warnings |
| Mutants (a) to (f) in a worktree of the head, as above | (a) caught by the moved case; (b) to (f) caught by nothing |
| Manual: base vs head test counts (`grep -c "^test("`) | kind-tab 16 → 15, view 12 → 13 |
| Manual: `gh api` on the screenshots' commit and branch; both images viewed | as stated above |
| The full gate (`npm test` with no file) | not run: held back by the human's instruction in the handoff |
| A walk of the running game | not run: it was not needed to judge the report's claims against the code and screenshots, and the slice's findings do not hang on it |

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- D-529 (`foundations/decisions.md`, read whole up to *Scope*): to judge point 4.
- D-418 (`foundations/decisions.md:1677-1679`, the sentence): the place of screenshots.
- D-416, D-534, D-276: read by search for „dot” within each entry, to judge Minor 4.
- `.the-way/elements/decisions/skill/SKILL.md`, read whole: "the decision element's limits".
- `main` (`be1c3c1c`) and the task's earlier commits: to date M-1's gap.
- `react-button.tsx`, `item-details.tsx`, `item-details.css`, `styles.css:957-996`, `knowledge-trees.tsx:64-83`, `knowledge-entry.ts:34`, `react-tutorial-window.tsx` (grep): to check the comments, the D-291 sentence and the walk.
- `plan.md:62-69` (slice 4) and `task.md:46` (To do 14): to judge walk part 4.

## Working copies

- `.runs\review-correction-1\wt`: a detached worktree of `6c5b113a`, with `.the-way` initialized at the pinned `fad4c659` and `npm ci` run. Used for the mutants and the two Python checks. Removed with `git worktree remove --force` and pruned.
- `.runs\review-correction-1\` (the test logs, the quality log, the two downloaded screenshots in `shots/`): removed.
- The reviewed worktree's ignored `dist/` was rebuilt by the focused runs. No tracked file, index or branch changed (`git status --short` empty, HEAD unchanged).

## Unread material

- `guidelines/styleguide-browser-view.md`: not read. The range changes no look, markup or CSS of the product. The removed wrapper `.knowledge-kind-tab` existed only on the test path, with no stylesheet rule. Read whole: `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`.
- `.runs/task-cycles/wiedza/task.md` and `plan.md`: not read whole. I read the passages found by search on the tutorial and hints (`task.md:35, 43, 46, 55, 143, 153, 197, 205, 209, 233, 261-262`; `plan.md:15, 36, 39, 62-69, 244-249, 290, 320-336`). The range does not touch the task's other parts.
- The foundation entries of the foundation step (D-416, D-531, D-532, D-533, D-535, invariant `understanding-order`): not read whole. D-416 and D-534 were read by search; D-291 was read in the range's diff and context. D-531, D-532, D-533 and `understanding-order` concern the counts, memories and the phone bar, which this range does not touch.
- `src/browser/AGENTS.md`: not read. I worked in `src/browser/` only by reading.

## Searches not found or unclear

- A test that holds the card's thing of a tile through `knowledge-lines` for an action, an item or the campfire: none found (I-1).
- A test that holds an action's icon from the data on a Wiedza tile: none found at HEAD or at `049c416c` (M-1).
- Whether the description of the request already holds the walk results: not looked at (outside the dispatch).
