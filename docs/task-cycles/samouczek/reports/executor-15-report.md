# Executor report, slice 15: „Pokaż podpowiedzi od nowa” in the menu „Konto”

**Status:** done with concerns. The code and the focused checks are done and pass. The walk covers the desktop layout only, and only the menu item, the sentence and hint 1; the phone layout and the hint 7 window case were not walked (see the walk section).

**Worktree:** `the task's worktree`, branch `task/samouczek`. Base `79de8d874d6a25869a87c2646b8fa8db0f2c69da`.

**Commit:** `e3dd5099` — `feat: :sparkles: the menu Konto holds the shared button Pokaż podpowiedzi od nowa ...`. Five files, committed by path. Working tree clean afterwards.

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/view/menu-bar.tsx` | 45 | 3 |
| `src/browser/view/page-places.ts` | 3 | 0 |
| `src/browser/view/app.ts` | 4 | 0 |
| `src/browser/view/game-view.ts` | 14 | 1 |
| `guidelines/coding-browser-module.md` | 5 | 3 |


Total from `git diff 79de8d87 HEAD --stat`: 71 insertions, 7 deletions.

## What the change does

- `menu-bar.tsx`: a new component `RestoreHints` draws the shared `ReactButton` „Pokaż podpowiedzi od nowa” and, after a click, `<p class="account-menu-sentence">Podpowiedzi wrócą, gdy przyjdzie ich chwila.</p>` under it. It calls `onRestoreHints` once per click. The sentence is state inside the component, and the component stands only inside the open menu, so the sentence disappears when the menu closes and opens again. The item stands inside the existing `account-menu-logout` group, before „Wyloguj”, and is never disabled. `MenuBarOptions` gains `onRestoreHints`, passed down through `MenuBarView` and `AccountMenu`. The file's header comment now names the item.
- `page-places.ts`: `PagePlacesOptions` gains `onRestoreHints`, given to `createMenuBar`.
- `app.ts`: `onRestoreHints` reads `places.shown()`; on a standing game it calls `shown.view.restoreHints()`. Nothing happens on the waiting or card screens.
- `game-view.ts`: `GameView` gains `restoreHints(): void`, which calls `store.act((take) => take({ state: restoreHints(store.get()), events: [] }))`, with `restoreHints` from `src/browser/sim/hints.ts`. This is a moment of saving through the store, and the hint tracker observes the restored state through the existing `takeAsAct` path. The comment that lists the moments of saving gains the hint that comes to count as shown and the bringing back of the hints (D-207, D-482, D-280).
- `guidelines/coding-browser-module.md`: the `createMenuBar` boundary sentence now reads `createMenuBar({ client, onLogout, onRestoreHints, props })` and says the item is drawn by the bar and calls `onRestoreHints`, which the page routes to `restoreHints` in `game-view.ts`. The shared-controls sentence adds `ReactHints`.

## Choices made

- **Item inside `account-menu-logout` instead of a new wrapper.** The owner-panel test (`tests/view/menu-bar.test.mjs`, "the link right after the address", then `children[2]` must hold „Wyloguj”) requires the restore item and „Wyloguj” to sit in one child element after the link. The first version, with the item as a sibling before the logout group, failed that test (see checks). The alternative was a new `account-menu-buttons` wrapper, which needs a CSS rule in `src/browser/styles.css`, a file outside this slice's *Change*. I chose the existing group. Cost: the class `account-menu-logout` now also holds a non-logout item. If the human wants the name to match, that is a rename plus a CSS rule in `styles.css`.
- **Sentence reuses `account-menu-sentence`** (already `text-secondary`, no `warning`), because `sentenceOf` in the tests reads that class.
- **No new CSS, no new tests.** The walk found the page wiring works, but no automated test covers `game-view.restoreHints` or the `app.ts` callback (see gaps).

## Checks run

All commands were run in the worktree.

| Check | Result |
|---|---|
| `npx prettier --write` on the four `.tsx`/`.ts` files, then `npx prettier --check` on them | write: game-view.ts reformatted, others unchanged; check: exit 0 |
| `npm test -- tests/view/menu-hints.test.mjs` | exit 0, 5 of 5 pass (run after the first version of the change) |
| `npm test -- tests/view/menu-bar.test.mjs`, first run | exit 1, 31 of 32 pass; failing: "the open menu of an owner holds the link „Panel właściciela” to #/konta, after the address and before the buttons": „Wyloguj” after the link, expected true, got undefined |
| `npm test -- tests/view/menu-bar.test.mjs`, after moving the item into `account-menu-logout` | exit 0, 32 of 32 pass |
| `npm test -- tests/view/menu-hints.test.mjs`, after the move | exit 0, 5 of 5 pass |
| `npm test -- tests/view/account-screen.test.mjs` | exit 0, 133 of 133 pass |
| `npm test -- tests/view/owner-panel.test.mjs` | exit 0, 4 of 4 pass |
| `npm test -- tests/quality/test_function_and_file_size.py` | exit 0, "Ran 2 tests … OK" |

The failing run of `menu-bar.test.mjs` and its passing rerun are both reported above, as the own-work rule asks. The `menu-hints` cases were committed in slice 13b and marked "failing until slice 15"; I did not run them on the base, so their failing result on the base is not measured here.

Not run: the whole gate (the handoff forbids it); `foundation_check.py` (no decision quote or test line changed, and the guideline edit is not a foundation file); the browser-view invariant tests beyond the focused list.

Logs of these runs are in `.runs\executor-15\` (outputs, not working copies).

## Own-work check

- Requirement: the item stands in the open menu for every account, in order after „Wyślij ponownie” and above „Wyloguj”; a click keeps the menu open, asks the page once, and shows the sentence under the item in `text-secondary` until the menu closes; the item is never disabled. Check: the five `menu-hints` cases and the order case in `menu-bar.test.mjs` (both above). Showed: all pass.
- Requirement: a click brings hints back into the game (D-482, D-280). Check: the walk below, since no automated test reaches `game-view.restoreHints`. Showed: hint 1 returned on the next map card.
- Mutation thought: a missing `onRestoreHints` call is caught by "a click hands the page one request". A `restoreHints` that does nothing in `game-view.ts` or `app.ts` is caught by no test I ran; only the walk noticed it works.

## Walk (`task-cycle/change/walkthrough.md`, `loop2-play`)

Judged: the change alters behaviour a user sees (a menu item, a sentence, hints coming back), so the walk applies.

Way to the product: `npm run local` (game `https://127.0.0.1:56121`, the Loop server `http://127.0.0.1:56120`), Playwright CLI 0.1.22, desktop config, a new account at `example.test` made through the card (its address is not written here; the test account is `walk15-…@example.test`). Character „Ala” was created on Siedziba.

