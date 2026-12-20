# Executor report — slice 18 (the screen Wiedza draws the new view)

**Status:** done with concerns

**Commit:** `18c0ef77` on `task/wiedza` (on top of the slice base `2cece7d1`). Files: 9 changed, 125 insertions, 506 deletions. Staged and committed by path.

- `src/browser/view/knowledge-screen.tsx` — rewritten (-174 +…): the boundary `createKnowledgeScreen` now draws the view of `knowledge-view.tsx`; the old `KnowledgeView`, `ThingWords` and the old areas are gone; the `seen` field of the return is removed.
- `src/browser/view/knowledge-entry.ts` — `seen` field removed from the instance (-2).
- `src/browser/view/knowledge-trees.tsx` — outside the *Change* (see concerns): optional `fresh` prop, plaque „nowe” in a new tree's row (+18/-…).
- `src/browser/view/knowledge-view.tsx` — outside the *Change*: passes the new trees to `KnownTrees`; header comment updated (+8/-…).
- `tests/view/knowledge-screen.test.mjs` — deleted (322 lines).
- `tests/view/knowledge-view.test.mjs` — +2 cases: the tree-row plaque (D-534), the boundary draws the frame (D-531); header comment updated (+47).
- `tests/view/knowledge-entering.test.mjs` — `instance.seen` checks replaced by checks of the plaques drawn (19 lines).
- `tests/view/knowledge-trees.test.mjs` — outside the *Change* (see concerns): 4 spots changed (tab-bar counters instead of the old area headings; header reference to the deleted file).
- `tests/view/account-screen.test.mjs` — outside the *Change* (see concerns): class names `knowledge-screen` → `knowledge-view`, `knowledge-screen-host` → `knowledge-view-host`; a tab press added in one case.

## Concerns (for the orchestrator)

1. **Files outside the *Change*.** `knowledge-trees.tsx`, `knowledge-view.tsx`, `knowledge-trees.test.mjs` and `account-screen.test.mjs` were changed, and the *Change* list does not name them. Causes:
   - `knowledge-trees.test.mjs`: its two cases checked the old right area (area heading, „3 drzewa”, „1 poznana rzecz”, `.knowledge-screen` taken down). The requirement that drops them is task item 1 (no area headings) and D-416; the slice's *Checks* name this file, so it had to pass. The trees' cases themselves are unchanged.
   - `account-screen.test.mjs`: `shownScreen` and one case identified the screen by the class `knowledge-screen`/`knowledge-screen-host`, which the view no longer carries (the view's classes are `knowledge-view`/`knowledge-view-host`). Two cases failed for that reason; the fix is the class rename plus, in one case, a tab press, since the trees now stand under the tab „Umiejętności”.
   - `knowledge-trees.tsx` + `knowledge-view.tsx`: the walk found that a new tree's row carried no plaque „nowe” (D-534, task item 6; the handoff's walk covers items 1, 2, 3, 6, 8). Corrected with a test at view level (see Walk, case 2). This is a Slice 17 gap or a plan gap; please confirm it belongs to this slice.
2. **Public push of a screenshot.** The walk's screenshot was pushed to `github.com/mariusznazar/screenshots`, branch `loop2/wiedza`, commit `626be5f76b055d2a4889f3840862c6dceb7c7178`, per `.claude/skills/loop2-play/SKILL.md` "Show a screenshot to the human" and D-418/D-419. The commit carries the private author address (the rule for the `mariusznazar` account). The image shows only the made-up account's screen.
3. **Foundation check: 2 errors left**, both in `tests/view/knowledge-lines.test.mjs:68` and `:110` ("the quotation stands in no binding sentence of `D-416`"). These are the expected ones until Slice 21 per the handoff; the four errors of the deleted `knowledge-screen.test.mjs` are gone.

## Checks (command — exit code)

Red runs (test first, the case of the boundary, then the tree-row case):
- `npm test -- tests/view/knowledge-view.test.mjs` — exit 1 before the boundary existed (`.tab-bar` null — the old view was drawn); exit 1 again for the tree-row case (`expected [null,"nowe"], got [null,null]`) before the fix.

