# Report: executor-18, Slice 18 — the final measurement stands, and the skill tells the next author how to measure

- **Status:** `done`
- **Commits:** `f10b33b8` docs: :memo: say how the balance instrument measures the craftsman and what the margins of the maps need (branch `task/mapy-rzemieslnika`, not pushed)
- **Files changed:** `.claude/skills/loop2-balance/SKILL.md` and its copy `.agents/skills/loop2-balance/SKILL.md`, each +123 −50, byte for byte the same

## The measurement that stands

Quick `progression` of every map on the data and programs that go in (run on `f2ced827`; the commit after it changes the skill's two copies alone): **37 maps checked, every `Can be solved` and `Harder than the opener` is `yes`, the rules line names none.** The whole output is the same as `reports/executor-14-quick.md`, to the character (`diff` of the two files, exit 0). Copy: `reports/executor-18-quick.md`.

- Fingerprint of the game `4e1ee221fc5730a5d3ab52c6a4ba727e90671e183f010050d4cacf6336266af1`, of the instrument `64e968426ec237653a9023424939d1fd43873cd86888ca7cc10920c737fcf217`.
- Saved results: map runs 355730 taken, 19050 counted, 0 not saved.
- Quick measurements of every map in this cycle that hold an order map: 4 (one of Slice 9, two of Slice 14, this one), none failed.
- `--full` was not run.

### Figures for the description of the request (To do, item 11)

- **Craftsman's share on Zbocze:** 22 % (110 of 500), from the first measurement of Slice 8. The steps after it (clothes, programs for the maps before, stop) were not needed, since 22 is not fewer than 20. He entered with no clothes and no other gear.
- **Share of each order** (seeds 1-500) and **margin** (runs of 500 by which the map is harder than its opener, both measured with the craftsman):

| Map | Best share | Margin |
|---|---|---|
| Las — polana | 43.2 % | 62 |
| Las — polana II | 49.8 % | 61 |
| Zbocze — rumowisko | 21.8 % | 103 |
| Zbocze — rumowisko II | 13.8 % | 53 |
| Zbocze — przełęcz | 25.4 % | 110 |
| Zbocze — przełęcz II | 21.8 % | 71 |
| Las — wilczy trop | 23 % | 50 |
| Las — wilczy trop II | 17.8 % | 45 |

- **Rungs left out:** none, all four entered.
- **Pairs measured twice** (every pair with a margin under 20; all are maps of the mage that were in the game before; `reports/executor-18-second.md`):

| Map | Margin, seeds 1-500 | Margin, seeds 501-1000 |
|---|---|---|
| Las — głębiej | 6 | 7 |
| Pustkowie — legowisko | 10 | 7 |
| Las — wyręb II | 11 | −1 (not harder on these seeds: 82.4 % against 82.2 %) |
| Las — głębiej II | 14 | 12 |
| Pustkowie — legowisko II | 16 | 10 |
| Pustkowie II | 19 | 10 |

  The second measurement blocks nothing and enters no count.
- **Whether the limit of 20 fits the craftsman's maps:** it cannot be judged. No pair of an order map is under 20 (the smallest margin is 45), so none was measured twice. On the six pairs of the mage the two figures lie 1, 3, 12, 2, 6 and 9 apart, none reaching 20.
- **Older maps whose margin fell by half or more:** none. Against `progression-c33cc25a.txt` all 29 rows of the second table and all 29 best rows of the first are the same text.
- **The mage's maps:** identical to the base, to the digit, as above. A quick measurement prints only the best program's row, so the other rows of the base were not compared.
- **Not confirmed by the project's author:** the choices of the day's advisor (the quick measurement is the one that counts before the merge; layouts from pictures the game has, no new drawing; a reference program counts only for its archetype).

## Checks

| Command | Exit |
|---|---|
| `python .runs/heavy/heavy.py -- npm run --silent balance -- progression --jobs 8 --saved .runs/pomiary/saved --out .runs/executor-18/quick.md` | 0 |
| the same through the queue with `--maps forestDeep,wastelandDen,forestClearcut2,forestDeep2,wastelandDen2,wasteland2 --tuning-seeds 501-1000`, out `second.md` | 0 |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` | 0 (3 tests) |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 (0 errors, 0 warnings) |
| `git diff --no-index .claude/skills/loop2-balance .agents/skills/loop2-balance` | 0, prints nothing |
| `python -B .the-way/elements/common/foundation_check.py` | 0 |
| `npm test -- tests/balance/measured-archetype.test.mjs` (beyond the slice's list) | 0 (12 tests) |
| `npx prettier --check` on the two copies | 1; the file at `HEAD` before the change fails the same check, so it is left as it is |

No test or build ran while a measurement ran. About 20 GB of memory was free before the runs I read it for (the first measurement, the second, the last test). The two one-file tests of the skill and the instruction check ran directly, not through the queue. No command ran longer than 15 minutes. The full gate was not run. No test was written: the slice changes prose.

## Own-work check

The requirement most likely not met: that the skill states what the instrument does, not what the task asked it to do. Check: I read the statements against `balance/` (`counted-programs`, `progression`, `character`, `craftwork`, `stock`, `fingerprint`, `cli`), ran `tests/balance/measured-archetype.test.mjs` for the single-map modes and the refusal of `campaign` (12 pass), and compared the example of the craftsman's line with the line the measurement printed. It showed one place to say more narrowly than the plan does: the rule of the meeting map for the craftsman's things holds for the mage alone; a craftsman gets them on every map. The skill says so, also for a candidate of a fed attempt.

The statement that orders are measured without enchanted things is a rule the programs keep (no order program names `enchanted`); no code refuses it for them, and the skill words it as what the programs do.

## Walk

The change alters no behaviour a user sees: it is the text of a skill for agents.

## Choices

- The margins' rules stand in a new subsection, "The margins of the maps", under "Changes that need a measurement before the merge". Rejected: inside "Adding a rung of the ladder", which a new map that is no rung would not reach. Cost if wrong: a moved section.
- "The measurement before the change" says to measure `main` where it changed, without naming quick or full: the section above it already says the quick one is enough for conditions, and the full one is the advisor's.
- Two additions beyond the lines the plan lists, where the task's code altered what the skill states: the refusal of `--thing-program` written for another archetype than the wall's, and `REFERENCE_PROGRAM_ARCHETYPES` as the export that holds a program's archetype.
- The timings keep their figures, marked as taken on the older set; nothing was timed anew.

## Reaches beyond the dispatch

- `balance/` `cli`, `progression`, `character`, `craftwork`, `counted-programs`, `program-needs`, `progression-refusals`, `progression-text`, `check-map`, `campaign`, `trace`, and parts of `engine`, `loop`, `stock`, `fingerprint`; `src/browser/sim/data/map-rows-orders.ts`; the built `maps.js` and the exports of `tests/sim/reference-programs.mjs`, read for the order and the archetypes: to state what the modes do.
- `.runs/task-cycles/mapy-rzemieslnika/task.md`, the passage of item 6 on the other modes: the plan asks the skill to say what they do and the *Read* does not name the passage.
- `.runs/pomiary/full/progression-c33cc25a.txt`, the "before".

## Other places that state what changed

Searched, line breaks included, over the files git lists without `.the-way` and `foundations/decisions.md`: the counts 29 and 33 maps and 47, 48 and 52 programs; "Plays one player"; "programs written for that map"; "alone in a loaded file".

- Changed, in the two copies: the counts at the map check, the example of the rules line, the timing section.
- Left as history, in the two copies: "29 maps and at most 47 reference programs" and "the 21st of 29 maps", both marked as the older set.
- Only named, outside my *Change*: `balance/progression.mjs:1037`, the sentence the instrument prints under the first table, says each map was measured with the practice from the first solvings of the maps before it and names no archetype, while a character gets practice only from the maps measured with its archetype.
- The tests `tests/balance/progression.test.mjs:1302` and `:1328` and `tests/balance/cli.test.mjs:995` quote sentences of D-438 and D-448 about "programs written for that map", which the decisions still hold.

Code taken over: none.

## Unread material

none (the passages of the task were read in the handoff's copy)

## Searches not found or unclear

none

## Working copies

`.runs/executor-18/` (measurement outputs and logs) — removed. The two measurement results are kept beside this report as `executor-18-quick.md` and `executor-18-second.md`. No worktree or clone was made. The measurements added saved results to the shared `.runs/pomiary/saved`.