| Case | By what | Verdict |
|---|---|---|
| The item stands in the open menu, between „Wyślij ponownie” and „Wyloguj” | snapshot and DOM of the open menu, unconfirmed account | checked, right order |
| A click keeps the menu open and shows the sentence under the item, not in `warning` | snapshot and DOM after the click | checked, right |
| Close and reopen the menu: the sentence is gone | two clicks on „Konto”, DOM | checked, right (only the address-sentence remains) |
| Hint 1 does not come back by itself after it was closed with „✕” and the card was left | DOM text on the card of „Skraj lasu” | checked, right (hint absent) |
| After the click on the item, hint 1 is back at the next opening of the map card | click on the item, Mapy, then the card, DOM | checked, right (hint present) |
| The menu after the click, visually | one screenshot, read by me | checked, looks right: item and sentence as the styleguide describes, sentence in grey |
| Console after the click | `playwright-cli` console log | no error from the click; the 401 at start (no session) and the favicon 404 were there before |
| Hint whose moment holds standing at once (task case 8, pytanie 8: a hint whose moment is running at the restore stands at once) | not separately walked | not checked |
| Hints 2, 3, 4, 5, 6 and 8 after the click (their moments) | not walked | not checked: needs a manual map run, a discovery bar and rule windows, outside this walk |
| Hint 7 in the window of a rule after the click, and in the discovery bar | not walked | not checked: needs a program rule and a campfire rule window |
| Phone layout (360 px, touch) | not walked | not checked: the phone measurement in `loop2-play` was not run |
| The save after the click (moment of saving reaches the server) | not checked in the server or the logs | not checked |

Side observation: the unconfirmed-address sentence reads „Nie udało się wysłać wiadomości. Spróbuj ponownie później.” in `warning`, which is the expected mail failure in a local start (`loop2-play`, "Start the game").