Runs after the changes:
- `npm test -- tests/view/knowledge-view.test.mjs` — exit 0 (10 pass).
- `npm test -- tests/view/knowledge-entering.test.mjs` — exit 0 (5 pass).
- `npm test -- tests/view/knowledge-trees.test.mjs` — exit 1 first (2 old-area cases), then exit 0 (5 pass) after the edits above.
- `npm test -- tests/view/screen-registry.test.mjs` — exit 0 (15 pass).
- `npm test -- tests/view/account-screen.test.mjs` — exit 1 first (2 cases, class names), exit 1 second (1 case, tab press needed), exit 0 last (135 pass).
- `npm test -- tests/view/knowledge-controls-look.test.mjs` — exit 0 (extra).
- `npm run build` — exit 0 (before the walk and after the fix).
- `npm run typecheck` — exit 0.
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` — exit 1, 2 errors (see concern 3); no other error.
- Not run: the full gate `npm test` with no file (held back by the human's instruction); `python -B .the-way/instruction-files/check_instructions.py` (not part of the slice's checks).

Mutation in the head, not run as a tool: a wrong `seen` count or a missing `fresh` prop would fail `knowledge-entering`'s plaque cases and the tree-row case; an empty return from `createKnowledgeScreen` would fail the boundary case.

## Walk of the running product (task-cycle/change/walkthrough.md)

Judged: the change alters what a user sees (the screen Wiedza), so the walk was made. Way: `npm run local` (game on `https://127.0.0.1:53027` for the final run), Playwright CLI 0.1.22, a made-up account `wiedza-check@example.test`, character „Agent”. Desktop at 1280 × 720 without touch (`playwright-cli open`); phone at 360 × 740 with touch (`--config=.playwright/cli.phone.config.json`). The measurement of the phone layout is the one in `loop2-play` SKILL.md, run as written.

Plan and verdicts:
1. **New game, 1280 × 720 (desktop).** One tab „Czynności” with counter 1, pressed; no dot, no plaque; tile „Eksploruj”; title „Wiedza” at 24 px; the sentence. Old look: 0 elements. **Verdict: passed** (checked in the browser on the rebuilt game).
2. **Game with discoveries since the last visit, 1280 × 720 (desktop).** The state was composed with `compose-state.mjs`, its `knowledgeSeen` set to zero for the first entering, sent with `PUT /api/saved-game` (200), reloaded, and Wiedza entered by address. Result: four tabs, each with a dot (4 dots); the entering tab „Czynności” (first with something new); 18 plaques on the 19 action tiles (Eksploruj is seen); tab „Umiejętności” with „12 drzew”; the twelve tree rows. **First run: the twelve tree rows carried no plaque → defect (see Defects).** After the fix each of the twelve rows carries „nowe”. **Verdict: passed after the fix.**
3. **Next entering, 1280 × 720 (desktop).** Left the screen by address (`#/`) and entered again (`#/wiedza`) after 2 s for the save: no dot, no plaque, no tree plaque; „Czynności” pressed with counter 19. **Verdict: passed.**
4. **Phone, 360 × 740 with touch: bar of tabs.** Tab bar `position: sticky; top: 0`; after `window.scrollTo(0, 300)` (the page stops at scrollY 196) the bar stays pinned at 4 px from the top (the 4 px is the room the tabs keep for the focus ring, as the skill's measurement note says). Tapping „Umiejętności” with a touch tap pressed it and scrolled the tab strip sideways (`scrollLeft` 101); the strip has a left fade and chevron in the screenshot. **Verdict: passed.**
5. **Phone measurement (SKILL.md, measure script), state after the tap on „Umiejętności”.** `scrollsToTheSide: false`; `contentWiderThanItsBox`: the bar and its contents (`div.tabs` 453 > 352, the scrolling strip, allowed), `knowledge-view` 348 > 344 (the 4 px ring), `main.app-main`/`game-view` 348 > 344 (the shared page, skill note); `outsideTheWindow`: the fourth tab „Umiejętności 12 drzew” spanning 331..453, inside the sideways strip (allowed, scrolls in its frame); `controlsSmallerThan48: []`. **Verdict: passed**, the strip's behaviour reads as allowed by D-276/D-396.
6. **Phone, the screenshot of the trees tab.** Taken, looked at, pushed (see Concerns 2): title, sentence, four tabs with counters, the trees tab with rows and collapsers, no plaques (second entering). **Verdict: passed by eye; a sign only, not a measurement.**
7. **Old look in every state checked** (cases 1–6): `.knowledge-areas`, `.knowledge-area-head`, `.knowledge-group`, `.knowledge-understanding`, `.knowledge-skills`, `.knowledge-screen`, `.knowledge-thing`, `.knowledge-tree` — all 0. **Verdict: passed.**
8. **Phone, first entering with dots and plaques (case 2 on 360 px): not checked.** A state with zero counts seen could not be kept after a reload: the page's save after my PUT restored the counts (I did not establish why: possibly a save of the page's own state on reload). The phone layout of the plaques and of the tree-row plaque at 360 px is therefore not measured. Reason: the way to seed the state; not a product fault I could show.
9. **Phone, 1100 px and 1280 px return, Firefox and Edge:** not checked. Reason: not in the handoff's walk; not needed for the cases above.
10. **Tile click and card:** not in this slice (later slices). Not checked.
11. **Side observation (not corrected):** in the signed-in desktop session, a click on the menu-bar link `a[href="#/wiedza"]` (a real pointer click by role, and an element `click()`) did not change the address, while `location.hash = '#/wiedza'` did. Also, the Wiedza tab bar's `element.click()` did not switch the tab while a real pointer click did. I did not find the cause; it may be the session state or a product fault. Also the first page load logged one `401` on `/api/account` (before the sign-in).
12. **What I did not check:** keyboard focus, the screen's entrance by a click on the bar (see 11), motion (no animation in this slice), the console saved to a file (not saved; `.playwright-cli` removed).

