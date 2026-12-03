PASS a8915f5b

# Review of the later change — task mapy-maga, range ecc18af8..a8915f5b

Reviewed: slices 16 and 17 and the second return step (`b423115d`, `ec5bad19`, `a8915f5b`), computed
with `git diff ecc18af8..a8915f5b` and `git log ecc18af8..a8915f5b`; `git rev-parse HEAD` is
`a8915f5b83185ed256567a5e0445a86e49e63304`, the head given. `.the-way` stands at `45802dc2`, the commit
the gitlink records.

Counts: blocking 0, Minor 0, out of scope 0.

## Findings

### Critical

none

### Important

none

### Minor

none

## What was checked, against what

- **Slice 16, `tests/sim/reference-programs.mjs:904-962`, against the advisor's rule.** The groups of
  `deadZoneClubAndBandages` are now `Jedzenie | Walka | Zapasy | Opatrunek | Opatrunki | Narzędzia`.
  Compared rule by rule with `deadZoneNoFire` (`:640-657`): `Jedzenie` and `Zapasy` are equal to the
  base, and in `Walka` the pressure of a bandage, the equip of the club and the strike with the club
  stand above `...FIGHT.rules`, the base strikes. Dressing outside combat (`DRESSING`, `:197-200`),
  gathering moss and making a bandage (`Opatrunki`), and making the club and rope with the gathering of
  fibre (`Narzędzia`) stand below every base group. No condition, threshold or rule was added or
  dropped (the diff only moves the `Zapasy` block and extends the doc comment). The other programs are
  untouched. `forestSettledWrap` stays as the advisor asked („program z Otulem i Skraj lasu zostają bez
  zmian”). The doc comment says what the code does.
- **The skill paragraph in both copies** (`.claude/skills/loop2-balance/SKILL.md:250-256`, identical in
  `.agents/…`), against the advisor's words. Both cases and their examples match the quoted principle
  word for word. „with no exception” matches „jedną zasadę, która obejmuje oba przypadki”. The return
  step anchored the scope to „written for Martwa strefa or for a map added after it”, which matches
  „dotyczy każdej przyszłej mapy, nie tylko tej”. The sentence that programs written before stay as
  they are agrees with the code: `ravineClub` does not follow the rule (`Narzędzia` above `Zapasy`,
  fibre gathered in „Miejsce na ognisko”), and a reader is not told to rebuild it. Writing the principle
  into the request description is the orchestrator's part, outside this range.
- **Slice 17, `src/browser/sim/data/maps.ts:523`, against *To do* 5/6, D-144, D-438, D-448, D-449.**
  - Only `chancePerMinute` of the `deadZone` attacker moved, 0.03 → 0.034. The wolf creature's numbers,
    which D-144 holds (24 health, strike of 7, its rules), are in the creature data and unchanged. The
    chance is a number of the map, which *To do* 6 lists among the free numbers („napastnicy”).
  - 37 °C, the six suppressed trees, the streak of 540 together with three attacks and the cooldown
    29 are kept.
  - The move was made for the order of difficulty (D-448), not for the comparison, and the comparison
    still favours the thing (P29 6.8 % against P9 2.8 %). Q6 and the stop rule of *To do* 5 hold.
  - The screening (`executor-17-screening.txt`) supports the choice: of the four screened numbers,
    0.034 is the smallest relative move that passes and leaves the hand-written card sentences as they
    are. Streak 656 and nine attacks would rewrite `solvingText` and `goalText`.
  - The map comment at `maps.ts:502-508` stays true: no other map's chance comes near.
- **D-448 and D-438 at the head, verified independently.** The real instrument ran on the build of
  `a8915f5b`. The second table gives Martwa strefa 6 % with the character of Las — jar against
  Las — jar's 6.4 %: „Can be solved: yes”, „Harder than the opener: yes”. Every row of Skraj lasu, Las,
  Las — głębiej, Las — wataha, Las — jar and Martwa strefa is identical to
  `executor-17-progression.md`. The output is kept as `reports/later-review-group-a.md`. The margin is
  two seeds of 500. The instrument is repeatable (invariant balance-instrument-repeatability), so the
  verdict is stable for this code, though any later change of the programs or the map can move it.
  This is no defect of the range: *To do* 5 asks for the smallest change.
