done with concerns

# Executor report, slice 19 (Postać: the tabs „Wyposażenie” and „Umiejętności”)

Base of the slice: `87ca1b0d1b217ba9963d855e4d871aa9b7d43b38`. Worktree `the task's worktree`, branch `task/siedziba-i-postac`.

Concerns (details below): (1) one test outside my *Change*, `tests/view/wearable-words.test.mjs`, had to change, since it is a case of the old heading that the plan's announcement of `character-gear.test.mjs` does not name; (2) the plan says "no card of a section stands in a tab" while the styleguide says the content of the chosen tab stands in a card — I chose one card of the tab, see Choices; (3) the orchestrator's note said the tab bar of Postać was there already, it was not.

## Commits

- `8ff6f428` test: :white_check_mark: the cases of the tabs of Postać, written before their code (tests/view/character-screen.test.mjs +, quotations of D-199, D-445, D-287, D-276 now the written wording)
- `2f7ca0bd` feat: :sparkles: the two tabs (src/browser/view/character-screen.tsx, character-gear.tsx, character-trees.tsx, src/browser/character-screen.css; tests/view/character-screen.test.mjs two focus cases and the act of the registry case; tests/view/wearable-words.test.mjs one case)

Files changed (both commits together, `git diff --stat 87ca1b0d..HEAD`): tests/view/character-screen.test.mjs (rewritten and added cases), tests/view/wearable-words.test.mjs (+3 −1), src/browser/view/character-screen.tsx, src/browser/view/character-gear.tsx, src/browser/view/character-trees.tsx, src/browser/character-screen.css. `src/browser/tokens.css` is in the *Change* and is not changed: the tabs and their cards need no new value (the bar, the cards and the gap are the shared ones of `styles.css`).

## What was made

- `character-screen.tsx`: under the header card a box `div.character-tabs.card-stack` holds the shared `ReactTabBar` and, one per tab, `section.card.character-tab` with `hidden` on the one not chosen. The chosen tab is `useState` of the screen, starting at „Wyposażenie”; „Umiejętności” stands from the first known tree. Both contents stay mounted, so an open pick and open trees stay through a change of tab. The screen is built anew at each entering (`character-entry.ts`, `lives: "while-shown"`, key = number of the character), so each entering — also `#/postac/1` to `#/postac/2` and a return from another screen — opens „Wyposażenie” with no tile chosen and the trees folded; no code of `character-entry.ts` changed.
- `character-gear.tsx`: root `div.character-screen-gear` with no heading and no card; the sentence of D-287 / D-462 is its first child (class `.character-gear-note` kept); exported `gearCounter` = „{n} z {m} miejsc”, n = slots of `character.gear` that are not null, m = the number of slots of `GEAR_SLOTS`.
- `character-trees.tsx`: root `div.character-screen-skills` with no heading and no card; the sentence of D-287 is its first child (class `.character-screen-skills-note` kept); exported `skillsCounter` = „{k} pkt do wydania” with `invites` (accent) while the known trees listed hold k > 0 points, else „{n} drzewo/drzewa/drzew” (`countedName`) in text-label.
- `character-screen.css`: `.character-tabs` (flex column); the rules of the two areas (`.screen.character-areas`, `.character-left` and their phone block) removed; comments of the file brought to the tabs.
- Tests: see below.

## Checks (command, exit code)

