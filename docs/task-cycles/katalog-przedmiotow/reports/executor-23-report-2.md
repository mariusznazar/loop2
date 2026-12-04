# Executor report 2: slice 23, the Verification of the decisions the slice made stale

**Status:** done

## Commit

- `d06ffcff` on `task/katalog-przedmiotow`, on top of the slice's `77c12495`. Only `foundations/decisions.md` changed; no binding sentence, field line or *Rationale* was touched.

## Files changed outside the slice's *Change*

- `foundations/decisions.md`, the *Verification* of four entries (30 added, 24 removed lines, all within the *Verification* paragraphs):
  - D-144 (hunks from line 7215): the tests clause now says what `tests/sim/shield.test.mjs` holds: the shield's reduction in the second hand (the wolf's bite of 7 dealt as 5 with a shield of 2, the bear's 20 as 17 with a shield of 3), a shield in the backpack lowering none, a dodge of 5 with a shield of 2 leaving the next bite at 0, the same with the dodge's rank of „Zwinny odskok”, a shield of 9 leaving a bite of 7 at 0, and the dodge's practice counted only where the dodge itself takes damage. Removed from the unheld list: the shield items (a shield in the second hand, the shield's complies pair, and the violates items about the backpack, the floor at zero and the practice of „Unik przed ciosem”). Still unheld, as before: the stone knife, spear and fang knife in a fight and their breaking, a creature's dodge, the end of an encounter, and „Iskra” with three ranks.
  - D-478 (hunk from line 13823): the tests clause now holds the hide shield lowering a bite against the empty hand (7 to 5 with reduction 2, 20 to 17 with reduction 3). The "For the damage of a blow taken with the shield held, which no test holds yet" paragraph and its complies and violates pair are removed, since the test holds that sentence whole.
  - D-481 (hunk from line 13649): the tests clause now holds the wear of a shield one blow per creature's blow that reaches it with damage above 0 after a dodge, a blow a dodge brought to 0 wearing none, the wear kept in its piece across encounters, and the break at the last blow leaving the second hand empty and the turn's record holding nothing of the break. Unheld, named in the entry: the carry of a shield's wear through a map run, and the chronicle at a break. The complies pair keeps only the cap example; the violates pair keeps the map-run carry and the chronicle entry.
  - D-471 (hunks from line 13712): the tests clause now holds the blows a shield takes counted at its piece across encounters, and a shield breaking at its own blows. Unheld, named: the carry of a shield's blows through a map run, and their staying with the shield as it is taken off into the chest. The violates pair is changed to "a shield taken off into the chest with the blows it took set back to nothing", because the kind-count violation is now held by the across-encounter test.

## Checks, each as command and exit code

- `python -B .the-way/elements/common/foundation_check.py`: exit 0, "0 errors" (run after the edits, before the commit).
- `npx prettier --check tests/sim/shield.test.mjs`: pass. The test file was not changed in this step; its `decision:` lines already stand (D-144, D-193, D-478, D-481, D-471), and the foundation check accepts them.
- `git diff -U0 -- foundations/decisions.md`: every hunk lies after the `- **Scope:**` and before `- **Origin:**` of its entry; the binding paragraphs at 7175 to 7177, 13621 to 13631 and 13799 to 13802 and the entries' fields are unchanged.

Not run in this step: the test files, because none of them changed.

## Unread material

- `foundations/decisions.md` D-140 (lines 7038 to 7091) and D-141 (lines 7093 to 7118): still read in part, as reported in the first report, with the tails of the long *Rationale* and *Rejected* lines not read. Nothing in this step draws on them.
- The rest: read as in the first report. The decision-writing skill and its files (`SKILL.md`, `read.md`, `decide_entry.md`, `template.md`) were read whole for this step. `elements/common/rules.md` and `way_of_working.md` were not read whole; I applied the template's rules on *Verification* and the binding sentences, which is what this step changes.

## Searches not found or unclear

- `elements/common/way_of_working.md` (212 lines) and `elements/common/rules.md` (95 lines) were not read whole in this step. Where the skill points to them for steps and form, I followed the template and skill text, which name the same rules for *Verification*.
- The task's *Read* range for D-471 (`foundations/decisions.md:13433-13445`) is stale, as the first report said; the entry is at 13700 to 13714, and that range was used here.

## Working copies

- `.runs/executor-23/`: held the log of the foundation check. Removed before returning.
