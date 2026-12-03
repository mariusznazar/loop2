# Report — the return step, task mapy-maga

**Status:** done

One correction, in the skill of the balance instrument (both copies): the change made one of its
sentences false. No foundation entry needed a correction, and the return step writes no new entry.

## Commits

- `ecc18af8` on `task/mapy-maga` (base of this step `3f415df7`):
  `.claude/skills/loop2-balance/SKILL.md` +5 −4, `.agents/skills/loop2-balance/SKILL.md` +5 −4.
  - The sentence said that the widened maps of the comparison of Las — jar are Zbocze and Las — głębiej II.
  - Pustkowie is now one too: Las opens it, and Las is a map of the jar's chain.
  - The sentence also listed the maps that a run naming only `forestRavine` measures first. That list
    now includes Pustkowie.

## Return step

- Foundation compared with code:
  - **Entries the change writes or changes:** D-120, D-289, D-308, D-310, D-327, D-466, D-468, D-477.
  - **Entries the task names:** D-438, D-448, D-449, `wall`, D-18, D-24, D-58, D-119, D-126, D-136,
    D-144, D-175, D-187, D-314, D-316, D-325, D-333, D-388, D-398, D-427, D-428, D-429, D-464.
  - **Invariants the task names:** `first-exploration-discovery`, `instrument-game-agreement`,
    `content-identifiers`.
  - **Entries the foundation search found:** `rule-state-from-pick`, `save-version`, `map-run-tiles`,
    `mutation-test-selection`, `balance-instrument-file-writes`, `balance-instrument-repeatability`.
  - **My own search** found no other entry. I searched by the words the code adds: `suppress*`,
    `wygasz*`, `gasi:`, `suppressedPair`, `suppressedActionOn`, `skillsOn`, `outsideReason`,
    `capLines`, `actionPick`, `stockFor`, the fed attempt and supplier, `--thing-program`,
    `--holder-programs`, `solving.ts`, `run.ts`, `example.json`, the overlays removed, the identifiers
    and names of the two maps, and `REGIONS`. Each hit outside the eight entries was unrelated: D-29,
    D-30 and D-433 use "suppression" for lint and format tools.
  - **Part map**, for the touched parts simulation, browser-view, balance-tools and agent-workflow:
    every new file falls under a glob of its part (`src/browser/sim/**`, `tests/sim/**`,
    `tests/view/**`, `balance/**`, `tests/balance/**`). No entry names a removed overlay. The trust
    boundary `src/browser/sim/saved-game.ts` stands, and no new dependency between parts arises.
  - **What no longer matched, and its correction:** in the foundation, nothing. Outside it, the
    sentence of the skill described under *Commits*, corrected in `ecc18af8`.
  - **Code checked against the binding sentences:**
    - `outsideReason` (`src/browser/sim/understanding.ts:356-371`) gives „jeszcze nieodkryte”,
      „gałąź niewykupiona” and „wygaszone na tej mapie” in that order: D-310, D-308.
    - `actionPick` (`src/browser/view/program-editor.ts:715-754`) gives the branch first, the missing
      target second and the map's reason last: D-289 and its new sentence.
    - `capLines` (`src/browser/view/map-lines.ts:272-281`) puts the lines „gasi:” after the caps, in
      the data's order, in `warning`: D-327.
    - `repertoireOf` and `skillsOn` (`understanding.ts:145-179`) give D-120: the actions and branches
      stay closed, judged by the pair of verb and target.
    - The order of the map rows in `src/browser/sim/data/maps.ts` matches D-466's *Verification*.
    - `stockFor`, `fedAttempt`, `feedOf`, `widenedMapsOf` and `programsWithoutThing`
      (`balance/progression.mjs`) match D-468 and D-477.
- Decisions written or changed: none in this step. The foundation step and the fix of the whole
  change wrote D-120, D-289, D-308, D-310, D-327, D-466, D-468 and D-477.
- Invariants written or changed: none.
- Environment facts: none.
  - Beyond the game's own data and the reference programs, the change rests on the predecessor game,
    loop. It gives the words „wygaszone na tej mapie” and „gasi:”, the order of the reasons and the
    old numbers of both maps.
  - loop is a design source, which the decisions cite as „the predecessor game”, as 77 sentences of
    the log already do. Nothing in the product runs on it, so no environment fact is written for it.
- Glossary terms: none. "Suppress" (D-120) has its meaning stated in the sentence of D-120 that uses it.
  - D-289, D-308, D-310 and D-327 use it only for an action, a reason or a line of the card, and refer
    to D-120 each time. A reader who takes the field's meaning of "suppress", "turn off", reads none of
    them wrongly (WAY-95).
  - "Fed attempt", "supplier" and "own item" are defined inside D-477, the only entry that uses them.
  - The change uses `wall`, `overlay`, `repertoire`, `predisposition` and `rung` as their entries give.
- Part-map changes: none.
- Projected entries written whole or in part: none — the task writes none from the definition's
  projection (plan, *Projected entries*).
