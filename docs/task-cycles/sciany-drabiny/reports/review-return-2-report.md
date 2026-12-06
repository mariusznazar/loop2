PASS 7b200b14dea3b4646bdfa8c2b9112fa7c1a43e4c

# Review of the return step of correction 1 — task cycle `sciany-drabiny`

- **Range:** `a8e0f6223af6393bc61ac093a51373496b00d234..7b200b14dea3b4646bdfa8c2b9112fa7c1a43e4c`, one commit. `git rev-parse HEAD` is `7b200b14…`.
- **Files changed:**
  - `foundations/decisions.md`: D-468, D-477, D-448's pair of examples;
  - both copies of `loop2-balance`;
  - two comments in `balance/progression.mjs`;
  - the `decision:` lines of `tests/balance/progression.test.mjs`.
- **Read:** the return report (`reports/return-report-2.md`), whole in its sections on the foundation and on the decisions, the rest by search. I computed the word diff myself.

## Findings

none — no Critical, Important or Minor finding.

## What I judged

**Each rewording against the code.**

- **D-468 and D-477, the candidates.** The old text said „the maps before … that a reference program solves”; the new text says „that can be solved (D-438)”. The code builds the candidates from `solvedOf`, which keeps the maps with `map.solvable`. That flag comes from the best program among those that count on the map (D-438's sentence, `measureFrom`). So a map that only a program written for a later map solves is no candidate, as the new text says. The old text read wider than the code; the review rounds before had not caught that.
  - D-477's *Verification* already said the narrower thing („a map that no program written for it or for a map before it solves left out of the candidates…”); the binding sentence now agrees with it.
  - The two comments of `progression.mjs` (`solvedOf`, `candidatesOf`) say the same.
- **D-477's „at a density above 0” for the item no map lays.** This matches `lays` (`density > 0`) and the second paragraph's sentence. It answers the Minor I left in the last round.
- **D-448's pair of examples.**
  - Complies: Pustkowie let through after a change of its numbers that still measures it not harder.
  - Violates: let through after a change has made it harder and ended the exception; taken as harder with no measurement.

  Both now read one way, the way of the binding sentence: „ends with the change of the numbers … that makes it measure harder than Las”. This answers the other Minor of the last round.

**Quotations.**

- `foundation_check.py` exits 0, so every `decision:` quotation is a run of words of its entry.
- **The D-477 quotation of the test „a map is measured with the practice and the stock of every map before it…”** (`tests/balance/progression.test.mjs:690`) now ends at „…of the game maps' data”. That test checks the order of the maps and the maps that do not open the measured map, not solvability, so the shorter quotation is the part it checks.
- **The full new candidate sentence** is quoted by the test „a map no program written for it or before it solves is no candidate…” (line 1169). That test checks exactly the „can be solved” part, a map solved only by a program written for a later map.
- **The D-468 quotation** at line 772 is the full reworded sentence. Its test, „the comparison of a wall takes the candidates of its check…”, checks the candidates; its name was reworded with it.

**The skill copies.** `cmp .claude/skills/loop2-balance/SKILL.md .agents/skills/loop2-balance/SKILL.md` exits 0. The new skill text matches the code:
- the club reaches a take list by Zbocze's fed attempt;
- a map that no counting program solves is no candidate.

**Decisions made false.** None that I found.
- The four reworded passages agree with the code.
- D-438 is untouched.
- Search for the old wording across `foundations/`, `guidelines/`, `balance/`, `tests/`, both skills and `src/`: „that a (reference) program solves”, „no program solves”, „a reference program solves”. Three hits are left, and none states the candidate rule:
  - D-466 *Rejected*, about the lair before its numbers were set;
  - the test name „a map no program solves is not solvable”;
  - a „Catches” comment of the D-468 test.
- „Solved maps” in the comments of `progression.mjs` and the skill means the candidates as now defined.

**The return step's own search.** The return report compares the foundation with every name the correction's code adds or reads: `countsOn`, `countingOn`, `uncountedMap`, `checkCounting` (both files), `REFERENCE_PROGRAM_MAPS`, `ownItemsOf`, `lays`, `stockFor`, `fedAttempt`, `candidatesOf`, `solvedOf`, `comparisonOf`, `withOpenerOf`, `measureFrom`. `madeHere` is a local function inside `ownItemsOf` and is covered by it. My own search for the old candidate wording, above, found nothing it missed.

## Checks

| Command | Exit |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` (reviewed worktree, output to /dev/null, exit read directly) | 0 |
| `python -B .the-way/instruction-files/check_instructions.py` (same way) | 0 |
| `cmp .claude/skills/loop2-balance/SKILL.md .agents/skills/loop2-balance/SKILL.md` | 0 |
| `npx prettier --check balance/progression.mjs tests/balance/progression.test.mjs` | 0 |
| `git diff --word-diff=plain a8e0f622..7b200b14` and `grep` searches above | — (manual reading) |

Not run:
- **Measurement, full gate:** the handoff forbids both.
- **The test files:** only comments and `decision:` lines changed in them, plus one test name, and no code of a test.
- **`test_loop2_balance_skill.py`:** `cmp` shows the copies equal, and the run would write its environment under the reviewed worktree's `.runs/`.

## Declined to judge

none

## Working copies

- No worktree was made; the directory `.runs/review-return-2/` was not needed.
- **Two scratch files I wrote by mistake** in the reviewed worktree's ignored `.runs/`: `.runs/rr2.txt` and `.runs/rr2b.txt`. They held the extracted word diff and three sentences of D-448. Both were removed by their full paths.
- `git status --short` of the reviewed worktree is empty.

## Unread material

- `reports/return-report-2.md`: lines 1-53 read; the rest (pairs of examples, other entries, checks, other places, unread, working copies) only by search for the names of the code and the section headings.
- `reports/return-handoff-2.md`: not read; the coordinator's message gave the scope.

## Searches not found or unclear

none
