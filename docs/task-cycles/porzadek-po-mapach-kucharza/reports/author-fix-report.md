# Author report, fix of the review of the whole change: porzadek-po-mapach-kucharza

**Status:** done

Fix range: 3d52b1402..2e7396ff3.

- 84471231e docs(foundation): except a map that suppresses the dressing from bringing out carcasses
- 2e7396ff3 docs(balance): say that carcasses come only from a map that lets the cook dress them

| File | + | - |
|---|---|---|
| foundations/decisions.md | 2 | 2 |
| tests/balance/meat-stock.test.mjs | 2 | 1 |
| tests/balance/craftwork.test.mjs | 1 | 1 |
| balance/stock.mjs | 7 | 6 |
| .claude/skills/loop2-balance/SKILL.md | 12 | 11 |
| .agents/skills/loop2-balance/SKILL.md | 12 | 11 |

## Findings

**Minor 1 (D-1352 silent on a map that suppresses the dressing): fixed.** The binding sentence on the stock run of the cook now reads "... and whose map has a creature that leaves such a carcass and does not suppress the dressing (D-120), brings that carcass out ...". The rest of the rule is unchanged. *Relations* gains "derives from D-120". The two test lines that quote the sentence follow it, and the test of the suppressed map now carries the line too.

## Foundation entry

- **D-1352** (`the cycle's`: the exception is no row of the task's settlements, and the task document expects the entry to stand as it was). EN: a map that suppresses the dressing gets no carcass brought out for the cook's stock. PL: na mapie, która wyłącza oprawianie, kucharz nie wynosi tuszy do zapasu. No pair of examples (a test holds the exception), *Rejected* stays `unknown`. The request should put this entry before the human.

## Checks

- `heavy.py -- node --test --test-concurrency=2 tests/balance/meat-stock.test.mjs tests/balance/craftwork.test.mjs`: exit 0, 53 tests, 0 failed (after `npm run build`).
- `npx prettier --check` and `npx eslint` on the changed `.mjs` files: exit 0.
- `foundation_check.py`: 0 errors. `check_instructions.py`: 0 errors, 0 warnings.
- No test was written, so there is no failing run: the fix changes texts and citation lines, no code.
- Not run: the whole test set (forbidden by the handoff, CI on the request). No check ran longer than 15 minutes.

## Own-work check

The finding asks that a reader of D-1352 alone does not take the behaviour for a fault: the sentence names the exception, and `foundation_check.py` accepts the three quotations of it.

**Reaches beyond the dispatch:** none outside the places below.

**Working copies:** `.runs/author/` (two edit scripts), removed.

**Other places that state what changed:** searched tracked files for "leaves such a carcass", "leave its carcass" and `D-1352`. Changed: the "Meat" bullet of the skill `loop2-balance` in both copies (rewrapped), and the head comment of `balance/stock.mjs` (rewrapped). Already saying it: the comment of `winsCarcass`. Named only: the other comments that cite D-1352, which speak of the carcasses the runs "can win" or of how the meat is counted.

**Defects left uncorrected:** none

**Unread material:** none

**Searches not found or unclear:** none
