# Return step: trudniejsza-martwa-strefa

**Status:** done

Nothing to write: no entry and no other text of the repository no longer matches the code at `4c4f8094`, so no file changed and nothing was committed.

## Correction for the description of the request

With the nine-letter „Magdalena”, at 1280 x 720, a pause still breaks the header of a map run on **three** maps, not two: Martwa strefa II, Martwa strefa III and Zbocze — rumowisko II (each 40 px running, 88 px paused; `fix-header-heights.json`). This replaces what `fix-report.md` says. With „Ala” and „Agent” it breaks on none.

## Settlements to record

| Row | Where it went | State in the code |
| --- | --- | --- |
| 1 | `src/browser/sim/data/maps.ts`, comments at Martwa strefa and at its rungs | holds: 6, 7 and 8 bandages |
| 2 | the same comments and `keepsOut` of the map, which the rungs take from it | holds: bandage, moss, poultice and herb stay in the chest, the pockets go in |
| 3 | `.claude/skills/loop2-balance/SKILL.md` and its copy `.agents/skills/loop2-balance/SKILL.md` | holds |

No foundation entry is written for a row, and no projected entry stands in the task.

## What was compared

- The entries the task names, their binding sentences and *Verification*: D-136, D-187, D-427, D-438, D-448, D-449, D-455, D-464, D-488; beside them D-428 and D-466. Each matches the code. No map's share of solved runs became a requirement (D-449): no test holds one.
- A search of `decisions.md`, `invariants.md`, `glossary.md`, `environment_facts.md` and `part_map.md` by the names and words the change adds: the three maps, `deadZone`, `keepsOut`, what is kept out, bandage and poultice in Polish, the header of a map run, the order of groups of a reference program. The names of the new programs and of the test program stand in no entry. The passages found (D-187 and what restates it, the invariant `trip-transfer`, D-311 and D-133 on the header, D-314 on the landscape, *Rationale* and *Rejected* of older decisions) stay true.
- Guidelines: the styleguide's row on the look of Martwa strefa is untouched by the change.
- Part map: the change adds no file; `foundation_check.py` gives 0 errors.
- A choice that binds after the merge: none. The narrower gap of the header is a value in its stylesheet, the trial and the rule that only a measurement raises a number belong to this task alone.
- A source outside the product that the foundation lacks, or a new meaning of a word: none.

## Parts and their checks

none

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- No test was run, since nothing changed. No check ran longer than 15 minutes.

## Own-work check

The requirement most likely unmet: a comment that states the numbers of the maps after their return to 6, 7 and 8. The comment at the rungs says „one bandage more than the map before it”, which the data bear out. Passed.

## Walk of the running product

Not made: this step changes no behaviour.

## Reaches beyond the dispatch

none

## Working copies

none

## Other places that state what changed

The search above; nothing changed.

## Unread material

The entries named above were read without their *Rationale* and *Rejected*. The foundation files were otherwise searched, not read whole.

## Searches not found or unclear

none

## Choices

- The two declarations of the phone block of `run-screen.css` that now repeat the base rule (a Minor of the review of the fix) stay: they state nothing false, so they are no matter of this step. Cost if wrong: two lines without effect.
