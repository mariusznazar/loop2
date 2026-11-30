# Executor report - Slice 6 (The simulation's tests name the strike by its kind and target, part 1)

**Status:** `done with concerns`

**Commits:** `8353fe4c` on `task/kamien-i-tluk` (one commit; base `e7b97a11`; nothing pushed).

**Files changed (commit 8353fe4c, 5 files, +31 / -36):**

- `tests/sim/data.test.mjs` (+15 / -10)
- `tests/sim/encounters.test.mjs` (+7 / -13)
- `tests/sim/gear-combat.test.mjs` (+7 / -7)
- `tests/sim/rule-signs.test.mjs` (+2 / -2)
- `tests/sim/skills.test.mjs` (+2 / -2)

Only test files changed. No product code, data or foundation file was touched.

## What the slice did

1. Strike kind renamed in the five files. The strike is now the action `strike` with the stick as its item target: `{ kind: "strike", item: "stick" }`, where the tests named `{ kind: "strikeWithStick" }`. The action id in lists and filters (`ACTIONS` keys, `understanding.actions`, discovery lists, group pairs, grown-by pairs) is `strike`. The code already had this shape (commit `ad04985d`, `src/browser/sim/types.ts:71`); the tests were stale against it.
2. Labels and test titles: `"Uderz — patyk"` became `"Uderz"` for the action label (the data label of `ACTIONS.strike` is `Uderz`), and the rule name in a comment became `„Uderz — Patyk”` (`gear-combat.test.mjs:1`).
3. Decision lines fitted to the foundation as written now:
   - `data.test.mjs:469` and `:1160` quote D-121 from „The first game minute in which a character is chilled …” through „… moss, fibre and stone included”. This is the whole sentence that starts the paragraph, because the check requires the quotation to begin a sentence and no shorter quotation with the tiles clause does.
   - `encounters.test.mjs:373` and `gear-combat.test.mjs:63`, `:80`, `:219` quote the D-145 sentence „The stick and the club lose one blow of wear with each strike they deal and break at the limit of blows the data of the item give, the broken piece leaving the main hand.” (fitted, not dropped; see choices).
4. Expectations that the rename alone cannot satisfy (see the next section): `data.test.mjs` `ACTIONS.strike` entry, and the two item rows (`ITEMS.stick`, `ITEMS.club`).
5. `encounters.test.mjs` had one array made one line by prettier after my edit (formatting only).

## Tests failing on the base and their results

The base is `e7b97a11`, run before any edit, with `npm test -- <file>` per file. Each test that failed there is in a file of my Change, so I took each as the slice's own (the Goal says "each passes"). I could not check from the plan (not read, not named by the handoff) whether an earlier slice's Goal announced these as left failing with Slice 6 as repairer; see Searches.

| File | Base result | Failing tests on the base | After |
|---|---|---|---|
| `tests/sim/data.test.mjs` | exit 1, 7 failing of 59 | combat actions carry the accepted damage, item requirement and attack revelation; each action names its group and each condition its section and place in the pick; the items are the five resources, the rope, the club and the bandage, with their words and their uses; the character skills grow the listed pairs of verb and target, and the walks stand in none; each revealing event reveals exactly the actions, conditions and items of its row; every action and condition stands in exactly one row, and Zawsze and Eksploruj in none; setProgram accepts the empty program, both actions without a resource and the ends of the range | exit 0, 59 pass |
| `tests/sim/encounters.test.mjs` | exit 1, 4 failing of 29 | editing during the wait preserves encounter state and resolves with the newly written program; combat filters unavailable actions and group conditions through the current repertoire; an ending exploration and first wolf produce one catalog-ordered discovery; first chill and attack in one minute keep the automatic exploration rule but never start it during combat | exit 0, 29 pass |
| `tests/sim/gear-combat.test.mjs` | exit 1, 8 failing of 8 | all eight tests of the file (strike with a stick in the hand; empty hand takes a stick from the backpack; no stick passed over with „brakuje 1 × patyk”; a hand holding another item; outside combat refused with „tylko w walce”; each turn reads the gear as the turns before left them; a strike taking the last stick; the map run takes the gear its fight left) | exit 0, 8 pass |
| `tests/sim/skills.test.mjs` | exit 1, 2 failing of 21 | combat practice counts damaging effects and effective dodges, not last or unused dodge requests; the combat resolution minute adds its successful strikes to the run's earlier practice | exit 0, 21 pass |
| `tests/sim/rule-signs.test.mjs` | exit 1, 2 failing of 40 | each refusal of an action gives the reason of its row in D-380; in combat the rule the first turn would choose wins, an ordinary rule is amber with „trwa walka”, and a combat action short of its stick says what it lacks | exit 0, 40 pass |

