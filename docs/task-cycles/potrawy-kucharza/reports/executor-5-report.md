# Executor-5 report — Slice 5: the three icons and their authors

**Status:** done with concerns

One walk case fell wrong (case 3 below). Its cause lies in Slice 3 and Slice 6, not in this slice, so I did not correct it. Decision needed: see "Questions" below.

## Commit

- `f6a7a4f0a` feat: :sparkles: add the icons of the cooking, the soup and the brew with their credits (on `task/potrawy-kucharza`, after `1497299fb`)

| File | Added | Removed |
|---|---|---|
| `assets/icons/camp-cooking-pot.svg` (new) | 1 | 0 |
| `assets/icons/cauldron.svg` (new) | 1 | 0 |
| `assets/icons/teapot-leaves.svg` (new) | 1 | 0 |
| `src/browser/sim/data/icon-credits.ts` | 15 | 0 |
| `tests/view/icon-credits.test.mjs` | 6 | 0 |
| `tests/view/icons.test.mjs` | 6 | 0 |
| `tests/view/scene-picture.test.mjs` | 4 | 1 |

Nothing under `.runs/` was committed.

## What changed

- The three icons are the sources from `.runs/project-refinement/kucharz/ic/` with the same transformation as the existing icons (checked on `chef-toque.svg`, which the same transformation reproduces byte for byte): the background path `M0 0h512v512H0z` removed, `fill="#fff"` changed to `fill="#f4f4f5"`. Each source has one background path and one `#fff` fill, so nothing else changed. The sources were only read.
- `icon-credits.ts`: three entries in `CONTENT_ICON_CREDITS` — `camp-cooking-pot` (Delapouite), `cauldron` (Lorc), `teapot-leaves` (Delapouite) — with their game-icons.net pages and the `CHANGES` statement. Authors and pages match the environment facts `game-icons-camp-cooking-pot-title`, `game-icons-cauldron-title`, `game-icons-teapot-leaves-title`.
- `icons.test.mjs`: TITLES gets the three titles; ITEM_ICONS gets the two dishes after `grzyb` (the order of `items.ts`, where `DISH_ROWS` is spread after `mushroom`); ACTION_ICONS gets one line „Ugotuj, Ugotuj garnek” after „Zjedz”, both actions share `camp-cooking-pot`.
- `icon-credits.test.mjs`: AUTHORS and TITLES gets the three files.
- `scene-picture.test.mjs`: TARGETS gets `cookDish: "berrySoup"` and `cookPot: "berrySoup"`. Before this, the badge test read `ITEMS[undefined]` for the two cooking actions, because they take a dish as target and the test gave them none.
- Foundation rows 17 and 18 were already in the worktree: `foundations/environment_facts.md:1512-1528` holds the three title facts, and `foundations/invariants.md:338` `icon-credits` already lists them in „Rests on”. No foundation file was changed.

## Checks

Red before the change (the failing run of the tests written first, as the credits and NAMED lists are the test-first form here):

- `node --test --test-concurrency=2 tests/view/icons.test.mjs tests/view/icon-credits.test.mjs tests/view/scene-picture.test.mjs` — exit 1, 20 failing tests (log `.runs/executor-5/tests-before.log`). Failures: the credits for the three new icon files were missing, `credit-lines` threw „no credit for the icon cauldron”, the badge test read `ITEMS[undefined]`, and the NAMED lists lacked the new lines.

Green after the change:

