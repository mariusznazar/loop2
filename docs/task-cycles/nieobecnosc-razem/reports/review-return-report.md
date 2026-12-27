PASS 996b4899d1952ba00e4bdb10c1e019a5ad350be0

Review of the return step, range 2ce4316c..996b4899 (commits 456a258d, 996b4899; `foundations/decisions.md` only).

## Findings

**Critical:** none. **Important:** none.

**Minor**

- M1 — D-386, *Verification* (`foundations/decisions.md`, "No invariant and no test checks that the load compares no moment with a clock, nor the game states no test plays"). The sentence "The one exception is a game state with a death not yet settled…" has no line `decision:` that quotes it. The template of decisions reads such a part as unchecked, yet the rewritten field does not name it. Why it matters: a reader who looks for its test by the line does not find it. It does not block: the range alters no binding sentence, the base did not name the part either, the pair of examples that names the refusal stays, and the behaviour is tested (`tests/sim/loop.test.mjs`, "a death is settled once…", which asserts the refusal `shape`, under a line of D-221 and a D-386 line quoting the sentence before). A line at that test quoting the exception would settle it.

**Out of scope**

- O1 (Minor) — D-56, *Rationale*, says a number keeps pointing at the same character "when time away is computed character by character". After this task the time away is computed for all characters together, so the clause describes the former way. It goes beyond the task: *Decisions in play* does not name D-56, it is no binding sentence, and its argument for a stable number still holds. The author's report names it as left. D-54's "go through the characters one by one, such as adding up the time away" still reads true, since within a game minute the characters go in the order of the list.

## What was verified

- **No binding sentence changed in the range:** the diff touches only the field *Verification* of D-140, D-239, D-241, D-386 and D-247. No invariant is taken from a decision; the pairs of examples of D-140, D-386 and D-247 stay word for word.
- **Which entries had to lose the clause `tests:`:** the changed tests were compared with their lines `decision:`. `assertRelation` in `tests/sim/catch-up.test.mjs` now compares events too, and it runs in the tests that carry lines of D-239, D-241 and D-140; the test of the last use, with a line of D-386, loads back another state. In the tests with lines of D-189, D-207 and D-248 only a line of D-240 changed, so keeping their clauses agrees with the template.
- **D-239 `none`:** each of its three sentences has lines and tests: the pace in the data, in the open game, in the catch-up and not reaching the loop (`catch-up`, `clock`, `time`, `data`); the next map run at once (`loop`, `catch-up`); a start with a program that does not survive, through the control start of "a start the map, the character or the program does not allow…".
- **D-241, its invariant alone:** the shape, the content kept after an edit or a deletion, the practice, the loop record and the map run always going on each have a line and a test (`loop`, `loop-record`, `saved-game`, `catch-up`).
- **D-140, the new unchecked part is right:** every test of a slowing in `tests/sim/combat-effects.test.mjs` uses at most four turns, so the fifth and further odd turns are checked nowhere. The other sentences have lines and tests, opened for the turns, the burning, the stunning, „Załóż” and „Kopnij w łapę”.
- **D-386:** apart from M1, each binding sentence has at least one line.
- **D-247:** the return to the human over the limit is now named as unchecked, beside the time itself; true, no test holds either.
- **D-240, D-242, D-246, D-190, `catch-up-state`:** compared with `passTogether`, `passLoops` and `catchUp` in `src/browser/sim/loop.ts` and with the task's rows 1 and 2; they agree. D-240 and `catch-up-state` leave out the camp as the task asks; `catch-up-state` also carries the condition on the manual map run, which the author marks as the cycle's.

## Declined to judge

- The author's note that the project's definition lacks the condition of `catch-up-state`: that file is outside the repository and was not opened.

## Checks

| Check | Result |
|---|---|
| `git rev-parse HEAD` | 996b4899, the head given; tree clean |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn |
| Search for the old order ("one at a time", "one by one", "character by character", "lock-step", "each to the end", "in turn to the end", "earlier on the list") over `foundations`, `src`, `tests`, `guidelines`, `.claude`, `balance`; the hits on the time away opened | only D-54 and D-56, above |

Not run: tests of the code; no code or test changed in the range. The tests were read, not executed.

**Reaches beyond the dispatch:** the decisions' template, `.the-way/elements/decisions/template.md`, sections "Verification" and the entry form, for the rule on the clause `tests:`; the diff 7f5d6658..996b4899 of `src`, `tests` and `foundations`, to see which tests changed; the tests behind the lines `decision:` of D-140, D-239, D-241 and D-386, in passages; D-54, D-56, in their *Rationale*, for the search.

**Working copies:** none made in `.runs/review-return/`; one output file, `.runs/fc.txt` in the worktree, was made and removed.

**Unread material:** `none`

**Searches not found or unclear:** `none`