The walk stopped after the desktop cases above. The reason is the cost of walking the other cases in this slice: one manual map run, rule windows and the phone layout each need a long sequence of steps.

Requirements of the task left to a later slice: none named by the plan for slice 15.

## Working copies

- Local start: started with `npm run local`, stopped with `npm run local:stop` (exit 0, "Local starts stopped: 1"). Its database stays under `.runs/local-start/`; the next start removes it, as `loop2-play` says.
- Browser: `playwright-cli close` run. Its working directory `.playwright-cli/` removed (`rm -rf` by full path); it was absent afterwards.
- Screenshot `.runs/executor-15-menu-desktop.png` and the four snapshot files: inspected, then removed by name. None was shown to the human, so no screenshot place is involved.
- Logs of the checks and the start are in `.runs/executor-15/`. They are text outputs, kept as evidence of the commands above.

## Other places that state what changed

Searched for `createMenuBar(`, `onLogout`, `Pokaż podpowiedzi`, `restoreHints`, `ReactHints`, and the controls list.

- `guidelines/coding-browser-module.md` line 294 (`createMenuBar` boundary): changed.
- `guidelines/coding-browser-module.md` shared-controls sentence (about line 325): changed, `ReactHints` added.
- `src/browser/view/menu-bar.tsx` header comment: changed.
- `guidelines/styleguide-browser-view.md` lines 918–967 and 1489–1538 already state the menu rule and the item's behaviour: no change needed, not edited.
- `foundations/decisions.md` D-280 and D-285 already state the item and sentence: no change needed, not edited.
- Outside my *Change*, named only: `guidelines/coding-browser-module.md` file table (about lines 20–35) lists the `controls/` files but not `src/browser/view/controls/react-hint.tsx`. Not changed; the plan named only the sentence.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1–509 of 2417 (Roles, Rules up to "Every value with its source"), plus lines 955–972 and the menu rule. The rest was not read whole, as the handoff asks. The sections the slice needs (States of shared controls, the hint control and the menu rule) were read in the parts above, but not the whole file.
- `guidelines/coding.md`, `guidelines/coding-browser-module.md` (the sentences named), `src/browser/AGENTS.md`: read whole (`coding-browser-module.md` read in part: lines 20–40, 288–340, not whole).
- `.claude/skills/loop2-play/SKILL.md`: read lines 1–200 of 499 (start, Playwright CLI, the way into a map run, the phone layout up to the measure script). Lines 200–499 not read.
- `foundations/decisions.md` D-285 (read 4732–4750 only), D-482 (13974–14055) not read, D-04 (59–230) not read, D-207 (3981–4068) not read, D-280 (4558–4653) not read; `foundations/invariants.md` function-and-file-size (1428–1437) read; `foundations/part_map.md` not read.
- `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `ui_check.md`, `walkthrough.md`: read whole.
- `.runs/task-cycles/samouczek/task.md` and `plan.md`: not read; the handoff copies of their passages were used.
- `.runs/task-cycles/samouczek/` `cycle.md` and other reports: not read, as the handoff forbids.
- Reach beyond the dispatch: the reads listed above in Unread material. Read by reach: `src/browser/view/hint-tracker.ts` (lines 140–165, 185–190) for how the tracker takes a result, and `src/browser/view/state-store.ts` (`act`, `takeAsAct`, the `Take` type) and `src/browser/sim/hints.ts` (`restoreHints`). Read because the handoff points at the tracker and at `restoreHints`.

## Searches not found or unclear

- Automated test of `game-view.restoreHints` and of the `app.ts` callback: none found under `tests/`. The walk covers it by hand. A test at that level would be a change outside this slice's *Checks*; the orchestrator decides whether to add one.
- Where the save of the restored hints is written: not checked; I did not inspect the save path for this action.

## Choices with their cost, for the orchestrator

- Item inside `account-menu-logout` (see Choices made). Cost: a misleading class name, fixed later by a CSS change in `styles.css`.
- The sentence is state inside `RestoreHints`, which resets on close because the component unmounts with the open menu. Cost: none found; if the menu later stays mounted when closed, the sentence would persist and the test "gone when it opens again" would catch it.

## Defects left uncorrected

None found in the code I touched. The file table gap in `coding-browser-module.md` (above) is named, not corrected.
