# Return step, WAY-95 task "wydobycie-rzemieslnika"

Status: done with concerns (the concerns are under "Problems and concerns").

Range read: `51590dde..43135518`. My commits: `82f08587`, `0bc7aa3f`, `9a27b59d`. Nothing pushed.

## Files changed (`43135518..HEAD`, added / removed)

- `foundations/decisions.md` 109/287
- `foundations/environment_facts.md` 33/3
- `foundations/invariants.md` 1/1
- `tests/balance/extraction-stock.test.mjs` 4/1, `tests/sim/extraction-tools.test.mjs` 8/0, `tests/sim/extracted-here.test.mjs` 3/0, `tests/view/scene-extraction.test.mjs` 3/0, `tests/sim/extraction.test.mjs` 2/0, `tests/sim/mending.test.mjs` 2/0, `tests/sim/extracted-here-data.test.mjs` 1/0, `tests/sim/whetstone.test.mjs` 1/0, `tests/view/extraction-tree.test.mjs` 1/0, `tests/view/extraction-chronicle.test.mjs` 1/1
- `src/browser/drawings/clip-rows.ts` 1/1, `src/browser/sim/data/items.ts` 1/2
- `.claude/skills/loop2-balance/SKILL.md` 3/2, `.agents/skills/loop2-balance/SKILL.md` 3/2

In tests only comments changed: `decision:` lines and one file header. No test changes what it does.

## Settlements and where each went

### D-956, the cycle's (`foundations/decisions.md`)

- EN: In a measurement with the mage, a map with ore keeps the supplier of its own measurement only where the craftsman alone measures that supplier, goes without one where the mage measures it too, and no supplier is fed.
- PL: W pomiarze z magiem mapa z rudą zachowuje swojego dostawcę tylko wtedy, gdy mierzy go sam rzemieślnik; gdy mierzy go też mag, idzie bez dostawcy, a dostawcy nikt nie zasila.
- Before: "Such a map may have a supplier that is measured with that archetype alone too, the one its own measurement has, and the runs of that supplier are never fed themselves."
- After: "Such a map keeps the supplier its own measurement has only where that supplier is measured with that archetype alone, and goes without a supplier where the mage measures the supplier too; the runs of a supplier are never fed themselves."
- *Rationale* gains the accepted cost: "a map with ore that lays no stone and whose supplier the mage measures brings out no ore for the mage."
- The entry follows `balance/extraction-stock.mjs` (`extractionSourcesOf`). The quotation in `tests/balance/extraction-stock.test.mjs` follows it.

### Environment facts, the cycle's (`foundations/environment_facts.md`)

Five title facts, read 2026-12-27 from the live page and from the heading of an archived capture:

| Identifier | EN | PL |
|---|---|---|
| `game-icons-ore-title` | Faithtoken's `ore` is named "Ore icon". | Ikona `ore` autora Faithtoken nazywa się "Ore icon". |
| `game-icons-mining-title` | Lorc's `mining` is named "Mining icon". | Ikona `mining` autora Lorc nazywa się "Mining icon". |
| `game-icons-stone-block-title` | Lorc's `stone-block` is named "Stone block icon". | Ikona `stone-block` autora Lorc nazywa się "Stone block icon". |
| `game-icons-chisel-title` | Delapouite's `chisel` is named "Chisel icon". | Ikona `chisel` autora Delapouite nazywa się "Chisel icon". |
| `game-icons-hammer-break-title` | Delapouite's `hammer-break` is named "Hammer break icon". | Ikona `hammer-break` autora Delapouite nazywa się "Hammer break icon". |

`game-icons-licence`, the cycle's: the sentence now names Faithtoken too (the ore icon is Faithtoken's), with the line of `license.txt` quoted and the read date moved. EN: the repository provides the icons of Delapouite, Lorc, Felbrigg, Skoll and Faithtoken under CC BY 3.0. PL: repozytorium udostępnia ikony tych pięciu autorów na CC BY 3.0.

`foundations/invariants.md`, `icon-credits`: the five identifiers added to *Rests on* (a link, no mark).

### Verification fields (no mark: no meaning changes)

