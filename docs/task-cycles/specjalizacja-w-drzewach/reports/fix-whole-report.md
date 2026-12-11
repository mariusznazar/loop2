# Fix of the whole-change review's findings

**Status:** done

Branch `task/specjalizacja-w-drzewach`, from `8c35e670` to `aba08caa`.

## Commits

- `c389d43b` test: hold the waiting reduction of a dodge, the unworn shield and a take-back across map runs
- `7445a152` fix: hand the focus to the other button of a tile where „Kup” or „Cofnij” disables itself
- `10b355ad` docs: state the tiles of the open tree once in D-199 and name the tests that hold the changed decisions
- `aba08caa` test: keep the word precondition for checks made before the act

## Files changed (added / removed lines)

`foundations/decisions.md` 74/65 · `src/browser/view/character-trees.tsx` 19/4 · `guidelines/coding-browser-module.md` 6/4 · `guidelines/coding-saved-game.md` 2/1 · `guidelines/styleguide-browser-view.md` 4/2 · `guidelines/testing.md` 1/1 · `.claude/skills/loop2-balance/SKILL.md` 1/1 · `.agents/skills/loop2-balance/SKILL.md` 1/1 · `tests/sim/take-back.test.mjs` 90/6 · `tests/sim/loop.test.mjs` 30/1 · `tests/sim/weakening.test.mjs` 40/13 · `tests/sim/shield.test.mjs` 15/0 · `tests/sim/saved-game-tiers.test.mjs` 3/6 · `tests/sim/combat-spells.test.mjs` 1/1 · `tests/view/character-screen.test.mjs` 45/2 · `tests/view/character-skills.test.mjs` 6/6 · `tests/view/spell-trees.test.mjs` 3/3 · `tests/view/branch-words.mjs` 4/2 · `tests/view/judging-cache.test.mjs` 1/1 · `tests/view/judging-cache-gear.test.mjs` 1/1

## Findings

### Blocking

- **I1: fixed.** The case that asserted nothing is replaced by two (`tests/sim/weakening.test.mjs`), one for „Uderz” and one for „Kopnij”: „Zawierucha” takes the wolf's turns, „Odskocz” sets the reduction, the blow with no rank comes, the wolf's blow of the fourth turn is 2 and gives the dodge's practice. Check: with `combat.ts` line 186 turned into `if (false) return fight;` both cases fail (`npm test -- tests/sim/weakening.test.mjs`, exit 1, 2 failed); restored, exit 0.
- **I2: fixed**, by the second way the finding gives. `tests/sim/shield.test.mjs` has a case with two ranks of „Zwinny odskok” written into the skills, labelled as above what the data allow: a dodge of 7 takes the bite and the shield bears 1 blow only. Check: with line 163 turned into `true ? shieldBlow(...)` it fails (exit 1, 1 failed); restored, exit 0. D-481 keeps its text, which now names a test that exists.
- **I3: fixed.** The second paragraph of D-199 is now the tiles: tiers, tiles (with „description from data” and every reason that disables „Kup”), „Cofnij”. The next paragraph holds the values (the price on a line of its own, no „ · ”), the fully bought branch and the units; those last two sentences are unchanged. The quotations of the tests moved with the sentences. `branch-words.mjs` is kept: the *Verification* of D-199 says the parts of a tile are checked as the view computes them, and the helper's comment says the screen draws no such line.
  - D-199 (row 3 · row 5). EN: an open tree shows its branches as tiles in tiers, each tile with its words, „Kup” and „Cofnij”. PL: rozwinięte drzewo pokazuje gałęzie jako kafelki w rzędach, każdy ze swoimi słowami, „Kup” i „Cofnij”.

### Minor

