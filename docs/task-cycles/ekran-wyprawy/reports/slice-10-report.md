done with concerns

# Slice 10 report — the badge over the mage's head: the words of the action and its place in the frame

Base: `921e86b1`. Branch `task/ekran-wyprawy`. Tree clean after the commits.

## Commits

- `7147af02` test: the words of the badge over the mage's head ... failing until the badge draws them (new `tests/view/scene-badge-words.test.mjs`)
- `e8617210` feat: the badge over the mage's head draws beside its icon the name of the action and its target in small letters, the bar after them, and moves inward where the mage stands near the edge of the frame

## Files changed (added / removed lines, base..HEAD)

- `src/browser/view/scene-picture.ts` 34 / 9 — `SceneBadge` type with `words`, `badgeWords(action)`, `badgeOf` returns it.
- `src/browser/view/scene.tsx` 60 / 6 — `Badge` draws icon, `.scene-badge-words`, bar; `inwardShift`, `keepInFrame`, `useKeptInFrame`.
- `tests/view/scene-badge-words.test.mjs` 246 / 0 (new, written first).
- `tests/view/scene-picture.test.mjs` and `tests/view/scene.test.mjs`: outside the slice's *Change*, adapted, see "Concerns" 1 and 2.

## Checks (command, exit code)

| Command | Exit |
|---|---|
| `npm test -- tests/view/scene-badge-words.test.mjs` before the code (first run) | 1 — 4 of 5 failing on the words/structure/shift assertions (`expected "Zbierz · patyk", got undefined`; `expected ["icon","words","bar"], got ["icon","bar"]`; `at the left edge: expected 11, got 0`; `at the right edge of the large frame: expected -11, got 0`). The fifth case, "no words in a wait, a fight, after the end", passed (it is a guard: there was no badge then either) |
| `npm test -- tests/view/scene-badge-words.test.mjs` after the code | 0 (5 pass) |
| `npm test -- tests/view/scene.test.mjs` | 0 (75 pass); it failed once after the code, see Concerns 1 |
| `npm test -- tests/view/scene-picture.test.mjs` | 0 (81 pass); it failed once after the code, see Concerns 2 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 (2 tests, OK) |
| `npx eslint src/browser/view/scene-picture.ts src/browser/view/scene.tsx tests/view/scene-badge-words.test.mjs` (and the two other test files) | 0 |
| `npx prettier --check` the same files | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors). The first run, with `decision:` lines whose quotation did not begin a sentence of D-320 / D-349, gave exit 1 and 6 errors; fixed, rerun 0 |
| `npm test -- tests/view/run-screen.test.mjs` and `tests/view/scene-otulina.test.mjs` (tests that touch the scene; not in *Checks*) | 0 and 0 |

Not run: the full `npm test` (held back, WAY-160).

For each test that failed after my change, its result on the base: `scene.test.mjs` "the scene is a picture ... no text" and `scene-picture.test.mjs` "the badge shows the icon of the action ... for each action" and "the mage bends while it gathers ..." all passed on the base (they were green at `921e86b1`; I ran the three files after my first code edit and saw them fail only then); they are failing checks of my slice and I fixed them as below. I did not make a separate run on a worktree of the base: the failing assertions are the ones the change reaches (words text on the scene; actions built without the target their kind names), so the base result is "pass" by the state at my start, not by a second run.

## Choices

1. Words composed in `badgeWords` of `scene-picture.ts` from the parts of `actionSentence`: name from `ACTIONS[kind].label`, target from `RESOURCES[...].name` / `ITEMS[...].name` lowered with `toLocaleLowerCase("pl")`, joined by „ · ”; the predicates `namesResource` (rule-sentence.ts) and `namesItem` (item-target-pick.ts) decide whether an action names a target. The three actions whose name carries the target (`walkToCampfire`, `craftCampfire`, `lightCampfire`) name no resource and no item, so they stand by their label as it is. Rejected: deriving the words by cutting the output of `actionSentence` at „ — ” (breaks on the three labels that hold „ — ”), and a new `actionParts` helper in `rule-sentence.ts` used by both (the file is outside my *Change*; see Other places, repeat).
2. The edge clamp is an own hook, `useKeptInFrame`, in `scene.tsx`, called by `Badge` (the function `Scene` was not touched; it stays at its 185 lines). It reads the layout, not the animated rectangle: badge `offsetLeft` + carrier `offsetLeft` against the frame's `clientWidth`, which a walk's CSS animation (`translate` of the carrier) does not move, and sets `translate` on the badge element alone (nothing else of the scene sets it). It runs after every commit of the badge (layout effect without a list of dependencies, as the guideline allows for such a case) and on `resize` of the window (effect with cleanup, `[ref]`), so a paused scene follows a resized window. Rejected: CSS only (the badge's width is not known to CSS; the stylesheet is Slice 20's), measuring `getBoundingClientRect` (it is moved by a walk in progress).
3. During the 640 ms walk the badge keeps the shift computed for the place the mage walks to; at the start of a walk from a far edge it may stand slightly off the frame for the first frames. Not corrected: it needs an animated shift in the stylesheet (Slice 20) — a guess that this is acceptable, not checked in the browser.
4. The test of the clamp gives jsdom the measures a browser would (`offsetLeft`, `offsetWidth`, `clientWidth`) by `Object.defineProperty` on the case's window; jsdom lays nothing out, so the test replaces only what is outside (the layout engine). The real layout was read in Chromium, see the walk.