After the rename alone (before the two item-row and one action-entry expectations), `data.test.mjs` had 2 failing tests; the other four files were already green. The base logs are in `.runs/executor-6/base-*.log`; the after-logs in `.runs/executor-6/after*.log` (see Working copies).

## Checks run

- `npm test -- tests/sim/data.test.mjs` - exit 0 (59 pass, 0 fail) on the final tree.
- `npm test -- tests/sim/encounters.test.mjs` - exit 0 (29 pass) on the final tree (rerun after the prettier reflow).
- `npm test -- tests/sim/gear-combat.test.mjs` - exit 0 (8 pass).
- `npm test -- tests/sim/skills.test.mjs` - exit 0 (21 pass).
- `npm test -- tests/sim/rule-signs.test.mjs` - exit 0 (40 pass).
- `npx eslint` on the five files - exit 0.
- `npx prettier --check` on the five files - exit 0 (one `--write` on `tests/sim/encounters.test.mjs` before it, for the array reflow; no other file changed by it).
- `python -B .the-way/elements/common/foundation_check.py` - exit 1, with one error left: `tests/sim/gear-combat-wear.test.mjs:154: the quotation stands in no binding sentence of D-145`. Before the slice it listed 7 errors; this slice cleared six (`data.test.mjs:469`, `:1160`, `encounters.test.mjs:373`, `gear-combat.test.mjs:63`, `:80`, `:219`). The remaining one is in a file outside my Change; the handoff says the only error left after Slices 4 and 6 is Slice 13's line. I did not touch it.
- Not run: the full `npm test` (the handoff keeps it for the cycle). The one command's `check_instructions.py` was not run either (not in my slice's Checks).
- Walkthrough and UI check: not read or walked; the slice alters no behaviour a user sees (test files only), so there is nothing to walk. Reason, one sentence: it changes only expectations and kind names in tests.

## Own-work check (section 3)

- Requirement: the five test files name the strike as `strike` with the stick as target; its rule name is „Uderz — Patyk”; the D-145 and D-121 decision lines quote their foundation sentences; nothing else the tests check changes; each test passes.
- Check: a grep for `strikeWithStick` and `Uderz — patyk` in the five files (zero hits now), the five focused runs, eslint and prettier, and the foundation check. Result: all five files pass; the foundation check's errors fall from 7 to 1 (the one outside my Change).
- The expectations I changed beyond the rename are listed below with their cause; none of them removes a check.

## Choices made, with the way rejected and its cost

1. **`ACTIONS.strike` expected entry (`data.test.mjs` ~542).** The data already has `label: "Uderz"`, `status: "Uderza"`, `itemTargets: { property: "weapon" }`, `combat: { strikes: "target" }` (commit `ad04985d`). I wrote those values as the expectation and renamed the test title to `combat actions carry their item requirement, combat effect and attack revelation`. Rejected: keeping `status: "Uderza patykiem"` and `combat: { damage: 6, item: "stick" }`, which the data no longer has, and changing the data back. Cost if wrong: the test now follows the data's status word `Uderza`; if the cycle wants the status to name the weapon, this expectation and the data both change. Cause: D-144 as rewritten makes the strike one action whose targets are the weapons, so its damage and its status no longer belong to the stick alone. The task text (`task-frozen.md` item 5) does not name the status word; I searched for `Uderza` in the task and the foundation and found nothing (see Searches).
2. **Damage moved to the item rows (`data.test.mjs` ~810 and ~859).** I added `weapon: { damage: 6 }` to the stick row and `weapon: { damage: 12 }` to the club row, because the data have these (`src/browser/sim/data/items.ts:94`, `:136`) and D-144 gives the 6 and the 12 as the weapons' damage. Rejected: dropping the damage check. Cost: none known; the damage is still checked, in the item rows instead of the action entry.
3. **D-145 decision lines fitted, not dropped.** Rejected: dropping the five lines. Cost: the tests lose a cited link to D-145; the fitted sentence is about wear, and the tests check that the stick stays in the hand, which that sentence implies only through „the broken piece leaving the main hand”. This is a weaker link than before; the orchestrator may prefer to drop the lines, which the handoff allowed.
4. **D-121 decision lines (`data.test.mjs:469`, `:1160`).** Quoted the whole sentence from „The first game minute …” because a quotation must begin a sentence and the tiles clause sits mid-sentence. Rejected: a shorter quotation, which none of the sentence starts provides. Cost: the line is long; no check cares.
5. **Test title change (`data.test.mjs` ~538).** The title named "accepted damage", which the action no longer holds; renamed as in choice 1. Cost: a title some note might quote.

## Changed invariant tests

None. The five files hold no `invariant:` test changed by this slice.

## Reaches beyond the handoff

