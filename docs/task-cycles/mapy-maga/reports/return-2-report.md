# Report — the return step for slices 16 and 17, task mapy-maga

**Status:** done

The later changes, `ecc18af8..ec5bad19`, make no foundation entry false, and this step writes no entry.
One correction, in the skill of the balance instrument (both copies): the paragraph slice 16 added said
whom its rule binds by a time word, „every later map”. I anchored it on a fixed point.

## Commits

- `a8915f5b` on `task/mapy-maga`: `.claude/skills/loop2-balance/SKILL.md` +7 −6,
  `.agents/skills/loop2-balance/SKILL.md` +7 −6. The copies are identical.
  - Before: „For every later map, a reference program that holds a thing or a spell is built on a base
    program, …”.
  - After: „A reference program that holds a thing or a spell, written for Martwa strefa or for a map
    added after it, is built on a base program, … The reference programs written before the one of
    Martwa strefa, such as `ravineClub` and `forestSettledWrap`, stay as they are.”
  - Why: „later” is later than the moment of writing. A reader of the skill a month on cannot tell
    from it which maps the rule binds. They also cannot tell whether „with no exception” asks them to
    rebuild `ravineClub`, which breaks the rule today (slice 16's report, *Choices*).
  - The scope is unchanged: slice 16's handoff kept `forestSettledWrap` „and every other program” as
    they are, and gave the rule „for every later map”. Its two cases and their examples are word for
    word as before.

## Return step

- Foundation compared with code:
  - **Slice 17.** The wolf's chance on Martwa strefa went from 0.03 to 0.034 (`src/browser/sim/data/maps.ts:523`).
    - No foundation entry, guideline or skill names that chance or the mean gap of 62 minutes. I
      searched every tracked file for `0.03`, `0.034`, `≈ 62` and `62 min`. The one hit,
      `tests/sim/body.test.mjs:253`, is a body temperature, unrelated.
    - The comment of `deadZone` (`maps.ts:507-508`) says its attacks „come more often here than on any
      other map”. That stays true: the other maps' chances are at most 0.015 (`maps.ts:353-494`).
    - D-144 holds: the wolf's own health and blow are not changed; the chance is the map's.
    - D-448 and D-449 hold: by slice 17's measurement the map can be solved (6 %) and is harder than
      Las — jar (6 % against 6.4 %).
    - The seed of the walk-end case of the load test changed (176 → 119); no assertion changed.
  - **Slice 16.** The groups of `deadZoneClubAndBandages` were reordered, `Zapasy` before what takes
    time from survival (`tests/sim/reference-programs.mjs:904-972`).
    - D-427 still holds: the program stands in that file.
    - D-428 still holds: it stays last on the list, so no label moves.
    - D-468's *Rationale* still holds: it says the program of Martwa strefa makes a club and so holds
      the thing of Las — jar.
    - The program now follows the skill's rule against its base `deadZoneNoFire`
      (`reference-programs.mjs:640-657`). The base groups `Jedzenie`, `Walka` and `Zapasy` stand
      first. In `Walka` the pressure of a bandage, equipping the club and the strike with it stand
      above the base strikes. `Opatrunek`, `Opatrunki` and `Narzędzia` stand below every base group.
  - **The new rule in the skill** was compared with the foundation and the guidelines. I searched them
    for a rule on how a reference program is built: „base program”, „below every group”, „written
    once”, „bazow”. No entry or guideline states one, so nothing collides with it.
  - The part map of the touched parts (simulation, agent-workflow) is unchanged in its files and
    boundaries.
  - **What no longer matched, and its correction:** in the foundation, nothing. The skill's scope
    sentence was corrected in `a8915f5b`.
- Decisions written or changed: none.
- Invariants written or changed: none.
- Environment facts: none. Both slices rest on nothing outside the product.
- Glossary terms: none.
  - „Base program” is defined where the skill uses it: „the one without it”.
  - „Survival group” is used as plain English.
  - No foundation sentence uses either.
- Part-map changes: none.
- Projected entries written whole or in part: none.
- Rows of *Settlements to record* written: none new. Rows 9 and 10 still stand in the comment of
  `deadZone`, which slice 17 left untouched.
- **The principle of slice 16 is a choice that binds after the merge, so I checked its place.** It is
  an instruction for how an agent writes a reference program for a wall, so question 1 of the
  decisions template sends it to a skill, and no log entry is written. It stands in both copies of
  `loop2-balance`, the place the day's advisor named; the request is the advisor's other place, which
  is the orchestrator's.

## Checks

| Command | Exit | Result |
|---|---|---|
| `git diff --no-index --exit-code .claude/skills/loop2-balance/SKILL.md .agents/skills/loop2-balance/SKILL.md` | 0 | identical |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` | 0 | OK |
| `python -B .the-way/elements/common/foundation_check.py`, run after `git add` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn, 120 info |
| `npm test -- tests/sim/saved-game-suppression.test.mjs` | 0 | pass 5, fail 0 |
| `npm test -- tests/sim/dead-zone-program.test.mjs` | 0 | pass 2, fail 0 |
| `npm test -- tests/view/map-lines.test.mjs` | 0 | pass 18, fail 0 |
| `npm test -- tests/view/maps-screen.test.mjs` | 0 | pass 53, fail 0 |
| `npm test -- tests/sim/data.test.mjs` | 0 | pass 61, fail 0 |

Not run:

- `npm test` without a file, by the rule of this session.
- `remarks_check.py`, which reads `cycle.md`, left to the orchestrator.
- No measurement of the balance instrument. I took slices 16 and 17's tables as their record.

## Own-work check

- **The requirement most likely unmet:** that no text of the product still states the wolf's old
  numbers on Martwa strefa. Those are the chance and the mean gap the card shows; a test of the card
  or a sentence written by hand could quote either.
- **The check:** a search of every tracked file for the old values, and the focused tests of the card,
  of the screen Mapy, of the data and of the load (table above).
- **What it showed:**
  - No text holds the old values.
  - The comment's claim of the most frequent attacks holds.
  - Every one of those tests passes at the head.

## Walkthrough

This step changes no behaviour a user sees: it corrects one sentence of an agent's skill.

## Reaches beyond the dispatch

- `reports/executor-16-report.md`: a search for its scope choice and lines 116-127.
- `reports/executor-16-handoff.md`, line 25: the advisor's principle and the scope the orchestrator gave.
- `reports/executor-17-report.md`, lines 1-60: the result and the screening of the chance.
- `tests/sim/reference-programs.mjs:175-200` and `:640-657`: `FIGHT`, `FIGHT_WITH_BANDAGES`,
  `DRESSING` and `deadZoneNoFire`, for the program against its base.

## Working copies

- `.runs\return\` held the logs of the checks. It was removed by its
  full path before returning.
- Nothing of it is kept in `reports/`: no finding rests on a probe.
- No worktree was made. No background work of mine is left running.

## Unread material

- `reports/executor-16-report.md`: read only lines 116-127 and the lines a search found (13, 18, 23-26,
  37-52, 133). Its measurement tables were not read.
- `reports/executor-17-report.md`: read lines 1-60; lines 61-221 not read.
- The rest of `reports/executor-16-handoff.md` beyond line 25, save the lines a search found.

## Searches not found or unclear

none
