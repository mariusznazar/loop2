# Slice 7 report — the cook is met in „Las — głębiej”

**Status:** done with concerns. The data change, the tests and the short check are done and pass. The browser walk covers the computer layout and most of the phone layout; the clothing and the cap in place of the scarf are not checked (see "Unchecked").

**Commit:** `57d9563c` on `task/kucharz`, based on d9884fd0. Author line `the author's address`, the account address the repository uses.

## Files changed

| File | +/- | In the slice's *Change*? |
|---|---|---|
| `src/browser/sim/data/maps.ts` | +2 / -0 | yes |
| `tests/sim/archetype-meeting.test.mjs` | +78 / -9 | yes |
| `tests/view/region-strips.test.mjs` | +14 / -5 | yes |
| `tests/sim/data.test.mjs` | +1 / -0 | **no**, see below |
| `tests/view/maps-screen.test.mjs` | +2 / -1 | **no**, see below |
| `tests/view/strip-lines.test.mjs` | +18 / -4 | **no**, see below |

Total 6 files, 115 insertions, 19 deletions (`git show --numstat HEAD`).

Changes outside the *Change*, each named with its cause. Each is a test expectation that the requirement "Las — głębiej places the cook's figure" changes, as the testing guidelines allow ("a test that checks behaviour the task expressly changes"):

- `tests/sim/data.test.mjs`, test "Las — głębiej has the map data…": the whole-map expectation gains `figure: { archetype: "cook", at: "entrance" }`.
- `tests/view/maps-screen.test.mjs`, test "a circle is a link…": the open Las — głębiej circle reads "Czeka, ktoś tu jest" (cook unmet), not "Czeka".
- `tests/view/strip-lines.test.mjs`: the circle-shape test now uses `KNOWS_COOK` (so the solved Las — głębiej circle has `somebody: false`); the unmet-figure test expects `forestDeep` as a somebody circle while the cook is unmet, and the `KNOWS_COOK` / all-met cases added.

## What the slice did

- `forestDeep` gets `figure: { archetype: "cook", at: "entrance" }` after `opensAfter: "forest"`, with a one-line comment (D-542). Its rungs (`forestDeep2`–`forestDeep4`) take no figure, since `composeRung` deletes it.
- `archetype-meeting.test.mjs`: the placement test now expects exactly `forestDeep` (cook) and `slope` (craftsman) with no rung placing one; `unmetFigure` checked for `forestDeep`; new tests for the cook meeting on `forestDeep`: the figure at the entrance over seeds, „Eksploruj” revealing the tile in minute 20, a loaded save of a player who solved `forestDeep` and does not know the cook meeting him in the next run, and a map run after the craftsman is met still carrying the cook. `assertMet` takes the archetype, defaulting to craftsman.
- `region-strips.test.mjs`: `EVERYONE` gains `cook`; the unmet-figure test expects 2 signs (the solved Las — głębiej too) and checks its label "Rozwiązana, ktoś tu jest"; the sign-scroll test gives the player the cook, so its target stays `forestDeep2`.

## Checks

Commands run through `python .runs/heavy/heavy.py -- …` (free memory at 13 GB; 2 processes at most, one browser at a time).

1. `npm test -- tests/sim/archetype-meeting.test.mjs` with the data line reverted (`git stash` of `maps.ts`): **exit 1**, 9 pass, 6 fail. The six are the new cook tests and the placement test, which is the failing run required for the new tests.
2. Same command with the data change: **exit 0**, 15 pass, 0 fail.
3. `npm test -- tests/view/region-strips.test.mjs`: first run **exit 1** (2 fail: the unmet-figure test expected 1 sign, got 2; the sign-scroll test expected scroll 430, got 150, because the nearest unmet circle to the right became `forestDeep`). After the test corrections: **exit 0**, 29 pass, 0 fail.
4. `npm test -- tests/view/scene-archetype.test.mjs`: **exit 0**, 9 pass.
5. Other tests of touched areas, run after the data change: `tests/view/strip-lines.test.mjs` first **exit 1** (2 fail, the expectations above), then **exit 0**, 11 pass. `tests/view/maps-screen.test.mjs` first **exit 1** (1 fail), then **exit 0**, 5 pass. `tests/sim/data.test.mjs` first **exit 1** (1 fail), then **exit 0**, 86 pass. Unchanged and passing (exit 0): `tests/view/map-page.test.mjs` (14), `tests/view/maps-scroll.test.mjs` (3), `tests/view/map-lines.test.mjs` (24), `tests/sim/archetypes.test.mjs` (10), `tests/sim/understanding-order.test.mjs` (6), `tests/sim/content-identifiers.test.mjs` (6).
6. `npm run --silent balance -- progression --maps forestDeep --tuning-seeds 1-100 --saved ".runs/pomiary/saved" --out <worktree>/.runs/executor-7/forestdeep-short-check.md` (background, via heavy.py): **exit 0**, saved results 5610 map runs counted, none unsaved. Output tables below. (The output file was removed with my working copies; the tables are copied here.)
7. `python -B .the-way/elements/common/foundation_check.py`: **exit 0**, "0 errors".
8. `prettier --check` on the six files: first run flagged two test files, then `prettier --write` on them, then **all matched files use Prettier code style**.

