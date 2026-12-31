# Report — executor of Slice 12

## Status

done with concerns

## Concerns

1. **Two files outside the slice's *Change*: `src/browser/sim/data/skills.ts` and `data/archetypes.ts`.** The *Goal* says the cook alone does „Opraw”. The only mechanism for that is a skill among the cook's predispositions (D-120); without one the action is open to every character. I added the skill `dressing` („Oprawianie”, `grownBy` „Opraw”, thresholds 2, 5, 10, 17 by D-495) and put it among the cook's predispositions. Slice 13 finds both and adds only the branches, their data and effects. I treated this as a small mismatch (a missing file in *Change*), not a structural one. A finished dressing therefore already adds 1 practice, and the cook's meeting already brings the tree.
2. **`tests/sim/counter.test.mjs` fails and no slice announces it.** Case „in every tree the points of all the levels buy less than the whole tree” (D-493): `dressing: 4 points for a tree of 0`. On the base (`ecea58770`): 6 pass, 0 fail. Cause: the tree has no branch until Slice 13 (costs 3 + 3 = 6 > 4), which repairs it. The assertion is unchanged.
3. **`src/browser/sim/rule-faults.ts`, `putsIn`, does not know `dresses`** (not in my *Change*; not changed). Its `switch` ends in `default: return false`, so a rule „Opraw” does not count as a way meat reaches the backpack. In a manual run a rule that needs meat (drying it) may get the mark of a rule that will not start although „Opraw” would supply it. The fix is one case, `return madeBy(action)?.item === item;`, with a test. Slice 16 has the file in its *Change*; no slice's *Goal* names this.

## Files and commits

- `f8a6572dc` feat: dress a carcass into meat on a map as the cook alone
- `44769eb78` docs(foundations): say what a test now holds of the dressing

| + | - | file |
|---|---|---|
| 55 | 0 | `src/browser/sim/dressing.ts` (new) |
| 21 | 3 | `src/browser/sim/data/actions.ts` |
| 6 | 0 | `src/browser/sim/data/skills.ts` (outside *Change*) |
| 2 | 0 | `src/browser/sim/data/archetypes.ts` (outside *Change*) |
| 1 | 0 | `src/browser/sim/data/action-nouns.ts` |
| 2 | 0 | `src/browser/sim/types.ts` |
| 3 | 0 | `src/browser/sim/action-price.ts` |
| 3 | 0 | `src/browser/sim/program.ts` |
| 1 | 0 | `src/browser/sim/program-check.ts` |
| 5 | 0 | `src/browser/sim/landing.ts` |
| 1 | 0 | `src/browser/sim/revealing-events.ts` |
| 273 | 0 | `tests/sim/dressing.test.mjs` (new) |
| 2 | 1 | `tests/sim/archetypes.test.mjs` (outside *Change*) |
| 2 | 2 | `tests/sim/cooking-tree.test.mjs` (outside *Change*) |
| 6 | 5 | `tests/sim/spells-data.test.mjs` (outside *Change*) |
| 10 | 13 | `foundations/decisions.md` |

The three existing tests changed because the requirement changed their data (the new skill of the cook, D-479 and D-1312): the cook's list of predispositions, the order of the last trees, and the count of skills (24 to 25). No assertion is weaker.

`foundations/decisions.md`: *Verification* of D-479 (the skill the dressing grows is held), D-1313 (only the camp stays unchecked), D-1017 (now `none`) and D-290 (the place of „Opraw” is held).

## Checks

