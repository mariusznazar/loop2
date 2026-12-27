# Report — executor of slice 6: ruda, kilof and osełka in the data

**Status:** done with concerns

Concerns: files outside the slice's *Change* had to be changed (named under *Reaches*), and four *Verification* sentences of the foundation are now partly stale (named under *Other places*). The only tests left failing are the ones the *Goal* announces.

## Files and commits (base `cab538e1`)

Commits: `3beaad5a` feat: add ore, the pickaxe and the whetstone to the data; `5bbf2165` test: expect the ore beside the stone in the list of drawings.

| File | + | - |
|---|---|---|
| src/browser/sim/data/items.ts | 69 | 0 |
| src/browser/sim/data/movements-gathering.ts (outside Change) | 2 | 0 |
| src/browser/sim/data/resources.ts | 10 | 0 |
| src/browser/sim/data/scene.ts | 10 | 2 |
| src/browser/sim/data/skills.ts | 2 | 0 |
| tests/sim/actions.test.mjs (outside) | 2 | 1 |
| tests/sim/catalog-loot-weapons.test.mjs (outside) | 3 | 1 |
| tests/sim/content-identifiers.test.mjs | 4 | 0 |
| tests/sim/data.test.mjs | 90 | 4 |
| tests/sim/extraction-tools.test.mjs (new) | 83 | 0 |
| tests/sim/former-names.test.mjs | 3 | 0 |
| tests/sim/gear-state.test.mjs (outside) | 2 | 0 |
| tests/sim/gear-wear.test.mjs (outside) | 3 | 1 |
| tests/sim/pieces.test.mjs (outside Change, in Checks) | 4 | 1 |
| tests/sim/saved-game-fixture.mjs | 28 | 1 |
| tests/sim/saved-game.test.mjs (outside) | 8 | 2 |
| tests/view/drawings-list.test.mjs (outside) | 2 | 1 |
| tests/view/gear-editor.test.mjs (outside) | 2 | 0 |
| tests/view/gear-rule-panel.test.mjs (outside) | 1 | 0 |
| tests/view/program-editor.test.mjs (outside) | 13 | 0 |

## Checks

Failing runs of the tests written first:

- `npm test -- tests/sim/data.test.mjs`: 70 pass, 8 fail (the new and updated assertions) before the source change.
- `npm test -- tests/sim/extraction-tools.test.mjs`: 0 pass, 4 fail before the source change (no item rows).

After the change (exit codes):

