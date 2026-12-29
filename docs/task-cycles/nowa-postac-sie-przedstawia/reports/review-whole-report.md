FAIL 18dff0c49e29bc75fb35dea4244c14e0c8fa401e

Review of the whole change `a763c37425c2256070c8657d685d91ee9dce588f..18dff0c49`. One blocking finding, six Minor, none out of scope.

## Findings

### Critical

None.

### Important

**1. After a reload, a window brought back stands at the band it is forbidden to stand at.** Blocks. Slice: none.

- Place: `src/browser/view/tutorial-tracker.ts`, `SPENT_AT_RESTORE` and `restore` (the loop that marks occasions as spent), against the construction of `createTutorialTracker`.
- What is wrong: that the meeting was already going on when the hints were brought back is kept only in the tracker's memory (`spent`). A reload of the page builds a new tracker. The saved game still holds the band "Poznano: ..." and a `hints.shown` without the window, so the new tracker takes the old band for a new meeting and the window stands on the screen of the map run.
- What the player does: meets the craftsman, closes the window, clicks "Pokaż podpowiedzi od nowa" while the band stands, reloads the page and stands on that map run again. The window comes up at once.
- Why it matters: the change itself writes into D-528 that the window "stands at the next entry to Siedziba, not at once on Siedziba that stands open nor at a band „Poznano: …” that still stands", and To do 2 of the task says the same ("także gdy pasek „Poznano: …” jeszcze stoi"). The code does what the entry it writes forbids (WAY-263). The author names this case in the report as seen in the code and not tried; it is real.
- Evidence: the probe `reports/review-whole-probe-reload.test.mjs`. It uses the harness of `tests/view/tutorial-archetype-window.test.mjs`: restore at the standing band (no window, correct), then a new store on the same state. Result: `standing: {"id":"craftsmanWindow"} title: Rzemieślnik`, 1 fail. Run it by copying the file to `tests/view/` of a built checkout and `node --test tests/view/review-whole-probe-reload.test.mjs`.
- A possible direction: when the tracker is built on a state with `hints.restored` true and a meeting's band already standing, take that meeting as spent, as `restore` does. Weak point: after an earlier restore, a player who reloads at a fresh meeting before closing its window then gets it at the next entry to Siedziba instead, which D-1019 allows ("Where the player has not closed it there"). A reload at a first meeting in a game whose hints were never brought back must keep showing the window.

### Minor

**2. Two rule groups with the same name and reason give two identical lines.** `src/browser/sim/unusable-rules.ts`, the `lines.push({ of: "group", ... })` branch: rule lines pass the check for a repeat, group lines do not. D-1020 says "a line that repeats another once", and also "A rule group whose condition the character cannot use has one line", so both readings can be defended; hence Minor. The card would show e.g. „Grupa „Walka” — gałąź niewykupiona” twice, which happens only where the player gave two groups one name (`renameGroup` checks no uniqueness). Either put group lines through the same check, or say in D-1020 that each group has its own line. Evidence: `reports/review-whole-probe-groups.test.mjs` (copy to `tests/sim/`), which prints the two equal lines. No test holds either reading.

**3. The order of the causes is not tested in two places of the rebuilt function.** `src/browser/sim/understanding.ts:731` (`outsideCondition`) and `:690` (`outsideRule`). Mutation testing with every `tests/sim` file: `judged.find(() => true)` in place of the cause check survives, and so does `<=` in place of `<`. The behaviour is right today: a one-time probe gave `undiscovered` for a branch part before an undiscovered part, and `gone` for a gone part standing last. Missing assertions, both of D-310: (a) a condition of two parts whose first part is of a later cause, e.g. „Czas do możliwej napaści” not bought and then an undiscovered item, or an undiscovered item and then a gone part, names the earlier cause; (b) a rule with a gone condition and a gone action names the condition. `unusable-rules.test.mjs` cannot catch these by comparing the card with the map run, since both ask the same function.

