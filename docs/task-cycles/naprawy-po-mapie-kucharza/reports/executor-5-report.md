# Executor report — slice 5: the sentence of the copy on a map that asks for those fed

**Status:** done with concerns

**Concerns (short):**
- Two of my edits were made in the main checkout `the main checkout` instead of the worktree (a wrong path on two Edit calls). I reverted them there with `git apply -R` of the patch I had saved, and the main checkout is clean again. The worktree holds the intended edits, committed below. The main checkout's `git status` was checked after the revert.
- The first run of `tests/view/program-panel.test.mjs` exited 1 with a build error ("Could not resolve dist/browser/main.js"). It happened because it overlapped with another build I had started in the background. It was run again alone and passed (62/62, exit 0).
- The walk covered the map "Las — rozstaje" on the default desktop browser only. The phone layout was not walked (the change is one sentence in an existing element, and the layout rules do not depend on it).

## Commits

- `3bba6534e` on branch `task/naprawy-po-mapie-kucharza`, on top of the base `54a26657e`. Message: `feat: :sparkles: the rule panel of the copy names the time of those fed on a map that asks that they stay fed (D-302)`.
- Nothing pushed.

## Files changed (`git show --stat 3bba6534e`)

| File | Added | Removed |
|---|---|---|
| `src/browser/view/rule-editing.tsx` | 7 | 3 |
| `tests/view/rule-editing.test.mjs` | 66 | 0 (two quotes changed in place, see below) |
| `tests/view/program-panel.test.mjs` | 1 | 1 (quote) |
| `tests/view/extraction-words.test.mjs` | 1 | 1 (quote) |
| `tests/view/rule-editor.test.mjs` | 1 | 1 (quote) |
| `guidelines/styleguide-browser-view.md` | 1 | 1 (the bullet at line 1019 names the new sentence) |

Total: 75 added, 9 removed.

## Change made

- `rule-editing.tsx`: a new constant `FED_COPY_NOTE` = „Zmiana zeruje passę i czas najedzonych wędrowców.”. `copyNote` returns it first when `solving.fedStreak` is set. Then it falls through to the old choices (extraction, order, plain). Two doc comments now name the time of those fed too.
- Choice: the fed check comes before the extraction and order checks. Rejected alternative: a combined sentence for a map with several counts. Cost if wrong: a future map with both `fedStreak` and `madeHere` would show only the fed sentence. Today the only map with `fedStreak` is Las — rozstaje (`src/browser/sim/data/map-rows-cook.ts:29`, solving `{ streak: 240, fedStreak: 240 }`), which has neither other field.
- Known weak point, not changed: the word „wędrowców” only fits the map that feeds travellers. Task point 2 already notes this. A map that feeds someone else needs the sentence to depend on who is fed.

## Test-first and checks

Test first: two new tests in `tests/view/rule-editing.test.mjs` (a rule and a group on a map with `fedStreak`, using `withLaidMap("forest", { solving: MAPS.forestCrossroads.solving })`). Run before the code change:
- `npm test -- tests/view/rule-editing.test.mjs` → exit 1, 2 failing (`the sentence of the time of those fed and the bottom stand: expected a true value, got null`, and `the bottom stands: expected a true value, got null`). Failing for the expected reason: the sentence is missing.

