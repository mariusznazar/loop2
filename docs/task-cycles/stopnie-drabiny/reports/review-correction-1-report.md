PASS 30dcc471864dca84ede21229c1e2d4c334e40e51

# Review of correction 1 (task `stopnie-drabiny`)

Range `1386b7da..30dcc471`, one commit (`30dcc471`), four files: the two copies of `loop2-balance/SKILL.md`,
`src/browser/sim/data/maps.ts` (comment only), `guidelines/styleguide-browser-view.md`. `git rev-parse HEAD` is `30dcc471`;
`.the-way` is at `06d828db`, the commit the gitlink records.

## Findings

- Critical: none.
- Important: none.
- Minor: none in the diff.

## The remarks, each as made or not

Only item 3 (a) to (d) asks for a change of the request; items 1, 2, 3 (e), 4 and 5 need no code, and the task of item 2
(with `/park`) and the description are the orchestrator's, not the correction's.

### 3 (a) The one-point margin of practice for „Ucisk”: made by the fallback the remark allows

The correction changes nothing for (a) and gives the reasons that no form costs less than a design of its own. The remark
allows exactly that ("If no form costs less than a separate design, say so in the description with the reason, and put it into
the task of item 2 as a point of its *To do* instead"). Each reason checked:

- **13 min 31 s for the narrowest real measurement.** `executor-9-report.md:46`: `progression --maps forestLair`, 19:59:26 to
  20:12:57, 19 threads, nothing beside it. It still holds today: `git diff --stat bcd86cd5 HEAD -- tests/sim/reference-programs.mjs
  balance/ src/browser/sim` shows only `maps.ts`, and the added rows there (`deadZone2/3`, `forestRavine2/3`, `forestPack2/3`) all
  stand after `forestLair` in the data (`maps.ts:639` against `:730-782`). A narrowed run measures only the maps before the named
  one, so those rows do not lengthen it. True.
- **The CI gate's 8 min 7 s.** The remarks' own item 1. The narrowest honest test would take more than the whole gate does now. True.
- **D-449 and "Where the expected value comes from".** `guidelines/testing.md:84-97`: "oczekiwany czas przeżycia, tempo postępu lub
  trudność mapy wymagają uzgodnionego wymagania (D-73)", and today's output of the program is no proof. D-449 (`decisions.md:6319`)
  makes a number of a map a requirement only where a decision or an invariant names it. The premise ("the practice of „Opatrywanie
  małych ran” that the maps before Las — matecznik give … reaches the first threshold of the tree and no other") stands only in
  D-379's *Rationale* (`decisions.md:8041`), not in its statement (`:7983-7987`, which gives the thresholds 10, 28, 60, 110 and
  „Ucisk” price 1). So a test expecting `practiceIn.tending >= 10` needs an entry of the foundation first. True.
- **The 100-seed reading of exactly 10.** `executor-8-report.md:9`: "On seeds 1-100 the same chain gave exactly 10." A 100-seed
  test would stand at a margin of 0. True.
- **Stock runs pay no practice, the character builder buys silently.** `balance/character.mjs:66-80` (`neededBranches`) buys the
  branch that opens an action the rules use only where the practice allows; nothing reports a branch left unbought. So form 4 (a
  check of the instrument) is a new failure condition of the rung check, beyond D-438/D-448's two columns. True.
- **The pocket bandage on Las — matecznik.** `tests/sim/gear-state.test.mjs:173-188` sends to `forestLair` (entry cap 0) and keeps
  the gear whole (D-187); `tests/sim/pressure.test.mjs` holds „Ucisk” taking its bandage from a pocket on Las (`mapId = "forest"`,
  `:43`, `:260-300`). The row `forestLair` (`maps.ts:639-663`) has no `suppresses`. The healing half is held as the correction says.

**A cheaper form the correction missed?** I looked for one and found none that really fails when the practice drops:
- a data test of the threshold 10 and price 1 already exists (the purchase and price tests named in `executor-9-report.md:61-64`),
  and it fails only for one of the causes, not for a change of the programs or the maps before the lair;
- the practice of the lair's character can only be computed from the best program on each of the 20 maps before it, which needs
  every program on every map; no part of the instrument gives it cheaper;
- a warning of `progression` without a verdict fails nothing, and a verdict needs a decision (form 4).

So "no form costs less than a design of its own" holds. For the orchestrator to carry, not a finding: the remark's fallback asks
for the reason in the request's description and for the point in the *To do* of the task "Speed up the full balance measurement";
the correction's report gives the text of that point (`correction-1-report.md:51-52`).

### 3 (b) The timing sentence of the skill (M-1): made

`.claude/skills/loop2-balance/SKILL.md:454-457`, equal in `.agents/skills/loop2-balance/SKILL.md` (`cmp` exit 0). Checked against
`.runs/executor-11-2/`:
- `ladder1.txt`: 31 entries, `forestEdge` … `forestPack2` (28) then `v3a,v3b,v3c`; the 28 are the rows of `maps.ts` in order up to
  `forestPack2`, that is every map of the data before `forestPack3` (Las — wataha III), then and now;
- `q1.out`: the four maps measured are `forestPack2`, `v3a`, `v3b`, `v3c`; it ends with `seconds 1165` = 19 min 25 s; file times
  `q1.start` 00:46:07.67, `q1.end` 01:05:32.82 agree;
- the clause "a run naming a run" is gone; the sentence parses.

The sentence states what the run measured. (The correction's report says `q1.log` ends with `seconds 1165`; `q1.log` is empty and
the line is in `q1.out`. A slip of the report only.)

### 3 (c) The comment of `forestClearcut2` (M-2): made

`src/browser/sim/data/maps.ts:439-443`. Checked against `executor-4-report.md`:
- 168 is Zbocze — grań's margin on the committed data with the one rung (`:87`, `:92`), 219 the baseline before the line;
- 1 run of 500 with two rungs (`:42`, `:57-58`), the first rung of that run with the committed numbers (streak 840 / 7 attacks, wolf
  0.014 / 38; the row at `maps.ts:444-447` agrees);
- the practice of Otulina 37 with two rungs against the threshold 35 (`:44-45`; `skills.ts:123`, `thresholds: [5, 15, 35]`), so
  "lifted … over the third threshold" is what was measured;
- "on the data of that moment" and the past tense keep the claim to the Slice 4 measurement, as M-2 asked.

### 3 (d) The style guide on „Postęp”: made

`guidelines/styleguide-browser-view.md:1047-1052` now says the rows of all opened maps, solved and unsolved together, in the order
of the game's data, with no separate place for the solved, then the empty places. The code agrees:
- `src/browser/view/catalog-lines.ts:430-461`: `open = sendMaps(solvedMaps)`, `shown = open.filter(matches)`, grouped by region,
  and `postepRegion` (`:312-326`) maps the rows in that order with no sort; `sendMaps` (`map-lines.ts:16-22`) filters
  `Object.keys(MAPS)`, the data's order; `PostepGroup` (`map-catalog.tsx:184-205`) draws the rows, then the empty places.
- My probe (built `catalogLines`, view `postep`, solved `forestEdge, forest, forestDeep, forestDeep2, forestDeep3`): Las reads
  `forestEdge* forest* forestDeep* forestPack forestDeep2* forestDeep3* forestDeep4 | empty 8` — the unsolved Las — wataha
  stands before the solved Las — głębiej II.

**No decision requires open maps first.** Read whole: D-466 (`decisions.md:6364-6377`) puts the catalog's maps "in the order of
the game maps' data" "after the place each view gives the solved maps among them (D-325, D-331, and for „Co daje” the rule …)", and
its *Verification* tests „Postęp” showing the rungs between Las — wataha and Las — wyręb; D-325 (`:11069-11098`) gives „Postęp”
only the empty places; D-149 (`:6135-6147`) likewise; D-331 (`:11236-11259`) gives the solved maps a place only through the fold,
which is „Dokąd”'s. A search of `foundations/decisions.md` for `Postęp` finds only these four (lines 6137, 6144, 6371, 6376-6377,
11073, 11085). D-466's *Rationale* and *Rejected* themselves describe the lair parted from the pack "in „Postęp”" by the rungs,
which is the data's order. The claim is true. Adding D-466 to the rule's **Decision** line (`:1000`) is part of (d): the sentence
now rests on it, and the foundation check passes.

