# Report: executor of slice 10, task pierwsze-narzedzie

**Status:** done with concerns

Concerns: two *Verification* texts of the foundation now say that no test holds what the tests of this slice hold
(under "Other places that state what changed"; not changed, since the handoff forbids a foundation entry), and one
error outside the task's scope seen in the walk (the first click on the cell „Wytwórz”).

## Commits and files

Base and starting head `946cbfe0985b62d038b777c7ebb83ef937dc95a6`; head `67c613ccc17a3b7a9eca559bbd95624c325d41ba`.

- `975f564e` feat: the words of a toporek on the screens, each toporek of a pocket in the line of the gear, the entry of its break
- `67c613cc` docs: the style guide follows

| File | Added | Removed |
|---|---|---|
| `src/browser/view/gear-lines.ts` | 55 | 22 |
| `src/browser/view/character-gear.tsx` | 6 | 5 |
| `src/browser/view/chronicle-entries.ts` | 19 | 10 |
| `tests/view/gear-lines.test.mjs` | 87 | 3 |
| `tests/view/character-gear-pieces.test.mjs` | 90 | 0 |
| `tests/view/chest-pieces.test.mjs` | 19 | 0 |
| `tests/view/chronicle-entries.test.mjs` | 63 | 0 |
| `guidelines/styleguide-browser-view.md` | 40 | 29 |