Failing test of each kind first (on the slice's base code, tests already written):
- `npm test -- tests/view/character-screen.test.mjs` on the base code with the new and changed cases: exit 1, 11 cases failing for the right reason (assertion: tabs missing `expected ["Wyposażenie"], got []`, heading `h3.section-heading` still in the tab, children of `.character-screen` still `screen character-areas card-stack`, the sentence not first in the tab). First run had a TypeError where a tab element was missing; I made the helpers assert the tab stands, and the second run (`.runs/executor-19/red2.txt`) failed at assertions. The 32 other cases passed.

After the code:
- `npm test -- tests/view/character-screen.test.mjs`: exit 0, 43 pass, 0 fail.
- `npm test -- tests/view/judging-cache-gear.test.mjs`: exit 0.
- `npm test -- tests/view/spell-trees.test.mjs`: exit 0.
- `npm test -- tests/invariants/test_browser_view_token_values.py`: exit 0.
- `npm test -- tests/invariants/test_design_token_sources.py`: exit 0.
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0.
- `node node_modules/prettier/bin/prettier.cjs --check` on the 6 changed files: exit 0. `node node_modules/eslint/bin/eslint.js` on the 5 changed .ts/.tsx/.mjs files: exit 0 (the css is not linted by it).
- `python -B .the-way/elements/common/foundation_check.py`: 20 errors, none about `tests/view/character-screen.test.mjs` or `tests/view/wearable-words.test.mjs` (before: 23, the three of the file were lines 577, 1077 and 1542; the rest belong to other slices, for instance `tests/view/character-parts.test.mjs:256`).
- Other tests that mount the screen, run for the effect of my change: `character-gear-pick`, `character-gear-pieces`, `character-parts`, `character-skills`, `end-question`, `end-window-game`, `screen-focus`, `screen-registry`, `headquarters-screen`: exit 0 each. `wearable-words`: exit 0 after my change of one case.

Failing after my change, with the result on the base (`87ca1b0d`, a worktree of it in my directory, removed):
- `tests/view/character-gear.test.mjs`: exit 1, 5 cases failing on my change — the announced ones (they expect `H3` before the sentence or the tiles, "under the heading"): „the club in the main hand gives …”, „a character in an earning loop has the tiles …”, „a character with no weapon …”, „a counted item on „Plecy” …”, „the tiles of the character of a manual map run …”. On the base: exit 0. Slice 14 makes them pass, as the plan says; I did not change the file.
- `tests/view/account-screen.test.mjs`: exit 1, 4 cases failing (two on the resurrection line, „+ postać” twice), the same on the base (exit 1, 4 cases). Slice 18 owns them, not me.

Not run: the product's full gate (`npm test` with no file), as the handoff says.

## Own-work check (WAY-164)

Requirement most likely not met: „przejście między zakładkami ekranu wejściem nie jest — otwarty wybór miejsca i rozwinięte drzewa trwają przy nim, a każde wejście, także z `#/postac/1` na `#/postac/2`, otwiera „Wyposażenie” z drzewami zwiniętymi” (task point 9). Check written: the case „a change of tab keeps an open pick and the open trees, and a new screen opens „Wyposażenie” …” (jsdom) and the case „each entering of the screen opens „Wyposażenie” …” on the real registry of screens with the real entry (`createScreenRegistry`, `createCharacterEntry`; the other screens stand-ins), where the screen is left on „Umiejętności” with a tree open, the address goes to character 2, then to Siedziba and back. Both passed; the same in the running game (walk cases 3, 4). Also checked in the browser that a pick opened on `#/postac/1` is not there after `#/postac/2` and back to `#/postac/1`.

## Walk (`walkthrough.md`)

The change alters what a user sees (tabs on the screen Postać), so the walk was made. Where: Chromium through `playwright-cli` 0.1.22, `npm run local` (HTTPS, `https://127.0.0.1:62029`), a made-up account `walk19@example.test`; computer layout at 1280 × 720 without touch, phone layout at 360 × 740 with touch (`.playwright/cli.phone.config.json`, `tap`). States composed with the simulation's own functions (`.runs/executor-19/compose.mjs`, checked with `loadSavedGame`) and sent through the page's save request: two characters Ala and Ola, five known trees; variants: points (Ala: 3 + 3 points, a stick in the main hand and a bandage in a pocket), no known tree, an earning loop of Ala, an unfinished manual map run of Ala, and no points.

What I did not check: Firefox and Edge and a real phone (the skill says a person does those); the keyboard order on the tabs in a real browser (Tab and Enter on a tab button is the behaviour of the shared tab control, untouched); motion of the figure; the layout of the content of the tabs beyond what the *Goal* keeps (the two columns of „Wyposażenie” and the new rows and tiles of „Umiejętności” are for slices 14 and 15); „Wskrzeszenia” plaque and the header card (slice 13). On the way I saw nothing outside the task.

| Case | By what | Verdict |
|---|---|---|
| 1. Entering Postać from Siedziba opens „Wyposażenie” with „2 z 9 miejsc” under its name; the tab is chosen, its card shown, the other hidden | computer layout, link „Ala” of the card, state read by script (`probe.js`) and a screenshot | right: `Wyposażenie 2 z 9 miejsc` pressed, panel `display: block`, other `display: none`; no `h3` in either |
| 2. „Umiejętności” with „6 pkt do wydania” in accent, the character having 3 + 3 points | same | right: counter colour `rgb(232, 168, 56)` (accent); the tab text-label colour `rgb(163, 145, 124)` on the other counters |
| 3. Pick open on the main hand, tab changed to „Umiejętności”, a tree opened, tab changed back and again | computer layout with `click`, phone layout with `tap` | right in both: the pick stays (hidden on the other tab), the tile stays selected, the open tree and its 4 branches stay |
| 4. Address `#/postac/1` to `#/postac/2` and back, from „Umiejętności” with a tree open and a pick | computer layout, `location.hash` | right: each entering shows „Wyposażenie”, pick null, 0 open trees, name Ola / Ala |
| 5. Counter of trees with no points: „5 drzew” in text-label | computer layout, state without points | right (`Umiejętności 5 drzew`, text-label colour); the forms „1 drzewo”, „4 drzewa” by the case of the test only |
| 6. A character with no known tree: only „Wyposażenie” | computer layout | right: one tab, no card of skills |
| 7. An earning loop: sentence „Postać jest w pętli. Zmiana działa od następnego przejścia.” at the top of „Wyposażenie” right under its tab, before the tiles | computer layout, state and screenshot | right: first thing of the card; role text-secondary read by the test |
| 8. An unfinished manual map run: the D-287 sentence at the top of both tabs, the tiles disabled; another character has none | computer layout, state read by script; screenshot | right: gear note first, skills note first, `rgb(184, 169, 150)` (text-secondary), 9 tiles disabled; Ola has neither |
| 9. The phone layout of the tabs: nothing scrolls to the side, no text crosses its frame, controls not under 48 px | phone, `phone-measure.js` in four states (gear with a pick, skills with a tree open, gear with the sentence of the run, skills) | right: `scrollsToTheSide` false, `outsideTheWindow` empty; `contentWiderThanItsBox` holds only the two picture boxes of the figure (the clipped sheet, as the skill says); `controlsSmallerThan48` is empty in the gear states and holds the five collapsers of the trees, 40 × 40, which the styleguide gives the 48 px target by the row they stand in (D-396, D-500), as before my change |
| 10. The console | `playwright-cli console debug` | no line `uncaught` or `saved-game-load`; saved in `.runs/checks/slice19-console.txt` and `slice19-console-files.txt` |
| 11. Side observation | — | nothing noticed |

What fell wrong: nothing in the walk. Requirements left to later slices: the two columns of „Wyposażenie” (360 px and the rest, D-461's pick beside the tiles) and the row of a tree in new columns — slices 14 and 15; in the walk the gear tab in the computer layout stands as the old content did, the figure in the middle of the full width and the pick under the tiles.

Screenshots shown to the human, in the public repository `github.com/mariusznazar/screenshots`, branch `loop2/siedziba-i-postac`, commit `0073c4152074193c96ffa8cf9de4f749bfef1884` (made-up account only, no real address or token on them):
- ![Postać, tab Wyposażenie, computer layout](https://github.com/mariusznazar/screenshots/blob/0073c4152074193c96ffa8cf9de4f749bfef1884/loop2/siedziba-i-postac/slice19-pc-gear.png?raw=true)
- ![Postać, tab Umiejętności with an open tree, computer layout](https://github.com/mariusznazar/screenshots/blob/0073c4152074193c96ffa8cf9de4f749bfef1884/loop2/siedziba-i-postac/slice19-pc-skills.png?raw=true)
- ![Postać, tab Wyposażenie with an open pick, phone layout](https://github.com/mariusznazar/screenshots/blob/0073c4152074193c96ffa8cf9de4f749bfef1884/loop2/siedziba-i-postac/slice19-ph-gear-pick.png?raw=true)
- ![Postać, tab Umiejętności, phone layout](https://github.com/mariusznazar/screenshots/blob/0073c4152074193c96ffa8cf9de4f749bfef1884/loop2/siedziba-i-postac/slice19-ph-skills.png?raw=true)

## Choices (with the way rejected and the cost if wrong)

1. **The content of each tab stands in one card of its own** (`section.card.character-tab`), with no heading and no card inside it. Rejected: no card at all (as the mockup P-C draws the panes). The *Goal* says "no card of a section stands in a tab", and the styleguide (`guidelines/styleguide-browser-view.md`, rules "The screen Postać" and "Section headings, group headings and cards") says the content of the chosen tab stands in a card, as on Siedziba; I read "card of a section" as the section's own card with its heading, which the name of the tab replaces. If the orchestrator reads it as "no card in the tab", the change is the class `card` of two `section` elements in `character-screen.tsx` and the test case „the tabs … each hold their content in one card …” (`assertCard`), a few lines.
2. **Both contents stay in the page, the one not chosen `hidden`** (the pattern of Siedziba). Rejected: mounting only the chosen one, which would fold the trees and close the pick at a change of tab against the task. Cost: a hidden tab takes no focus in jsdom or a browser, so two existing cases that focused a button of the trees now show the tab first (see below).
3. **The sentences stay in the modules of the tabs as the first child of their content**, not in `character-screen.tsx`, so that slice 14, which holds `character-gear.tsx` and its tests, keeps their classes (`.character-gear-note`, `.character-screen-skills-note`). Cost: if slice 14 wants the sentence over the two columns it moves it one level up.
4. **The counters are pure functions beside the contents** (`gearCounter` in `character-gear.tsx`, `skillsCounter` in `character-trees.tsx`). The points counted are those of the trees the tab lists (known and predisposed), not of every tree the character holds practice in (checked by a case: the second tree holds 160 practice but is unknown and does not count).
5. **The chosen tab is the screen's own React state, no `enter()`**: the build of the screen at each entering already starts it at „Wyposażenie” (`character-entry.ts`). A case on the real registry holds that, so a change of the key or of `lives` of the entry would fail it.
6. **Changes of existing cases** (each names the entry whose new wording forces it, in a comment above the case): the case of the section „Umiejętności” absent (D-199, now „tab”), the case of the figure in the section (D-445, now „tab”), the case of the two cards with their headings (D-287: no heading in a tab; the helper `assertSectionHeading` it alone used is removed), the case of the two areas (D-276: two tabs, not two areas side by side), the first case of the header card and the case of „← Siedziba” (the third child is the tabs, not the areas), the case of „od poziomu” (the card of a tier is the card of its tab), and two cases of focus that now press the tab „Umiejętności” first (a hidden tab takes no focus: D-276 one section at a time). The three lines `decision:` named in "Added at the foundation step" are handled so: line 577 (D-199) replaced by the written passage about the tab, line 1077 (D-445) by the written passage about the tab „Wyposażenie”, line 1542 (D-199 and D-282) went with the case of the two areas, which the new case of the two tabs replaces, quoting D-276 where the requirement now stands.

## Adaptations and mismatches

- The note of the orchestrator says Slice 13 left "the tab bar of the screen Postać" in place; no tab bar stood on the screen, so I added the use of the shared `ReactTabBar` (small mismatch, adapted).
- `tests/view/wearable-words.test.mjs` (outside my *Change*), the case „under the tiles stands a line for each held piece …”: it expected `section-heading` as the first child of `.character-screen-gear`; with D-287 no heading stands in the tab. One entry removed from its expected list and a comment naming D-287. The plan's *Goal* announces failing cases only for `character-gear.test.mjs`, so this one is a reach beyond the handoff; passes on the base before my change and after it.

## Reach beyond the handoff

- `tests/view/wearable-words.test.mjs`: see above (what, where, why).
- Read besides the named material: `src/browser/view/headquarters.tsx`, `tabs-area.tsx`, `src/browser/view/screen-registry.ts`, `tests/view/screen-registry.test.mjs`, `tests/view/headquarters-screen.test.mjs` (the patterns of tabs and registry), `src/browser/view/character-skills.ts`, `src/browser/view/counted-name.ts`, `.the-way/elements/common/foundation_check.py` by running it, and `.claude/skills/loop2-play/compose-state.mjs`.

## Other places that state what changed

Searched the repository (not `.the-way`, not `foundations/decisions.md`) for `character-areas`, `character-left`, "left area", "section „Wyposażenie”/„Umiejętności”", "under the heading „Wyposażenie”", "heading …", `two areas`, in Polish and English, with `\s+` between words, and by the classes `character-tree`, `character-gear`, `character-screen` outside my files. Found and not changed (outside my *Change*):
- `guidelines/coding-browser-module.md:292` „sekcja „Umiejętności” z `character-trees.tsx`” and the example „Ekran w Reactcie: Postać” (lines 264–295): task point 16, the slice that maintains the coding guidelines.
- `guidelines/styleguide-browser-view.md:855` (Postać in the list of screens with areas one under another, in "Two layouts and one threshold between them") and the rule "The screen Postać" line 1626–1630 („Obszary jednej zakładki (D-282) stoją obok siebie…”) : the slice that maintains the styleguide.
- `tests/view/character-gear.test.mjs` (header line 1 and the five failing cases), `tests/view/character-gear-pick.test.mjs:1`, `tests/view/character-gear-pieces.test.mjs:1`, whose comments say „section „Wyposażenie””: slice 14.
- `src/browser/view/knowledge-lines.ts`, `tests/view/knowledge-*.test.mjs` say „left area” of the screen Wiedza: not this screen.
Changed in my files: the comments at the top of the three modules and of `character-screen.css`, which said two areas, headings and cards.

## Unread material

- `guidelines/testing.md` I read whole (the table of trust boundaries in two reads).
- `foundations/invariants.md:478-516` (browser-view-token-values, browser-view-focus-outline, design-token-contrast, design-token-sources) and `foundations/part_map.md:3-33`: not read; I ran the two invariant tests of the *Checks* instead, and they pass. `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md`: read whole.
- The styleguide ranges `793-982`, `1619-1631`, `1671-1693`, `1808-1811`: read whole; I also read lines 1289–1336 (rule "Section headings, group headings and cards") and 1680–1700.
- `mockup S` was not read (not named for this slice); `mockup P:129`, `P:332`, `P:241-248`, and `P:100-139`, `P:225-350` read.
- `foundations/decisions.md` entries D-199, D-445, D-446, D-447, D-276, D-287, D-461, D-462, D-499 read whole; D-474 (named in D-461) not read.

## Searches not found or unclear

- Unclear: whether the *Goal*'s „no card of a section stands in a tab” excludes the card of the tab itself; see Choice 1. The styleguide and the task (point 9, which says only "heading") do not say.
- Unclear: the quotation at the former line 1542 (D-199, „the section is absent”) belonged to the case of the two areas, whose requirement now stands in D-276 and D-199 (the tab absent is held by the case of line 604). I quoted D-276 in the case of the two tabs and D-199 in the case of the absent tab.

## Working copies

- `.runs\executor-19\` (my directory): scripts (`compose.mjs`, `send.sh`, `probe.js`, `phone-measure.js`), composed states, screenshots, outputs of runs; removed before I returned.
- A worktree of the base `.runs/executor-19/base` (with two directory junctions to `node_modules` and `.the-way`): the junctions removed with `rmdir` first, then `git worktree remove --force`; removed.
- A clone of the screenshots repository `.runs/executor-19/screenshots`: removed after the push.
- `.playwright-cli/` removed; the game ended with `npm run local:stop` (1 start stopped); the files `.runs/checks/slice19-console.txt` and `slice19-console-files.txt` stay by the skill's rule until the end of the cycle (no secrets in them: two lines).

# Changed after the return to the agent

The coordinator's answers: remove the card of the tab (the mockup P-C draws the panes of Postać with no card), search the styleguide for the sentences that say the content of a tab of Postać stands in a card and quote them, the case of `wearable-words.test.mjs` and the use of `ReactTabBar` accepted. Status stays `done with concerns`: the one concern left is the styleguide, which is not in my *Change* (the sentences are quoted below).

## Commit

- `1a2bd71e` fix: :bug: the content of the tabs of Postać stands directly under the bar of tabs, no card round it. Files: `src/browser/view/character-screen.tsx` (the two `section` elements lose the class `card`, they are `section.character-tab`), `src/browser/view/character-gear.tsx` and `character-trees.tsx` (comments only), `src/browser/character-screen.css` (comments only: the content stands on the page, the gap under the bar is the `card-stack` gap, as `postac.html` line 129 gives the pane its `padding-top: var(--gap)`; no rule of the stylesheet needed a change, since `.character-tab` had none and the card came from the shared class), `tests/view/character-screen.test.mjs` (see below).

Test changes, each naming the entry or mockup that forces it in a comment above the case:
- the case of the tabs and their content: now „… each hold their content directly under the bar of tabs, with no heading of a section and no card”: the box of the tab is a child of `.character-tabs`, follows the bar, has no `h3`, no `.section-heading`, no `.card` in it or round it, no frame of its own (`declared(panel, "border")` is null); `assertCard` stays for the header card only. Decision line: D-287, as before.
- the case of the two tabs: the children of the box are `tab-bar`, `character-tab` (and a second `character-tab` once a tree is known).
- the case of „od poziomu {n}”: a tier has no card (`closest(".card")` is null).
- the helpers `gearPanel` and `skillsPanel` find the box by `.character-tab`.

Failing first: `npm test -- tests/view/character-screen.test.mjs` on the code before the change, exit 1, three cases failing at assertions (`and none round it: expected null, got <section class="card character-tab">`, `no card of its own, and the tab holds none: …`, `the bar and the one content: expected ["tab-bar","character-tab"], got ["tab-bar","card character-tab"]`).

## Checks after the change (command, exit code)

- `npm test -- tests/view/character-screen.test.mjs`: 0
- `npm test -- tests/view/judging-cache-gear.test.mjs`: 0
- `npm test -- tests/view/spell-trees.test.mjs`: 0
- `npm test -- tests/view/wearable-words.test.mjs`, `character-gear-pick`, `character-gear-pieces`, `screen-registry`: 0 each
- `npm test -- tests/invariants/test_browser_view_token_values.py`: 0
- `npm test -- tests/invariants/test_design_token_sources.py`: 0
- `npm test -- tests/quality/test_function_and_file_size.py`: 0
- `node node_modules/prettier/bin/prettier.cjs --check` on the five changed files: 0
- `node node_modules/eslint/bin/eslint.js` on the four changed .tsx and .mjs files: 0
- `python -B .the-way/elements/common/foundation_check.py`: no report about `tests/view/character-screen.test.mjs` or `tests/view/wearable-words.test.mjs`.
- Not run: the full gate; `tests/view/character-gear.test.mjs` (announced failing, slice 14) and `account-screen.test.mjs` (slice 18) are as before.

## Walk again (the two tabs, both layouts)

Where: Chromium through `playwright-cli` 0.1.22, `npm run local` (`https://127.0.0.1:50450`), made-up account `walk19b@example.test`; computer layout 1280 × 720 without touch, phone layout 360 × 740 with touch (`tap`). States composed as before (two characters, five known trees; points, earning loop, unfinished manual map run), sent through the page's save request.

| Case | By what | Verdict |
|---|---|---|
| Content of each tab stands directly under the bar, no card (frame 0 px, background transparent, padding 0), no heading, no card in it; the gap under the bar | computer layout, styles read by script, screenshot | right: both boxes `border 0px`, `rgba(0, 0, 0, 0)`, `padding 0px`, `h3` false, no `.card` in them; the gear starts 16 px under the line of the bar (the gap of the cards), as the pane of `postac.html` is set apart by its `padding-top: var(--gap)` |
| Counters: „2 z 9 miejsc”, „6 pkt do wydania” in accent, „5 drzew” in text-label | computer layout | right (unchanged by this commit) |
| Pick open, tab changed, tree opened, tab changed back | computer layout `click`, phone `tap` | right in both: the pick stays hidden and comes back, the tree stays open |
| `#/postac/1` to `#/postac/2` and back | computer layout, `location.hash` | right: „Wyposażenie” open each time, no pick, no tree open |
| Sentences at the top of the tabs: loop (gear tab), unfinished map run (both tabs, 9 tiles disabled) | computer layout, state read by script | right: the note is the first child of its content, text-secondary `rgb(184, 169, 150)` |
| Phone: nothing scrolls to the side, no text crosses its frame, controls not under 48 px | phone, measure of `loop2-play` in the gear tab with a pick and in the skills tab | right: no side scroll, `outsideTheWindow` empty; the gear tab lists only the picture boxes of the figure; the skills tab lists the five collapsers 40 × 40, which the row holds to 48 px (D-396, D-500), as before |
| Console | `playwright-cli console debug` | no `uncaught` and no `saved-game-load`; saved in `.runs/checks/slice19-return-console.txt` and `.runs/checks/slice19-return-console-files.txt` |
| Side observation | — | the track of the bar of practice (`text-disabled`) now stands on the page background, not on a `panel`; it reads as before in the screenshot (see sentences 4 and 5 of the styleguide below) |

Screenshots shown to the human (public repository `github.com/mariusznazar/screenshots`, branch `loop2/siedziba-i-postac`, commit `f20016aeac2b8b387fe5026dccefc0334cdb1f76`, made-up account only; they replace the four of the first run, which show the card):
- ![Postać, tab Wyposażenie, computer layout](https://github.com/mariusznazar/screenshots/blob/f20016aeac2b8b387fe5026dccefc0334cdb1f76/loop2/siedziba-i-postac/slice19-nocard-pc-gear.png?raw=true)
- ![Postać, tab Umiejętności with an open tree, computer layout](https://github.com/mariusznazar/screenshots/blob/f20016aeac2b8b387fe5026dccefc0334cdb1f76/loop2/siedziba-i-postac/slice19-nocard-pc-skills.png?raw=true)
- ![Postać, tab Wyposażenie with an open pick, phone layout](https://github.com/mariusznazar/screenshots/blob/f20016aeac2b8b387fe5026dccefc0334cdb1f76/loop2/siedziba-i-postac/slice19-nocard-ph-gear-pick.png?raw=true)
- ![Postać, tab Umiejętności, phone layout](https://github.com/mariusznazar/screenshots/blob/f20016aeac2b8b387fe5026dccefc0334cdb1f76/loop2/siedziba-i-postac/slice19-nocard-ph-skills.png?raw=true)

## Sentences of `guidelines/styleguide-browser-view.md` that say the content of a tab of Postać stands in a card (not edited, for the orchestrator to send on)

Found by reading the rules „The screen Postać” (heading at line 1619), „Section headings, group headings and cards” (1289), „Main button, secondary action and tab” (983), „Contrast of every pair” (197) and by searching the file for „zakładk…” near „kart…”. Each quotation is word for word.

1. Rule „The screen Postać”, lines 1626–1628 (the opening paragraph):
   „Ekran Postać (`#/postac/{n}`, D-281) stoi od góry w jednej kolumnie na całą szerokość treści: „← Siedziba”, karta nagłówka postaci, zakładki „Wyposażenie” i „Umiejętności” i treść wybranej zakładki w karcie sekcji (reguła Section headings, group headings and cards).”
2. Rule „Section headings, group headings and cards”, lines 1333–1335:
   „Na Siedzibie kartą jest treść wybranej zakładki, a na ekranie Postać karta nagłówka postaci i treść wybranej zakładki; żaden blok nie obejmuje ich razem z paskiem zakładek.”
3. The same rule, lines 1327–1329, says it in general, and a section in a tab of Postać is a section: „Każda sekcja stoi jako karta: blok na tle `panel` z cienką ramką w `divider` i rogiem zaokrąglonym o promieniu 4 px, z nagłówkiem sekcji u góry.” The rule exempts the sections in tabs from the heading, not from the card (lines 1308–1309): „Sekcja, która stoi w zakładce — „Drużyna” i „Skrzynka” Siedziby, „Wyposażenie” i „Umiejętności” ekranu Postać — nagłówka sekcji nie ma: jej nagłówkiem jest nazwa zakładki (D-276, D-287).”

Sentences that rest on the card without saying it (the same change would read them):
4. Rule „The screen Postać”, lines 1821–1822 (the row of a tree): „… ale tor w `text-disabled`, bo tor w `highlight` ledwo widać na `panel` karty — z co najmniej 2:1 wobec `panel`, które pilnuje test kontrastu (D-42) — a wypełnienie w `text` (D-40).” With no card the track stands on `page`, not on a `panel`.
5. Rule „Contrast of every pair”, lines 233–236: „`text-disabled` nie ma progu jako tekst; jako tor paska wprawy drzewa na ekranie Postać ma co najmniej 2:1 wobec `panel` — para osobna, próg własny produktu, nie kryterium WCAG, żeby tor nie zlał się z tłem bloku; …” (same reason as 4; the test of the pair is unchanged and still passes).
6. Rule „The screen Postać”, lines 1694–1696 (the figure): „… bez polany, wprost na płaskim tle zakładki (D-272).” It says only „flat background of the tab”, true with or without a card, so no change needed; listed for completeness.
7. The sentence at line 1629, „Obszary jednej zakładki (D-282) stoją obok siebie w układzie komputera, a w układzie telefonu jeden pod drugim (D-396).”, is about the two columns of „Wyposażenie” (slice 14), not about a card.

The comments of `character-gear.tsx`, `character-trees.tsx` and `character-screen.css` that spoke of the card of the tab are brought to the new shape by this commit.

## Working copies (second round)

The directory `.runs/executor-19/` was made again for the scripts, composed states, screenshots, outputs and a clone of the screenshots repository, and removed as a whole after the push. `.playwright-cli/` removed, the game ended with `npm run local:stop` (1 start stopped). The two files `slice19-return-console.txt` and `slice19-return-console-files.txt` under `.runs/checks/` stay by the skill's rule.