- `npm run build` — exit 0 (run through `heavy.py`, twice: before and after the test edits).
- `node --test --test-concurrency=2` on the twelve files of the Checks list: `tests 328, pass 328, fail 0`, exit 0 (log `.runs/executor-5/tests-list.log`). Run through `heavy.py`.
- `python -B tests/invariants/test_icon_file_content.py` — exit 0, `Ran 2 tests … OK`. The invariant `icon-file-content` is a test; I did not break and restore it: the new files use only the forms the check accepts (path and svg elements, `fill` in `#f4f4f5`, no reference outside the file). It runs on the three new files after `git add`.
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, `0 errors` (run after `git add` of the three icons; log `.runs/executor-5/foundation2.log`).
- `npx prettier --check` on the four changed `.ts`/`.mjs` files — exit 0.
- `npx eslint` on the same four files — exit 0.
- Not run: `npm test` (this computer's rule forbids the full gate; CI runs it on the pull request). Not run: the full suite.

Own-work check: the requirement that my work most likely misses is that the three icons show in the scene and the credits as their titles, authors and changes say. Checked in the browser (below) and by the credits tests. Mutation thinking: a wrong author, a missing line or a wrong title in `CONTENT_ICON_CREDITS` is caught by `icon-credits.test.mjs` (every file, title, author, page, licence, change); a missing icon line or wrong order is caught by the NAMED tests in `icons.test.mjs`; a background path or a non-light fill is caught by the „light shape without a background” test. I did not run a mutation tool.

## Walk (`walkthrough.md`)

The change alters what the user sees (icons, the credits, the list of things, the pick of „Zjedz”), so the walk was made. Setup: `npm run local` (`https://127.0.0.1:52788`, started and stopped by me), an account made through the login card with a made-up `example.test` address, and a state built by `.runs/executor-5/compose-cook.mjs` (a character „Agent”, class elementalMage, not a cook, who has met the cook through a map-run exploration; the two dishes in the map run's backpack; „eat” revealed by a berry gather). Sent with the ordinary `PUT /api/saved-game` (answer 200). Browser: Playwright CLI, headless, one browser, closed afterwards. Platform: Windows 11, `127.0.0.1` address.

| # | Case | By what | Verdict |
|---|---|---|---|
| 1 | The two dishes stand in the list of things (`Plecak`) with their names and icons: „1 × zupa jagodowa” and „1 × gorący wywar z mchu” | screen, map run, the backpack list; screenshot read; DOM check for `url("/icons/cauldron.svg")` and `url("/icons/teapot-leaves.svg")` | passed |
| 2 | „Zjedz” in the pick of food lists both dishes as things in the backpack, with „1 w plecaku” and their descriptions | rule editor, action „Zjedz” in group „Żywność”, target group „Cel czynności” | passed (`Zupa jagodowa (1 zupa jagodowa) 1 w plecaku`; `Gorący wywar z mchu (…) 1 w plecaku`) |
| 3 | „Ugotuj” and „Ugotuj garnek” are greyed with the reason „robi to kucharz” in the pick of a character that is no cook, once the cook is met | the same pick, character „Agent” (elementalMage), cook met in the Understanding | **fell wrong**: both cells are enabled (`disabled: false`), with no reason shown. See the cause below. Not corrected. |
| 4 | The cooking action shows the camp cooking pot icon | DOM: `--icon: url("/icons/camp-cooking-pot.svg")` on both „Ugotuj” cells; screenshot | passed |
| 5 | The credits section, opened („Autorzy grafiki”), names the three new icons with title, author, page, licence and change | DOM text of the `li` elements: `zupa jagodowa: „Cauldron icon”, Lorc, game-icons.net, CC BY 3.0, zmienione (bez tła, jasny kolor)`; `gorący wywar z mchu: „Teapot leaves icon”, Delapouite, …`; `Ugotuj, Ugotuj garnek: „Camp cooking pot icon”, Delapouite, …`; also `Kucharz: „Chef toque icon”` as before | passed |
| 6 | Side observation | the walk saw the archetype note „Kucharz jeszcze nie gotuje. Potrawy dojdą…” in the cook's data (`src/browser/sim/data/archetypes.ts:72`), still shown — task item 11, which the plan gives to Slice 25 | left to Slice 25 |

**Case 3, cause (verified in code, not by a guess):** `src/browser/sim/understanding.ts` `repertoireOf` opens an action through `pairOpen`, and `pairOpen` (around `understanding.ts:122-134`) opens an action when no skill grows it. `skillsGrowing("cookDish")` returns no skill today, because the skill `cooking` („Gotowanie”, Slice 6) does not exist yet. So every character sees „Ugotuj” as open. Slice 3's Goal says „for now nobody cooks”, and Slice 6 gives the cook the skill. The code does not match Slice 3's statement: a character that is not a cook is shown the action as open. The walk did not start a cooking, so I did not check whether the start is refused (the start refusal in `cooking.ts` checks the fire and the things, not the skill). The case belongs to Slice 6's walk; the plan's Slice 5 text names it for this slice, which is why I report it here.

Not checked, with reasons:

- The cook's own pick, a cooking start with a fire, and the tree „Gotowanie” — Slices 6 and 14, not in this slice.
- The phone layout and the login card's appearance beyond the DOM — the change is icons and text; the screenshot covered the run screen at 1280 px.
- Screenshots: one was taken to `.runs/executor-5/pick-zjedz.png`, read, and removed. No screenshot is shown to the human, so none went to the screenshots repository.
- The console and the chronicle were not saved to `.runs/checks/` (the walk did not need them for its verdicts).

Run cleanup: `playwright-cli close`, `npm run local:stop` (1 start stopped), `.playwright-cli/` removed, the screenshot removed. `.runs/executor-5/` keeps the logs and the scratch scripts `compose-cook.mjs` and `state`-related output; it is ignored by git.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md` and `common.md`: read whole.
- `.claude/skills/loop2-play/SKILL.md` sections „Start the game”, „Operate the game with Playwright CLI” (its first lines), „Compose a game state” and „End the check”: read; `compose-state.mjs` read for the pattern.
- `.runs/task-cycles/potrawy-kucharza/plan.md` Slice 3 (its Goal, the „for now nobody cooks” sentence and its Left failing line), Slice 5 and Slice 6, to read the walk's scope: read by line ranges found with grep.
- Code read for the cause of case 3: `src/browser/sim/understanding.ts` (`repertoireOf`, `pairOpen`, `teachingArchetype`, `outsideReason`), `src/browser/sim/skills.ts` (`skillsGrowing`), `src/browser/sim/revealing-events.ts` (the meeting of the archetype needs an explore or sense finish), `src/browser/view/credit-lines.ts`, and the data of `actions.ts` (cookDish, cookPot, eat), `items.ts`, `item-rows-dishes.ts`.
- Guidelines: `guidelines/coding-content-data.md` read whole (`icon-credits.ts` is listed as a copy; the former-names rule does not apply, as no identifier was removed or renamed). `guidelines/coding.md` read to line 200 only (linter, formatter and failure rules; my change touches no lint or format configuration). `guidelines/testing.md`, `guidelines/styleguide-browser-view.md` and `src/browser/AGENTS.md`: `src/browser/AGENTS.md` (9 lines) read whole; `guidelines/testing.md` and `guidelines/styleguide-browser-view.md` were NOT read in full before the change — the change touches no styleguide file, and the tests follow the pattern of the existing lists. See "Unread material".

## Working copies

- None made, except the scratch scripts and logs in `.runs/executor-5/` (inside the ignored `.runs/`), which stay for the record. The browser's own files were removed as listed above. No worktree was created.

## Other places that state what changed

Search: the three file names and the titles and authors of the icons, with `rg` over `src/`, `tests/`, `foundations/` and `guidelines/` (not over every tracked file, which I did not run).

- `tests/view/icons.test.mjs` ITEM_ICONS comment (above the list, about „the first lines of the section”): the comment lists the groups of items in order and does not name the two dishes; I changed the list, not the comment. Named, not changed.
- `foundations/invariants.md:338` (`icon-credits`, „Rests on”) and `foundations/environment_facts.md:1512-1528`: already state the three titles; I did not change them. Not changed, consistent.
- `src/browser/sim/data/item-rows-dishes.ts:15,35`, `src/browser/sim/data/actions.ts:506,520`, `src/browser/sim/data/archetypes.ts` (chef-toque only): already refer to the three icon names; not changed.
- Search over `foundations/`, `guidelines/`, `src/`, `tests/` for „camp-cooking-pot”, „cauldron”, „teapot-leaves”: the places above and the three icon files; no other place names them. No other list of icon files is stated outside the tests.

Other places that state what changed, for a repeat of code: none; I added no shared code.

## Defects left uncorrected

- Case 3 above: a character that is not a cook sees „Ugotuj” and „Ugotuj garnek” enabled once the cook is met (`src/browser/sim/understanding.ts`, `pairOpen`, with `skillsGrowing` empty for `cookDish`/`cookPot`). Owner: the plan's Slice 3 (the claim „for now nobody cooks”) and Slice 6 (the skill). Not corrected in this slice, because the correction would be a gating decision that the plan gives to Slice 6.

## Unread material

- `guidelines/testing.md` — not read in full before the change (645 lines). Its rules on the `decision:` line and on the test-first form were followed by the pattern of the existing tests I edited; the tests I wrote are list entries and one data value.
- `guidelines/styleguide-browser-view.md` — not read (1370 lines). No change to a file of the part `browser-view` other than data and tests: `src/browser/sim/data/icon-credits.ts` belongs to the parts `browser-view · simulation` as its invariant gives; no style value was written.
- `guidelines/coding.md` — read to line 200 of 511. The rest concerns scripts and the account server, which this change does not touch.

## Searches not found or unclear

- The walk's plan of cases lists „Ugotuj” as greyed „robi to kucharz” once the cook is met; the code gives no such reason today (see case 3). Unclear whether the plan expects this before Slice 6: the plan's Slice 3 says „for now nobody cooks”, Slice 5 says the walk covers it, Slice 6 says „A cook is now able to pick „Ugotuj”; others see „robi to kucharz””.
- The scratch-state script `compose-cook.mjs` is not a repository file; the skill's `compose-state.mjs` gives no cook state. Nothing else was missing.

## Questions

1. Case 3: the plan's Slice 5 walk expects the greyed „Ugotuj” with „robi to kucharz”, but that behaviour comes with the skill that Slice 6 gives. Recommended answer: keep Slice 5 as it is (icons only), and move case 3 to Slice 6's walk, where the cook's skill makes the greying true. Also record the present state as a known gap: until Slice 6, every character can pick „Ugotuj” once the cook is met. The alternative is to gate the cooking actions off for everyone until Slice 6, which changes Slice 3's data and tests — I do not recommend it inside this slice.

## Decisions I made

- Used the chef-toque transformation for the three new icons (background removed, `#fff` changed to `#f4f4f5`) because it reproduces the existing icons byte for byte; rejected: drawing the icons again or keeping the background (it would fail `icon-file-content`’s light-shape test and the „no background” rule). Cost if wrong: none seen; the light-shape test passes.
- The two dishes go into `ITEM_ICONS` after `grzyb` (their place in `items.ts`), and the cooking line into `ACTION_ICONS` after „Zjedz” (its place in `actions.ts`), both per the data order the test documents. Rejected: putting them at the end of the list (the test compares the section's order with the data's order).
- The badge test gets `berrySoup` as the target of both cooking actions: the test's comment says every action with a target gets one; a dish is the target of both. Rejected: changing `cookPot`'s target to a different dish (no reason in the data).