- **Test change, `tests/sim/saved-game-suppression.test.mjs:261`** (invariant save-version, trust
  boundary `src/browser/sim/saved-game.ts`). **Changed invariant test:** the case „a map run completed
  in the minute in which a walk ended loads back, and its walk heading elsewhere is refused whole as
  shape” plays Martwa strefa from seed 119 instead of 176.
  - No assertion, precondition or refusal changed. The three preconditions (completed, the walk ended
    in the completion minute, the walk on the character's tile) are still asserted before the action.
  - The cause lies in the data (the new chance), as the guideline „Changing an existing test” requires.
    The plan's *Goal* allowed it: „search its seeds anew, changing no assertion”.
  - The case still checks hostile input at the boundary: a walk going on, and a walk ended toward a
    neighbouring tile, are each refused whole. The case's name, which `guidelines/testing.md` quotes in
    its trust-boundary table, is unchanged.
- **Code that passes a test without meeting the requirement (WAY-409):** none. The change adds no
  branch or value for a test's input. The new seed is test input, not product code.
- **Guidelines.** `coding-content-data.md`: the data stays a constant with no clock or environment.
  `coding-balance-instrument.md`: the reference programs stay in `tests/sim/reference-programs.mjs`
  (D-427), and the new program stays last on the list, so no label moves (D-428). `testing.md`: „Changing
  an existing test” and „Behaviour, not implementation” are met for the seed change. No test expects a
  share of a map (D-449). `coding.md`: the size, linter and formatter rules are not reached beyond what
  the executors ran.
- **Reserved choice:** none settled.
- **The walks.** Slice 16 says it changes nothing a user sees, which agrees with the diff (a test file and
  a skill). Slice 17 says the card of Martwa strefa changes („3,4 % szansy na minutę … ≈ 58 min”). It
  walked that card at 1280 px and 360 px with screenshots outside the repository, and no screenshot
  file stands among the commits (WAY-316). The case it left unchecked (an attack at the new rate in a
  played run) has a reason.
- **The return step** writes no foundation entry. Its comparison of D-144, D-427, D-428, D-448, D-449
  and D-468 with the code agrees with what I read. D-468's *Rationale* still holds: the program of
  Martwa strefa makes a club and so holds the thing of Las — jar.

## Declined to judge

none

## Checks run

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/saved-game-suppression.test.mjs` | 0 | pass |
| `npm test -- tests/sim/dead-zone-program.test.mjs` | 0 | pass |
| `npm test -- tests/sim/data.test.mjs` | 0 | pass |
| `npm test -- tests/view/map-lines.test.mjs` | 0 | pass |
| `npm test -- tests/view/maps-screen.test.mjs` | 0 | pass |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` | 0 | pass |
| `git diff --no-index --exit-code .claude/skills/loop2-balance/SKILL.md .agents/skills/loop2-balance/SKILL.md` | 0 | identical |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |
| `node balance/cli.mjs progression --maps forestEdge,forest,forestDeep,forestPack,forestRavine,deadZone --out <working copy>` on the build of `a8915f5b` | 0 | 633 s; output in `reports/later-review-group-a.md`; rows identical to `executor-17-progression.md` |
| StrykerJS, `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/data/maps.ts:523-523" --concurrency 2` | stopped by me | „Instrumented 1 source file(s) with 0 mutant(s)” |

Unverified, with reasons:

- **Mutation testing of the changed simulation file.** StrykerJS makes no mutant on `maps.ts:523`: the
  change is a number literal, for which it has no mutator. So the run would have been a dry run of every
  simulation test with nothing to judge, and I stopped it. A first attempt with `--incremental false`
  failed in Stryker's argument parsing (exit 1), and a second with the range `:523` matched no file.
  Neither mutated anything.
- **Not run:** the full `npm test`, by the rule of this session and the method; the other measuring
  commands of slices 16 and 17 (the other map groups and the three comparisons). Their rows outside the
  chain of Martwa strefa rest on the executors' tables.

## Reaches beyond the dispatch

- `tests/sim/reference-programs.mjs:170-209, 630-709, 780-995`: the program under review, its base
  `deadZoneNoFire`, `FIGHT`, `FIGHT_WITH_BANDAGES`, `DRESSING`, `forestBandages`, `ravineClub` and
  `forestSettledWrap`, to check the rule against the code.
- `src/browser/sim/data/maps.ts:495-539` and `tests/sim/saved-game-suppression.test.mjs:225-311`: the
  changed lines with their context.
- `.claude/skills/loop2-balance/SKILL.md:136-155, 200-274` and a search for „reference program” in it:
  the place of the new paragraph and any other passage on writing reference programs.
- `plan.md` *Slice 10* to *Slice 14* (lines 138-191), read with *Slice 16* and *Slice 17*: the measuring
  goal of slice 14, to which slices 16 and 17 point.
- `reports/executor-17-measure.sh` and `executor-17-variants.mjs`: the exact measuring command and the
  screened variants.
- `stryker.config.json`: the range syntax and the temporary directory of StrykerJS.

## Working copies

- `.runs\review-later\` held the test logs, the StrykerJS log and
  the measurement output. It was removed by its full path. The measurement output is kept as
  `.runs\task-cycles\mapy-maga\reports\later-review-group-a.md`.
- `.stryker-tmp\`, the sandbox the stopped StrykerJS runs left, was
  removed by its full path. `git status` of the worktree is clean.
- No worktree was made. The `dist/` build that `npm test -- <file>` makes is the product's own file.
  No process of mine is left running.

## Unread material

- `task.md`: read lines 1-149, which hold the passages the handoff names (*To do* 5, 6, 9 at 36-47; Q6,
  Q7 at 80-94). Lines 150-240 were not read.
- `spec.md`: read lines 235-304, which hold decisions 3-5 (239-294).
- `executor-16-progression.md`, `executor-17-cmp-*.md`, `executor-17-diff-*.txt`, `executor-17-club.txt`
  and the other scripts beside the reports: not opened. Their content is restated in the executor
  reports, which I read whole. I opened `executor-17-progression.md` only by the row comparison in the
  table above.

## Searches not found or unclear

- The StrykerJS range syntax: `maps.ts:523` matched no file, and `maps.ts:523-523` instrumented the
  file with 0 mutants.
