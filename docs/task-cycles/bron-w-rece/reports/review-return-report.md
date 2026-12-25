PASS 65655e917b9c3e7767805b2a7bcb5d6e0e738cbe

# Review of the return step — bron-w-rece

Range `44483edd..65655e91`: `foundations/decisions.md` (*Verification* of D-311, D-540, D-711, D-832, D-930) and five added lines `decision:` in four test files. No product code, no binding sentence and no invariant changes in the range. The head was confirmed with `git rev-parse HEAD`.

## Findings

Critical: none. Important: none.

### Minor

1. **The new D-832 line in `tests/view/scene-fight-frame.test.mjs:324` stands at a test that does not hold its sentence.**
   - The line quotes "Under reduced motion the one still picture shows the weapon in the hand drawn back." For reduced motion the test asserts only that no piece flies (`stillAt(plan, from).pieces` is empty). It never looks at the hand.
   - Evidence: in a built copy of the head I set `still` of `THROWS` to image 2, where the hand is empty. This test stayed green. So did the thrown-weapon test in `tests/view/weapon-hand.test.mjs`, the other one given this line, because it skips an image with no thing in the hand.
   - The only test that failed was "„Rzuć” shows the thing of its hand before the fling and in no image after it" in `tests/view/branch-fight-movements.test.mjs`, which carries a line for D-774 and none for D-832.
   - Why it matters: the lines are how a reader finds the test of a sentence. Whoever changes the `branch-fight-movements` test does not learn that it alone holds "the still picture shows the weapon in the hand".
   - Why it does not block: the behaviour is protected. With `still` set to image 1 (the weapon ahead, not drawn back) the `weapon-hand` test fails, so its line is right for "drawn back". The range does not alter the sentence.
   - Fix: move the line from `scene-fight-frame` to the `branch-fight-movements` test.
2. **D-311's pair of examples still covers a part a test holds.**
   - The violating example names „Zakończ” "drawn as the main button". `tests/view/run-header.test.mjs` (the test whose D-311 line stands at 251) asserts the class `button destructive dense` for it, and the main button apart from it.
   - The template lets a pair stand only for the part no test holds, and the range rewrote this *Verification*. The wording is older than the change and misleads nobody about the code.

Blocking: 0. Minor: 2. Out of scope: 0.

## What was checked of the entries

- **Removal of the descriptions `tests:`** — required by "Verification" of `.the-way/elements/decisions/template.md` for all five, since the change touches each. The task's own rewordings of that clause for D-832 and D-711 fall with it. The report says so, and no meaning of a binding sentence is lost.
- **D-311** — the claim that no test holds "stands again as it was once that window closes" is right. The two tests that quote the sentence (`rule-editing-place.test.mjs:462`, `rule-editing.test.mjs:759`) check only the closing at the question. `run-screen.test.mjs` keeps the panel's element and the tab picked through the window, with no editing open. The part is now named as unchecked.
- **D-540** — the parts named unchecked are the same as before. The weapon in the hand is held by `weapon-hand`, `scene-figure`, `scene-fight-clothes` and `ready-hands`; "until it is … worn out" by the shield test that got its line.
- **D-711** — the unchecked part, which the entry had only implied by its pair, is now named. The other parts have tests with lines.
- **D-832** — the unchecked part and the pair agree with the tests. `fight-movements` tells the face by the colours of skin, eyes and the craftsman's beard, so a hand or a bandage over the mage's beard passes. `weapon-hand` finds the face by its place, so a weapon over that beard fails.
- **D-930** — `none` is right: its three sentences have tests with lines. The width of the badges is no part of its sentences and stays unchecked in D-311, with its pair.
- **D-720 line in `weapon-hand`** — the test fails where a movement with the hand free lists a thing for that hand in `holds`. The line fits.
- **D-467 line and the new D-930 line on the hatchet** — the asserted text gives the uses left. The line fits.
- **Entries left with a description** — a script over the whole branch's test diff listed the touched tests whose decisions still have `tests:`: D-186, D-455, D-467, D-640. In each the hunk leaves both that decision's own line and what the test checks of it as they were. The return step's reason for leaving them holds.
- **Invariant tests** — none changed in the range.
- **Reserved choice, trust boundary, irreversible operation, user interface** — not touched by the range.

## Declined to judge

- Whether the weapon looks right in each movement: product code of the earlier commits, reviewed there, unchanged by this range.

## Checks

Run in a built copy of the head (`npm ci`, `node scripts/build.mjs`, both exit 0), at most 2 processes, with 20 GB of memory free:

- `node --test --test-concurrency=2` on 16 files (`ready-hands`, and in `tests/view`: `weapon-hand`, `item-badges`, `scene-fight-clothes`, `scene-fight-frame`, `scene-fight-plan`, `scene-turn-looks`, `branch-fight-movements`, `fight-movements`, `fight-coverage`, `scene-movement`, `scene-figure`, `scene-described-movement`, `action-coverage`, `drawings-list`, `held-things`): 246 of 246 pass. The four changed files are among them.
- Two mutations of `still: 0` of `THROWS` in `dist/browser/sim/data/movements-branches.js`, the same 16 files: to 1, one failure (the `weapon-hand` thrown-weapon test); to 2, one failure (the `branch-fight-movements` test above).
- `npx prettier --check` on the four changed test files: exit 0.

Run in the task's worktree:

- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings.

Not run: the full gate, left to CI by the handoff; `tests/quality/test_function_and_file_size.py`, which I did not repeat, so the author's "ok" for it is unverified by me.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/template.md`, section "Verification": the rule the range applies.
- D-720 and D-445, whole: the range adds a line for D-720, and the return report names both.
- D-832 at `f8dab978`, up to *Rejected*: to compare its earlier description of tests.
- `guidelines/testing.md`, by search: rules on comments in tests.
- `src/browser/sim/data/movements-branches.ts`, the movement `THROWS`: for finding 1.
- The tests tied to the five decisions, as passages: to verify the return report's list of parts.

## Working copies

`.runs/review-return/copy`, a worktree of the head, removed with `git worktree remove --force` and `git worktree prune`. The directory `.runs/review-return` with its logs and one script was removed too.

## Unread material

- `guidelines/testing.md`: not named by the handoff but asked for by `AGENTS.md`. It has 625 lines and 195 KB; I read its opening and searched it for its rules on comments and decisions, and did not read it whole. The range changes only comment lines in tests.
- Of the tests of D-311, I opened those on the editing, the header and the end-of-run window, and checked the others by their lines `decision:` alone.

## Searches not found or unclear

- A test in which the editing of a rule stands open, the end-of-run window opens and closes, and the editing is seen again: not found, as the return report says.