- Rows of *Settlements to record* written:
  - row 1: D-120;
  - row 2: D-310;
  - row 3: D-289;
  - row 4: D-308;
  - row 5: D-327;
  - row 11: D-310, with its order in D-289;
  - row 6: `src/browser/sim/data/maps.ts`, `opensAfter: "forest"` of `wasteland` and
    `opensAfter: "forestRavine"` of `deadZone`;
  - row 7: `src/browser/sim/data/maps.ts`, `REGIONS = ["Las", "Zbocze", "Pustkowie"]` and the region
    „Pustkowie” of both maps;
  - row 8: `src/browser/sim/data/maps.ts:410-414`, the comment of `wasteland`;
  - row 9: `src/browser/sim/data/maps.ts:502-504`, the comment of `deadZone`, and its `suppresses` list
    of the six trees;
  - row 10: `src/browser/sim/data/maps.ts:505-507`, the comment of `deadZone`;
    `solving: { streak: 540, defeatedAttacks: 3 }`.

### Choices that bind after the merge, and where each stands

Each choice went through the questions of the decisions template, without a new entry from this
step.

| Choice | Its source | Where it stands |
|---|---|---|
| The stock fed by the supplier of a candidate, one level deep, after the one-map attempts | spec, decision 1 | D-477 (log) |
| The programs the caller names as holding the thing, left out of the row without it | spec, decision 2 | D-468 (log); the flag `--holder-programs` in the skill of the instrument |
| The bandages of the program of Martwa strefa made on the map, not taken from the chest | spec, decision 3 | the product's code: `deadZoneClubAndBandages`, `tests/sim/reference-programs.mjs:904-959`, held by `tests/sim/dead-zone-program.test.mjs`, whose comment at line 18 says why a bandage is made from the moss of the map |
| Naming the thing in the comparison tables of a request | spec, decision 4 | the skill `loop2-balance`, both copies (an instruction for how an agent works) |
| The list „Zabierz” of that program holds stone alone | spec, decision 5 | the product's code: `take: [ ["stone", 2] ]`, with the comment at the program. I wrote no further comment there: `guidelines/testing.md:99-105` sends the important content of a comment in a test file to the foundation rather than into the comment, and this choice ends with the program as written |
| A map's suppression is read from its data and never kept in the game state, so the version of the saved game does not rise | plan, *Choices* | `guidelines/coding-saved-game.md` (the paragraph on a suppressing map, its last sentence) |
| What the load refuses on a suppressing map, and the end of a walk in the minute of a completion | slice 9 | `guidelines/coding-saved-game.md`; the row of `saved-game.ts` in `guidelines/testing.md:176` |

## Entries written or changed by this step, with meaning and mark

None. No entry was written or changed, so there is no meaning sentence and no mark to give.

## Checks

