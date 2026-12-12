# Planner report — task `mapy`

- **Status:** done with concerns
- **Plan:** `.runs/task-cycles/mapy/plan.md`
- **Size report:** `.runs/task-cycles/mapy/plan-size.md` — every slice fits at the base (`slice_size.py` exit 0): 26 slices, eleven of them `fits by ranges` of one test file. The rows of *Foundation entries* do not exist yet, so no slice's size counts the entries it reads; see concern 4.
- **Check result:** the size check passes; nothing of the product was run (the plan's stage runs no test); the base's size rule (D-425) reports no function or file over a threshold (probe below).

## The plan in short

- 51 rows of *Foundation entries*: 47 entries for the foundation step, written by four agents (A rows 1-12 the screen Mapy and the page; B rows 13-23 sending, characters, three clicks; C rows 24-34 program, trip plan, practice, judgings; D rows 35-47 the look in part, the pictures, two invariants), and four rows of guideline text (Settlements to record, rows 3 and 13, To do 16 and 17) owned by Slices 1, 2 and 24. Every row of *Settlements to record* has an owner (table *Coverage*).
- Slices, in the order they are made: 1-2 styleguide; 3-6 quotations in tests outside Mapy; 7 the three region pictures and the padlock icon (trust boundary); 8 tokens and the contrast pair of the dimmed circle; 9 strip lines (pure); 10 the tile in the shared pick cell; 11 the strips part; 12 the top, tabs and „Krainy”; 13 sideways scroll and the places kept; 14 „Co daje” and „Postęp”; 15 map lines (pure); 16 the page; 26 the record of D-440 in the lists and on the page; 17 send lines (pure); 18-21 the card (tiles and sending, judging, loop with focus and hint 1, held in the window and the phone bar); 22-23 tests of other screens that go through Mapy; 24 coding guideline; 25 the play skill, the last walk, what is left.
- *Risk*: Slice 7 (trust boundary `assets/sprites/**` and `assets/icons/**`) and Slice 19 (it changes `tests/view/judging-cache-gear.test.mjs`, the check of the boundary `src/browser/view/judging-cache.ts`). No slice changes `src/browser/view/screen-address.ts` or `src/browser/view/judging-cache.ts`: the address of a locked map already opens Siedziba (D-281), and the card reads the remembered judging through `maps-entry.ts` as today. Slices 12 and 16 run `tests/view/screen-address.test.mjs` unchanged.
- The *Questions carried to cycle* are answered under *Choices* (strip geometry, picture on the tile, picture files, dimmed circle, vertical place of the lists, lines of „Co daje”, focus after the loop, modules), each copied word for word into the *Goal* of the slices that rest on it.

## Relation to the styleguide's order-of-work example

The example „Plan of a user-interface change” (environment, values in their source, one screen, its states) is followed: there is no environment step, since nothing in it changes; the values come in Slice 8 before any screen; the screen is built part by part (catalog, page, card, phone bar) and its states inside each part. The departure is that the styleguide's text comes first (Slices 1-2), so every later slice reads the rule it carries out, as in the plan of task 2.

## Guidelines found missing or uncertain

- `guidelines/styleguide-browser-view.md`, „Every value with its source”: an agent without a human picks a value only where the accepted task leaves it. Settlements to record, rows 11 and 12 ask for a darkened picture and a darker layer but give no value; the plan reads that as left to the agent (Slice 8). Uncertain.
- No guideline says which shared control a pick of one among cards is; D-44 lists the pick cell, which the plan extends to the tile (Slice 10).
- No guideline says how a test proves a vertical or sideways scroll place on the document imitation; the plan asks for cases on it plus a walk in a real browser (Slice 13).
- The testing guidelines need no change (stated under the table *Foundation entries*).

## Reaches beyond the dispatch

- `git show 9c904493:docs/task-cycles/siedziba-i-postac/plan-size.md` — the size report of task 2's plan, to see how its slices read the styleguide (by ranges).
- `foundations/decisions.md`, entries D-44 (first paragraph), D-425 (whole head), D-27 (head), D-447 (two paragraphs) and the headings of the log — to judge the control of the tile and the arrows, the rule of size, the padlock and the words of the tile.
- `foundations/invariants.md`, the entries named in the handoff and the list of identifiers whose *Part* is `browser-view` or `every`.
- Code beyond the handoff's list: `src/browser/view/character-portrait.tsx`, `src/browser/view/controls/react-button.tsx` (kinds, variants, `Chevron`), `src/browser/view/controls/react-pick-cell.tsx` (head), `src/browser/view/maps-entry.ts` (lines 19-80), `src/browser/view/over-screen.tsx` (grep), `src/browser/run-screen.css` (the `color-mix` precedent), `src/browser/view/credits.ts` (grep), `tests/view/icons.test.mjs` (case list), `README.md` (grep), `.claude/skills/loop2-play/SKILL.md` (grep), `package.json` scripts, `tests/invariants/test_design_token_contrast.py` and `tests/invariants/test_loop2_container_sprites.py` (heads and greps), `.the-way/task-cycle/handoff_rows_check.py` and `remarks_check.py` (heads) — to name each slice's files and checks.
- The method files of `maintain-styleguide` and `maintain-coding-guidelines` (directory listing and greps) — to name them in *Read*.

## Working copies

- `.runs/planner/` held: the probe scripts and their outputs, a copy of task 2's plan, and a worktree of the base `d88545cf` at `.runs/planner/base-wt` with `npm ci`, where `node tests/quality/eslint-size-rules.mjs` ran. The worktree was removed with `git worktree remove --force` and `git worktree prune`, and the directory `.runs/planner/` was deleted; nothing remains.
- Kept beside this report: `planner-probe-size-rule.txt` (the size rule at the base: „0 functions and files over a threshold in 517 files”); `planner-probe-entries.py` with `planner-probe-entries.txt` (which sentences of each projected entry the base log does not hold; run as `python -B <script> <worktree root>`); `planner-probe-quotations.py` with `planner-probe-quotations.txt` (each `decision:` line of `tests/` whose quotation the projected wording of its entry does not hold, by file — an over-count, since an entry written in part keeps its other sentences; the script writes into `.runs/planner/`, which must exist).

## Unread material

- `.runs/task-cycles/mapy/foundation-index.md`: lines 1-120 read; the rest not read — I took each entry's wording from the task's *Decisions in play* and its place and size from `foundations/decisions.md` by heading.
- The decisions the slices change or quote were not opened whole in the base log, except D-425, and in part D-44, D-27 and D-447: the plan names them and the foundation agents read them; their difference from the projected wording comes from the probe `planner-probe-entries.txt`.
- `guidelines/styleguide-browser-view.md`: read whole only „The screen Mapy” (1359-1558), „Every value with its source” (673-757) and „Examples” (3162-3185); the rest by its headings, section sizes and searches for the sentences task To do 16 names.
- `guidelines/testing.md`: lines 1-160 whole; the table „Trust boundaries” only its rows for `judging-cache.ts`, `assets/sprites/` and `screen-address.ts` and the text under the table, with long lines cut; lines 251-510 with lines cut at 700 characters.
- `foundations/glossary.md`: headings and a search for „page of a map” only.
- `foundations/invariants.md`: `design-token-contrast` with its statement cut at 900 characters; the others named in the handoff whole.
- The notes of the agreed look: lines 21-45, 58-72 and 110-143. The sample folder: listed, its pictures not opened.
- Code named in the handoff: `maps-screen.tsx` lines 1-19 and 76-140 and its declarations; `map-catalog.tsx`, `map-card.tsx`, `maps-choose-bar.tsx`, `catalog-lines.ts`, `map-lines.ts`, `judging-lines.ts`, `judging-result.tsx` by their declarations; `screen-address.ts`, `judging-cache.ts`, `src/browser/maps-screen.css` not read; `src/browser/styles.css` and `src/browser/tokens.css` by searches; `src/browser/sim/data/maps.ts` lines 1-20 and searches; `src/browser/sim/data/hints.ts` lines 1-30; the tests by their case names, sizes and searches.
- `.claude/skills/loop2-scene-art/SKILL.md`: not read (the handoff gives it to the slice of the pictures, Slice 7, which names it).
- Task 2's plan: lines 1-200, 528-597 and 1057-1110.

## Searches not found or unclear

- No padlock icon in `assets/icons/` (searched the directory listing); the mockup draws the emoji „🔒”, which takes no role colour — answered under *Choices*, „padlock”.
- The sentence of rule „The section „Drużyna” of Siedziba” that task To do 16 quotes, „jak „rozwiązana” na liście”, is not in the base's styleguide (searched); task 2 likely rewrote it.
- The sentence of the title of the card of a map that task To do 16 places in „Every value with its source” is not there: `--font-size-map-card-title` stands only in „The screen Mapy” (line 1447) and in `src/browser/tokens.css`.
- The task's *To do* gives no counters under the tabs of Mapy, while the mockup draws three (line 225) and the projected accent entry names „the counter” of the tabs of Mapy — unclear; answered under *Choices*, „tab counters”.
- No shared kind of button for the arrows of a strip — unclear; answered under *Choices*, „arrows”.
- Whether the *Verification* of the entries whose projected wording equals the log's (D-51, D-54, D-55, D-64, D-169, D-179, D-215, D-245, D-384, D-466, invariant `loop2-container-sprites`) assigns a test to this task — not searched in the definition, which lies outside the repository; the foundation agents read it.

## Questions and concerns, with proposed answers

1. **The padlock adds an icon at a trust boundary.** The plan takes `assets/icons/padlock.svg` from game-icons.net, with its credit (Slice 7, *Risk* trust boundary `assets/icons/**`), which step 4's answer did not list. Evidence: D-27 gives every icon from game-icons.net; the padlock is drawn „in `text-label`” (D-149 projected), which an emoji cannot be; no padlock is among the icons. Proposed: keep it. If left as it is the screen has no padlock that holds its role; the cost is one file, one credit line in „Autorzy grafiki” and the executor's fetch from game-icons.net.
2. **Counters under the tabs.** „lista po zasobach” under „Co daje” is a description, not a counter as D-276 words it; the plan follows the mockup, which binds. Proposed: keep; the other way is no text under „Co daje”, one difference more from the mockup.
3. **The shared pick cell grows a look of a tile** (Slice 10). The plan stays within D-44, with no new kind. A reviewer may prefer a new control; that would need a sentence of D-44 the task does not carry.
4. **Sizes after the foundation step.** No slice's size counts its Foundation entries yet. From the base sizes of those entries, Slices 6, 12, 18, 19 and 20 come to about 138-144 thousand tokens once the entries are added, and the new modules of earlier slices are not measured. Proposed: run `slice_size.py` again after the foundation step and split any of these that goes over (Slice 18 into the tiles and the program part; Slice 19 by moving its cases of the entry's cache to a slice of their own).
5. **Quotation Slices 3-6 rest on a probe that over-counts.** Each slice keeps unchanged a file the foundation check reports nothing in, and the plan asks the orchestrator to drop a slice with nothing in it, and to give Slice 25 any file left.
6. **Darkening values chosen by the agent** (Slice 8): the darker layer of a strip of padlocks and the darkened picture of a tile that takes no pick. Proposed: the agent chooses them and names them in the request (concern under „Guidelines found missing or uncertain”).
7. **Tests left failing between slices**, each named with its owner: `tests/view/account-screen.test.mjs` from Slice 12 to Slice 22; `tests/view/maps-record.test.mjs` from Slice 12 to Slice 26; `tests/view/hints-maps-screen.test.mjs` from Slice 16 to Slice 20; `tests/view/judging-cache-gear.test.mjs` from Slice 18 to Slice 19; `tests/view/uncaught-failure.test.mjs`, `tests/view/chronicle-game.test.mjs` and `tests/view/judging-cache-page.test.mjs` from Slice 18 to Slice 23.
8. **The play skill's steps** are changed beyond the measure the task names (Slice 25, *Choices*, „skill to play”), so that the agents who walk later read the new screen.
