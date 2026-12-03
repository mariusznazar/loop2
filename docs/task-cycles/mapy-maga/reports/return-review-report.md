PASS ecc18af8

# Review — the return step of the task mapy-maga, range 3f415df7..ecc18af8

The range holds one commit, `ecc18af8`. It changes one sentence of the skill of the balance
instrument, in both copies (`.claude/skills/loop2-balance/SKILL.md:257-264` and
`.agents/skills/loop2-balance/SKILL.md:257-264`). `git rev-parse HEAD` gives
`ecc18af894a7f2f827501406d239555465ffa238`, the head I was given, and `.the-way` stands on the
pinned commit `45802dc2`.

## Findings

### Critical

none

### Important

none

### Minor

- **M-1** — `.claude/skills/loop2-balance/SKILL.md:262-264` and the same lines of
  `.agents/skills/loop2-balance/SKILL.md`. The sentence the commit rewrote still says that a run
  that names only `forestRavine` measures the four widened maps "before it". In the code, the map's
  own measurement runs first (`balance/progression.mjs:708`, `const wanted = mapIds.map(measure)`).
  Only after that does `comparisonOf` measure the widened maps (`balance/progression.mjs:563-565`,
  called at `:709-724`). So "before it" is true only if "it" means the comparison of Las — jar, not
  Las — jar itself. Why it matters little: an agent reading the skill learns the right two facts,
  that the four maps are measured as well and that only the rows of Las — jar are printed. Nothing
  it does depends on the order. The words "before it" were already in the base sentence, and the
  return step carried them over. Fix: write "measures … as well" or "measures … for the
  comparison". Leaving it as it is costs nothing today.
- **M-2** — `foundations/decisions.md:13001` (D-468, written by this change before the return
  step). Its example "such as Zbocze and Las — głębiej II for Las — jar" names two of the three
  widened maps the code gives for Las — jar. The third is Pustkowie, which Las opens. The return
  report judges the sentence still true because "such as" introduces examples. I agree: the
  sentence is not false, and the rule before it is stated in general terms, so no reader is led to
  a wrong behaviour. A reader might still take the two names for the whole list, the same reading
  that made the skill's sentence false. Naming Pustkowie as well would also mean changing the quote
  at `tests/balance/progression.test.mjs:601`. Leaving it is acceptable. Graded Minor by WAY-364 /
  WAY-263: it restates nothing wrongly, so this is polish.

## Verification of the change against the task and the entries

- **The corrected sentence against the code.** `widenedMapsOf` (`balance/progression.mjs:517-525`)
  takes, in data order, the maps whose `opensAfter` is in the chain of openers, leaving out the map
  itself and the chain. The chain of `forestRavine` is `forestEdge, forest, forestDeep, forestPack`
  (`src/browser/sim/data/maps.ts:337,359,381,500`). The maps opened from that chain are
  `forestDeep2` (opened by `forestDeep`, `:384`), `wasteland` (opened by `forest`, `:431`), `slope`
  (opened by `forestDeep`, `:453`) and `forestLair` (opened by `forestPack`, `:477`). `forestDeep3`
  is left out, since `forestDeep2` opens it and `forestDeep2` is not in the chain. `deadZone` is left
  out, since Las — jar itself opens it. The sentence names Las — głębiej II, Pustkowie and Zbocze as
  the widened maps, and Las — matecznik as measured but left out as unsolved, in that same data
  order. It agrees.
- **"Zbocze alone, the one of them that lays stone".** In `maps.ts`, the only `stone` resource
  stands at `:442` (Zbocze). Pustkowie lays no stone, and its comment at `:413` says so. Las —
  głębiej II is a rung of Las — głębiej with the same resources (D-464), and Las — głębiej lays no
  stone. It agrees.
- **D-468** (read whole): the sentence follows its rule. Both rows use the stock of the candidates
  widened by the maps a map of the chain opens, without the measured map or an unsolved map, and the
  check keeps the chain. The return step did not write a restatement that departs from D-468.
- **D-477, D-428, D-448** (read whole): the commit does not touch the fed attempt, the labels of
  the table, or the comparison with the opener. Nothing in the range contradicts them.
