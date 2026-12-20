# Report of the correction 1 (part A: "Fix or let through 2"), `make-change`, "a correction for the human's remarks"

**Status:** done (part A: four commits; part B, the walk: no fault, no commit). Worktree `the task's worktree`, branch `task/wiedza`, from `049c416c` (before it my own earlier fix, `ff5ecc5d`).

## Commits (by path, one per part)

| Commit | Remark |
|---|---|
| `8d5755e1` | Minor 2 (the kind of a thing explicit) and Minor 1 (the boundary removed) |
| `eb5a9b4b` | Minor 3 (`knowledge-screen.tsx`) and Minor 4 (`react-tab-bar.tsx`) |
| `86ee5517` | Minor 5 (D-291 and the lines `decision:` of six tests) |
| the last commit, `style: drop the helper of the tab test that no case reads now` | ESLint `no-unused-vars` on `namesOf`, left by the removal of the case that used it |

## Each remark

- **Minor 2.** A tile (`KnownThing` in `src/browser/view/knowledge-lines.ts`) now carries `thing: CardThing`, written where its list is read: `actionThings` gives `{kind:"action", id}`, `itemThings` the campfire as `{kind:"campfire"}` and any other item as `{kind:"item", id}`, `creatureThings` `{kind:"creature", id}`. `knowledge-kind-tab.tsx` lost `cardThing(key)` (the search of three lists by key), `tabKind` and the state `seenKind`; the card takes `tile.thing`. The identity of a tab, which `tabKind` gave by the first tile, is the `key={current.kind}` of the view (`knowledge-view.tsx`), so a change of tab remounts the component and forgets the pick, as before.
- **Minor 1.** Search: `git ls-files -z -- ':!.the-way' | xargs -0 rg "createKnowledgeKindTab|KnowledgeKindTab\b"` — the product used the component `KnowledgeKindTab` (the view); `createKnowledgeKindTab` was used only by `tests/view/knowledge-kind-tab.test.mjs`. Removed with its type `KnowledgeKindTab` (the boundary's) and the wrapper element `.knowledge-kind-tab` (no stylesheet rule read it). Moved: the test file keeps its 15 cases and now mounts the component with `createRoot` and `createElement(KnowledgeKindTab, …)`; its helper `update` re-renders with other tiles. One case did not stay: „at each entering of a tab the first tile stands picked, though another was picked there before” held behaviour that is now the view's (the `key`), and no other test held it, so it moved to `tests/view/knowledge-view.test.mjs` with the same name and the same `decision: D-416` line, driven through the tab bar (pick the second item, go to „Czynności” and back, the first item stands framed). The case „a drawing again of the same tab keeps the tile picked” stayed. `knowledge-kind-tab.test.mjs` tiles now carry `thing`.
- **Minor 3.** `knowledge-screen.tsx`: the comment of `KnowledgeScreenProps.state` says its Understanding and its solved maps are read.
- **Minor 4.** `react-tab-bar.tsx`: the comment of `fresh` cites „(D-416, D-534)”, not D-276. Checked: D-276's text has no word on a dot; D-416 says „beside the name of a tab that holds a thing new … a dot in `discovery`” and D-534 puts the dot of the tab „Umiejętności” while a tree is new, so both carry it.
- **Minor 5.** D-291, the binding sentence: „…under the scene and on the screen Wiedza, above its name on a tile and beside its name in its card; an action with a target shows the icon of the action, never one of its target.” Checked against the code: the tile is `flex-direction: column` with the icon over the name (`.button.thing-tile`), and the card head holds the icon square beside the title (`.item-details-head`). *Verification*, clause `tests:`: „the icon of an action on its tile and in its card on the screen Wiedza” (it held „beside its name on the screen Wiedza”; the tests hold the icon on the tile and in the card, and no test holds the above/beside layout, which stays in the sentence). The six lines `decision: D-291` (`tests/view/icons.test.mjs`, `now-lines.test.mjs` ×3, `rule-editor.test.mjs`, `scene.test.mjs`) were re-pointed to the new wording. Written by following `elements/decisions/skill/SKILL.md` and `template.md` (the entry is edited in place, one binding paragraph, no new reasoning in *Rationale*); the foundation check followed.
- Minor 6 stays withdrawn; Fix or let through 3 needs nothing.

## Checks

| Check | Result |
|---|---|
| `npm test -- tests/view/{knowledge-kind-tab,knowledge-view,knowledge-lines,knowledge-card,knowledge-trees,knowledge-entering,icons,now-lines,rule-editor,scene,shared-controls}.test.mjs` | each exit 0, 0 failed |
| `npm run typecheck` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` (with citations) | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |
| `npm test -- tests/quality/test_quality_invariants.py` | first run 1 failure (`test_eslint_source_rules`, the unused `namesOf` I left); after the last commit exit 0, 8 OK |
| the four view guideline files | not changed by this part: 126 840 estimated tokens (characters / 2.5), at most 127 000 |
| the full gate | not run (held back) |

## Own-work check

Requirement most likely not met: the tab draws what it drew. How I know, with no browser walk (nothing a user sees changes): the `thing` of a tile is the same pair of kind and identifier the key search returned, and the lists share no key (58 distinct keys of the actions, items, creatures and the campfire, counted from the built data in my earlier fix); the cases of the card for an item, the campfire, an action and a creature (`knowledge-card.test.mjs`) and the card through the view (`knowledge-view.test.mjs`, the wolf with solved maps) pass; the reset of the pick on a change of tab is held by the moved case. The break the moved case catches: dropping `key={current.kind}` leaves the clicked tile's key in the state, so back in „Przedmioty” the second tile would stand framed, not the first. Walk in the running product: not made, as the remarks allow.

## Walk results (part B, "Fix or let through 1")

Where: Windows 11, Chromium through Playwright CLI 0.1.22, `npm run local` at `https://127.0.0.1:56320`, made-up accounts at `example.test`; the page area 1280 × 720 with a keyboard (parts 1 and 4) and 360 × 740 with touch (`.playwright/cli.phone.config.json`, `maxTouchPoints` 1, parts 2 and 3). The verdicts rest on reading the page (`aria-expanded`, counts of elements, computed styles); the screenshots only show. State of parts 1–3: the composed state of `.claude/skills/loop2-play/compose-state.mjs` (twelve trees known, Understanding seen in full), loaded by the ordinary save request.

1. **Enter on the fold control of a tree (1280 × 720): pass.** Focus on the collapser of the first tree, real key `Enter` three times: `aria-expanded` false→true→false→true and the branches list present/absent/present, one toggle per press (the click the key makes bubbles to the row and does not toggle twice). Then a click on the name, on a blank point of the row, on „N gałęzi” and on the collapser: each toggled once (true→false→true→false→true).
2. **Tap on the fold control and on the row (360 px, touch): pass.** `page.tap`/`touchscreen.tap`: collapser (40 × 40 px) false→true→false; the name, a blank point of the row and „N gałęzi” each toggled once (true, false, true, false). No scrolling to the side.
3. **Colours of the step tiles (360 px): pass.** Computed in the browser for the nine step tiles of the open tree: background `rgb(41, 34, 28)` = `--highlight` `#29221c`, frame 1 px solid `rgb(48, 40, 31)` = `--divider` `#30281f`, the same on every tile; text: head `rgb(163, 145, 124)` (`text-label`, contrast 5.15 to the tile), price `rgb(184, 169, 150)` (`text-secondary`, 6.83), value `rgb(231, 220, 205)` (`text`, 11.58). Looked at the screenshot: tiles dark with a thin outline, every word readable. Screenshot: `https://github.com/mariusznazar/screenshots/blob/0bba56800a827bb460e4a9472b61dffdb360b522/loop2/wiedza/correction1-steps-phone.png?raw=true`
4. **The window of the first map run after bringing the hints back, then a reload (1280 × 720): pass.** New account, character „Ala”, the steps of Siedziba and Mapy skipped, „Skraj lasu” → „Wejdź jako Ala →”: the line reads „Minuta 0 (pauza)” and the window „Jak myśli Ala” stands (and after a reload of that state it stands again, which shows the mark was on). Then „Pomiń samouczek”, menu „Konto” → „Pokaż podpowiedzi od nowa”, a reload: no `[role=dialog]`, no heading „Jak myśli Ala”, the line still „Minuta 0 (pauza)” with the button „Wznów” — the window no longer stands on that map run while the pause stays. Screenshot: `https://github.com/mariusznazar/screenshots/blob/0bba56800a827bb460e4a9472b61dffdb360b522/loop2/wiedza/correction1-hints-back-paused.png?raw=true`

Faults found: none, so no change of code, test or foundation in this part. Observed and not a fault of this change: while the window of the tutorial stands, the menu „Konto” does not open under it (the window's layer takes the click); the menu opened once the window was skipped, which is the order the walk used.

Screenshots: repository `github.com/mariusznazar/screenshots`, branch `loop2/wiedza`, new commit `0bba56800a827bb460e4a9472b61dffdb360b522` (author the product's usual one, `Mariusz <mariusznn@gmail.com>`), two files under `loop2/wiedza/`; no screenshot kept in the worktree. The clone `.runs/screenshots`, `.runs/executor-fix` (the composed state, the scripts, the log of the start) and `.playwright-cli` were removed; the browser is closed and `npm run local:stop` stopped the start. No commit in the worktree for part B.

## Return step: the entries I touched against the code

- D-291, the binding sentence, against `src/browser/view/knowledge-lines.ts` (tile → `ACTIONS[kind].icon`), `knowledge-kind-tab.tsx`/`styles.css` (icon above the name on the tile), `item-details.tsx` (icon square beside the title in the card head): agrees. The *Rationale* and *Rejected* are untouched; the pair of examples concerns the icon of a row and of a cell and is untouched.
- D-416 and D-534 (cited from the comment of `fresh`): read, not edited.

## Unread material

None of the dispatch's. Of the files I changed I read `knowledge-screen.tsx`, `react-tab-bar.tsx` (to line 40), `knowledge-kind-tab.tsx` and `knowledge-lines.ts` (the parts around the changes); D-291, D-534 whole.

## Searches not found or unclear

None.

## Defects left uncorrected

None.

## Other places that state what changed

- `createKnowledgeKindTab`, `KnowledgeKindTab` (the boundary type), the class `knowledge-kind-tab`: searched over the tracked files outside `.the-way`; users were the tab itself and `tests/view/knowledge-kind-tab.test.mjs`; the comment of `knowledge-kind-tab.tsx` that named the boundary was rewritten; the header of the test file lost „at each entering of a tab”; `knowledge-screen.css` names the file `knowledge-kind-tab.tsx` only, which stays.
- The sentence of D-291 „beside the action on the screen Wiedza”: searched the phrase (any whitespace between its words) over the tracked files; found in `foundations/decisions.md` (changed) and the six lines `decision:` (changed); nothing else states it (the styleguide and the guidelines do not).
- `cardThing`, `tabKind`: no other user.
- The comment „(D-276)” for the dot: searched; only `react-tab-bar.tsx`.

## Working copies

None made.

## Choices

- A `thing: CardThing` on each tile, not a `kind` string beside the key: the tab then needs no cast of the key to an identifier of a list, and the type says the list decided it. Cost if wrong: `KnownThing` imports a type from `knowledge-card.tsx`.
- The identity of a tab by `key` in the view, not by a `kind` prop passed down: the component holds no state about which tab it is, and React does the reset. Cost: the component alone, with other tiles, keeps its pick; the case that held this moved to the view.