- Written first, failing: `npm test -- tests/sim/dressing.test.mjs` with an empty `madeBy` stub and no action, exit not 0 (assertion and refusal failures). After the code: one case failed, the second wolf of the *Acceptance criteria* case, because the cook had 17 health and died in that fight; the test now heals the cook before each wolf. Then 10 pass, exit 0.
- Exit 0 after the last code change: `npm test --` of `tests/sim/dressing`, `cooking-start`, `cooking-run`, `program`, `action-targets`, `import-cycles`, `descriptions`, `content-identifiers` (`.test.mjs`), `tests/view/icons.test.mjs`, `tests/invariants/test_new_mechanic_entries.py`.
- Exit 0: `tests/sim/archetypes`, `spells-data`, `cooking-tree`, `skills`, `archetype-condition` (`.test.mjs`).
- `python <the shared queue script of the main checkout> -- python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`: 2 tests, OK.
- `python -B .the-way/elements/common/foundation_check.py`: first 1 error (a quotation in `dressing.test.mjs` that stood in no sentence of D-479), fixed; then 0 errors, exit 0.
- `node scripts/build.mjs --check` (type check), `eslint` and `prettier --check` on the changed files: exit 0.
- `tests/sim/counter.test.mjs`: fails, concern 2.

### Failing as the *Goal* announces (seen after my change; not run on the base)

- until Slice 13: `item-sources`, `carried-fields`, `saved-game`, `doing-movements`
- until Slice 14: `data`, `rule-pick-data`, `program-closed-lists`, `former-names`
- until Slice 15: `scene-picture`
- until Slice 17: `rule-picks`, `program-editor`

### More than the handoff allows

I ran one batch of test files picked by search (those naming `predispositions` or `SKILLS`, plus the announced ones; 1412 tests, 2 processes, through the queue). It found concern 2 and the three tests I updated. It goes beyond the *Checks* of a slice. I started a second batch of 255 files and stopped it before its result; no test process of this worktree was left. That second selection is not run.

## Own-work check

Requirement most likely unmet: „while the player knows no carcass it stands greyed with „nie znasz jeszcze celu””, which lives in the view and my test does not reach. Probe: `actionPickGroups` on a full Understanding with and without the two carcasses. Without: `greyed: true`, reason „nie znasz jeszcze celu”. With: not greyed. Met.

## Walk

Left to Slice 18, as the *Goal* says (To do, 3). Nothing walked in the running game.

## Choices

- `madeBy(action)` stands in `dressing.ts` (rejected: `action-kinds.ts`, outside *Change*). No production code calls it yet; camp-landing, the card and `waited-things` of later slices are its callers. Cost if wrong: one function moves.
- `dressingLanded` checks no room: the meat (3 or 5 places) fits in the 5 places of the carcass (D-1311). Slice 13's extra piece needs the room check.
- Description of the action: „Dzieli tuszę na mięso; tuszę trzeba najpierw wpisać na listę „Wynieś”.”

## Other places that state what changed

- Searched `addsToBackpack`, `addsBy(`, `"makes"`, the skill counts („twenty-four”, „24”, „dwadzieścia cztery”).
- Changed: the doc of `BackpackSource` and of `addsToBackpack` in `data/actions.ts`; the count and order in `tests/sim/spells-data.test.mjs`, `cooking-tree.test.mjs`, `archetypes.test.mjs` (outside *Change*, because they failed by my change).
- Named only: `rule-faults.ts` `putsIn` (concern 3); `waited-things.ts` `makersOf` and `camp-landing.ts` `made`, which read `makes` alone (Slice 14).
- D-495 already states „a twenty-fifth character skill, „Oprawianie””.

## Reaches beyond the dispatch

- `data/skills.ts`, `data/archetypes.ts`, `understanding.ts`, `skills.ts`: to find how „robi to kucharz” is given.
- `loot.ts`, `item-rows-meat.ts`, existing tests of loot, cooking and archetypes: to write the test.
- Plan, Slices 1 to 17: to see which slice adds the skill.
- D-1311, D-1313, D-495, D-479 and the decisions template: for the lines `decision:`.

## Working copies

`.runs/executor-12/` held two batch logs and a worktree of the base (`.runs/executor-12/base`, with a junction to `node_modules`, removed before the worktree). All removed; the directory is gone.

## Unread material

None of the files, entries and passages the dispatch names. The plan, which the dispatch does not name beyond my section, was read to line 222 only.

## Searches not found or unclear

- The *Change* of this slice lists no file through which the cook alone could hold (concern 1).