What changed: `pieceWords` gives a tool „{Przedmiot} — {n}/{limit} użyć, {m} min szybciej”; the line of the gear
names each toporek of a pocket on its own with its uses and no minutes, counted items grouped as before; the
screen Postać has a line under the tiles for each pocket holding a piece, after „Nogi”; the event `pieceBroke`
gives the entry „Toporek pękł” (kind `action`, role `text`, as a weapon's break). The tile name, the pick cells,
the header of the pick and the chest list of Siedziba follow from `pieceWords` with no change of their own.

## Checks

Failing runs before the code (each an assertion failing for the expected reason):

- `npm test -- tests/view/gear-lines.test.mjs`: exit 1, 12 pass, 3 fail (`Toporek — 24/30 ciosów, undefined obrażeń`; `toporek pod ręką` without words; `2 × toporek pod ręką`).
- `npm test -- tests/view/chronicle-entries.test.mjs`: exit 1, 15 pass, 1 fail (no entry of the break). Run twice before the code: the second after I set explicit minutes (35, 41) in the new case; same failure.
- `npm test -- tests/view/character-gear-pieces.test.mjs`: exit 1, 4 pass, 2 fail.
- `npm test -- tests/view/chest-pieces.test.mjs`: exit 1, 3 pass, 1 fail.

Final runs on head `67c613cc`, one at a time:

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/gear-lines.test.mjs` | 0 | 15/15 |
| `npm test -- tests/view/character-gear-pieces.test.mjs` | 0 | 6/6 |
| `npm test -- tests/view/chest-pieces.test.mjs` | 0 | 4/4 |
| `npm test -- tests/view/chronicle-entries.test.mjs` | 0 | 16/16 |
| `npm test -- tests/view/hand-piece-words.test.mjs` | 0 | 6/6 |
| `npm test -- tests/view/wearable-words.test.mjs` | 0 | 9/9 |
| `npm test -- tests/view/world-area.test.mjs` | 0 | 20/20 |
| `npm test -- tests/invariants/test_content_identifiers.py` | 0 | 5 OK |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `npx --no-install eslint` on the 7 changed code and test files | 0 | |
| `npx --no-install prettier --check` on the same files | 0 | |

Not run: the whole suite (handoff); `tests/quality/test_function_and_file_size.py` (not in the slice's *Checks*;
no changed file is near 800 lines); `check_instructions.py` (no instruction file changed); the mutation tool
(not adopted for `browser-view`). No test failed and passed on a rerun.

## Own-work check

Requirement most likely unmet: *To do* 9 with D-462 — while a manual map run goes on, the screen Postać shows the
toporek as the game state keeps it at the character, while the line of the gear of the run shows the wear the run
adds. Check: `reports/executor-10-own-check.mjs` (a toporek worn 6 of 30, a map run of 8 minutes with one
gathering): the line reads „Toporek — 23/30 użyć”, the screen „24/30 użyć, 4 min szybciej”, and after „Zakończ”
„23/30”. Command, from the worktree root with the file in a directory directly under `.runs/`, after
`npm run build`: `node --test .runs/<dir>/own-check.mjs`. Exit 0, 1/1.

## Walk

Checked on Windows 11, Chromium through `playwright-cli` 0.1.22, the local start (`npm run local`) over
`https://127.0.0.1:<port>`, an account `walk10@example.test`, states composed with the functions of the built
simulation and sent by the ordinary save request (`reports/executor-10-compose.mjs <base|run|bare|attack>`,
`reports/executor-10-reveal.mjs`). Computer layout 1280 × 720 (the replay of the break at 1280 × 1200); phone
layout 360 × 740 with touch. Verdicts rest on text and attributes read from the page.

| Case | By what | Verdict |
|---|---|---|
| 1. Postać: lines under the tiles after „Nogi”, pockets in order, none for the bandage's pocket | screen Postać, state `base` | pass: „Patyk — 8/8 ciosów”, „Nogawice z włókna — …”, „Toporek — 2/30 użyć, 4 min szybciej”, „Toporek — 33/33 użyć, 5 min szybciej” |
| 2. The tile of a pocket: name with the words, icon alone (*To do* 9) | aria-label and text of the tiles | pass: „Kieszeń 1: Toporek — 2/30 użyć, 4 min szybciej”, no text, icon `hatchet` |
| 3. Header and cells of the pick of a held pocket (a toporek, a bandage) | screen Postać | pass: header with the words; cell „Toporek — 31/31 użyć, 3 min szybciej”; „Zdejmij” |
| 4. Chest list of Siedziba | screen Siedziba | pass: „patyk: 3”, „Toporek — 31/31 użyć, 3 min szybciej” |
| 5. *To do* 10: name, icon, credit | tiles; „Autorzy grafiki” | pass: „toporek: „Hatchet icon”, Delapouite, game-icons.net, CC BY 3.0, zmienione (zmieniony kolor)” |
| 6. *To do* 10: the first gathered stone reveals the toporek | state `reveal` (Understanding without the toporek), „Zbierz — Kamień” on Zbocze | pass: Wiedza holds no „toporek” before; at minute 11 „Odkryto: Toporek.” on the screen and in the chronicle; Wiedza then lists „toporek” |
| 7. (slice 3) pick of the target of „Wytwórz” lists the toporek | Programy, window of a new rule | pass: „Toporek (1 kamień, 1 patyk, 1 sznur) / 15 min” (the verb stood in the Understanding of the full-Understanding fixture, not by a gathered moss); see side observation |
| 8. Line of the gear of a map run, no minutes, pocket order | run screen, state `run` | pass: „Wyposażenie: patyk w ręku (Patyk — 8/8 ciosów), toporek pod ręką (Toporek — 2/30 użyć), opatrunek pod ręką, toporek pod ręką (Toporek — 33/33 użyć)” |
| 9. (slice 9, 1 and 2) „Zbierz — Patyk” with a 4-minute toporek: row and panel | rule list and window | pass: „6 min” in both |
| 10. (slice 9, 3) „Zbierz — Jagoda” row and panel, bare cell „Zbierz” | the same | pass: „10 min” in all three |
| 11. (slices 8, 9, 4) no toporek: row, and the length of a gathering; „Zbierz — Patyk” takes none from elsewhere | state `bare`, pace 4× | pass: „10 min”; starts at minutes 1, 11, 21; the gear holds none while the chest holds one |
| 12. (slice 8) gathering shorter with a toporek | chronicle, state `run` | pass: starts 1, 7, 13 |
| 13. *To do* 6: the break | chronicle, gear line, rule row | pass: „13 Toporek pękł” once, no actor, at the end of the gathering started at 7; the toporek gone from its pocket; the next pocket's toporek serves (row „5 min”, then 32/33) |
| 14. (slice 8) wear from map run to map run | „Zakończ”, Postać, „Wejdź” again | pass: Postać „Toporek — 32/33 użyć, 5 min szybciej”, first pocket empty; the new run's line „32/33” |
| 15. (slice 7) reasons at the rule rows with full pockets | state `attack` (Las — głębiej, an attack under way, „Ucisk” bought, bandages in the backpack) | pass: „Załóż — Toporek” „już założone: toporek”; „Ucisk — Opatrunek” „kieszenie pełne” |
| 16. Phone layout: Postać with the pick, Siedziba, run screen | measurement of the skill `loop2-play` and counts of lines | pass: no sideways scroll, no control under 48 px; each line under the tiles and the header in 1 line; the chest cell of a toporek in 2 lines in a 48 px box; each chest row in 1 line; the line of the gear with two toporeks in 3 lines within 21..339 px, its content as wide as its box |
| side observation | | see below |

Browser console: 0 messages where read (the end of the replay of the break, and the discovery case).

**What I did not check:** the counted forms „toporki” and „toporków” on a screen — the view declines an item's name
by a count in a price (`item-target-pick.ts`, `priceText`) and the toporek is an ingredient of nothing, so I found
no screen that shows them; the screen Postać during a running map run in the browser (checked on jsdom by the
own-work check); an earning loop on screen; the pick of an empty slot listing the toporek in the browser; the line
of the gear with a club beside toporeks at 360 px (measured with the stick); a real screen reader (the name was read
from `aria-label`); the test server.

**Requirements left to a later slice:** none.

**Walk findings corrected:** none; no case of the task fell wrong.

**Errors outside the task's scope (side observation):**

- On Programy at 1280 × 720, the first mouse click on the cell „Wytwórz” of the pick of actions of a rule's window
  does nothing. It did so in each of eight windows tried, six with Playwright's click and two with the mouse
  pressed and released at the middle of the cell; a second click chose the verb in each of the four windows where I
  made one. Observed: the cell gets
  `pointerdown` and `focus` and no `pointerup` or `click`; on mouse down the page scrolls by 13 px (`scrollY` 559 to
  546, the top of the cell 549 to 562), so the button is released beside it. „Zjedz”, higher in the pick, took the
  first click. Probe: `reports/executor-10-click-probe.js`, run with
  `playwright-cli run-code --filename <file>` on a signed-in page holding the state `base`. Cause of the scroll: not
  verified. The task's diff of `rule-panel.tsx` and `rule-list.tsx` touches only the time shown; I did not compare
  with the product before the task.
- Noticed, not judged a fault: at 360 px the measurement reports the world area of the run screen with content 330 px
  in a box of 318 px; the numbers are the same with the line of the gear hidden, and the elements past the edge are
  the scene and the rows „Teraz” and „Potem”. The screenshot showed no text crossing.

## Screenshots (looked at; made-up account only; D-418, D-419)

Branch `loop2/pierwsze-narzedzie` of `github.com/mariusznazar/screenshots`:

- ![The screen Postać with a toporek in two pockets and a line under the tiles for each](https://github.com/mariusznazar/screenshots/blob/1c5913ef344962888cacd4e422d4b6cd6857589b/loop2/pierwsze-narzedzie/postac-toporek.png?raw=true)
- ![The screen Postać at 360 px with the pick of a pocket that holds a toporek](https://github.com/mariusznazar/screenshots/blob/1c5913ef344962888cacd4e422d4b6cd6857589b/loop2/pierwsze-narzedzie/postac-toporek-telefon.png?raw=true)
- ![The screen of a map run after a break, with the entry „Toporek pękł” in the chronicle and the remaining toporek in the line of the gear](https://github.com/mariusznazar/screenshots/blob/1c5913ef344962888cacd4e422d4b6cd6857589b/loop2/pierwsze-narzedzie/kronika-toporek-pekl.png?raw=true)

## Reaches beyond the dispatch

- `task-cycle/change/slice.md`, `ui_check.md`, `walkthrough.md`: named by the method.
- `src/browser/view/chronicle.ts` (record), `combat-line.ts` (the words of a weapon's break), `team-lines.ts` by search, `sim/pieces.ts`, `sim/data/gear.ts`, rows of `sim/data/items.ts`, `counted-name.ts`: how the words and the event reach the screens.
- `.the-way/product-guidelines/styleguide/template.md`: how the cycle's author writes the style guide's file.
- `tests/quality/eslint-size-rules.mjs`: the thresholds of size.
- `tests/sim/hatchet-gathering.test.mjs` (first part), the two fixtures of `tests/sim/`, `.claude/skills/loop2-play/compose-state.mjs`, parts of `sim/program.ts`, `sim/game.ts`, `sim/run.ts`, `sim/saved-game.ts` (`loadSavedGame`), `sim/data/maps.ts`, `sim/data/skills.ts`, `view/item-target-pick.ts`: composing the states of the walk and reading where reasons and plural forms show.
- `view/rule-panel.tsx` (the grid of a pick) and the task's diff of it and of `rule-list.tsx`: the side observation.
- `body-row.ts` (about line 316): a hit of the search for other places.
- Rules a hook of this computer gave before a script and a commit: a private rule file of the author, a private rule file of the author of the author's private notes.

## Working copies

- `.runs/executor-10/` (logs of the runs, composing scripts, probes, the clone of the screenshots repository at
  `.runs/executor-10/screenshots`): removed. Two logs first written directly under `.runs/` were moved into it.
- `.playwright-cli/` at the worktree root (composed states, send script, snapshots, local screenshots), absent
  before this slice: removed.
- The browser session `pn10`: closed. Three local starts: stopped with `npm run local:stop`; their databases under
  `.runs/local-start/` are the product's own files.
- Kept beside this report: `executor-10-compose.mjs`, `executor-10-reveal.mjs`, `executor-10-own-check.mjs`,
  `executor-10-click-probe.js`. The two composing scripts and the check run from a directory directly under `.runs/`
  of the worktree.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The parts of the line for the pockets stand in pocket order: a toporek at its pocket, a counted item once where a pocket first holds it (`pocketParts`, a function of its own) | toporeks before all counted items | a reorder and its cases |
| The line of the gear gives „użyć” to every piece of a pocket, since the data fit tools alone into one | a branch by the kind of the piece | a later non-tool piece of a pocket would read „użyć” |
| The words of the break are composed in `chronicle-entries.ts` | a shared helper in `combat-line.ts`, outside the slice's *Change* | „pękł” stands in two places |
| Style guide: the line of the gear at 360 px stands „w kilku liniach”, with the club alone in two (the earlier claim, not remeasured); D-467 added to the *Decision* line of the section „Skrzynka” | keeping „w dwóch liniach” for every gear | a rewording |

No adaptation of a name or path; no invariant test changed. In `tests/view/gear-lines.test.mjs` the only changes of
existing lines are its header comment and its import list; no existing expectation changed.

## Other places that state what changed

Searched the repository outside `.the-way`, `dist`, `node_modules` and `.runs` for: „Tułów”, „Nogi”; „kieszenie
liczby”; „pockets after it”, „then the pockets”, „then each item”; „pod ręką”; `pieceBroke`; „words of a hatchet”,
„break of a hatchet”, „no test holds yet”; `pieceWords`, `gearLine`, „{Przedmiot} pękł” (in `guidelines/`,
`.claude/`, the kitchen-sink page); „kiesze”, „toporek”, „użyć” in the style guide.

Changed, all inside the slice's *Change*: the rules „The screen Postać”, „The body row of a map run” and the section
„Skrzynka” of `guidelines/styleguide-browser-view.md`; the header and doc comments of `gear-lines.ts` (the wear
limit now names uses too), `character-gear.tsx` and `chronicle-entries.ts` (`eventEntry`, `breakEntry`); the header
of `tests/view/gear-lines.test.mjs`.

Only named, outside the slice's *Change*:

- `foundations/decisions.md:13650`, D-467 *Verification*: „For the width of the line of the gear of a map run and the words of a hatchet, which no test holds” — the words of a hatchet are now held by cases of `gear-lines.test.mjs`, `character-gear-pieces.test.mjs` and `chest-pieces.test.mjs`.
- `foundations/decisions.md:12265`, D-340 *Verification*: „and for the entry of the break of a hatchet, which no test holds yet” — now held by the new case of `chronicle-entries.test.mjs`.

## Unread material

none

## Searches not found or unclear

- D-467 *Verification* and the slice's *Goal* give the example „Wyposażenie: patyk w ręku, toporek pod ręką (Toporek — 24/30 użyć), 2 × opatrunek pod ręką”, with no words of the stick in the hand, while the first paragraph of D-467 gives the weapon in the hand its blows in that line; the code keeps „patyk w ręku (Patyk — 8/8 ciosów)”, and so do the tests and the style guide.
- *To do* 9 and row 8 of *Settlements to record* give the example „Toporek — 24 z 30 użyć”; D-467 and the plan's Choices row 7 give „24/30”, which I followed (*To do* 9 leaves the exact words to the cycle).
- „by the method of the styleguide”: the section's *Read* names the skill of the styleguide, which leads a refinement with the human; how the cycle's author writes the file stands in `template.md` beside it, which I read as a reach.
- The skill `loop2-play` does not say how to compose a state with an attack under way, which the reason of „Ucisk” needs; Las has no attacker, so I passed minutes of the built simulation on Las — głębiej until one stood.
