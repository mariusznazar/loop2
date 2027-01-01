# Fix of the findings of the review of the whole change

**Status:** done with concerns

Concerns: one part of Minor 12 is left (see *Defects left uncorrected*), and the fix itself, 28dc81711 for the blocking finding included, has had no review.

Worktree `.runs/slice-33`, branch `task/pierwsza-podroz-s33`, base 28dc81711. Not pushed, not merged.

## Commits

- `639f2e60c` refactor: :recycle: mend the review findings of the code of a journey
- `ad420c97b` docs: :memo: name what checks the decisions of a journey
- `8e429d6ac` style: :lipstick: wrap the header comment of the sheet of the screen Mapy

## Findings

**Blocking, Important 1 (the two copies of `loop2-play` differ): fixed by 28dc81711, already in the base.** Checked: `cmp` of the two copies equal on the base and after my edits of both; `npm test -- tests/agent_workflow/test_loop2_play_skill.py` exit 0.

1. **Old drawing in the skill: fixed by 28dc81711.** The line says that the drawing shows the revealed tiles, one ring around them and the character's tile. Checked by reading.
2. **D-519, *Verification*: fixed.** The untrue statement is gone (`none`).
3. **D-325, *Verification*: fixed.** It names the invariant only; `journey-page.test.mjs` carries the line for the pick under `#/mapy/podroz`.
4. **Missing `decision:` lines: fixed.** Lines added in the tests of every entry listed (D-1475, D-53, D-368, D-343, D-1015, D-172, D-166, D-1144, D-990, D-550, D-551, and D-325). *Verification* of D-53, D-166, D-172, D-325, D-343, D-368, D-519, D-550, D-551, D-990, D-1015, D-1144 and D-1475 now says only what stays unchecked. Still unchecked and named there: D-550, that a journey whose scene cannot be drawn shows the still picture and the sentence, how an error in the scene's code ends there, and that the game keeps no second scene; D-1015, which character the card picks where the one picked over the maps takes no pick. Checked: `foundation_check.py` 0 errors.
5. **Wrong reason in `carried-save.ts`: fixed.** "A version before 51 holds no pace of theirs (D-130)."
6. **Premise of the check of old versions: fixed.** New invariant test "a journey is read alike under every version that holds one" (`tests/sim/carried-version-groups.test.mjs`, `checkJourneyIsReadAlike` in the fixture); `guidelines/testing.md` names it. Seen failing with the built reader's journey copy dropped below version 51 (exit 1, "version 51 against version 50"), exit 0 restored.
7. **`coding-saved-game.md`: fixed.** "Podróż po wczytaniu" names the two reasons of a journey's marks, the `null` `outing` and the refusal of others.
8. **Long comment line in `saved-game.ts`: fixed** (reflowed).
9. **Redraw not held by a test: fixed.** One `screen` object and one `account` across the calls. With one shared `screen` alone the mutation still passed, since `account` was new each time. With both, removing `a.journeyEntry === b.journeyEntry` in the built `page-places.js` gives exit 1, restored exit 0.
10. **Comment of `fitsOnOneLine`: fixed.** It names a way back as the exception.
11. **Map alone named where a journey counts: fixed** in `scene-view.tsx`, `styles.css`, D-552 (new sentence; its *Verification* and *Rejected* say what is unchecked and unknown), the styleguide and both copies of `loop2-play`.
12. **Repeated code in the view: fixed in two of three parts.** `PhoneSendBar` serves both phone bars. The hero rules of `maps-screen.css` cover the journey's picture and labels, and the copies left `journey-strip.css`. Third part: see below.
13. **Repeated loader: fixed.** `screens.mjs` exports `measure`; both browser tests import it.
14. **`resourcesOfRun`: fixed.** Kept in a `WeakMap` by `world.revealed`, which a reveal replaces and does not mutate. New test "the resources of a journey follow each tile it reveals" (`journey-picks.test.mjs`); it was written after the code and not seen failing. The time was not measured again.
15. **Walk: done**, below.

The item *Out of scope* needed nothing.

## Walk (Minor 15)

Windows 11, headless Chromium of the pinned playwright-core, one browser, through `heavy.py --free 6`, the local game over HTTPS through `tests/browser/local-game.mjs`, states composed by the functions of the simulation. Both layouts (1280x720 and 360x740). The harness fails on an `uncaught` or `saved-game-load` line: none in the last run. `phone-measure.js` on the screens measured: no sideways scroll, no text over its frame.

