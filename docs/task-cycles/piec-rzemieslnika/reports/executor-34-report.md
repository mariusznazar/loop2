# Report: executor of slice 34

**Status:** done with concerns

The concern: the skill of the balance instrument still states 39 maps and 59 programs, while the data
now have 40 maps and 60 programs. The slice's *Goal* forbids other sentence changes, so these are only
named below.

## Files and commit

- `.claude/skills/loop2-balance/SKILL.md` (+18 -7)
- `.agents/skills/loop2-balance/SKILL.md` (+18 -7), byte for byte the same
- `foundations/decisions.md`: not changed (see below)
- Commit: `719609ad` docs: :memo: tell of the furnace in the skill of the balance instrument

## Entries and the final numbers

Slice 30 moved: ore 0.6 by 15 to 0.75 by 3, sticks 0.5 to 0.4, berries of the reference program 12 to 6
(`trial/results.md`). No entry of this change states any of these numbers. Read whole: D-994, D-995,
D-996, D-997, D-1001, D-495, D-496, D-956, D-477. A search of the `.md` files for `stary\s+piec`,
`slopeFurnace` and `FURNACE` found no sentence of a decision with one of these numbers. So there is
nothing to correct in `decisions.md`.

## What the skill tells now

- the map `slopeFurnace` in the list of `--map`, after `slopeGully2`;
- its reference program `slopeFurnaceSword`, in "What a reference program names";
- `FURNACE` in the list of the tables of an overlay;
- a thing made at a place of work only on maps after the first map with that place (D-1001);
- the paragraph on the ore of the mage's stock: supplies, how their runs are counted, and the supplier
  way only where the map's own stock was not complete. Checked against `balance/extraction-stock.mjs`
  (`suppliesOf`, `extractedSteps`, `suppliedStock`) and `feedOf` in `balance/progression.mjs`.

## Checks

| Command | Exit code |
| --- | --- |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors) |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 (0 error, 0 warn, 141 info) |
| `cmp .claude/skills/loop2-balance/SKILL.md .agents/skills/loop2-balance/SKILL.md` | 0 |

Not run: tests (the change is prose of a skill, and no test is among the slice's *Checks*).

## Own-work check

Requirement most likely missed: the sentence on the supplier must be true against the code, not only
against the *Goal*. Check: read `extractionSourcesOf`, `suppliesOf`, `extractedSteps` and `feedOf`.
Result: supplies also need a supplier map that the archetype can solve (`feedOf` returns null
otherwise), and a map with supplies runs no supplier. The sentence says both. No measurement was run to
show it.

## Walk

The change alters no behaviour a user sees: it is the text of an agent skill.

## Choices

- The skill says "for either archetype" and "today „Zbocze — stary piec”" in the sword sentence, from
  D-1001. Rejected: naming the mage alone. Cost if wrong: one sentence.
- The sword sentence does not tell of the report line "Cannot be made..." of the instrument. The *Goal*
  asks only for where the sword is made. Cost if wrong: one sentence more.
- The reference program is told in one sentence, without its gear list, which
  `REFERENCE_PROGRAM_NEEDS` holds.

## Reaches beyond the dispatch

- `trial/results.md`: named by the *Goal*.
- `balance/overlay.mjs`, `extraction-stock.mjs`, `craftwork.mjs`, `character.mjs`, `progression.mjs`,
  `progression-text.mjs`, `stock.mjs` (ranges), `tests/sim/reference-programs.mjs` (ranges),
  `src/browser/sim/data/map-rows-furnace.ts`: to state the skill's sentences from the code.
- D-959: whether it states a number of the new map (it states none).
- `plan.md`: its *Foundation entries* table, to resolve the row numbers, and a grep of headings and of
  `D-99x` lines, which also printed *Read* lines of other slices. `task.md`: a grep, which printed a few
  lines.

## Working copies

`.runs/executor-34/` held three one-off edit scripts and two check outputs. All were removed, and the
directory with them.

## Other places that state what changed

Searched for the counts of maps and programs, `fed only` and the list of overlay tables.

- Changed: the two copies of the skill.
- Only named, same file in both copies (`.claude/skills/loop2-balance/SKILL.md` and `.agents/...`), in my
  *Change* but excluded by "No other sentence changes": "(59 programs; about 1 minute 20 seconds...)" in
  "Checking a map before a package is defined", "39 maps checked, none failed" in the example output, and
  "the game now has 39 maps and 59 programs" in "Timing". The data now have 40 maps and 60 programs.
- D-956 says such a map "keeps the supplier its own measurement has only where that supplier is measured
  with that archetype alone". It is still true as a necessary condition. It does not say that a run with
  supplies uses no supplier. Not changed.

**Unread material:** none

**Searches not found or unclear:** none