1. **Fixed.** *Verification* of D-144, D-199, D-416, D-440, D-463, D-492, D-493, D-494, D-496, D-497, D-498 names what the tests hold; a pair stays only for what none holds. Check: foundation check, 0 errors.
2. **Fixed.** `take-back.test.mjs`: take-back at a paused, completed and died map run, then „Restart” and the next map run; a rule of the branch taken back stays in the program and reads „gałąź niewykupiona”. `loop.test.mjs`: take-back during an earning loop. Check: `restart` made to read the team's skills fails the first (exit 1); restored, exit 0.
3. **Fixed.** Both comments say version 4.
4. **Fixed.** The price assertion stands before the acts, labelled precondition.
5. **Fixed.** The row of `judging-cache.ts` in `guidelines/testing.md` says the stored form is version 4.
6. **Fixed.** `assert.deepEqual`.
7. **Fixed.** „costs 2 for each of its two ranks”.
8. **Fixed.** The comment says it catches a load that refuses the rank.
9. **Fixed.** The three `decision:` lines are removed from the cases of admission.
10. **Fixed.** `BranchTile` hands the focus to the other button of the tile when the pressed button held it and disables itself. Test in `character-screen.test.mjs`, seen failing with the hand-over removed (exit 1, 1 failed). The rule stands in the styleguide, screen Postać.
11. **Fixed**, both copies; they stay byte-identical (`test_loop2_balance_skill.py`, exit 0).
12. **Fixed.** The example names the check of a rank against its tier.
13. **Fixed.** It names „Kup” and „Cofnij”, and every reason that closes each.
14. **Fixed.** „a bite the dodge and the shield brought to 0 counted”.
15. **Fixed with I3**, by stating what the helper stands for rather than retiring it.
16. **No change asked.** The walk case was met by the later walk of slice 14, as the finding says.

## Pairs of examples reworded (word for word)

- D-199, heading of the section and what stays unheld: complies „… „Czysty płomień” at rank 0 reading its description and „cena 3” with no before-and-after values” (was „Obchód”, now held by a test).
- D-199, layout: complies „the three tiles of a tier standing side by side in a wide window and one under another in the phone layout”; violates „the tiles of a tier standing side by side in the phone layout, or the screen scrolling to the side there”.
- D-493: complies „a tree whose branches cost 11 points in all getting 7 points over all its levels” (as before); violates „a new tree whose branches cost 9 points in all getting 2 points over all its levels”.
- D-494: complies „„Tańsza zawierucha” bought by a character without „Zawierucha””; violates „„Tańsza zawierucha” refused to a character without „Zawierucha””.
- D-497: complies „a spell whose price the ranks of a branch would take below 0 costing 0”; violates „a spell whose price falls below 0”.
- D-144, D-440, D-463: the parts now held are cut out of their pairs; nothing is added.

## Checks

Run on the final contents; the full gate `npm test` was not run, as the handoff says.

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/weakening.test.mjs` | 0 | 12 pass |
| `npm test -- tests/sim/shield.test.mjs` | 0 | 12 pass |
| `npm test -- tests/sim/take-back.test.mjs` | 0 | 11 pass |
| `npm test -- tests/sim/loop.test.mjs` | 0 | 47 pass |
| `npm test -- tests/sim/saved-game-tiers.test.mjs` | 0 | 7 pass |
| `npm test -- tests/sim/combat-spells.test.mjs` | 0 | 9 pass |
| `npm test -- tests/view/character-screen.test.mjs` | 0 | 28 pass |
| `npm test -- tests/view/character-skills.test.mjs` | 0 | 14 pass |
| `npm test -- tests/view/spell-trees.test.mjs` | 0 | 7 pass |
| `npm test -- tests/view/judging-cache.test.mjs` | 0 | 118 pass |
| `npm test -- tests/view/judging-cache-gear.test.mjs` | 0 | 12 pass |
| `npm test -- tests/quality/test_quality_invariants.py` | 0 | 8 tests |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 tests |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` | 0 | 3 tests |
| `npx prettier --check` on the changed code files | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn, 126 info |

No check failed and passed on a rerun; the failing runs above are the deliberate breaks. No command ran longer than 15 minutes. No full `progression` measurement is needed by this fix: no curve, tier, price, reference program or combat code changed.

## Own-work check

Requirement most likely unmet: nothing the old second paragraph of D-199 said gets lost in the rewrite (name, ranks, description from data, „Kup” disabled for points and a full branch, the two kinds of value, the price, the fully bought branch, the units). Read sentence against sentence: each stands in the new two paragraphs, and the foundation check holds the moved quotations and the limits of a paragraph.

## Walk of the focus change

Windows 11, Chromium through `playwright-cli` 0.1.22, `npm run local` at `https://127.0.0.1:51228`, computer layout. State: `.claude/skills/loop2-play/compose-state.mjs` with the practice `{ exploration: 200, smallItemGathering: 160 }` and no branch bought. Probe: `reports/fix-whole-focus-walk.js` (run with `playwright-cli --raw run-code --filename`).