## Own-work check (WAY-164)

Requirement most likely not met: To do 7, third bullet, "the wider badge stands whole inside the frame, moved inward instead of cut". Check: the jsdom cases (left edge +11, right edge −11, inside 0, a carrier not at 0 +25, resize −75) and, in the real browser at 1280 × 720 (page area 1280 × 720, scene 672 × 304 at 33,137), a script that gave the badge a nowrap row width and long words and put the carrier at the left (0 %), middle and right (81 %) of the frame, with a `resize` event after each: result `[badge width 363, gap left 0 / gap right 309, translate none]` at 0 %, `[309, 0, "-235px"]` at 81 %, `[269, 40, none]` at 40 %; and with the badge's own start moved to −60 px at 0 %: `[0, 309, "60px"]`. So both edges are kept in the frame and a badge inside is left alone. Mutations thought through: a wrong sign of the shift (caught by 11 / −11), a shift where the badge lies inside (caught by 0 and 40 %), no re-placing on resize (caught by the resize case), words dropped or joined with another separator (caught by the table). Not caught: lowering the target (`toLocaleLowerCase`): the data names are already small letters, so removing it passes; the behaviour then rests on the data, not on a test. The equality boundary (badge ending exactly at the edge) has no case.

## The walk (`walkthrough.md`)

The change alters what the user sees: the badge over the mage's head gets words. Place: Chromium of Playwright CLI 0.1.22 on Windows 11, `npm run local` at `https://127.0.0.1:52416`, page area 1280 × 720 (`innerWidth` 1280, `innerHeight` 720), a made-up account at `example.test`, a character „Agent”/„Ala”, map „Las”. States composed with the functions of the simulation (a knowing game, one program of chosen rules, sent by `PUT /api/saved-game`), because a new character's program is empty and waits.

The slice's Goal walks "the words per action"; the look (words in `text-strong` at their own size, the bar of 6 px) and the walk of To do 7 are Slice 20's. The badge in the browser still has the old column layout of the stylesheet (icon over bar) with the words between; that is not a fault of this slice.