Not run: the full `npm test` (the handoff and the cycle's rules put the full gate on CI); the mutation run (StrykerJS, per the testing guidelines, for the reviewer of the whole change); the `tests/balance/*` and other `*.test.mjs` suites beyond those listed.

### Short check of `forestDeep` (the two tables, verbatim)

Each map measured with the practice and ranks of the maps before it, on seeds 1-500; the named map on seeds 1-100. Programs: P10 is the best program for this map.

| Map | Program | Solved (seeds 1-100) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Las — głębiej | P10 | 91 % | 654 | combat 5, cold 4 | 0 |

| Map | Best share (seeds 1-100) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Las — głębiej | 91 % | yes | Las | 96 % | 91 % | yes |

Rules of the best program: 1 map checked, none failed. **Can be solved: yes**, so no `no` to return. "Harder than the opener: yes" goes into the request's description and holds nothing up (D-488).

## Walk (in the running game, `npm run local`, Playwright CLI)

Account made through the login card; the state of one mage with Skraj lasu, Las and Las — głębiej solved and the program „Zawsze → Eksploruj” was sent through the page's own save request (`200 {"revision":1}`). The game ran at `https://127.0.0.1:58727` and was stopped afterwards; the browser was closed.

Computer layout (1280 px):
- Mapy, strip Las: the circle of Las — głębiej reads "Rozwiązana, ktoś tu jest" (the sign for an unmet figure on a solved map). Zbocze reads "Czeka, ktoś tu jest" (craftsman unmet), as before.
- Map run of Las — głębiej: started paused at "Minuta 0 (pauza)"; after „Pomiń samouczek” and „Wznów”, the run stopped at **minute 20** with the band "Poznano: kucharz" (the run stops as at every discovery). Screenshot: `meeting-computer.png`.
- Siedziba, „+ nowa postać”: the archetype choice offers "Mag żywiołów" and "Kucharz". Created "Kuchta", archetype Kucharz; the card shows the chef icon and the class "Kucharz · W obozie". Screenshot of the cook's Postać screen: `cook-postac-computer.png`. The figure in the Wyposażenie panel is bare; the two skill trees Eksploracja and Zbieranie małych przedmiotów show.

Phone layout (360 × 740, `.playwright/cli.phone.config.json`, reopened and logged in again):
- The cook's Postać screen: icon, class, the bare figure in the Wyposażenie panel with its nine slots (Głowa, Tułów, Nogi, Ręka główna, Druga ręka, Plecy, three Kieszeni). Screenshot: `cook-postac-phone.png`.
- Siedziba band: the bare cook figure beside the fire and the chest, as in the camp band. Screenshot: `siedziba-phone.png`. The figure is wider than the others' columns, which the human accepted.
- Mapy after the meeting: the circle reads "Rozwiązana Las — głębiej", with no sign, since the cook is now met (the expected result after the meeting).

Observations, not defects of this slice:
- The sentence „Kucharz jeszcze nie gotuje…” is not in the code yet; it is Slice 22 of the plan, so it is not checked here.
- The tutorial windows "To jest Kuchta" and "Nowe umiejętności" appear on the first visit of a new character; they are the existing ones.

### Unchecked

- **Clothing and the cap in place of the scarf.** The composed state has no clothing, and dressing the cook needs an item in the backpack or chest plus the equipping screen; I did not compose such a state. Not checked in either layout.
- **The sign on the phone before the meeting.** Only the computer layout showed the sign; on the phone, the circle after the meeting was checked instead.
- **The phone band of the meeting** ("Poznano: kucharz" on the phone). The meeting was run on the computer only.
- **The cook's figure on the scene of a map run.** Checked on the Postać screen and in the Siedziba band only.

Screenshots for the request, in `.runs/show/`:
- `meeting-computer.png`: the map run stopped at minute 20 with "Poznano: kucharz" (computer).
- `cook-postac-computer.png`: the cook's Postać screen with its icon and the bare figure (computer), skill trees open.
- `cook-postac-phone.png`: the same screen on the phone layout, bare figure in the Wyposażenie panel.
- `siedziba-phone.png`: the Siedziba band with the bare cook figure beside the fire and the chest (phone).

The file `kucharz-przed-po.png` in that folder was there before this slice and is not mine.

## Reaches beyond the dispatch

- Read the method files of the-way (`task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md`), the common handoff, `guidelines/coding.md` and `guidelines/testing.md` (whole, as the dispatch's Read names them; the testing file's Trust boundaries and Recipes sections were read too, but no check of this slice touched them).
- Read `src/browser/sim/data/maps.ts` around the composer and the `forestDeep` row, the region-strips test's header and its circle tests, and the strip-lines header, to choose the test changes.
- Read `.claude/skills/loop2-balance/SKILL.md` lines 595–645 and `.claude/skills/loop2-play/SKILL.md` lines 1–115 and 391–465, as the dispatch names.
- The hook on the first `git commit` call blocked the call until I had read `a note in the author's private notes`; I then repeated the same commit.

## Other places that state what changed

- Searched the tracked files (excluding `.the-way`) for "one map whose", "the only map", "jedyna mapa", "one map whose data place": no hit that states a count of figure-bearing maps. The data comment on `slope` (`// Met before Zbocze — grań, which asks for his work (D-542).`) stays true.
- Comments that said Zbocze was "the one map whose data place a figure": changed to "one of the two maps" in `tests/view/region-strips.test.mjs` (the `slopeOf` comment), and a comment added to `deepOf` for Las — głębiej.
- `tests/view/strip-lines.test.mjs` and `tests/sim/archetype-meeting.test.mjs` have no such comment; their header comments describe the mechanism in general terms and stay as they are.

## Unread material

- `guidelines/coding-content-data.md`, `guidelines/coding-simulation-module.md` and `guidelines/coding-saved-game.md` (named by the dispatch): not read whole. The change is a one-line datum in `maps.ts` and the test files; the content-data rules were not checked against it beyond the `maps.ts` pattern already in the file.
- `foundations/decisions.md` D-541, D-542, D-543 and D-128: read as the test comments quote them and at their ranges through the handoff's text; D-543 and D-128 not read in full.
- `foundations/invariants.md` 236–245 (content-identifiers): not read; `tests/sim/content-identifiers.test.mjs` passes.
- `docs/task-cycles/kucharz/plan.md`: only the head and Slice 7 section, as the handoff allows, plus the slice headings list.

## Searches not found or unclear

- The sentence „Kucharz jeszcze nie gotuje” is not in the code (searched `src` and `tests`): expected, Slice 22.
- Unclear: which wall D-542 means for `forestDeep`. The comment in `maps.ts` says only "the walls that ask for his work (D-542)"; the data gives no name for the wall. Recommend the orchestrator confirm the comment wording with the decision.

## Choices

- The comment above the `forestDeep` figure: "Met here, before the walls that ask for his work (D-542)." Rejected: naming a specific wall, which the data does not give. Cost if wrong: a comment only.
- The loaded-save test saves the state before the map run is sent (not mid-run); the existing craftsman test saves mid-run. Rejected: a second mid-run save, which the walk does not need. Cost if wrong: none; the test matches the dispatch ("a loaded save of a player who solved forestDeep and does not know the cook meets it in the next manual run").

## Working copies

- `.runs/executor-7/` (the scratch state composer, the sent-state builder, the state document, logs and the balance output): removed with `rm -rf`; the balance tables are copied above.
- `.playwright-cli/` in the worktree (the browser tool's session files and the send script): removed.
- The local game (`npm run local`) was started and stopped with `npm run local:stop`, exit 0. The browser was closed.
- Kept on purpose: the four screenshots in `.runs/show/`, listed above.

## Defects left uncorrected

- None found in the slice's scope. Outside it: the cook's sentence on the Postać screen is absent, which is Slice 22 of the plan and not a defect of this slice.