| Case (keyboard, tree „Eksploracja”) | Verdict |
|---|---|
| Enter on „Kup: Wprawny krok”, ranks left | passed: the focus stays on it |
| Space on „Cofnij: Wprawny krok”, last rank | passed: focus on „Kup: Wprawny krok” |
| Enter on „Kup: Zwiad”, the only rank | passed: focus on „Cofnij: Zwiad” |
| Enter on „Kup: Wprawny krok”, last affordable rank | passed: focus on „Cofnij: Wprawny krok” |
| Enter on „Cofnij: Wprawny krok”, then „Cofnij: Zwiad” | passed: focus on the „Kup” of the same tile |
| Tab afterwards | passed: the focus moves on to the next tree, not to the top of the page |
| Side observation | console: 0 errors, 0 warnings |

Not checked: the phone layout (the change draws nothing and a touch holds no keyboard focus), a screen reader, a browser other than Chromium.

## Choices

- **Where the focus goes:** the other button of the same tile. Rejected: the tile or its name made focusable from a script, as the character's name after „Zatrzymaj” (needs a focus look on a tile). Cost if wrong: a second Enter, or a held one, after the last „Kup” takes the rank back, and after „Cofnij” buys it again; a take-back costs nothing, so nothing is lost.
- **`branch-words.mjs` kept** (the finding offers it). Rejected: rewriting about ninety expected lines into the lines of a tile. Cost if wrong: the same rewrite later.
- **I2 by a test on a state the data do not allow.** Rejected: a pair of examples in D-481. Cost if wrong: a later change that caps ranks at the data breaks the case.
- **No new test for the unheld parts** (the aim of two thirds, the floor of 0, the purchase of „Tańsza zawierucha” without „Zawierucha”); a pair holds each, as the fix stays as small as the finding.

## Reach beyond the dispatch

`elements/common/way_of_working.md`, `rules.md` (first 80 lines), the decisions template and the record-decision skill with `read.md` and `decide_entry.md`, for writing the entries (the element's `examples.md` and a decision index were not read, the entries and their fields being named by the findings); `task-cycle/change/walkthrough.md` and the `loop2-play` skill, as the handoff asks for the walk. The D-310 quotation of the new take-back case is the one other tests carry; the entry was not opened.

## Working copies

- `.runs/fix-whole/` (edit scripts, logs, a patch, saved copies of files broken on purpose): removed.
- `.playwright-cli/` in the worktree (browser state, composed document): removed. The local start was ended with `npm run local:stop`; its database under `.runs/local-start/` is the product tool's own.
- Kept: `reports/fix-whole-focus-walk.js`, and `.runs/checks/fix-whole-focus-console.txt` as `loop2-play` gives, until the end of the cycle.
- The main checkout: `git -C the repository's main checkout status --short` prints nothing.

## Other places that state what changed

Searched over the tracked files without `.the-way`, across line breaks: `po kupnie {wartość} · cena`, `kupnie · cena`, `maximum rank`, `tiers, prices`, `wersji 3` / `version 3`, `wyłączony tylko wtedy`, `for its one rank`, `no test holds yet`, and the `decision:` lines of D-199. Changed: the quotations of D-199 in three view test files, the screen Postać in the styleguide, the two guideline examples (findings 12 and 13), `testing.md` (finding 5), both copies of the balance skill (finding 11). The remaining hits state something else: `maximum rank` in the helper's comment and in two test titles about behaviour, `version 3` in the deploy skills, `no test holds yet` in entries the findings do not name.

## Defects left uncorrected

- `tests/sim/cheaper-spells.test.mjs:203`: the title says „Tańsza zawierucha” „is bought without” „Zawierucha”, and the case only prices ranks written by hand, so no test holds that purchase (D-494, third sentence). D-494's *Verification* now says so with a pair.

## Unread material

`guidelines/testing.md`: every rule read, but of the two long tables (parts, trust boundaries) only the first rows and the row of `judging-cache.ts`. Everything else the handoff names: read.

## Searches not found or unclear

`task-cycle/change/walkthrough.md` says the fix of a review's findings makes no walk (WAY-406), while the handoff asks for the walk of a change a user sees; the handoff was followed.
