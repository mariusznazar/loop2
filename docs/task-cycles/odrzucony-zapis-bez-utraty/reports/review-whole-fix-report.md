PASS c064d74a2c3532ee20b5673bacea69d20d43b9b5

# Review of the fix of the whole change's findings — odrzucony-zapis-bez-utraty

- Fix range: `77afec05..c064d74a` (one commit, 19 files); `git rev-parse HEAD` in the reviewed
  worktree is `c064d74a2c3532ee20b5673bacea69d20d43b9b5`.
- Method: `.the-way/task-cycle/review/SKILL.md` and `fix.md`. Findings file:
  `reports/whole-fix-findings.md`; fix report: `reports/executor-whole-fix-report.md`.
- Counts: blocking 0 (no new Critical or Important finding); blocking findings I-1, I-2, I-3 fixed;
  Minor findings: 14 fixed, 3 answered (M-1 in part, M-4, M-16 in part) and kept as answered; new
  Minor notes 2; out of scope 0.

## Blocking findings of the whole review

- **I-1 — fixed.** `src/browser/view/character-skills.ts:114-126`: `branchCard` fills
  `Math.min(rank, maxRank)` dots, so `"○".repeat(maxRank - filled)` never gets a negative count and
  `"●".repeat` never gets more than the number of prices; `price` stays `branch.costs[rank] ?? null`.
  The new case of `tests/view/over-limit-lines.test.mjs:131-156` runs ranks 3 and
  `Number.MAX_SAFE_INTEGER` of „Kontra” through `branchCard` and `branchTiers` (the function
  `character-trees.tsx:142` calls). Evidence: on a worktree of the head, with
  `character-skills.ts` put back to its `77afec05` text, `npm test -- tests/view/over-limit-lines.test.mjs`
  exit 1, 6 pass 1 fail, `RangeError: Invalid count value: -1`; with the fix, exit 0, 7 pass.
  `tests/view/character-skills.test.mjs` exit 0 (15 pass). The fixer's searches for `.repeat(` and
  `costs.length` in `src/browser` match mine of the first review: no other place subtracts a rank.
- **I-2 — fixed.** `guidelines/coding.md:341-344` names `src/browser/sim/saved-game.ts`,
  `src/browser/sim/previous-programs.ts` and `src/browser/account-api.ts` with their directories.
  `python -B .the-way/instruction-files/check_instructions.py` on the head, reviewed worktree:
  exit 0, `0 error, 0 warn, 136 info`.
- **I-3 — fixed.** D-206, third paragraph, now reads "…, a saved game state loaded after a conflict
  (D-209) included, once it accepts the first save after the refusal (D-399); where it refuses that
  save, as one of a lower version than the stored saved game state (D-210), nothing moves and the
  refused saved game state stays the current one." That agrees with `src/server/database.ts:806-818`
  and with D-399's "accepted". The *Rationale* sentence added says why a newer saved game state needs
  no keeping. The quote at `tests/account-storage.test.mjs:1644` is a prefix of the sentence and still
  stands; `python -B .the-way/elements/common/foundation_check.py` exit 0, `0 errors`.

## Minor findings of the whole review

| Finding | Verdict | Evidence |
|---|---|---|
| M-1 over-limit coverage | Part fixed, part contested; **kept as answered** | `otulinaAbove` now gives Ola an Otulina of 50 blows (`tests/sim/over-limit.test.mjs:483-487`), test passes (8). The contest holds: no step of play reads a combat result's nature energy or backpack — `lastCombat.result` is read for its outcome and moment (`combat-spells.ts:121`, `game.ts:300-302`, `now-next.ts:45`), for the creature's health (`judging.ts:35-38`) and is written fresh at `run.ts:822`; the settlement is read for its kind and presence only (`game.ts:602`, `:734`). Its uses left are the view's, held by `tests/view/over-limit-lines.test.mjs`. |
| M-2 team test quote | Fixed | `tests/sim/team.test.mjs:793-799` asserts `usesLeft === 0`; the settlement case drops the quote it did not hold. 27 pass. |
| M-3 D-104 *Verification* | Fixed | "a foreign field added". |
| M-4 match by kind and value | Not changed, named for the human at the request; **answer accepted** | D-376 and D-459 state the match as built; a match by rule and path is a rewrite of `heldConditions`/`editorReading` beyond a Minor fix, and the breadth admits no value the state does not already hold. It stays Minor and blocks nothing; the request is to name it. |
| M-5 wording of the shared-checks rule | Fixed | `guidelines/coding.md:335-348`: the list reads as today's whole, `account-api.ts` answers `null`, "nie dają w całości" gets an example. |
| M-6 file table | Fixed | `guidelines/coding-simulation-module.md:23`. |
| M-7 `program-check.ts` trust boundary | Fixed | `foundations/part_map.md:68`; `guidelines/testing.md:195` row added. |
| M-8 account-storage tests | Fixed | Row "a mark that is no boolean" (`:1544-1547`); an unmarked `false` save of the same version over the stored one moving nothing (`:1736-1745`); titles say "unmarked". 98 pass. |
| M-9 route comment | Fixed | `src/server/account-routes.ts:187-189`. |
| M-10 account-api test | Fixed | Name corrected; inherited `code` case added (`tests/account-api.test.mjs:1059-1069`). 41 pass. |
| M-11 D-206 quotes in the saver test | Fixed | Five lines cut after "… of a shape the game does not admit". 31 pass. |
| M-12 comment over `marked` | Fixed | `tests/view/refused-load-mark.test.mjs:151`. 7 pass. |
| M-13 comment in `app.ts` | Fixed | `src/browser/view/app.ts:206-207` gives why. |
| M-14 comments ending in "(D-213)" | Fixed | Six comments of `saved-game.ts` now give the reason beside the number. |
| M-15 header of the admitted test | Fixed | No values of the data; the line joined. 13 pass. |
| M-16 guideline restating D-213 | Part fixed, part contested; **kept as answered** | The list of what the load does not compare is gone (`guidelines/coding-saved-game.md:151-154`). The rule "Odmowa zamiast wyjątku" still states what the load refuses, which task *To do* 2 orders ("Wytyczne zapisu … mówią to samo"); the contest stands. |
| M-17 bad-number matrix | Fixed | Trip count and content revision come from `BAD_NUMBER_FIELDS` with `holderOf(document, kind)`; each holder matches the removed written case (trip count: programs[1], the copy for "beyond the safe integers"; content revision: programs[0] for "not a number" and "infinite", programs[1] otherwise); 77 pass. The comment over `withCatalogItems` no longer speaks of versions. |

