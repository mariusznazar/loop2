# Executor report — slice 6 (`make-change`, a slice), task `mapy`

**Status:** done with concerns (one judgement on a quotation, see "Choices"; one discrepancy with the orchestrator's base list, see "Searches not found or unclear").

**Worktree:** `the worktree of the task`, branch `task/mapy`, base `acf2e4dd`.

## Commits and files

- `4e9388d5` test: quote the written wording of D-243, D-329, D-440 and D-441 in the tests of the judgings, the earning loop and the card.
- Files changed (comment lines only; 21 lines added, 21 removed, all in `//` comments):
  - `tests/sim/judging-record.test.mjs` (8 lines: 4 changed, 4 changed by the D-441 replacement, 1 D-440 line)
  - `tests/sim/loop.test.mjs` (8 lines)
  - `tests/view/judging-cache-record.test.mjs` (10 lines, 5 `decision:` lines)
  - `tests/view/judging-lines.test.mjs` (16 lines, the head comment and 7 `decision:` lines, one changed by replace-all)
- `tests/view/program-panel.test.mjs` was read as the handoff's *Read* names it and left unchanged: the foundation check reports no line in it.

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: exit 1 on the whole repository, from lines in other files (the account, catalog, map and other view tests belonging to other slices, and the unclaimed-by-part messages the handoff expects). **None of the four changed files, nor program-panel, has a line in its output.** Output kept at the time in the executor's directory, removed before return.
- `npm test -- tests/view/program-panel.test.mjs`: exit 0, 63 pass, 0 fail.
- `npm test -- tests/sim/judging-record.test.mjs`: exit 0, 16 pass, 0 fail.
- `npm test -- tests/view/judging-cache-record.test.mjs`: exit 0, 70 pass, 0 fail.
- `npm test -- tests/sim/loop.test.mjs`: exit 0, 47 pass, 0 fail.
- `npm test -- tests/view/judging-lines.test.mjs`: exit 0, 12 pass, 0 fail.
- `node node_modules/prettier/bin/prettier.cjs --check` on the five files: exit 0, all files pass (program-panel unchanged but included).
- Not run: the full `npm test` (held back by the cycle, per the handoff). No walk (nothing a user sees changes; `walkthrough.md` and `ui_check.md` not read for that reason).
- No invariant test and no red run: the change is comment text only, with no assertion, value or code touched; no test was written first.

## Choices

1. **`tests/sim/loop.test.mjs` lines 354 and 1197** (the quotation `At a character in an earning loop „Wejdź” and „Puść w pętlę” are inactive, and the player stops the earning loop first`). No passage of the current decisions holds the words "inactive" for a character in an earning loop (grep of `foundations/decisions.md`: the only "inactive" in the card is D-329 for a card with no pick, and D-243's old sentence is gone). I replaced it with the closest passage that holds the requirement of both cases: `A character in an earning loop takes no pick in that card (D-329), and the player stops the earning loop first.` The two cases check that a send and a start are refused for a character already in an earning loop, and that the player stops it first. The "inactive buttons" wording itself is no longer quoted. **Cost if wrong:** a reviewer may say the inactive-button requirement is now quoted by nothing; the cure is to leave these two lines unchanged and report them as "a case no passage holds", which the orchestrator may prefer. I did not do that because the instruction is to replace what the passage holds, and this passage holds the refusal.
2. **`tests/view/judging-lines.test.mjs` line 49** (D-329 result sentence): the test's wording "until the player picks another program on that list, judges again or leaves the card" is replaced by the written sentence, which says "another program or another character" and "leaves the page". Same requirement (the result stands until the pick changes, is judged again, or the player leaves). No assertion changed.
3. **Replace-all** was used where one identical quotation stands on several lines of one file (judging-record D-441 ×3, judging-cache-record D-440 ×5, loop D-243 ×4, judging-lines D-440 ×2, D-243 ×2). Each identical line was given the same passage, since the requirement is the same in each case.
4. **Test comment at the head of `tests/view/judging-lines.test.mjs`** changed from „Kto idzie” to „the card „Wyślij na wyprawę”", as the slice's *Goal* says. The words "the mark beside the list „Program:”" were left, as nothing else of the file changes.
5. **Order of reading:** I edited the tests before reading `guidelines/testing.md` and `guidelines/coding.md`, which the handoff's *Read* names and `AGENTS.md` requires before a change. I read both afterwards (see "Unread material"). Nothing in them changes the edit: no assertion, value or rule of a test was touched, and prettier passes.

## Other places that state what changed

Search: rg with `\s+` between the words, over `git ls-files` minus `.the-way`, for the old wording of the sentences this slice re-points (`which stands beside „Wejdź” at a character`, `in „Kto idzie”`, `stands under the character`, `the card of the map in the catalog`). Found, all **outside my Change** (named, not changed; they belong to other slices or are product code):

- `tests/view/account-screen.test.mjs` lines 2763-2764, 2907-2908, 3077-3078: the same old D-243 sentences, and D-329 at 2904 and 3076 — the foundation check now reports 2763, 2764, 2904, 2907, 2908, 3076, 3077, 3078 and more of this file.
- `tests/view/maps-screen.test.mjs` lines 1088, 1351, 1869, 1971, 2210, 2237, 2325, 2419-2420, 2465, 2535-2536, 2577, 2657-2658, 2741, 2770, 2789, 2813, 2957: the same old sentences of D-243 and D-440.
- `tests/view/catalog-lines.test.mjs`, `tests/view/map-catalog.test.mjs`, `tests/view/map-lines.test.mjs`: D-325, D-327, D-331, D-149, D-133 quotations, not this slice's decisions.
- `src/browser/view/judging-lines.ts:2` and `src/browser/view/judging-result.tsx:2` (product code comments): „Kto idzie”, names the section the card replaces. Not touched; outside the test files of this slice.
- `src/browser/sim/game.ts:534`, `src/browser/sim/programs.ts:499` and `:772`, `src/browser/sim/types.ts:690`, `src/browser/maps-screen.css:640`: comments naming „Kto idzie”. Not touched.
- `foundations/decisions.md:5555` (D-274's *Verification*, „Wejdź” at a character in „Kto idzie”): inside the foundation, not this slice's to change.

## Unread material

- `.runs/task-cycles/mapy/plan.md` lines 8-79 (Foundation entries table, rows 3, 20, 26, 34, 38, 44 and the intro): read. Lines 80+ not read; the slice does not name them.
- `.runs/task-cycles/mapy/task.md`: read lines 78-84 only (the *To do* lines the slice names, 82-84).
- `foundations/decisions.md`: D-329 (11578-11602) read whole; D-243 (10082-10145) read whole; D-441 (14079-14132) read whole; D-440 read from line 14032 (its header at 14028 and lines 14029-14031 not read, not needed: the reported sentences are in 14032-14082). D-180 (9679-9704) and D-274 (5544-5574) **not read**: no line of the five files quoting them is reported, and program-panel was left unchanged; I read only the cases that quote them (program-panel 225-290 and 1342-1358). D-504 (11805-11819) and D-505 (11820-11834) **not read**: no line of my files re-points to them. D-190 not read: the test line 835 quotes it, and it is not reported.
- `guidelines/coding.md`: read whole (416 lines); no rule of it applies to test comments beyond the formatter.
- `guidelines/testing.md`: read lines 1-165 (in the first page), 300-335 and 336-511; **lines 166-299 not read in full** (the read was refused for size; one grep for `komentarz|decision:|Verification|Rationale` gave lines 191, 321 and 17-19, 99-108 only). Nothing in the read parts changes the edit.
- `walkthrough.md`, `ui_check.md`: not read, since the change alters no user-visible behaviour (the walk is "none — nothing a user sees changes"); the method asks the walk only where behaviour is changed.
- `tests/view/program-panel.test.mjs` lines 225-290 and 1342-1358: read.

## Searches not found or unclear

- A passage holding the words "inactive" for a character in an earning loop (`„Wejdź” and „Puść w pętlę” are inactive`): not found in `foundations/decisions.md` (grep for inactive near earning loop / Wejdź / Puść w pętlę, case-insensitive). This is the choice in "Choices" 1.
- **Discrepancy with the handoff's base list:** the orchestrator's list at `acf2e4dd` names only the five files in the slice (and none of account-screen). The foundation check now reports `tests/view/account-screen.test.mjs` lines 2763, 2764, 2904, 2907, 2908, 3076-3078 and others for the same old sentences (D-243, D-329), which are not in this slice's *Change*. I did not look for why the base list is shorter; please check whether the list was taken with another scope or whether those lines were already reported on the base.
- Whether a quotation that is no longer identical in its whitespace (the entry breaks its sentences over several lines) matches: the foundation check passed for the new quotations as single lines, so no normalisation question arose.

## Own-work check

- **Requirement (slice *Goal*):** each reported quotation in the five files is replaced by the passage of the written entry that holds the same requirement; nothing else of the files changes; an unheld case is reported and left; a file with no report stays as it is; the head comment of `judging-lines` says the card.
- **Check 1:** foundation check, filtered to the four changed files and program-panel: no line for any of them. Result: the requirement is met for the reported lines. Output: nothing reported in these files.
- **Check 2:** `git show HEAD -U0` filtered to lines that are not `//` comments: none. So the change is comments only; nothing else of the files changed.
- **Check 3:** the five focused test runs and prettier: all pass. A test that passes after a comment-only change is what should happen; it shows the change broke no assertion.
- **What this check does not show:** that each new passage holds the requirement of its case as well as the old quotation did. That judgement rests on reading, and is the case of "Choices" 1 and 2 above, which the reviewer should look at.

## Working copies

- `.runs/executor-6` (foundation check output, prettier output, five test logs): removed; confirmed absent after `rm -rf` on the full path.
- No worktree or clone was made.

## Reaches beyond the dispatch

- Read `guidelines/testing.md` and `guidelines/coding.md` after the test edits (see "Choices" 5), not before.
- Read `tests/view/program-panel.test.mjs` ranges (named by the *Read*, though the file had no report).
- Read `foundations/decisions.md` D-329, D-243, D-441 whole and D-440 from line 14032 (the read named by the handoff for the entries it changes or quotes, and the entries of the reported quotations).