**4. A comment names a test file that does not exist.** `tests/sim/unusable-rules.test.mjs`, header: `tests/view/unusable-rule-words.test.mjs`. The file is `tests/view/unusable-rules-card.test.mjs`.

**5. The test whether a map keeps an item out stands twice.** `src/browser/sim/trip.ts:67` (`letsIn`) and `:73` (`admittedTake`) each hold `!map.keepsOut?.includes(...)`. A change of that rule can miss one, and the card would then advise a flint the entry refuses. `admittedTake` could ask one shared function.

**6. Double spaces left in D-482** where sentences were cut: "does not use the hint up.  A step" in the Rationale and "met too;  a hint" in Rejected.

**7. The move made for the size threshold stands in the same commit as the addition.** `screenLets` was taken out of `createTutorialTracker` after the function had reached 204 lines of 200. WAY-365 asks the author of a change without a plan to make such a move the first commit of code and to name it among the choices. The report names it only under what was not checked. The cut itself is sound: the part answers one question, and its behaviour is covered. Nothing in the tree has to change.

## Declined to judge

- On a computer with three characters and four lines the main button starts below a window 720 px high until the page is scrolled (author's observation): D-504 allows the upper part of the card to reach below the window at the opening of the page. For the human to see.
- The wording of the two windows: accepted word for word in the task, points 4 and 5. I compared the data with it and they agree.

## Parts neither checked nor named

none. The parts of D-1019, D-1020, D-272, D-329, D-482, D-489 and D-528 that the change writes or alters each have a test or a mention in Verification. The repeat of a group's line (finding 2) is a question of which reading the sentence has.

## Checks the product gives this review

- StrykerJS on the changed simulation functions (`guidelines/testing.md`, Mutation testing; D-94): run, in two runs. A first run took in everything changed, against 16 test files that touch it; a second took the ranges with survivors in `understanding.ts`, against every `tests/sim` file of the configuration.
  - First run: 281 mutants, 231 killed, 22 survived, 28 not covered. `hints.ts` and `trip.ts` 100 %. The four of `unusable-rules.ts` are equivalent: a lighting never stands in for itself, since the character does not do it, and the cause `taught` comes only from an action of today. The survivors on lines 681, 723 and 744 are equivalent: what lies inside falls through to null. The one on 685 is equivalent too, since an unknown cause sorts before every other.
  - Second run: 67 mutants, 45 killed, 22 survived. Real gaps: 690 and the two on 731 (finding 3). Equivalent: 591 (`editorRepertoire` gives the same in a map run); 726 and 727 (an entry with no cause is never found). Not worth fixing here, code whose behaviour the change did not alter: 796 and 808 (no action of today's data reaches the other side), the three on 805 (both functions agree on the present data), the seven in `cellTaughtElsewhere` (824-841) and the three on 858-859 (the pick outside a map run, for which the tests of the rule panel in `tests/view` do not take part in the run).
- Proof that a rebuild of the simulation changes no play (`AGENTS.md`; skill `loop2-balance`, "A rebuild of the simulation"): run by me, since the author gave another proof (a one-time comparison of 60,000 cases). `sweep` of all 60 reference programs, seeds 1-500, base against head, the flags as the skill gives: 60 of 60 result files identical. The acceptance criterion on an unchanged map run holds.
- Look in a browser (D-88): the game not started by me; I looked at four of the author's screenshots (window at the meeting on computer and phone, the card on computer, the card with the bar on the phone). They agree with the task, D-1019, D-1020 and D-329. The cook's window, a group's line and a map that lets nothing in were seen by nobody in a browser; tests hold them.
- Size of functions and files: run, passes.
- Permanent browser measure (`tests/browser`): not run; CI holds it.
- The full gate `npm test`: not run, the handoff forbids it; CI on the request.

## Trust boundary

`src/browser/sim/saved-game.ts` is unchanged. `hints.shown` is read by `uniqueOf(read.shown, HINTS)`: a value must be an own key of the data and appear once, and the fields of the object are exact. The two new identifiers come in through the data. Tests refuse an unknown window (`elementalMageWindow`), `toString` and `__proto__`, and carry the new windows through save and load. No crafted input I followed through the code gets past it. No finding. No other boundary file is touched.

## Checks run

| Command | Result |
|---|---|
| `git rev-parse HEAD`; `git -C .the-way rev-parse HEAD` | `18dff0c49...`; pinned `bc3ad67...` |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors (exit code not kept, the output was piped) |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 error, 0 warn |
| `python -B .the-way/task-cycle/change_file_sizes.py a763c3742 18dff0c49` | 43 files, +1762 lines |
| `npm run build` in both copies | built; exit code not kept, the output was piped |
| `node --test --test-concurrency=2` on `unusable-rules`, `hints`, `condition-tree`, `gone-parts`, `saved-game`, `unusable-rules-card`, `send-card` and every `tutorial-*` file | exit 0, 436 pass |
| `python -B scripts/test.py tests/quality/test_function_and_file_size.py` | OK, 2 tests |
| probe of finding 1 | 1 fail, the finding |
| probe of finding 2 | prints two equal lines |
| Stryker, first run (`--concurrency 2`) | exit 0, 5 min |
| Stryker, second run (`--concurrency 2`) | finished, 26 min |
| `sweep` base against head | 60 identical, 0 other |

Not run: ESLint, Prettier, the rest of `tests/view`, `tests/sim` as a plain run (all its files but `rules.test.mjs` passed as the unbroken first run of the second Stryker run), `tests/balance`, `tests/invariants`, server, deploy and Docker tests: left to CI.

Changed tests of invariants: none; no file of `tests/invariants/` and no entry of `foundations/invariants.md` is in the diff.

## Commands over 15 minutes

- `node node_modules/@stryker-mutator/core/bin/stryker.js run --concurrency 2 --mutate "<7 ranges of understanding.ts>"`: 26 min 7 s, of which 13 min 42 s the first unbroken run of all test files. It runs in parallel by its own switch `--concurrency`; the configuration has 4, the handoff allowed 2.

## Reaches beyond the dispatch

- Four screenshots of the author read from the private repository `mariusznazar/screenshots` with `gh api`, read only, to judge appearance.
- `.claude/skills/loop2-balance/SKILL.md`, section "A rebuild of the simulation", since `AGENTS.md` sends there.

## Working copies

All stood directly under `.runs\review-whole\`:

- `head`, a worktree at `18dff0c49`: removed
- `base`, a worktree at `a763c3742`: removed
- the directory `review-whole` itself, with logs, the sweep script and the downloaded screenshots: removed

Kept in `reports/`: `review-whole-probe-reload.test.mjs`, `review-whole-probe-groups.test.mjs`.

## Unread material

- Decisions of the index read whole: 52 of 52 listed in full; the 485 others by heading. Beyond the index D-215 and D-987 read whole. Read in part: D-280, D-81, D-82, D-84, D-88, D-94, D-264. Bearing on the change and unread beyond what others quote of them: D-39, D-40, D-42, D-44, D-88 past its first paragraph, D-289, D-440, D-445.
- Guidelines: `guidelines/styleguide-browser-view.md` not read whole: read lines 1-403, the section Hints of the tutorial, the screen Postać and the screen Mapy, and all the lines the change alters. `guidelines/coding-browser-module.md` and `guidelines/coding-saved-game.md` read without the rows of their file tables that the change does not touch.

## Searches not found or unclear

- D-1020 leaves open whether two equal lines of rule groups are "a line that repeats another" (finding 2).
- I looked for other places that still state what changed (removed functions of `understanding.ts`, the number of hints, the old sentences of D-329 and D-482): none found.