Checks after the change:
- `npm test -- tests/view/rule-editing.test.mjs` → exit 0, 23 pass, 0 fail.
- `npm test -- tests/view/program-panel.test.mjs` → exit 0, 62 pass, 0 fail (after the overlap build error above).
- `npm test -- tests/view/extraction-words.test.mjs` → exit 0, 6 pass, 0 fail.
- `npm test -- tests/view/rule-editor.test.mjs` → exit 0, 51 pass, 0 fail (in *Change*, not in *Checks*; run because its quote changed).
- `python -B .the-way/elements/common/foundation_check.py` → exit 0, „0 errors” (run after the styleguide edit).
- `npm test -- tests/quality/test_styleguide_length.py`, through `python <the shared queue script of this computer> -- …` → exit 0, 2 tests OK.
- Not run: the full suite (the cycle's job). Not run: `tests/browser/` (no change to what it measures).

Quotes of D-302 changed in four test files (the handoff's five stale quotes; the fifth is the new test's own quote): `tests/view/extraction-words.test.mjs:145`, `tests/view/program-panel.test.mjs:519`, `tests/view/rule-editing.test.mjs:452` and `:479`, `tests/view/rule-editor.test.mjs:1501`. Each now quotes the entry's current sentence, with „…, or, on a map whose condition asks that those fed there stay fed (D-136), „Zmiana zeruje passę i czas najedzonych wędrowców.”, and it says nothing of the firing counts.” The D-302 entry and its *Verification* were left as they are, as the handoff says.

## Walk of the sentence on Las — rozstaje (walkthrough.md)

Setup: `npm run local` on `https://127.0.0.1:62706`. Account made through the login card (example.test address). A saved document composed from the built simulation: every map except `forestCrossroads` solved, and a map run on `forestCrossroads` going. It was sent by the page's own save request (`200 {"revision":1}`). Reloaded; opened the map run from the menu bar link. Opened the rule editing with „+ reguła”, then the group editing by its header. Browser: Playwright CLI, default window. The local game was stopped and the browser closed afterwards.

| Case | By what | Verdict |
|---|---|---|
| The copy's rule editing on Las — rozstaje shows „Zmiana zeruje passę i czas najedzonych wędrowców.” at the bottom, before „Usuń regułę”, „Kopiuj regułę” and „Gotowe” | page text and DOM (`p.rule-panel-note` in `.rule-panel-bottom`, next sibling „Usuń regułę”) | passed |
| The same sentence at a group's editing, before „Usuń z regułami”, „Kopiuj z regułami”, „Zrób z tego funkcję” and „Gotowe” | DOM, as above | passed |
| The other three sentences (plain, order, extraction) are absent from the page on that map | page text | passed |
| The sentence's colour is `--text-secondary` (`#b8a996`, computed rgb(184, 169, 150)) | computed style | passed |
| The look of the group editing with the new sentence | screenshot read by me (inspection only, not shown to the human) | passed: sentence in the secondary colour, the buttons in place |
| Side observation | the run screen shows „Program — niezapisane zmiany”, „Passa 0/240” and „Najedzeni wędrowcy 0/240” in the header; nothing else noticed that bears on this slice | noted only |

Not walked, with reasons:
- Phone layout: the change is one sentence in an existing element with unchanged styles; the layout rules of the phone do not depend on it. Not checked in the phone layout.
- Other maps in the browser: covered by the jsdom tests (`order` and plain cases in `rule-editing.test.mjs`, the extraction case in `extraction-words.test.mjs`).
- The saved program on „Programy”: covered by the existing test „that of a saved program has no sentence”.
- Editing of a function during a map run: no separate walk. Code search shows one place computes the sentence (`copyNote` in `rule-editing.tsx`). `function-list.tsx:351` passes `copy={false}`, so the function list shows no sentence. `rule-panel.tsx:781` passes `copy` and `solving` through to the same editing bottom.

## Other places that state what changed

Search: `git ls-files -z -- ':!.the-way' | xargs -0 rg -l "zeruje\s+passę"`, then `rg -n "wędrowców"` over the same files.
- Changed: `guidelines/styleguide-browser-view.md:1019` (the bullet now names the four sentences, the new one included, within D-931: `test_styleguide_length.py` passes).
- Changed: `src/browser/view/rule-editing.tsx` — the constant, the `copyNote` branch, and two doc comments (around the `solving` prop and the bottom).
- Changed: the four test files listed above (quotes), and the new tests in `tests/view/rule-editing.test.mjs`.
- Not changed, as the handoff says: `foundations/decisions.md` D-302 (its *Verification* still names only the old sentences and its line "no invariant and no test checks the sentence of a map that asks that those fed stay fed" is now out of date; the return step corrects it).
- Code that takes over other code: none. Nothing merged.

## Other notes

- A doc comment in `rule-editing.tsx` (the bottom of the editing, around line 339) is now longer than the other lines of its paragraph. Prettier does not wrap comments; left as it is.
- I ran `git add -N .` in the worktree once while checking the status. No untracked files existed, so nothing was marked; the status showed only the six changed files.
- Working copies made for the walk, and where each stood: all were in `.runs/executor-5/` (the compose script, the composed state, the send script, the screenshot, the logs, the saved patch of the misplaced edits). The Playwright CLI's own session folder `.playwright-cli/` was in the worktree. All of them are removed before return (see the last line of this report). No worktree was made.

## Unread material

- The plan (`.runs/task-cycles/naprawy-po-mapie-kucharza/plan.md`): not opened; the handoff's passages were used.
- `foundations/part_map.md` (the lines the handoff names, 3–36): not opened. The handoff's *Change* list was used.
- `foundations/decisions.md:6457-6488` (D-131): not opened. The D-302 entry (`foundations/decisions.md:12298` to its next heading) was read whole, and its *Rationale* says fed streak and time are reset by a change of the copy, as D-131 does.
- `tests/view/program-panel.test.mjs` lines 1–80 and 505–545: not read whole. I changed only the quote at line 519 (checked by search).
- `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md`, `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`, D-302 — read whole.
- Task `task.md`: read lines 40–90 (covers the named ranges).

## Reaches beyond the dispatch

- `.claude/skills/loop2-play/SKILL.md`: read sections "Start the game", "Operate the game with Playwright CLI" and "Compose a game state" (the rest not read). Why: the walk.
- `.claude/skills/loop2-play/compose-state.mjs`: read whole, for the form of the composed document. Why: the walk.
- `a private note of the author` and `scripts.md`: read when a hook asked for them before a commit and before a script. Why: the hooks required it.
- `.runs/heavy/heavy.py`: read its usage header only. Why: the shared queue for the styleguide test.

## Searches not found or unclear

- none

## Removal of working copies

Removed before return: `.runs/executor-5/` (all files listed above) and `.playwright-cli/`. The local game and the browser are stopped. Removal result: see the executor's final message.

## Phone walk

Setup: `npm run local` (stopped afterwards); a browser with the phone configuration `.playwright/cli.phone.config.json` (page area 360 × 740, touch, `isMobile`); one browser at a time; a test account made through the login card, with the address `agent@example.test` and a made-up character „Agent”. The composed document is the same as in the desktop walk (map run on Las — rozstaje). Taps were made with `page.tap` in `run-code`.

| Case | By what | Verdict |
|---|---|---|
| Rule editing of a rule in the copy on Las — rozstaje: „Zmiana zeruje passę i czas najedzonych wędrowców.” fully visible, inside the panel's frame (sentence x 34–326, panel x 21–339), directly before „Usuń regułę” | `eval` on the page (bounding boxes), phone-measure | passed |
| Group editing in the copy: the same sentence inside the frame (x 34–326), directly before „Usuń z regułami” | `eval`, phone-measure | passed |
| No scroll to the side in both editings: `scrollWidth` 360 = `clientWidth` 360; phone-measure `scrollsToTheSide` false, `framesThatScrollToTheSide` and `textOverItsFrame` empty | phone-measure (`.claude/skills/loop2-play/phone-measure.js`) | passed |
| Touch targets in both editings: phone-measure `touchAreasSmallerThan48` empty | phone-measure | passed |
| Side observation, outside the slice: with no editing open, on the run screen, phone-measure lists `touchAreasSmallerThan48`: „Wznów”, „1×”, „2×”, „4×” … at about 48 × 24 px. The change does not touch those controls. I did not measure the base commit, so I do not know whether it is pre-existing | phone-measure on the run screen | noted only, not a finding of this slice |

Images for the request (committed to `mariusznazar/screenshots`, branch `loop2/naprawy-po-mapie-kucharza`, commit `b2772fecd5afc53b3c49997bfc7ff5160e6eb86e`, never on main; pushed with the account `mariusznazar` from `gh`, per D-419). Each image was looked at before the push:

1. The rule panel of the copy (the group's editing) on Las — rozstaje, 360 px, with the new sentence: `![The group's rule panel with the new sentence, 360 px](https://github.com/mariusznazar/screenshots/blob/b2772fecd5afc53b3c49997bfc7ff5160e6eb86e/loop2/naprawy-po-mapie-kucharza/phone-rule-panel-new-sentence.png?raw=true)`. Note: it is the group's editing, not a single rule's; the rule's editing was measured but not pictured.
2. The screen of a map run with a long program name, 360 px, Program tab, the name cut in the list and wrapped in the heading: `![The map run with a long program name, 360 px](https://github.com/mariusznazar/screenshots/blob/b2772fecd5afc53b3c49997bfc7ff5160e6eb86e/loop2/naprawy-po-mapie-kucharza/phone-run-long-program-name.png?raw=true)`
3. „Autorzy grafiki” sheet open on Siedziba, 360 px: `![The Autorzy grafiki sheet open on Siedziba, 360 px](https://github.com/mariusznazar/screenshots/blob/b2772fecd5afc53b3c49997bfc7ff5160e6eb86e/loop2/naprawy-po-mapie-kucharza/phone-siedziba-autorzy-grafiki.png?raw=true)`

All three links answered HTTP 200. No real person's address or name is on any picture: the account address is not on screen (the „Konto” menu was not opened), and the character is „Agent”.

The local game and the browser are stopped. Working copies in `.runs/executor-5/` (the clone of the screenshots repository, the PNGs, the composed state, the scripts, the logs) and `.playwright-cli/` are removed before return.