- I read the product code that shows the new shape, to write the expected values: `src/browser/sim/previous-programs.ts` (the `FORMER_ACTIONS` table, lines ~91-112), `src/browser/sim/data/actions.ts` (the `strike` entry, ~211-221), `src/browser/sim/types.ts` (the `Action` union, lines 55-80), `src/browser/sim/data/items.ts` (the `weapon` field and the two weapon rows, lines 51-63, 94, 136), `src/browser/sim/data/skills.ts:63` (`grownBy`), `src/browser/sim/program.ts` and `programs.ts` (the strike cases). Reason: to learn what the data and the checks look like after the earlier commits.
- I read `foundations/decisions.md` D-145 (7149-7155), D-150 (7251-7266) and D-379 (7689-7720, not the tail), and D-121 (7838-7854), which the handoff named by number or by the Goal. I grepped `D-380` and `D-443` only by their headings, not read.
- I grepped for `Uderza` and `strikeWithStick` in the task and the foundation, not read whole.

Remaining references to the former kind `strikeWithStick` outside my Change (not touched; they belong to later slices or are intentional):

- `tests/sim/campfire.test.mjs`, `combat.test.mjs`, `gear-combat-wear.test.mjs`, `gear-condition.test.mjs`, `gear-wear.test.mjs`, `pressure.test.mjs`, `previous-programs.test.mjs` (the reader's test, which keeps the former kind on purpose), `run-record.test.mjs`, `saved-game.test.mjs`;
- `tests/view/body-blow.test.mjs`, `chronicle.test.mjs`, `combat-line.test.mjs`, `gear-words.test.mjs`, `program-editor.test.mjs`, `scene-picture.test.mjs`, `tabs-area.test.mjs`;
- `tests/invariants/test_program_closed_lists.py` (the tripwire that keeps the former kind among the kinds the data do not list, commit `3064c337`, intentional);
- `src/browser/sim/previous-programs.ts` (the reader's table, intentional, commit `12b25c10`).

## Unread material

- `guidelines/coding.md` - read whole.
- `guidelines/testing.md` - read whole (lines 1-199, 199-349, 349-510).
- `foundations/part_map.md:34-65` - read.
- `foundations/decisions.md` D-144 (7107-7148) - read whole. D-145, D-150, D-379, D-121 - read as in the reaches above.
- `.runs/task-cycles/kamien-i-tluk/task-frozen.md:33` - not opened; I relied on the handoff's word-for-word copy of it.
- `tests/sim/data.test.mjs` passages 520-630, 690-710, 940-1000, 1055-1100, 1210-1220 - read.
- `tests/sim/gear-combat.test.mjs` - read only 1-110, 145-150, 226-232 and the grep hits; the rest not read.
- `tests/sim/encounters.test.mjs` - read 368-447 and the lines of the edits; the rest only by grep.
- `tests/sim/skills.test.mjs` and `rule-signs.test.mjs` - read only at the edited sites, by grep.

## Searches not found or unclear

- Whether the 23 base failures were announced as left failing by an earlier slice's Goal (and so, by `slice.md`, belong to Slice 6 as repairer): the plan was not read (not named by the handoff). I took them as the slice's because the Goal says "each passes" and each lies in a file of my Change. The orchestrator should confirm.
- `Uderza` / the status wording of the strike in the task and the foundation: no passage found (grep of `task-frozen.md`, `foundations/*.md` for `Uderza` returned nothing). The status expectation follows the data as committed earlier.
- `tests/sim/gear-combat-wear.test.mjs:154` in the foundation check: not in my Change, assumed to be Slice 13's line per the handoff; not verified against the plan.

## Working copies

- No worktree, clone or prepared input was made. The only files I made are the logs of my check runs in `.runs/executor-6/` (base-*.log, after*.log, eslint.log, prettier.log, foundation-after.log, base-exit.txt, after-exit.txt). They are outputs of product tools, not working copies, and they stay in the ignored `.runs/` folder for the reviewer. Nothing needed removal.

## Problems observed

- The tests for the strike were stale against the code committed in `ad04985d` and `3064c337` before this slice: 23 tests failed on the base. Most failed only on the old kind name; `data.test.mjs` also had expectations for the old action shape and the old stick row, which needed the expectations above.
- No evidence of a structural mismatch between the plan's slice and the code; the slice's Goal was reachable with the expectation changes in choices 1, 2 and 5.
- The strike's status word on screen (`Uderza`) is a data choice from an earlier slice; if the product owner wants the weapon named there, it needs a decision.

## Questions

None blocking. For the orchestrator's judgment:

1. Whether the strike's status word should stay `Uderza` (data as committed) or name the weapon (`Uderza patykiem`, the old expectation). My recommendation: keep `Uderza` as the data has it, since D-144 makes the strike one action for all weapons; the status for a specific weapon would need a decision of its own.
2. Whether the five D-145 lines should stay fitted (my choice) or be dropped, which the handoff also allowed. My recommendation: keep them fitted; the weaker link is visible in the report.