### Anything outside the four items?

No. The diff touches only the two skill copies (b), one comment in `maps.ts` (c) and the style guide's passage and Decision line (d).

## Declined to judge

- `guidelines/styleguide-browser-view.md:1033` („Dokąd”: "najpierw otwarte, nierozwiązane mapy …"), silent on the order inside the
  groups: outside the diff and outside remark (d); the correction lists it as left uncorrected.
- The skill's "took 13 min 31 s when the data held fewer maps", which reads as if a run today were longer: outside M-1 and the diff's
  change; the correction lists it.
- Whether the run `q1` (the tuning helper with `--ladder`) belongs in a paragraph about `progression --maps`: accepted by the review
  of fix 1 (N-2), not reopened.

## Checks

| Check | Result |
|---|---|
| `git rev-parse HEAD`; `git -C .the-way rev-parse HEAD` against `git ls-files --stage -- .the-way` | `30dcc471…`; both `06d828db` |
| `cmp` of the two copies of the skill | exit 0, equal |
| `npx prettier --check src/browser/sim/data/maps.ts` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, "0 errors" (log `.runs/review-correction-1/foundation.log`) |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, "0 error, 0 warn, 120 info" (log `instructions.log`) |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` | exit 0 (log `skill.log`) |
| `npm test -- tests/sim/data.test.mjs` | exit 0 (log `data.log`) |
| `npm test -- tests/view/catalog-lines.test.mjs` | exit 0, 17 pass (log `catalog.log`) |
| probe: `node .runs/review-correction-1/postep.mjs` (built `catalogLines`, view `postep`, mixed solved maps) | exit 0, rows in the data's order, solved and unsolved mixed |
| manual: `.runs/executor-11-2/ladder1.txt`, `q1.out`, file times of `q1.*` | agree with (b) |
| manual: `executor-4-report.md` lines 1-100 against the comment | agree with (c) |
| manual: D-466, D-325, D-149, D-331 whole; `grep Postęp` over `foundations/decisions.md` | no decision requires open maps first |
| manual: `git diff --stat bcd86cd5 HEAD` over `tests/sim/reference-programs.mjs balance/ src/browser/sim`, and the added rows of `maps.ts` | the 13 min 31 s still applies |

- Not run: the full gate (`npm test` with no file) — the cycle's own run, and the handoff forbids it. The three focused test runs
  took 5 s together (02:56:58 to 02:57:03); no check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `guidelines/testing.md:84-97` ("Where the expected value comes from"), D-449 whole (`decisions.md:6317-6330`), D-379 statement and
  *Rationale* (`:7981-8041`): named by the handoff's question (a), read to check the correction's reason.
- `executor-9-report.md:44-64`, `executor-8-report.md:5-12` and `:44-48`: the 13 min 31 s, the 100-seed reading and the chain 5+3+3.
- `balance/character.mjs:1-80`, `tests/sim/reference-programs.mjs:1580-1590`: whether the instrument already flags a branch it could
  not buy (it does not), for a missed cheaper form.
- `tests/sim/gear-state.test.mjs:165-200`, `grep` of `tests/sim/pressure.test.mjs`, `maps.ts:639-663`, `git grep suppresses`: the
  pocket-bandage half of (a).
- `src/browser/view/map-lines.ts:1-22`, `src/browser/view/catalog-lines.ts:300-470`, `src/browser/view/map-catalog.tsx:175-210`,
  `src/browser/sim/game.ts:144-152`: the code of „Postęp” for (d).
- `src/browser/sim/data/skills.ts:120-124`: the threshold 35 of Otulina for (c).
- `a file of the author's private notes`: the user's rule before writing the probe script.