## New notes in the fix (Minor, block nothing)

- **N-1** `src/browser/view/character-trees.tsx:89` — the branch tile's `aria-label` reads
  `stopnie ${card.rank} z ${card.maxRank}`, so a rank above the prices is announced as e.g. "stopnie 3
  z 2" while the dots show the branch full. No throw, no negative number; the fixer names it among
  defects left. Reading the clamped number (or the card exposing `filled`) would make the label agree
  with "reads as full" (D-386).
- **N-2** `tests/sim/over-limit.test.mjs:14` — the header comment line grew to about 190 characters
  ("… or 3 blows with „Druga skóra”, which Ola has not bought. The steps of play: …"), far past the wrap
  of the lines around it; Prettier leaves comments alone. Rewrap.

## Declined to judge

- none

## Checks run

- `python -B .the-way/instruction-files/check_instructions.py` (reviewed worktree, head): exit 0,
  `0 error, 0 warn, 136 info`.
- `python -B .the-way/elements/common/foundation_check.py` (reviewed worktree, head): exit 0,
  `0 errors`.
- In a detached worktree of `c064d74a` under `.runs/review-whole/head` (node_modules by a junction),
  one file each, `npm test -- <file>`, all exit 0: `tests/view/over-limit-lines.test.mjs` (7),
  `tests/view/character-skills.test.mjs` (15), `tests/sim/over-limit.test.mjs` (8),
  `tests/sim/team.test.mjs` (27), `tests/sim/saved-game.test.mjs` (77),
  `tests/sim/saved-game-admitted.test.mjs` (13), `tests/account-storage.test.mjs` (98),
  `tests/account-api.test.mjs` (41), `tests/view/game-saver.test.mjs` (31),
  `tests/view/refused-load-mark.test.mjs` (7).
- The break of I-1 put back in that worktree (`character-skills.ts` of `77afec05`):
  `npm test -- tests/view/over-limit-lines.test.mjs` exit 1, `RangeError: Invalid count value: -1`;
  restored with `git checkout`.
- Not run: the full gate (the cycle's own run); the fixer's two mutation runs (M-8, M-10) were not
  repeated — I read the new cases and they assert the mutated behaviour directly. No command ran
  longer than two minutes.

## Reaches beyond the dispatch

- `src/browser/sim/game.ts:295-310`, `judging.ts:30-38`, grep of `lastCombat` and `deathSettlement`
  in `src/browser/sim/` — to judge the contest of M-1.
- `src/browser/view/character-trees.tsx:85-95` — what the branch tile reads of the fixed card (N-1).

## Working copies

- `.runs/review-whole/` held the
  worktree `head` (with a node_modules junction) and the test outputs. Removed before returning: the
  junction first, then `git worktree remove --force`, then the directory.

## Unread material

- The fix diff was read whole for `src/`, `foundations/`, `guidelines/`, and the test files
  `over-limit-lines`, `over-limit`, `team`, `account-storage`, `account-api`, `saved-game`,
  `game-saver`; not read line by line: the diffs of `tests/sim/saved-game-admitted.test.mjs` (header
  only, by the fix report) and `tests/view/refused-load-mark.test.mjs` (one comment line).
- No decision or guideline beyond the passages the fix changes was read again for this review.

## Searches not found or unclear

- none