- Stale "unchecked" parts and their examples removed or trimmed: D-121, D-131, D-133, D-136, D-289, D-290, D-302, D-306, D-318, D-327, D-340, D-363, D-365, D-366, D-367, D-380, D-438, D-451, D-457, D-466, D-469, D-472, D-474, D-479, D-484, D-487, D-495, D-496, D-540, D-561, D-562, D-622, D-720, D-953, D-954, D-955, D-956, D-957, D-958, D-982.
- Test descriptions (`tests:`) removed: D-22, D-27, D-120, D-187, D-199, D-206, D-213, D-305, D-325, D-416, D-464, D-548.
- Left as it was: D-425, D-930 (no test asserts the badge of a pickaxe), D-959 (nothing checks it).
- `decision:` lines added where a test already held a part and had no line.

### Code and other text

- `src/browser/drawings/clip-rows.ts`: the drawings page names the held `hatchet` "toporek" (was "siekierka"; the picture is `held-hatchet.png`).
- `src/browser/sim/data/items.ts`: the comment of `genitive` no longer says that the use of every tool of the backpack stands in a price (the whetstone's does not).
- `tests/view/extraction-chronicle.test.mjs`: the header says the 4 uses are those the cases lay, not the whetstone's (the data give 6).
- `loop2-balance` skill, both copies: a rung also refuses a material extracted there that its opener does not ask for.

No glossary term, no invariant and no part-map change. The foundation check claims every new file.

## Parts and their checks

Covered: the binding parts behind each *Verification* field listed above. For the other decisions the change altered I relied on the *Verification* the foundation step wrote and did not go sentence by sentence.

| Decision | Part | Check |
|---|---|---|
| D-121 | first stone brings the pickaxe | `tests/sim/data.test.mjs` (line existed); the rest as the field names it |
| D-133 | bar of extracted pieces; never made and extracted at once | `extraction-words`, `extracted-here-data` |
| D-136 | extracted pieces count as made ones | `extracted-here`; unchecked: a solving condition names no action, tool or archetype |
| D-289 | "Odłup" and "Rozłup" greyed for the mage | `extraction-pick`; unchecked: greyed with "nie znasz jeszcze celu" with no known target |
| D-289 | ore is no target of "Zbierz" | `extraction-pick`, under a D-953 line only |
| D-290 | places of "Odłup" and "Rozłup" | `program-editor`, `rule-pick-view`; unchecked: columns |
| D-306, D-363, D-365, D-366 | note, prices, icon, dust | `extraction-pick`, `extraction-price`, `scene-extraction` |
| D-318, D-720 | walk and movement at extraction | `scene-extraction`, `doing-movements` |
| D-367 | extraction counts as a gathering | `scene-extraction`; unchecked: two ends in one reading show no effect |
| D-380 | reasons of "Odłup", "Rozłup", "Naostrz", "Załataj" | `extraction`, `mending`, `whetstone` |
| D-438, D-982 | ore of a craftsman's map counts for the mage; marked maps | `extraction-stock`, `ore-mark` |
| D-451, D-457 | tools a sharpening takes; no pickaxe from the backpack | `mending`, `whetstone`, `extraction` |
| D-456, D-953 | pickaxe in the main hand, no weapon | `extraction-tools`, `extraction`; unchecked: extraction is no turn of a fight |
| D-469, D-472, D-562 | pickaxe and whetstone as tools, fixed number, branches | `extraction-tools`, `pieces`, `mending`, `extracted-here` |
| D-474, D-484 | uncounted ore leaves first | `extracted-here` |
| D-479, D-495, D-496 | what the new actions grow; thresholds and tiers | `extraction-tools`, `extraction`, `data`, `tiers`; unchecked: thresholds stand in the data |
| D-561 | sharpening the pickaxe; whetstone for a stone | `mending`, `whetstone` |
| D-954, D-955, D-958 | branches, whetstone, discovery | `extraction`, `extraction-tools`, `extraction-discovery`, `whetstone` |
| D-956 | brought out apart, from which maps, what is kept | `extraction-stock`; unchecked: the supplier's runs are never fed |
| D-957 | words of a pickaxe and a whetstone | `extraction-tree` (chest, backpack); unchecked: pickaxe on the map run screen and on "Postać" |

Some added lines quote a sentence whose test holds only a part of it: D-479 and D-495 at the making test in `extraction-tools`, D-469 (the count of extracted pieces) in `extracted-here`, D-367 in `scene-extraction` (it does not exercise "Przywołaj" or "Rozbierz").

## listed: of the foundation check

None. The check writes `0 errors` and no `listed:` line.

## Checks

| Command | Result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors (after the commits) |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings, 135 info |
| `heavy.py -- bash -c "node scripts/build.mjs && node --test --test-reporter=dot <28 files>"` (changed test files, `tests/sim/rules.test.mjs`, `tests/view/icons.test.mjs`, the view tests naming the drawings) | exit 0 |
| Prettier `--check` on the changed `.mjs` and `.ts` | pass |
| Prettier `--check` on the changed `.md` | 5 warnings, the same files fail at `43135518`; not reformatted |

Not run: the full gate (`npm test`), so lint, the Python invariant tests and the other test files are unchecked here. No balance measurement. No run over 15 minutes. About 18 GB of memory was free before the tests. This repository's state rests on what agents run before the merge.

## Own-work check

Most likely missed: a part still named unchecked that a test holds, or removed with no test holding it. I compared the fields above with their `decision:` lines and, where unsure, with the test body. Result: fixed as listed; the limits are under "Parts and their checks".

Behaviour: the change alters none but one word on the drawings page (the label of the held hatchet).

Reach beyond the dispatch: the `game-icons-licence` sentence, the comment in `items.ts`.

Working copies: `.runs/return-step/`, made and removed by me.

**Other places that state what changed:** `.claude/skills/loop2-balance/SKILL.md` and its `.agents` copy (fixed). `AGENTS.md`, the list of decisions whose prices need a measurement, does not name D-954: not changed, see below. The styleguide, the scene-art skill and the test titles the foundation report named read as current where I checked them.

**Unread material:** `guidelines/testing.md`, `guidelines/coding.md` except its rule on comments, and the styleguide except its part on the drawings page; my edits to code and tests are comments and one label. The icon pages, archive captures and `license.txt` were read as material only.

**Searches not found or unclear:** no test of the "nie znasz jeszcze celu" cell of "Odłup" with no known target, of extraction outside a fight, or of two gathering ends with an extraction among them.

## Choices

- D-956 follows the code, not the code the entry. Rejected: allowing a supplier the mage measures, which changes the instrument and would still bring no fibre, as suppliers are not fed (executor-29: 200 runs, no fibre). Cost: the gap below.
- D-289, no line added for the material that is no target of "Zbierz": the sentence also holds the untested part.

## Problems and concerns

1. **Gap for the furnace task (13).** On the real ladder the supplier of Zbocze — żleb is Zbocze II, a map the mage measures, so it is dropped. Żleb lays no stone and no fibre. From reading the code, not from a run, a program of the mage that takes a thing of ore gets none in its stock.
2. **Żleb II is measured without a whetstone,** against To do 8: its program takes 6 stones and 1 rope; `progression`, seeds 1-500, 40 % against 43.4 % for the map that opens it (`reports/executor-29-report.md`). The day's advisor chose this; the human has not confirmed it.
3. **`AGENTS.md` does not name D-954** among the prices that need a measurement. Adding it changes agents' standing instructions and needs the user's own word; no agent message gives it.

## Fix of the return step's review

Status: done. Reviewed head `9a27b59d`; the two blocking findings of `reports/review-return-report.md` fixed, nothing pushed.

- **D-456 Verification:** dropped the part a test holds (the pickaxe's place, no strike or throw) and its examples. Named as unchecked: „Kopnij” and „Odskocz” with the pickaxe in the hand, and a weapon coming into the hand in its place. The `decision: D-456` line in `tests/sim/extraction-tools.test.mjs` now quotes only the half that test checks.
- **D-957 Verification:** the details of the chest tiles of a pickaxe and of a whetstone are named as unchecked, with examples. No test was added.
- No entry takes a new mark: only *Verification* changed.

Parts and their checks, correcting the table above: D-456 pickaxe fits the main hand, no strike or throw: `extraction-tools`; "Kopnij", "Odskocz" and a weapon replacing it: unchecked. D-957 name of the chest tile: `extraction-tree`; details of the tile: unchecked.

Files (added / removed): `foundations/decisions.md` 6/6, `tests/sim/extraction-tools.test.mjs` 1/1.

| Command | Result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |
| `heavy.py -- node --test tests/sim/extraction-tools.test.mjs` (the `dist` already built; only a comment of the test changed) | exit 0 |
| Prettier `--check` on that test file | pass |

Not run: the full gate and every other test file.

**Other places that state what changed:** none found beyond the two entries and the one line.

**Defects left uncorrected:** the three Minor findings of the review, as the dispatch directed: D-289 has no `decision:` line for the material that is no target of „Zbierz” or „Obchód”; the comment of `genitive` in `src/browser/sim/data/items.ts` does not say why the whetstone holds the name; D-27 has a curly apostrophe in "icons’ source files".