**Requirements left to a later slice:** the card of a thing (item 4 of the task's *To do*), the old areas' stylesheet rules (Slice 21), the tile's click.

**Errors outside the task's scope:** none found beyond item 11 (unclear cause).

## Defects

- **Found and corrected:** a tree gained since the last visit had no plaque „nowe” in its row (D-534; task item 6). Fix: `KnownTrees` takes `fresh` (`knowledge-trees.tsx`); `knowledge-view.tsx` passes the trees `isNew` from `knownTabs`. Test: `tests/view/knowledge-view.test.mjs`, case „a tree gained since the last visit carries the plaque „nowe” …”, failing first with `expected [null,"nowe"], got [null,null]`.

## Unread material

- `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `ui_check.md`, `walkthrough.md`: read whole.
- `guidelines/styleguide-browser-view.md`: read whole (two reads, 1748 lines).
- `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`: read whole.
- `.runs/task-cycles/wiedza/task.md`: only the lines the handoff names (27–29, 32, 34, 48–50, 144).
- `.claude/skills/loop2-play/SKILL.md`: read lines 1–103, 104–281, 403–474, 489–541, 599–614. **Not read:** 282–402 (Read the console; Save the console and the chronicle), 475–488 (Read motion from a stream of frames), 542–598 (Where the CLI fails: Playwright MCP), 615–end (What this start cannot check). The console was not saved (see Walk 12).
- Foundation: `D-534` read whole; `D-416`, `D-531`, `D-535` and `D-532`/`D-533` **not read whole** (only the sentences the tests quote, read through the tests and by grep). The handoff's "Foundation entries, rows 1, 2, 11" I could not match to a table (see below).
- `src/browser/view/knowledge-lines.ts`: read lines 180–331 only (the tab and tree functions); the rest not read.
- `src/browser/view/knowledge-kind-tab.tsx`: first 40 lines only.
- `src/browser/view/knowledge-trees.tsx`: read the parts I changed and the list component; not the branch rows.
- `tests/view/knowledge-screen.test.mjs`: read whole before deleting it.
- `tests/view/knowledge-trees.test.mjs`, `tests/view/account-screen.test.mjs`: read only the cases and helpers I changed, plus the `shownScreen` helper.
- `.claude/skills/loop2-play/compose-state.mjs`: run, not read.

## Searches not found or unclear

- `python3` is not on this computer (the Windows alias); `python` (3.14) is, and is used for the foundation check.
- "Foundation entries, rows 1, 2, 11" (handoff, *Walk* of slice 18): I could not find a table with rows of that number in `foundations/decisions.md` or the handoff's own text; the rows are named in the handoff as rows 1, 2, 11, but no list of them is in the given material. I used the entries the tests quote (D-416, D-531, D-534) instead.
- The menu-bar link navigation (Walk 11): not explained.
- The phone first-entering check (Walk 8): not done for the reason given.
- D-416's "Its left area is as in the predecessor game, loop" and the groups' cases: the old area's requirement is dropped by task item 1; I did not verify whether D-416's current text still names the groups (read only through the tests).

## Other places that state what changed

Searched: tracked files with `rg -n "knowledge-screen|Slice 18|createKnowledgeView|createKnowledgeScreen"` (`git ls-files`, `.the-way` excluded), and the stale references found:

- `src/browser/view/knowledge-view.tsx`, header lines 9–11: said „Slice 18 puts it in place of the screen `knowledge-screen.tsx`” — **changed** (outside the *Change*) to name the boundary `createKnowledgeScreen`.
- `tests/view/knowledge-view.test.mjs`, header lines 5–6: said the screen was not yet drawn by the page — **changed** (in the *Change*'s file, header only).
- `tests/view/knowledge-trees.test.mjs`, header line 6: named the deleted `knowledge-screen.test.mjs` — **changed** to `knowledge-view.test.mjs` (outside the *Change*).
- `tests/view/account-screen.test.mjs`: `shows("knowledge-screen")` and `knowledge-screen-host` — **changed** to `knowledge-view` and `knowledge-view-host` (outside the *Change*), with a tab press in one case.
- `guidelines/styleguide-browser-view.md`, line 1663 (section "The screen Wiedza"): "Plik: `src/browser/view/knowledge-screen.tsx` … — obszary, grupy rzeczy, drzewa, linia stopni" — **named, not changed**: the file now holds the boundary, and the section's list of areas and groups is stale; Slice 21 or the styleguide maintenance should take it.
- `guidelines/coding-browser-module.md`, line 54 (status `copy` of `knowledge-screen.tsx`): **named, not changed**; the status may need a review after the boundary change.
- `src/browser/knowledge-screen.css`: the stylesheet of the old areas stays, as the handoff says (Slice 21); its header comment (line 235) names `knowledge-view.tsx` and is still right.
- `src/browser/view/knowledge-kind-tab.tsx`, line 4, and `knowledge-trees.tsx`, line 8: name `knowledge-screen.css` — still true (the stylesheet exists).
- `tests/view/knowledge-lines.test.mjs`, lines 68 and 110: quotations the foundation check flags (see Concern 3) — **not changed** (Slice 21).

## Own-work check (SKILL section 3)

- **Requirement most likely not met:** the screen draws the frame with the counts it is given, and every new thing and tree shows its plaque and its tab its dot (task items 1–3, 6, 8; D-531, D-534).
- **Check that would catch it:** the walk (cases 1–3, 5, 7) on the rebuilt game, plus the focused test cases (`knowledge-view`, `knowledge-entering`, `knowledge-trees`, `account-screen`).
- **What it showed:** the tree-row plaque missing (fixed, with a test); all other cases passed. The phone first-entering check was not done (Walk 8).
- **Failed then passed on rerun:** the focused tests failed in their first runs for the reasons above (old-area assertions; class names; a tab press), each fixed in the test or the view; the reruns passed. Both runs are in the Checks list.

## Working copies

- `.runs/executor-18/` (logs and probe scripts): removed.
- `.runs/screenshots/` (the clone of `mariusznazar/screenshots`): removed; its pushed branch `loop2/wiedza` stays on GitHub (see Concerns 2).
- `.playwright-cli/` (session files, state documents, the measure script, the screenshot): removed.
- `.runs/local-start/` (the local start's database, with the made-up account): removed after the stop.
- `dist/` (build output) stays, as a normal build.

## Screenshot link (for the request)

![Wiedza na telefonie 360 px: zakładka Umiejętności, lista drzew, pasek zakładek przewija się w bok](https://github.com/mariusznazar/screenshots/blob/626be5f76b055d2a4889f3840862c6dceb7c7178/loop2/wiedza/wiedza-phone-trees.png?raw=true)

## Choices made

- `createKnowledgeScreen` wraps `createKnowledgeView` (keeps the view's element, `update`, `focus`, `dispose`). Rejected: moving the view's component into `knowledge-screen.tsx` — that would duplicate the boundary and touch `knowledge-view.tsx`'s test, which calls `createKnowledgeView`. Cost if wrong: one extra layer; no behaviour difference.
- The entering test checks the plaques drawn (through the element) instead of an exposed `seen` field. Rejected: a spy or a test seam in `createKnowledgeScreen`. Cost if wrong: the test reads the screen's drawing, not the entry's hand-over; the header of the file says so.
- The plaque word `nowe` is written as a literal in `knowledge-trees.tsx`. Rejected: exporting `NEW_PLAQUE_WORD` from `react-button.tsx` (one more file outside the *Change*). Cost if wrong: two copies of one word.
- The trees cases in `knowledge-trees.test.mjs` now read the tab's counter instead of the old areas. Cause: task item 1 and D-416 (no area headings). The tree rows, branches and steps are unchanged.