| Command | Exit | Result |
|---|---|---|
| `git diff --no-index --exit-code .claude/skills/loop2-balance/SKILL.md .agents/skills/loop2-balance/SKILL.md` | 0 | the two copies are identical |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` | 0 | 3 tests OK |
| `python -B .the-way/elements/common/foundation_check.py`, run after `git add` of both copies | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn, 120 info |
| `npm test -- tests/sim/suppression-reasons.test.mjs` | 0 | pass 10, fail 0 |
| `npm test -- tests/view/suppressed-pick.test.mjs` | 0 | pass 5, fail 0 |
| `npm test -- tests/view/map-lines.test.mjs` | 0 | pass 18, fail 0 |
| `node .runs/task-cycles/mapy-maga/reports/return-widened-probe.mjs` | 0 | see the own-work check |

Not run:

- `npm test` without a file (the full gate), by the rule of this session; the gate is the cycle's run.
- `python -B .the-way/task-cycle/remarks_check.py .runs/task-cycles/mapy-maga`: it reads `cycle.md`,
  which this step does not read. It is left to the orchestrator.

## Own-work check

- **The requirement most likely unmet:** that every text of the touched parts which names the maps of
  a comparison still says what the instrument does now that Pustkowie, opened by Las, stands in the
  data. A list of widened maps is computed, never written, so a sentence naming one goes stale without
  any test noticing.
- **The check:** a probe that applies the rule of `widenedMapsOf` (`balance/progression.mjs:517-525`)
  to the built data of the head. It is kept as
  `.runs/task-cycles/mapy-maga/reports/return-widened-probe.mjs`, and runs from the root of the
  worktree with `node .runs/task-cycles/mapy-maga/reports/return-widened-probe.mjs`. Beside it, a
  search of every tracked file for „Zbocze and Las — głębiej II” and its variants.
- **What it showed:**
  - For both Las — jar and Martwa strefa the widened maps are `forestDeep2`, `wasteland`, `slope` and
    `forestLair`. The comparison then leaves out Las — matecznik as unsolvable, at 0 % in
    `fix-whole-progression.md`.
  - The skill's sentence was therefore false, and is corrected in `ecc18af8`.
  - D-468 names „such as Zbocze and Las — głębiej II for Las — jar”. „Such as” gives examples, not
    the whole list, so the sentence stays true. A test (`tests/balance/progression.test.mjs:601`)
    quotes it, and I left it unchanged.
  - The test of file writes (`tests/invariants/test_balance_instrument_file_writes.py:157`) names
    `balance/overlays/wasteland.json`. That path is only an input to its path filter, and the file
    does not have to exist, so nothing there is stale.

## Walkthrough

This step changes no behaviour a user sees: it corrects one sentence of an agent's skill.

## For the orchestrator

- **The comment of Pustkowie** (`src/browser/sim/data/maps.ts:410-411`) says „Without Otul the map is
  passed with wood carried in”. This is row 8 of *Settlements to record*, as accepted.
  - In the fix's measurement, the best program without Otul solves 0 of 500 seeds.
  - `wastelandCleanFlame` solves 94.6 % only with the rank of „Czysty płomień” granted, which the
    comparison's practice does not buy (`fix-whole-probe-output.txt`).
  - I did not change the row's meaning. The whole review placed the probe in the request (its
    *Declined to judge*), and this step adds nothing to that.
- **A figure in the skill went stale before this change.** `.claude/skills/loop2-balance/SKILL.md:116`
  and its copy say „24 programs, about 55 seconds for one map”, while the list holds 29 programs.
  - The base already held 28, so this change did not cause it.
  - I left it, since a time for 29 programs would need a new measurement.
  - It is worth a line in the request's list of things outside the task's scope.

## Reaches beyond the dispatch

- `.the-way/foundations/decisions.md`, WAY-11, WAY-36 and WAY-95, read whole: what the step compares
  and writes, when a choice binds after the merge, and when a word needs a glossary entry.
- `.the-way/task-cycle/record_template.md`, the section *Return step*: the form of the places named
  above.
- `.the-way/elements/decisions/template.md`, lines 160-205: the five questions that place a choice.
- `.the-way/elements/environment-facts/skill/SKILL.md`, its head: what an environment fact is.
- `.the-way/task-cycle/remarks_check.py`, its docstring: the form of this report.
- `foundations/part_map.md`, lines 1-160: the parts the change touched.
- `foundations/invariants.md`: the list of headings, and the entries `map-run-tiles`, the program
  invariants near it, `save-version`, `rule-state-from-pick`, `first-map-stock`, `first-map-balance`,
  `first-exploration-discovery`, `instrument-game-agreement` and the two balance invariants.
- `foundations/glossary.md`: the headings, and `predisposition`, `archetype`, `Understanding`,
  `repertoire`, `overlay`, `wall`, `judging` and `rung`.
- `foundations/environment_facts.md`: the headings, and a search for the predecessor game.
- `guidelines/coding.md`, read whole; `guidelines/testing.md`, lines 1-110 and a search for comments
  and reference programs. Both were read for the comment I considered at the program of Martwa
  strefa, which I did not write.
- The code named under *Code checked against the binding sentences*; `tests/sim/reference-programs.mjs:883-991`;
  `tests/sim/dead-zone-program.test.mjs`, its head and the names of its cases.
- `reports/executor-11-report.md`, lines 5-25: its two notes for the return step. Both are now settled:
  the `tests:` clause of D-477 was written by the fix of the whole change, and the import fault was
  fixed by `3b5f41ce`.

## Working copies

- `.runs\return\` held the diff of the decision log, the probe and
  the logs of the checks.
- It was removed by its full path before returning.
- Kept beside this report: `return-widened-probe.mjs`, the probe of the own-work check, with its paths
  set for a run from the root of the worktree.
- No worktree was made. No background work of mine is left running.

## Unread material

- `.runs/task-cycles/mapy-maga/plan.md`: read lines 197, 209 and 225-243 (*Choices*); the rest not read.
- `.runs/task-cycles/mapy-maga/spec.md`: lines 1-25 (*Intent*) not read; the rest read.
- The reports `executor-1-report.md` to `executor-15-report.md`: not read, save lines 5-25 of
  `executor-11-report.md`. `fix-slice-9-report.md` was not read either. I relied on the review of the
  whole change, the fix of it and the review of that fix, which I read whole, as was
  `foundation-report.md`.
- The eight entries the change writes: D-120, D-289, D-308, D-310 and D-327 read whole, save the
  *Rejected* of D-289 past its first lines and the end of the *Rationale* of D-308. D-466, D-468 and
  D-477 read whole.
- Of the entries the task names, I read D-427, D-428 and D-429 whole. The rest I compared by the
  binding sentences the task quotes, against the code's diff, and did not read them whole.
- `.the-way/elements/decisions/skill/SKILL.md` and the skills of the other elements: not read, since
  this step writes no entry.
- `guidelines/testing.md`, lines 111-509: not read.

## Searches not found or unclear

none