- **Task.** *To do* 5 names Zbocze, Las — głębiej II and Pustkowie as the maps outside the chain
  that feed the stock of the comparison of Martwa strefa. The skill's sentence for Las — jar now
  agrees with the same rule. *To do* 9: the skill still says that the third table names, under each
  row, the fed attempt's map and supplier. No row of *Settlements to record* (rows 1-11) is touched
  by the range. Row 6 (Las opens Pustkowie) is exactly what makes the correction necessary.
- **The return step's report.** I checked its claim about this commit against the code (above),
  and its claim that the widened maps of Martwa strefa are the same four (see the probe). Its
  statement that the return step writes no entry agrees with the diff: the range touches no file
  under `foundations/`.
- **Trust boundary / irreversible operation:** the range holds no code and no operation of either
  kind.
- No invariant test changed. No screenshot is in the range.

## Declined to judge

- The figure "24 programs, about 55 seconds for one map" at `.claude/skills/loop2-balance/SKILL.md:116`
  and its copy: the author reports it stale, but this range does not touch it, and the base held it
  already. Outside the range of this review.
- The claim that no reference program solves Las — matecznik (a measurement on seeds 1-500): that
  sentence of the skill was not changed by the range, and checking it would need a long run of the
  instrument.
- Row 8 of *Settlements to record* and the comment at `src/browser/sim/data/maps.ts:410-411`, which
  the author raises for the orchestrator. That comment is not in this range, and the whole review
  already placed it.

## Checks run

| Command | Exit | Result |
|---|---|---|
| `git rev-parse HEAD`; `git log --oneline 3f415df7..ecc18af8`; `git diff 3f415df7..ecc18af8` | 0 | head `ecc18af8`, one commit, two files, +5 −4 each |
| `git -C .the-way rev-parse HEAD` against `git ls-files --stage -- .the-way` | 0 | both `45802dc2…` |
| `node .runs/task-cycles/mapy-maga/reports/return-widened-probe.mjs` | 0 | forestRavine and deadZone each widened by `forestDeep2,wasteland,slope,forestLair`. The probe reads the built `dist/`, so I also checked the same result by hand against the source `maps.ts` (above) |
| `git diff --no-index --exit-code .claude/skills/loop2-balance/SKILL.md .agents/skills/loop2-balance/SKILL.md` | 0 | the two copies are identical |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` | 0 | 3 tests OK |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn, 120 info |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| Search of tracked files (outside `.runs/`) for "Zbocze and Las — głębiej II", "Zbocze, Las — głębiej II", "widened maps are", and in `balance/` for "Zbocze", "głębiej II", "matecznik" | — | no stale list left except the "such as" example of D-468 and its quote in the test (M-2) |

Not run: `npm test` without a file (the full gate). The rule of this session forbids it, and it is
the cycle's own run.

## Reaches beyond the dispatch

- `src/browser/sim/data/maps.ts`: the map rows' `opensAfter`, names and regions, and the lines that
  mention `stone`, to check the widened maps and the claim about stone.
- `tests/balance/progression.test.mjs:599-602`: the quote of D-468 that the author mentions.
- `foundations/decisions.md`, D-449 and the head of D-464, which lay next to D-448: read while
  locating the entries. I used D-464 to judge the resources of a rung.

## Working copies

None made. I made no worktree, clone or file under `.runs/review-return/`, and I ran the probe from
its kept place in `reports/`. I have no background work running.

## Unread material

- `.runs/task-cycles/mapy-maga/task.md`: I read the lines the handoff names (26-47 and 215-231) and
  lines 20-25 next to them. I did not read the rest.
- `balance/progression.mjs`: I read lines 480-731 (`withOpenerOf`, `widenedMapsOf`,
  `programsWithoutThing`, `comparisonOf`, `measureProgression`). I did not read the rest, including
  `stockFor` and `fedAttempt` (D-477), because the range does not touch them.
- The skill of the balance instrument: I read lines 225-284 of `.claude/skills/loop2-balance/SKILL.md`.
  I compared the copy by the diff check, not by reading it.

## Searches not found or unclear

none