- `npm test -- tests/sim/data.test.mjs`: 0 (78 pass)
- `npm test -- tests/sim/former-names.test.mjs`: 0 (17 pass)
- `npm test -- tests/sim/content-identifiers.test.mjs`: 0 (6 pass)
- `npm test -- tests/sim/extraction-tools.test.mjs`: 0 (4 pass)
- `npm test -- tests/sim/pieces.test.mjs`: 0 (29 pass)
- `python -B .the-way/elements/common/foundation_check.py`: 0, "0 errors", one note: `foundations/invariants.md:1027: listed: trip-plan-progress reads test and its sentence is changed by this change, while no file citing it changed (tests/sim/trip.test.mjs): name it in the request`. The note comes from the foundation entries of the cycle, not from this slice.
- `npx eslint <changed files>`: 0; `npx prettier --check <changed files>`: 0; `npm run typecheck`: 0; `node tests/quality/eslint-size-rules.mjs`: 0 (no function or file over a threshold). These were run before `5bbf2165`, which adds one comment and one string to a test.
- Batch of tests/sim, tests/view, tests/balance (without the worker-thread files) and tests/*.test.mjs, two at a time, through `heavy.py`: exit 1, 7812 tests, 7792 pass, 20 fail. One of the 20, "the names of the present data label the groups and their motions" (drawings-list), was caused by the slice and is fixed in `5bbf2165` (`node --test tests/view/drawings-list.test.mjs`: 32 pass, 0 fail). The other 19 are announced by the *Goal*:
  - `tests/sim/discovery.test.mjs`, 1 test ("the first gathered stone reveals exactly its row"), until slice 12;
  - `tests/view/icons.test.mjs`, 13 tests of the credits section, until slice 21;
  - `tests/view/scene-landscape.test.mjs`, 4 tests, and `tests/view/scene-props.test.mjs`, 1 test (the picture shared with the stone), until slice 7.
- `tests/view/icon-credits.test.mjs` and `tests/view/knowledge-trees.test.mjs` did not fail.

Not run: `tests/quality` as a suite; the balance files that start worker threads or the instrument (`threads`, `campaign`, `quick-progression`, `map-watch`, `saved-progression`); the Python tests; the browser tests; the full gate (the cycle's rule: no full gate locally). No check ran longer than 15 minutes.

## Own-work check

Requirement taken as most likely unmet: "„Sprawne ręce” shortens it" for both new tools, since no test of the slice reads a time. Check: a script calling `actionMinutes` with no rank, with `toolNimbleHands` 2 and with `weaponNimbleHands` 2. Result: pickaxe 40 / 36 / 40, whetstone 20 / 16 / 20 minutes. Met. The placement of the ore's prop (over no other prop, not over the campfire) is held by the existing test "no two props touch", which passes.

## Walk

Where: Windows 11, headless Chromium of Playwright CLI, local start `https://127.0.0.1:58104`, computer 1280x720 and phone 360x740. States were composed with the simulation's functions, checked with `loadSavedGame` and sent by the ordinary save request. To shorten the run the composed state was played forward in Node, with the body kept warm, up to the first gathering of a stone (map „Zbocze — rumowisko”), and, for the second run, up to the making of the pickaxe; the browser played the rest.

| Case | By what | Verdict |
|---|---|---|
| The first gathered stone reveals the pickaxe | map run: rules „Załóż — Kilof” and „Wytwórz — Kilof” read "jeszcze nieodkryte: kilof", then "Odkryto: Kilof." | pass (computer) |
| „Wytwórz — Kilof” makes it from 2 stones, 1 stick, 1 cord | map run: the making runs 40 min and the backpack is emptied of the three | pass (computer and phone) |
| „Załóż” puts it into the main hand | map run: chronicle „Zakłada kilof”, „kilof w ręku (Kilof — 27/27 użyć)” | pass (computer and phone) |
| „Wytwórz” shows its price | rule panel: „Wytwórz — Kilof (2 kamienie, 1 patyk, 1 sznur)” | pass (both) |
| Card on Wiedza with uses alone | „Narzędzie, którym odłupuje się rudę ze skały.”, „Wytwórz (2 kamienie, 1 patyk, 1 sznur)”, „wytrzymuje 30 użyć · wytwarzanie 40 min” | pass (both) |
| Its piece in the chest of Siedziba | a composed piece worn by 10: „Kilof — 17/27 użyć” (tile name; on the phone the card shows „17/27 użyć”) | pass (both) |
| Phone layout | `phone-measure.js` on the map run, the rule panel, the card and the chest | pass: no sideways scroll of the page, no text over its frame; "takes no touch" entries only while the bottom sheet of a card covers the screen; the tabs of Wiedza scroll inside their own frame, which this slice does not change |
| Side observation | — | the newly revealed „kilof” stands after „ognisko” on the computer screen of Wiedza, marked „nowe” (from a composed state that did not know it); not judged, the slice changes no ordering code |

What I did not check: the whetstone and the ore on any screen of a run (no map lays ore; slice 20 walks the whetstone); the pickaxe's scene picture and icon (hatchet icon until slice 21); „Uderz” and „Rzuć” not offering the pickaxe was not looked at in the browser (held by `extraction-tools.test.mjs`); the pickaxe's wear (nothing uses it yet); Firefox and Safari; a real phone.

Left to later slices: sharpening with and of the two tools (slice 14); their icons (21); the ore's prop picture and the eighth place in the layout rules (7); walking the whetstone (20).

Screenshots (D-418), pushed to `mariusznazar/screenshots`, branch `loop2/wydobycie-rzemieslnika`, commit `4e54280a6d288a3005479014c3344811c6def13f`, directory `loop2/wydobycie-rzemieslnika/`: `slice6-pickaxe-equipped-1280.png`, `slice6-pickaxe-equipped-360.png`, `slice6-pickaxe-chest-360.png`, `slice6-pickaxe-wiedza-1280.png`. Embed form: `https://github.com/mariusznazar/screenshots/blob/4e54280a6d288a3005479014c3344811c6def13f/loop2/wydobycie-rzemieslnika/<file>?raw=true`.

## Reaches beyond the dispatch

- `src/browser/sim/data/movements-gathering.ts`: `ore: { movements: "gatherStone" }` in `GATHERING_TARGETS`. Why: a resource without a movement fails `action-coverage`, two tests of `gathering-movements` and one of `scene-picture`, none announced; the skill of the scene's art says a new resource adds its row there.
- Twelve test files outside *Change* (marked in the table): they enumerate the items, resources, targets or movements and each gained the new entries; no assertion was weakened.
- A push to the screenshots repository (above), by D-418 and D-419.

## Working copies

All in `.runs/executor-6/` of the worktree: edit scripts, test logs, the composer and browser scripts of the walk, composed documents, local screenshots and a shallow clone `screens/` of the screenshots repository. Also the files Playwright CLI wrote into `.playwright-cli/` (which was empty before the walk). All removed before returning. No worktree was made. The browser was closed and the local game stopped.

## Other places that state what changed

Searched the whole repository without `.the-way` for: the count of resources and props ("seven resources/props/places", "siedem/siedmiu surowc", "siedem rekwizytów"), lists naming the hatchet and the flint as the tools kept piece by piece, "pickaxe|whetstone|kilof|osełk" in README, guidelines, skills, glossary and invariants, "each/every resource has", `GATHERING_TARGETS`/`gatherStone`, and the *Verification* sentences of `foundations/decisions.md`.

Named only, outside *Change*:

- `.claude/skills/loop2-scene-art/SKILL.md:564` and its copy under `.agents/`: "the room for seven props" (slice 7).
- `guidelines/styleguide-browser-view.md:1294`: „miejsce na siedem rekwizytów” (slice 7).
- `tests/view/layout-rules.mjs:21,48,164`: seven places (slice 7).
- `foundations/decisions.md`, *Verification* of D-953 ("No invariant and no test checks … the making of the pickaxe"), D-456 ("… the place of the pickaxe, or that no strike and no throw takes it"), D-469 ("… the pickaxe and the whetstone among the kinds kept piece by piece, their data with no number of minutes") and D-955 ("… the making of the whetstone, its fixed number of sharpenings"): the tests of this slice now hold those parts.

Repeats: `tests/sim/extraction-tools.test.mjs` has a helper `toolMaker(level, ranks)`, a narrower form of the `maker()` helpers already repeated in `tests/sim/pieces.test.mjs`, `hatchet.test.mjs` and `pieces-run.test.mjs`. Not merged: those files are outside *Change*.

## Choices

- The ore's movement is the stone's, like its picture and icon for now. Rejected: leaving four tests failing. Cost if wrong: one row to change; the list of drawings shows stone and ore in one row meanwhile.
- The three item rows stand before `hideCarrier`, so the existing statement that the item of „Plecy” is the last row stays. Rejected: appending at the end and rewriting that test. Cost if wrong: the order of the targets and of the item counts.
- The pickaxe got no genitive: the *Goal* asks it of the whetstone only. A later price counting the pickaxe's uses may need one.
- The pickaxe carries no mark of sharpening yet (slice 14).

## Unread material

- `task.md` and `spec.md`: the passages the section names (task lines 30–90, spec 35–135), not the whole files.
- `tests/sim/data.test.mjs`: the named ranges, not the whole file.
- `.claude/skills/loop2-play/SKILL.md`: lines 31–256 and 391–465.
- D-562 (row 22): its heading located, the entry not read whole. D-472 (row 20): not read; the slice followed the *Goal*'s words and slice 5's rule.

## Searches not found or unclear

none
