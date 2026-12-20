# Executor report — slice 10 (the tile of a thing and the tab with its dot on the kitchen-sink page)

**Status:** done with concerns

- Concerns: (1) the sample names the task gives clash with existing names (see Searches not found or unclear, item 1); (2) the kitchen-sink build test failed on the slice base through a type error and is fixed here, inside the slice's own file; (3) the `disabled` state is marked not applying for the tile of a thing, since its kind takes no disabled flag.

## Commits (branch `task/wiedza`, slice base `4d3a73ac`)

- `01a02f85` feat: show the tile of a thing in each state and the tab with the dot on the kitchen-sink page — 2 files, 65 insertions, 3 deletions.
  - `src/browser/kitchen-sink/tile-kind-samples.tsx`: +48 / −2 (four thing-tile samples, their reasons, `THING_NAME`, header comment names D-535).
  - `src/browser/kitchen-sink/control-samples.tsx`: +17 / −1 (two tab-with-dot rows; `ButtonLook.kind` Exclude list gains `"thing-tile"`).
- `17ed141c` docs: name the dot of a tab in the header of the controls of the kitchen-sink page — `control-samples.tsx`, +1 / −1.

## Check results

One-line result: typecheck, kitchen-sink build test (3 tests), function-and-file-size test (2 tests) all exit 0 after the fix; the full gate was not run (held back by the human's instruction).

- `npm run typecheck` — exit 0 (after the first edit and after the last commit).
- `npx prettier --check` on both files — exit 0 (after `--write`, which changed nothing).
- `npm test -- tests/invariants/test_application_build_kitchen_sink.py` — run 1: exit 1, 2 failures, both `npm run kitchen-sink -- --build-only` and `npm run build` reporting TS2322 at `control-samples.tsx:85` and `:104`: `thing-tile` is in `ReactButtonKind` (added by commit `2e595757`, slice 6) but not in the `ButtonLook.kind` Exclude list. Run 2 (after adding `"thing-tile"` to the Exclude list): exit 0, "Ran 3 tests … OK". The two error lines sit in code this slice did not change, so the failure exists on the base; I did not run the test on a base copy to measure it.
- `npm test -- tests/quality/test_function_and_file_size.py` — exit 0, 2 tests OK (run before the header-comment commit and once more after the first commit; the header-comment commit only changes a comment line).
- Not run: the full `npm test`; the other tests of the product (held back). Not run: `tests/invariants/test_browser_view_focus_outline.py` and `browser-view-token-values` (not in the slice's Checks; the new code uses only classes and no value in px, colour or font).

### Browser check of the kitchen-sink page (Goal's check)

Run with `npm run kitchen-sink` (127.0.0.1, one page), driven through `playwright-cli` in its own session, closed afterwards. Measured with DOM reads and inspected in screenshots (the screenshots were my own working copies, removed; not shown to the human).

- At 1280 × 720 (innerWidth 1280, clientWidth 1280): 12 `.button.thing-tile` elements = 4 samples × default, hover, focus; the other four states of each sample show the reason text. The two open samples carry `aria-expanded="true"`, the two plaque samples carry one `.plaque-new` with the word "nowe", the other samples none. The plaque sits in the top-right corner, the icon over the name, the frame is `highlight` on `control-border` and the open one is framed in `accent`. Hover looks like rest; focus shows the ring.
- Tab rows: "Zakładka z kropką" and "Zakładka z kropką wybrana" each show a `.tab-dot` with "Coś nowego" in default, hover, focus and disabled, and a reason for error, empty and loading. The dot sits after the tab name inside the tab (`dotLeftRelBtn` 217 px of a 340 px tab). Selected: accent line under the tab; unselected: no line.
- At 360 × 780 (innerWidth 360, clientWidth 360): the sample table is 2154 px wide inside `.sample-panel` (overflow-x auto, already the case for every row, e.g. item tiles). The page itself does not scroll sideways (`documentElement.scrollWidth` 360). After scrolling the panel to a tile: the tile is 340 px wide and inside the panel, the plaque right edge 341 px, the name not clipped (scrollWidth 120 = clientWidth 120). The tab with its dot is inside its 340 px tab.
- Mutation in my head, and the DOM reads confirm: dropping `isNew` would remove the plaque (the reads show it on exactly the two plaque samples); dropping `Forced` would remove `sample-hover`/`sample-focus` (both classes are present on the rows); dropping `expanded` would lose `aria-expanded="true"` (present on the two open samples).

## Walk through the running product (walkthrough.md)

The change alters what the kitchen-sink page shows, not behaviour of the running game (the page is "not the running product", per the Goal, and `npm run build` does not carry it). No case plan of the running product is made; the page check above is the check the Goal asks for. The walk of the game is not repeated here; the game's screens (Wiedza, the tab dot in the game) are the slices 17 to 20's.

## Changed files, in short

- `src/browser/kitchen-sink/tile-kind-samples.tsx`: `THING_TILE_NOT_APPLYING`, `thingTileSample(isNew, expanded)`, `THING_NAME = "Przykładowa rzecz"`, four `TILE_KIND_CONTROLS` entries named "Kafel rzeczy", "Kafel rzeczy otwarty", "Kafel rzeczy nowe", "Kafel rzeczy nowe otwarty".
- `src/browser/kitchen-sink/control-samples.tsx`: two `CONTROLS` rows "Zakładka z kropką" and "Zakładka z kropką wybrana" (`buttonSample`, `counter: { fresh: true }`, `NOT_APPLYING.tabLoading`), `ButtonLook.kind` Exclude list gains `"thing-tile"`, header comment names the dot.

## Other places that state what changed

Searched the whole repository (tracked files, `.the-way` excluded) with `rg -n` for "Kafel przedmiotu", "kafel przedmiotu" and "item-tile" and for the tab's "with or without its counter" wording; for the kitchen-sink contents I read the styleguide's "The kitchen-sink page" rule and "States of shared controls" section.

Changed by this slice:
- `src/browser/kitchen-sink/control-samples.tsx`, header comment of `CONTROLS` (lines ~474–478): the tab sentence now names the dot of something new (commit `17ed141c`).
- `src/browser/kitchen-sink/tile-kind-samples.tsx`, header comment: names D-535 and the tile of a thing.

Named, not changed (outside this slice's Change):
- `guidelines/styleguide-browser-view.md`, rule "The kitchen-sink page" (lines ~782–811), at line 786: "jako kafel przedmiotu i jako przycisk objaśnienia (D-44, D-503, D-217)" — the list of what the page shows does not name the tile of a thing or the tab's dot.
- `guidelines/styleguide-browser-view.md`, rule "States of shared controls": the list of kinds with their states (`react-button.tsx` entries, lines ~381–636) has an entry for the tile of a slot (line 602) and the item tile (line 622), and none for `thing-tile`; the states of the tile of a thing live only in the code and in D-535. The line 332 list ("kafelek miejsca wyposażenia, kafel przedmiotu i przycisk objaśnienia") names the three kinds that stand on `highlight`, without the tile of a thing.
- `guidelines/coding-browser-module.md`, lines 344–357: the list of `ReactButton` kinds (`kind`) has no `thing-tile`, though `ReactButtonKind` has it since slice 6.

Search found no other place stating the list of the page's samples or of the tile kinds.

## Unread material

- `src/browser/kitchen-sink/control-samples.tsx`: read whole only as far as the change needed — lines 1–8 (header), 42–135, 316–360, 474–600 and the `CONTROLS` table start; NOT read: lines 136–315, 361–473, 601–780 (other samples: pick cell, select list, text field, number field, bracket, joined switch, the table component). The file is in the Change, so this is a gap against section 1's "every file you change, whole"; the unread parts contain no tab and no thing-tile code, which the grep for `tab`, `counter`, `CONTROLS` and `fresh` found only at the lines read.
- `foundations/decisions.md`: D-44 (line 5230) and D-45 (line 5251) read with a per-line cut at 1500 characters; their long lines are cut where they continue. D-534 (line 5021) and D-535 (line 5825) read with a cut at 1800 and 2000 characters per line; the Verification and Rationale of D-535 are read to their end line by line, the other lines cut where they are longer. D-416, D-499, D-276 not read (the slice's *Read* does not name them).
- `guidelines/styleguide-browser-view.md`, `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`, `src/browser/kitchen-sink/sample-parts.tsx` and `src/browser/kitchen-sink/tile-kind-samples.tsx` (before the change): read whole.
- `.the-way/product-guidelines/reading.md`: read lines 1–80 only (the reading procedure); the rest of it was not needed for this stage.
- `.claude/skills/loop2-play/SKILL.md`: read lines 1–103 and 430–470 only; not run the game, so the phone-layout and screenshot sections were not read.
- `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md`: read whole.
- `.runs/task-cycles/wiedza/task.md` line 45 and `plan.md` Slice 10 section: read as the handoff gives them (the handoff's copy of the plan section and of To do item 13). Plan rows 11 and 12 of *Foundation entries*: read from `plan.md` lines 7–28.

## Searches not found or unclear

1. Sample names. Task To do item 13 and the handoff's Goal say the four thing-tile samples follow the names "Kafel przedmiotu" and "Kafel przedmiotu otwarty". Those names already name the item-tile samples of the chest in `src/browser/kitchen-sink/tile-kind-samples.tsx` (lines 177–179). I named the thing-tile samples "Kafel rzeczy", "Kafel rzeczy otwarty", "Kafel rzeczy nowe" and "Kafel rzeczy nowe otwarty", so that no table row name is taken twice. Question: confirm these names, or name the thing-tile samples as you prefer; renaming the chest samples is outside this slice and I did not do it.
2. `disabled`. The plan's Goal asks for "disabled where the screen can disable it". The `thing-tile` props type in `src/browser/view/controls/react-button.tsx` (`ReactThingTileButtonProps`) has `disabled?: undefined`, so no state of the game can disable it; I wrote the disabled state with a reason ("Nie dotyczy: kafla rzeczy nie da się wyłączyć, bo ten rodzaj przycisku nie przyjmuje wyłączenia (D-535)"). Confirm that reading.
3. Observation, not changed: a disabled tab with the dot ("Zakładka z kropką", disabled column) keeps its yellow dot (role `discovery`); the styleguide's disabled rule says text goes to `text-disabled` and is silent on the dot. Outside this slice; for the reviewer of slice 7.
4. Observation, not changed: `npm run kitchen-sink` opens the default browser on the developer's machine (script behaviour). I did not open or close that window; I drove my own `playwright-cli` session instead and closed it. If a window of the page is open on this computer, it is the script's.
5. The kitchen-sink table is 2154 px wide at 360 px and only its `.sample-panel` scrolls sideways (existing layout for every row). Not a change of this slice.

## Own-work check (section 3)

- Requirement that the work most likely misses: the page shows the tile of a thing in each of its states with a reason where a state does not apply, the forced hover and focus carry the page's classes, the plaque and `aria-expanded` appear only where the sample says, and the tab with the dot shows the dot chosen and not; and the page builds (the build is the invariant test, which the page's own command runs).
- Check: the kitchen-sink build test (3 tests), the DOM reads and screenshots at 1280 × 720 and 360 px listed above, and the function-and-file-size test.
- Result: the build test failed on the first run (TS2322, `thing-tile` missing from the Exclude list in `ButtonLook`); fixed in `control-samples.tsx`; rerun passed. Both runs as command and exit code: `npm test -- tests/invariants/test_application_build_kitchen_sink.py` exit 1, then exit 0. DOM reads and screenshots matched the plan's cases.

## Working copies (dispatch's paragraph)

- `.runs/executor-10/` (build and size logs, the kitchen-sink server log, five screenshots): removed.
- `.playwright-cli/` (session console and snapshot files of my session): removed; the directory no longer exists.
- `dist/kitchen-sink/` (page output of `npm run kitchen-sink`): removed. `dist/browser/` was there before my run and stays.
- The kitchen-sink server process (node, listening on 127.0.0.1:54599): terminated; the port no longer listens.
- The `playwright-cli` session `exec10`: closed.

## Reach beyond the dispatch

- `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md`: named by `SKILL.md` for a change that alters a screen; read whole.
- `src/browser/styles.css` lines 955–1015 and 1860–1875 (the thing-tile rules and the hover block): read to confirm the tile's look for the browser check; not changed.
- `guidelines/styleguide-browser-view.md` and `guidelines/coding-browser-module.md` read whole, as the dispatch names them.

## Choices made

- Sample names "Kafel rzeczy" family (above). Rejected: reusing "Kafel przedmiotu" (duplicate row names) and renaming the chest samples (outside the slice).
- `disabled` and `error`, `empty`, `loading` reasons for the tile of a thing: rejected a disabled sample, since the kind takes no flag and a sample would show nothing.
- Made-up name "Przykładowa rzecz" and the first resource's icon (`TILE_ICON`), as the item samples use (D-18, D-45).
- The `ButtonLook.kind` Exclude list gets `"thing-tile"`, the one-word fix for the build; rejected widening `ButtonLook.kind` to every kind, since the samples of the other kinds are built by their own functions.
- Comments kept in Polish, as the files of the page are.

## Problems as observed

- The kitchen-sink build was broken before this slice: `ReactButtonKind` gained `thing-tile` in slice 6 without the sample type's Exclude list following (evidence: the two TS2322 lines of run 1). Cause verified by the error text; a base run was not made.