| Case | By what | Verdict |
|---|---|---|
| „Eksploruj” beside the icon of an action with no target | browser, page text and `.scene-badge-words` read by `eval`, plus a screenshot looked at | pass: `Eksploruj`, icon of binoculars, bar under it; the screenshot shows icon, word and bar in the badge on `panel` |
| „Zbierz · patyk”, name · target in small letters | browser, 118 reads at 16× | pass: `Zbierz · patyk` |
| „Zbierz · jagoda” | browser, 30 s at 16× | pass |
| „Wędruj” | browser | pass |
| „Wytwórz — ognisko”, the name carrying the target by its name | browser, 11 reads | pass: `Wytwórz — ognisko`, no „ · ” added |
| „Idź — ognisko” and „Zapal — ognisko” | browser | unchecked live: my programs did not reach those actions (the first rule matched and the character waited; two attempts, ~15 min). They are checked in jsdom by `scene-badge-words.test.mjs` (both words as the data's names) |
| „Idź · {zasób}”, „Zjedz · …” and the other verbs with a target | browser | unchecked live (not reached by the programs I wrote); the item verbs and `walkTo`, `patrol`, `sense` are in the jsdom table |
| Badge inside the frame at the real layout positions | browser: `getBoundingClientRect` of the badge against `.scene` | pass at every place the programs reached: gaps 94–586 px left, 30–474 px right, `translate` unset; the mage's edge places at this width never overhang the unstyled badge |
| Clamp at the left and right edge, real layout | browser: scripted as under Own-work check | pass (numbers above) |
| No badge, so no words, in a wait and after the end (death at „Mag zamarzł”) | browser | pass: the end of the run had no `.scene-badge` |
| Phone layout (360 × 740, 1× scene) | not walked | the Goal names 1280 × 720 only; Slice 20 takes over the walk; the phone case where the clamp matters most (moss, mage at the left, scene 336 px) stays for it |
| side observation | — | nothing outside the task; the console showed one error at the first load of the login card (no session yet), not from the scene |

What I did not check: the phone layout; the words of the actions not reached (above); the look (Slice 20); the fast-pace read of the badge after a very quick action change; a screenshot is kept nowhere: the screenshot of the unstyled badge was looked at and not pushed to `github.com/mariusznazar/screenshots`, because the look it shows is Slice 20's and not final.

Requirements left to a later slice: the look of the badge (words in `text-strong` at `--font-size-scene-badge`, the bar of 6 px, one size at both scene sizes, icon/words/bar side by side), the stylesheet comment at `src/browser/run-screen.css:1245`, and the walk of To do 7 at both layouts.

Errors outside the task's scope: none found.

## Concerns (adaptations of tests outside my *Change*, and a foundation gap)

1. `tests/view/scene.test.mjs` "the scene is a picture: hidden from assistive technology, no text, nothing the keyboard reaches" asserted `scene.textContent === ""` (decision lines D-321 and D-272). With the words in the badge it failed with `no text on it: expected "", got "Zbierz · patyk"`. The task expressly changes that: D-320 now puts the words of the action on the scene. I changed the assertion to "the scene's text is the badge's words, or empty where there is no badge", added a `decision:` line quoting D-320, and updated the sentence in the header comment of `scene.tsx`. The test is outside the slice's *Change*; the cause lies in the requirement (To do 7). **The Verification of D-321 still says "the scene holding no control, no text and nothing the keyboard reaches"**, which now disagrees with D-320; the entry is outside my files and should be reconciled by the foundation step.
2. `tests/view/scene-picture.test.mjs` "the badge shows the icon of the action ... for each action" and "the mage bends while it gathers ..." built actions without the target their kind names (`sense`, `drop`, `equip`, `repair`, `renew`, `pressure` without a resource or an item; `eat` without an item), which were never valid `Action`s but did not matter before; the words read the target, so `badgeWords` threw `Cannot read properties of undefined (reading 'name')`. I gave each action the target it names (`TARGETS` extended; `sense` among the resource kinds; the `eat` in the bending test given `berry`). No expectation was weakened. The throwing on an invalid action matches `actionSentence`, which would throw on it too.
3. The plan's *Change* list did not name those two test files; this is a small mismatch (tests of the code the slice changes) and I adapted to the code.

## Other places that state what changed

Searched: the repository (without `.the-way`) by `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n -i` for `badge`/`plakietk*` with `over`/`nad` and `mage`/`głow*`/`head`; and for the words „no text” of the scene.

- Changed (in my files): the header comment of `src/browser/view/scene.tsx` (the badge's three parts, kept in the frame; the sentence "no text or sign stands on it" now names the badge's words), the type comment of `badge` in `src/browser/view/scene-picture.ts`.
- Named, outside my *Change*, not changed:
  - `src/browser/run-screen.css:1245-1256` — the comment of `.scene-badge` still says the icon stands "though no text stands beside it" and the badge is a column of icon over bar; Slice 20's (the look).
  - `src/browser/styles.css:1449` — the comment of the icon mask lists the badge over the mage's head among the places "where no text stands beside it"; it now has text beside it.
  - `guidelines/styleguide-browser-view.md:134` — in the rule "No value in place of a design token" the icon "nad głową postaci" is listed among those with no text beside it, standing in `text-strong`; the foundation step's projected D-43 drops it from that list (task To do 7).
  - `foundations/decisions.md`, D-321 *Verification* (13833-13836) — "no text", see Concerns 1.
  - `foundations/decisions.md:13941`, D-365, "no text stands beside it, as the icon in the badge over the mage's head does (D-320)" — about the plaque of the flying icon; mentions the badge as another icon with no text beside it, now untrue of the badge.
- Repeat (code taken over): the three-line branch of `actionSentence` in `src/browser/view/rule-sentence.ts:164-172` (name; `namesResource` → resource name; `namesItem` → item name) is repeated in `badgeWords` of `scene-picture.ts`, since `rule-sentence.ts` is outside my *Change*. They differ on purpose by the separator („ — ” and a capital for the row, „ · ” and small letters for the badge). The merge — an `actionParts(action): { label, target | null }` helper in `rule-sentence.ts` used by `actionSentence` and by `badgeWords` — needs the orchestrator to send me to `rule-sentence.ts`. Cost if left: two places to change when a new kind of target appears.

## Reaches beyond the dispatch (section 1)

- `foundations/decisions.md` D-321 (Verification only, found by searching the repository for "no text" of the scene after the failing test) — to read the sentence the test quoted; found the conflict named above.
- `.the-way/task-cycle/change/slice.md` and `walkthrough.md`, `ui_check.md` — named by the method.
- `src/browser/run-screen.css:1030-1100, 1245-1300, 1825-1850` and `src/browser/view/item-target-pick.ts:1-30` and `src/browser/sim/action-targets.ts:1-30`, `src/browser/sim/data/{actions,items,resources,scene}.ts` lines about names and places — to know the badge's layout, the carrier and the names of the data; not in the dispatch's ranges.

## Unread material

- `guidelines/coding-browser-module.md`, `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`, `src/browser/AGENTS.md`, `.claude/skills/loop2-scene-art/SKILL.md`: read whole.
- `src/browser/view/scene.tsx`: read whole. `src/browser/view/scene-picture.ts`: read by the ranges the plan names (100-140, 295-325, 390-435, 550-585) plus the badge places found by `grep`; the rest of the 761 lines not read.
- `src/browser/view/rule-sentence.ts`: 1-60 and 160-190 as named; the rest not read.
- `.claude/skills/loop2-play/SKILL.md`: read sections "Start the game", "Operate the game with Playwright CLI", the start of "Check the phone layout", "Compose a game state", "Show a screenshot to the human", "Where the CLI fails: Playwright MCP", "End the check", "What this start cannot check"; not read: the rest of "Check the phone layout", "Read the console", "Save the console and the chronicle", "Read motion from a stream of frames".
- Foundation entries D-320, D-349, D-425: read whole.
- The mock-up `przejscie.html` (outside the repository): not opened; the plan's lines 72–74 / 199 / 164 were given in the task passage, and nothing in this slice's code depends on its values (the look is Slice 20's).
- The passage `frozen-task.md:58-61` was read from the handoff's copy, not from the file.

## Searches not found or unclear

- Foundation row 7 of the handoff ("Foundation entries, row 7 = D-320 (written by the foundation step, commit 33778b83)"): found as the current D-320; the "narrows D-40" relation the task says it loses is gone from it, `Relations: derives from D-291 · derives from D-316 · narrows D-39`. Nothing unclear in it.
- The plan's note that the badge's own component or a hook may hold the clamp: the repository has no existing hook of this kind to copy; `useCardLock` named by the guideline lives in `account-card.tsx`, which I did not open.
- The two actions „Idź — ognisko” and „Zapal — ognisko” in the live browser: not found by the programs I composed (see the walk); the condition semantics of a rule whose action cannot run yet (here "no campfire") were unclear to me — the run waited with "Czeka — żadna reguła nie pasuje".
- `python3` is not on this computer's path in Git Bash (`nie znaleziono Python`); I used Node for the edits.

## Working copies

- `.runs/slice-10/` (my directory: the composing script, the sender, polls, the saved states and one screenshot) — removed.
- `.playwright-cli/` (the CLI's working files, in the worktree root) — removed.
- `.runs/slice-10-*.txt` (the output of my check runs, in `.runs/`) — removed.
- The browser session closed (`playwright-cli close`) and the local game stopped (`npm run local:stop`, "Local starts stopped: 1"). `.runs/local-start/` holds the database of that start, which `loop2-play` says is no leftover.
- `.runs/probe1.txt` and `.runs/slice-1/` in `.runs/` are not mine.

## Sent back: `tests/view/now-frame.test.mjs`

The orchestrator sent me back: "the scene, Teraz and Potem stand in one card with no title" (line 84) failed because the badge's words now stand in the scene inside the card (card text "EksplorujTerazEksploruj…"). I did not run that file in the first pass; it passed at the end of Slice 9, so my change broke it.

Fixed on the current head of the branch, no history rewritten. File changed outside my *Change*: `tests/view/now-frame.test.mjs`, one assertion: the card's text, with the badge's words (`.scene-badge-words`, asserted to be "Eksploruj") taken out, still equals the words of the two rows and nothing else. Commit: see `git log` ("the card of the scene and the rows Teraz and Potem holds, besides their words, the words of the badge over the mage's head").

Exit codes: `npm test -- tests/view/now-frame.test.mjs` 0 (5 pass); `npm test -- tests/view/scene-badge-words.test.mjs` 0 (5 pass); `npx eslint tests/view/now-frame.test.mjs` 0; `npx prettier --check tests/view/now-frame.test.mjs` 0.