| Item | What was seen | Verdict |
|---|---|---|
| Sentences of „Wyposażenie” and „Umiejętności” | „Podróż jest niezakończona. Wyposażenie zmienisz po jej zakończeniu.” and „… Kupiony stopień działa, a cofnięty przestaje działać od następnej podróży albo przejścia…”, both layouts | pass |
| „wygaszone w tej krainie” | on the rule and on the spells of the pick, character in Martwa strefa | pass |
| „w odkrytym świecie” | „nie ma go w odkrytym świecie” both layouts; „leży w odkrytym świecie” after a discovery, phone only (my harness's click timed out on the computer layout; same component) | pass |
| Marks of rules that cannot start | orange bar with „wygaszone w tej krainie”, „tu nie leży zioło”, „kafelek już odkryty” | pass |
| Hints and the ribbon of a discovery | „Pomarańczowy pasek”, „Postać marznie”, „Odkrycie”; „Odkryto: Patyk, Jagoda, Zioło.” with „Wznów” | pass |
| Header button „Koniec podróży” | window closed with „✕”, opened again by the button | pass |
| Click on „Otwarte: podróż →” | leads to `#/mapy/podroz` | pass |
| Line of an ended journey on a tile of the card | „Podróż: Las · postać wróciła · wskrzeszenia 3 z 3”, page of a journey and page of a map | pass |
| Strip and page of a journey after the shared styles | looked at in both layouts | pass |

No fault found. The frames of the walk were deleted; none is in the record.

## Files

Added / removed lines against 28dc81711.

| File | + | - |
|---|---|---|
| `.agents/skills/loop2-play/SKILL.md`, `.claude/skills/loop2-play/SKILL.md` (each) | 5 | 4 |
| `foundations/decisions.md` | 20 | 18 |
| `guidelines/coding-saved-game.md` | 3 | 0 |
| `guidelines/styleguide-browser-view.md` | 1 | 1 |
| `guidelines/testing.md` | 1 | 1 |
| `src/browser/journey-strip.css` | 4 | 30 |
| `src/browser/maps-screen.css` | 10 | 5 |
| `src/browser/sim/carried-save.ts` | 1 | 1 |
| `src/browser/sim/saved-game.ts` | 2 | 2 |
| `src/browser/styles.css` | 1 | 1 |
| `src/browser/view/journey-card.tsx` | 15 | 26 |
| `src/browser/view/maps-phone-bar.tsx` | 72 | 31 |
| `src/browser/view/menu-bar.tsx` | 2 | 1 |
| `src/browser/view/program-editor.ts` | 20 | 7 |
| `src/browser/view/scene-view.tsx` | 3 | 3 |
| `tests/browser/journey.test.mjs` | 1 | 11 |
| `tests/browser/screen-layout.test.mjs` | 1 | 12 |
| `tests/browser/screens.mjs` | 13 | 1 |
| `tests/sim/carried-fields-fixture.mjs` | 19 | 1 |
| `tests/sim/carried-version-groups.test.mjs` | 15 | 0 |
| `tests/sim/journey-faults.test.mjs` / `outing.test.mjs` | 3 / 2 | 0 |
| `tests/view/journey-links.test.mjs` | 10 | 6 |
| `tests/view/journey-picks.test.mjs` | 13 | 0 |
| `tests/view/journey-program.test.mjs` | 5 | 0 |
| `tests/view/journey-end-window.test.mjs` | 3 | 0 |
| `tests/view/journey-page.test.mjs` | 2 | 0 |
| `tests/view/journey-chronicle`, `journey-scene-host`, `journey-scene`, `journey-screen` `.test.mjs` (each) | 1 | 0 |

## Checks

| Command | Exit |
|---|---|
| `git -C .the-way rev-parse HEAD` against the gitlink | 05c7b272, equal |
| `npm run build` | 0 |
| `node scripts/test-node-file.mjs`, `tests/sim/`: journey-faults, outing, carried-version-groups, carried-fields-50, saved-game-journey | 0 each |
| same, `tests/view/`: journey-chronicle, -end-window, -links, -page, -picks, -program, -scene-host, -scene, -screen, -strip, -terrain, -hints; menu-bar, maps-screen, send-card, rule-picks, scene-view, scene-host, run-screen, run-screen-phone, maps-who, program-editor, variable-picks, branch-picks, archetype-picks, tutorial-layer, tutorial-paths, region-strips, maps-scroll, page-screens-by-address | 0 each |
| break of Minor 6, `carried-version-groups` | 1, then 0 restored |
| break of Minor 9, `journey-links` | 1, then 0 restored |
| `npm test -- tests/agent_workflow/test_loop2_play_skill.py` | 0 |
| `npm test -- tests/invariants/test_design_token_contrast.py` | 0 |
| `heavy.py -- npm test -- tests/quality/test_function_and_file_size.py` | 0, 2 tests |
| `heavy.py -- npm test -- tests/browser/journey.test.mjs` | 0, 6 tests |
| `heavy.py -- npm test -- tests/browser/screen-layout.test.mjs` | 0, 36 tests |
| `npx tsc -p tsconfig.browser.json --noEmit` | 0 |
| `eslint` and `prettier --check` on the changed code files | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0, 0 errors, 0 warnings |

The last commit changes the line breaks of one CSS comment; after it only `prettier --check` on that file ran.

**Not run:** the whole `npm test`, `tests/sim`, `tests/view`, `tests/quality` and `tests/browser` (the handoff's limits; CI runs them); `test_browser_view_token_values.py` and `test_design_token_sources.py` (no token or value of one changed); StrykerJS (no rule of the simulation changed).

No command ran longer than 15 minutes.

## Own-work check

Requirement most likely unmet: the shared styles of Minor 12 change nothing the player sees. Check: the diff of the two sheets (the moved declarations are the removed ones, and the phone height stays on `.map-page-picture` and on the journey page's own rule, so the strip keeps its height), the strip and the page of a journey looked at in both layouts, and the two browser tests. No before-and-after pixel comparison against a build of the base was made.

## Reach beyond the dispatch

- Reports of executors 25 and 32, to compose the walk.
- Temporary edits of built files under `dist/`: the two breaks, and one line in `saved-game.js` to find why a composed state was refused; each restored.

## Working copies

`.runs/slice-33/.runs/fix/` (edit scripts, logs, walk script, frames): made and removed. The walk's local games ended with their tests. `.runs/slice-33/.runs/local-start/` stays, as the skill says. The junction `node_modules` is untouched.

**Other places that state what changed:** searched for the journey sentences in *Verification* of `foundations/decisions.md`, for `MEASURE`/`measure`, for "map's kind" / „rodzaju miejsca mapy”, and for `journey-lands`. Found and changed the places listed under Minors 11, 12 and 13, and `guidelines/testing.md` for the new invariant test. The header comments of `maps-screen.css` and `journey-strip.css` name the shared rules.

Repeats merged: the phone send bar, the hero rules, the loader of the measure.

**Defects left uncorrected:**

- Minor 12, third part: the page of a journey still takes its look from classes of `maps-screen.css`. I judge it not worth mending here: the page (`#/mapy/podroz`) is a page of the screen Mapy, as the page of a map is (D-325), whose rules stand in that sheet; moving some 200 lines of shared rules into new sheets is far more than a Minor. Cost of leaving it: the sheet of one screen also styles a second page of that screen. The header comment now says so.

**Problems observed:**

- In the pick of a rule on a journey with nothing gatherable revealed, the action „Zbierz” reads „nie znasz jeszcze celu” while each target under it reads „nie ma go w odkrytym świecie” (`ownCellReason` in `rule-picks.ts`). The first sentence is the one of D-289 for an action with no target to name, and the task's words for a journey do not cover it; not changed.

**Unread material:** `plan.md` of the task; `guidelines/styleguide-browser-view.md` but for the parts on stylesheets, layouts and the scene; `guidelines/coding-browser-module.md`, `coding-simulation-module.md` and `coding-saved-game.md` not whole; the files that `the-way-record-decision` names beyond its skill file and the template of decisions.

**Searches not found or unclear:** none.

## Choices

- The cache of Minor 14 is keyed by `world.revealed`. Rejected: reading the set once in `targetNote`'s caller. Cost if a later change mutates that map in place: a stale pick.
- The strip keeps the computer's picture height on a phone, as before. Rejected: giving it the map page's phone height, which would change its look.
