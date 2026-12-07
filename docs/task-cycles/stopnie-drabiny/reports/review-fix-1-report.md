PASS 2692586f53b61eed3d011ab07798fa10495485b8

# Review of fix 1 — `stopnie-drabiny`

Range `36fb460f..2692586f` (`git rev-parse HEAD` = `2692586f53b61eed3d011ab07798fa10495485b8`; commits `0f6d9dcd` for I-1 and
`2692586f` for M-1 to M-4). The findings file `fix-1-findings.md` bounds this review. All five findings are fixed. The fix
diff holds no new Critical or Important finding. It holds two new Minor findings, which block nothing.

## Each finding of the findings file

- **I-1 — fixed.** `foundations/decisions.md:6366` no longer says each map is "followed at once by its line of rungs". The
  second sentence now says that the line of rungs growing from a map stands after the maps that map opened before the line
  began, and after their lines. I traced it row by row against the data (`src/browser/sim/data/maps.ts`, the order test
  `tests/sim/data.test.mjs:137-177`):
  - the line of Las — głębiej stands after Las — wataha;
  - the line of Las — wataha stands after Las — jar, the line of Martwa strefa and the line of Las — jar;
  - the line of Pustkowie stands after Pustkowie — legowisko and its line;
  - the line of Zbocze stands after Zbocze — grań and its line;
  - the line of Las — jar stands after Martwa strefa and its line;
  - the lines of Las — wyręb, Pustkowie — legowisko, Zbocze — grań and Martwa strefa stand right after their maps, since
    those maps open nothing else.

  Each of these agrees with the first sentence, and with D-466's *Rejected*, which turns down a rung put right after its
  opener. The first complies example (`:6372`) now puts a new map that Las — głębiej opens after Zbocze III and before Las —
  matecznik, which is the first sentence's placement. The sentences that tests quote are unchanged, and the foundation check
  reports 0 errors.
- **M-1 — fixed.** `guidelines/styleguide-browser-view.md:427-430` now says the covered „✕” "nie ma wyglądu wyłączenia — jest
  poza zasięgiem, nie wyłączony" (it has no disabled look; it is out of reach, not disabled). This agrees with
  `src/browser/kitchen-sink/hint-samples.tsx:71` and with the code, which makes the covered „✕” `inert`, not `:disabled`.
- **M-2 — fixed.** The comment at `src/browser/sim/data/maps.ts:496-501` now says that the margin of Zbocze — grań fell to 1
  run of 500, still read `yes`, and was taken as the check overturned. That is what `executor-6-report.md` measured.
  - The fixer's claim on Las — wyręb holds: no comment on `forestClearcut` or `forestClearcut2` says why its line stops at
    one rung. My finding named Las — wyręb only for the wording of the request.
  - That wording is the orchestrator's: the request should say "the margin fell to 1 run of 500, and the cycle took that as
    overturned" for both lines.
- **M-3 — fixed.** `tests/view/map-catalog.test.mjs:676-678` renames the list to `solvedMaps`, with a comment that is true: 15
  maps of the 29 solved, and the counters 10 of 15, 2 of 6 and 3 of 8. No assertion changed, and the test passes.
- **M-4 — fixed.** `.claude/skills/loop2-balance/SKILL.md:449-455` (and the `.agents` copy, equal by hash) now adds:
  - the run with nothing beside it, 22 min 27 s over 27 maps, which matches `executor-10-report.md:78`;
  - the narrowed runs: 13 min 31 s for `--maps forestLair` (Slice 9) and 19 min 25 s for a late narrowed run (Slice 11).

  See the second new Minor finding on the wording of the second narrowed run.

## New findings in the fix diff

### Minor

**N-1. The second complies example of D-466 is a rung that D-485 names as a violation.** It is in the fix diff, but the fault
is older: it dates from the foundation step `aa7584bf`, and my review of the whole change missed it.

- `foundations/decisions.md:6372`, as rewritten by `0f6d9dcd`: "a rung that Las — głębiej IV opens standing after Las — wyręb,
  … and after Las — wyręb II, … and before Pustkowie".
- A rung that Las — głębiej IV opens is Las — głębiej V (D-465).
- D-485's *Verification* gives as a violation "a rung Las — głębiej V added behind the three rungs of Las — głębiej while this
  decision stands as it is".

The placement the fixer gives is right by D-466's first sentence; the example's subject is the problem. The fix rewrote this
example and kept it. A reader sees one entry show as complying the rung another entry forbids. D-485 is explicit, so nobody
would add the rung by mistake; the effect is confusion, not a wrong change. A subject that no other entry forbids would remove
it, for example "a new map that Las — głębiej IV opens".

**N-2. One of the narrowed runs in the skill's timing is described loosely.** At
`.claude/skills/loop2-balance/SKILL.md:453-454` (and the copy), "a run naming four of the last maps of the 29, 19 min 25 s"
describes Slice 11's run `q1`. By `executor-11-report.md`, that run measured Las — wataha II and three variants of the third
rung, laid by an overlay as made-up maps, not four maps of the 29. The loose wording comes from my own M-4 ("19 min 25 s for
four late maps"), which the fixer followed. The time is still a fair figure for a narrowed run late in the data. Polish only.

## Gaps the handoff named

- **The guidelines the fixer did not read.** The fix changes:
  - prose of one decision;
  - one passage of the styleguide, which the fixer read (lines 395-454);
  - one comment of the data;
  - the name of one test constant, plus a comment;
  - the timing paragraph of the skill.

  No rule of `guidelines/coding.md` bears on a comment or a test constant's name; I read that file whole for the review of the
  whole change. `guidelines/testing.md` and `src/browser/AGENTS.md` hold nothing the rename could break, and the test passes
  with every assertion kept. So the gap does not bear on the fix. I did not read `testing.md` either (see Unread material).
- **The changes beyond the findings.**
  - The second complies example: its placement is right by the first sentence and the data, but it keeps a forbidden subject
    (N-1).
  - The third sentence of D-466 (the catalog and the end-of-run window show the data's order) is unchanged, as the fixer says.
- **M-2 on Las — wyręb.** The fixer's claim is confirmed: `src/browser/sim/data/maps.ts:439` has no comment.

## Declined to judge

none

## Checks

| Check | Result |
|---|---|
| `git rev-parse HEAD` | `2692586f…`, equal to the handoff; `git status` clean |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 error, 0 warn |
| `npm test -- tests/view/map-catalog.test.mjs` | exit 0 |
| `npm test -- tests/sim/data.test.mjs` | exit 0 |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` | exit 0 |
| hash comparison of the two copies of the skill | equal |
| manual: trace of D-466's new second sentence against every line of rungs in the data | as above, agrees |
| manual: the timing figures against `executor-9-report.md`, `executor-10-report.md:78` and `executor-11-report.md` | agree, except N-2 |

- Not run: the full gate (the cycle's own run). No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `executor-10-report.md:78`, for the 22 min 27 s.
- D-485 and D-465, from my earlier reading, for N-1.

## Working copies

- `.runs/review-whole/` keeps the remainder of the earlier review: `index.md`, `programs.txt` and `pustkowie-otul.md`, under
  `.runs/review-whole/`.
- This review made no new working copy.

## Unread material

- The findings file `fix-1-findings.md` and the fix report `fix-1-report.md`: read whole.
- `guidelines/testing.md`, the rest of `guidelines/styleguide-browser-view.md` and `src/browser/AGENTS.md`: not read, for the
  reasons above.

## Searches not found or unclear

none