## Working copies

- `.runs/review-correction-1/` holds the logs `foundation.log`,
  `instructions.log`, `skill.log`, `data.log`, `catalog.log`, left as the evidence of the checks. The probe script `postep.mjs` was
  removed. No worktree or clone was made; the reviewed worktree is clean (`git status --short` empty; the test runs touch only
  ignored build output).

## Unread material

- `.the-way/task-cycle/review/SKILL.md`, `fix.md`, the handoff, the remarks and the correction's report: read whole.
- `review-return-report.md`: M-1, M-2 and the sections after them (lines 22-150); not lines 1-21.
- Frozen task `task.md`: not read; the remarks bound this review and the diff changes prose and a comment only.
- `executor-4-report.md`: lines 1-100, not the rest. `executor-9-report.md`: lines 44-64. `executor-8-report.md`: lines 5-12 and
  44-48. `executor-11-report.md`: not read; the evidence files of `.runs/executor-11-2/` were read in its place.
- D-379: its statement and the *Rationale* passage on „Ucisk”; its *Verification* only the lines 8030-8039. D-449, D-466, D-325,
  D-149, D-331: whole.
- `guidelines/testing.md`: only the section "Where the expected value comes from"; `guidelines/styleguide-browser-view.md`: lines
  997-1060, not whole (the diff touches only that rule); `guidelines/coding.md` and `coding-content-data.md`: not read (the code
  change is one comment).
- `tests/sim/pressure.test.mjs`: by grep and the lines named, not whole.

## Searches not found or unclear

- `q1.log`, which the correction's report says ends with `seconds 1165`: the file is empty (0 bytes); the line is in `q1.out`.
- The CI runner's thread count: not stated in the repository; the correction's "far fewer than 19" is not verified here, and the
  conclusion does not rest on it (the 13 min 31 s on 19 threads already exceeds the 8 min 7 s gate).
