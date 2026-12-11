FAIL 8c35e6700a791663526516012b50234010e0d0bc

# Review of the whole change — specjalizacja-w-drzewach

Range `aaa97ac4dc55055b55715789c4908a9637142e31..8c35e6700a791663526516012b50234010e0d0bc`; `git rev-parse HEAD` in the reviewed worktree gave `8c35e670…`, the head given. `.the-way` stands at the pinned `c81d2fa3`.

Summary: 3 blocking findings (all Important, all within the task), 17 Minor findings (16 within the task, 1 outside it), 1 out-of-scope finding (the Minor one outside the task). The product does what the task asks, with two gaps. A strike with no rank of its branch is not shown to leave a dodge's reduction waiting. A blow that a dodge takes whole no longer has a test showing that it leaves the shield unworn. A third gap is in the foundation: D-199 still states the old list of branches as binding text.

## Blocking findings

### I1. No test holds that „Uderz” or „Kopnij” with no rank of its branch leaves a waiting reduction; the test named for it asserts nothing of it

- **Place:** `tests/sim/weakening.test.mjs:126-137` (the case „„Uderz” with no rank of „Parowanie” after „Odskocz” leaves the dodge's reduction waiting”); the code it should guard: `src/browser/sim/combat.ts:186` (`if (weakening === 0) return fight;` in `weakenedAfter`).
- **What is wrong:** the program dodges in turn 1 and strikes in turn 2. The wolf acts first in each turn, so its blow of turn 2 has already consumed the dodge's 5 before the character's „Uderz” comes. When the strike comes, no reduction is waiting, and the case passes whether a strike with no rank leaves a waiting reduction or clears it. The case's own comment says the third blow „would be 7 instead of 7”. The mutant that turns line 186 into `if (false) return fight;` makes every strike and kick with no rank set the waiting reduction to 0. That breaks the sentence of D-144: „… and with no rank of their branch they set nothing and leave a waiting one.” The mutant survives the whole simulation suite.
- **Why it matters:** the sentence is binding text of D-144, written by this change (task, To do 1: „„Uderz” i „Kopnij” bez kupionego stopnia swojej gałęzi osłabienia nie ustawiają i czekającego nie ruszają”). A later change can break it with no test failing. D-144's *Verification* gives no pair of examples for that part either. `guidelines/testing.md`, „Behaviour, not implementation” and section 2 of the method both treat a test that asserts nothing of what it names as a finding.
- **Evidence:** StrykerJS on `src/browser/sim/combat.ts:155-200`, output kept at `.runs/task-cycles/specjalizacja-w-drzewach/reports/review-whole-stryker.txt`: `[Survived] ConditionalExpression src/browser/sim/combat.ts:186:7 - if (weakening === 0) return fight; + if (false) return fight;`.
- **Fix (suggested):** the case needs a reduction still waiting when the strike with no rank comes. Three sequences give one:
  - a wolf below 8 health dodges, which leaves the reduction pending;
  - „Zawierucha” takes the wolf's turn;
  - „Rozbłysk” lets the character act twice before a blow: a dodge, and after the wolf's dodge a strike.
- **Slice:** 4 (`85e488d9`).
- Contradiction: no

### I2. The part of D-481 „a blow a dodge brought to 0 wearing none” lost its test, and the entry still claims it

- **Place:** `tests/sim/shield.test.mjs:104-116` (the case now „the dodge of 6 from the rank of „Zwinny odskok” with a shield of 2 floors the blow at 0”); the code: `src/browser/sim/combat.ts:163` (`character: afterDodge > 0 ? shieldBlow(fight.character) : fight.character`); the entry: `foundations/decisions.md:14243-14244` (D-481 *Verification*: „tests: … the wear of a shield one blow at each creature's blow that reaches it with damage above 0 after a dodge, a blow a dodge brought to 0 wearing none”).
- **What is wrong:** at the base this case gave the character two ranks of „Zwinny odskok”, a dodge of 7 that takes the wolf's whole bite. It asserted `shield(100, 2, 1)`: only the first strike, which met no dodge, wore the shield. With „Zwinny odskok” at one rank the dodge takes 6 of 7, so the case now asserts 40 worn blows. No test is left where a dodge brings a blow to 0 and the shield stays unworn. The executor of slice 5 named this in its report („no test holds it”), and the change carried it no further. The mutant that turns line 163 into `true ? shieldBlow(…)` survives the suite.
- **Why it matters:** section 3 of the method, WAY-419: the base gave this part of a binding sentence a test. The change leaves it with neither a test nor a pair of examples, which is Important whatever form the entry takes. D-481 *Verification* now names a test that does not exist, so no later review can see the part broken. With today's data the case is unreachable in the game: the largest dodge is 6 and the smallest blow 7. A later creature or a change of „Zwinny odskok” would make it reachable without any test watching it.
- **Evidence:** `[Survived] ConditionalExpression src/browser/sim/combat.ts:163:18` and `[Survived] EqualityOperator src/browser/sim/combat.ts:163:18` in `reports/review-whole-stryker.txt`; `git diff aaa97ac4..8c35e670 -- tests/sim/shield.test.mjs` (the assertion `shield(100, 2, 1)` replaced by `shield(100, 2, 40)`).
- **Fix (suggested):** one of two.
  - In the return step, give D-481 a pair of examples for this part (complies: a blow a dodge takes whole leaving the shield's wear as it was) and drop the claim of a test from its `tests:`.
  - Or add a case that reaches the state with ranks above what the data allow, labelled as such.
- **Slice:** 5 (`aafe7184`).
- Contradiction: no

### I3. D-199 keeps, as binding text, the old list of branches that the screen no longer draws

- **Place:** `foundations/decisions.md:7855` (D-199, second paragraph); the screen: `src/browser/view/character-trees.tsx:48-98` (`BranchTile`); `guidelines/styleguide-browser-view.md:1465-1474`.
- **What is wrong:** the second paragraph of D-199 still says that below an open tree „each branch gives its name, rank and maximum rank, description from data and a „Kup” button disabled when points are insufficient or all ranks are bought; a numerical branch also gives „teraz {wartość} → po kupnie {wartość} · cena {cena}””. The change draws tiles instead:
  - the rank and the maximum rank as dots (●●○);
  - „teraz … → po kupnie …” on one line;
  - „cena {c}” on a line of its own, with no „ · ”;
  - „Kup” disabled also at a tier not reached.
  The third paragraph, added by the foundation step, says the new look, so the entry states two looks of one open tree. The task asked for the second paragraph to be rewritten (*Decisions in play*, D-199: „drugi akapit opisuje kafelki gałęzi w rzędach z nagłówkiem „od poziomu {n}”, wyszarzony rząd, …; pierwszy i trzeci akapit bez zmiany”). The plan's *Choice* „quoted passages” kept word for word every passage a test quotes „whose meaning does not change”. This paragraph's meaning did change, so it should not have been kept. Something the plan mandated is still a finding when it is a defect: this is one.
- **Why it matters:** WAY-263 makes a departure from an entry the change itself writes Important, where the files fail to do what the entry requires or restate it differently. The screen does not give „… · cena {cena}”. A later author who reads D-199 may restore the old line, and a later reviewer may hold the tile against the entry. The tests keep the old format only through a test helper, `tests/view/branch-words.mjs`, which joins the parts of `branchCard` into the old line. `tests/view/character-skills.test.mjs` and `tests/view/spell-trees.test.mjs` assert that line, and `tests/view/character-screen.test.mjs:332` quotes the paragraph. So the quotation stands on a format no player sees.
- **Evidence:** `tests/view/character-screen.test.mjs:358-362` reads a tile as the separate lines `["Zwiad", "●", "Odkrywa również sąsiednie pola"]`; `tests/view/character-screen.test.mjs:1114,1130` read „cena 1” and „cena 3” as lines of their own; `foundations/decisions.md:7855` as quoted above.
- **Fix (suggested):** in the return step, rewrite the second paragraph of D-199 as the task gives, keeping its sentences on units and on a fully bought branch. Move the quotations that cite it, and either retire `branch-words.mjs` or state in the entry what it stands for.
- **Slice:** none. It comes from the plan's *Foundation entries*, row 11, and its *Choice* „quoted passages”, written in the foundation step (`db6d9214`, `f880b3ad`).
- Contradiction: yes — D-199 (second paragraph), and the task's *Decisions in play* for D-199.

## Important findings outside the task

none

## Minor findings

Each is within the task unless said otherwise.

1. `foundations/decisions.md`, *Verification* of D-492 (8131), D-493 (8148), D-494 (8163), D-496 (8199), D-497 (8215), D-498 (8232), D-199 (7892), D-416 (4909), D-440 (13906), D-463 (14181), D-144 (7319-7326): each says a part „which no test holds yet”, while tests of this change now hold it. Examples: `tests/sim/take-back.test.mjs` (D-492), `tests/sim/counter.test.mjs:213` (D-493, To do 3), `tests/sim/tiers.test.mjs` (D-494, D-496), `tests/sim/cheaper-spells.test.mjs` (D-497), `tests/sim/weakening.test.mjs` and `counter.test.mjs` (D-498, D-144), `tests/view/character-screen.test.mjs` (D-199), `tests/view/knowledge-screen.test.mjs` (D-416), `tests/view/judging-cache-gear.test.mjs:446` (D-440, D-463). A reader takes these parts as unguarded. This is the return step's work. It includes M-5 of the review of slice 9 („Verification of D-492, D-463 and D-440 says that no test holds the take-back yet”), graded here as Minor within the task.
2. `tests/sim/take-back.test.mjs` (M-1 of slice 9, widened): no test takes a rank back and then runs „Restart”, the next map run or the next run of an earning loop. None takes back at a character in an earning loop, at a manual map run that has ended, or shows the rule of the branch taken back naming „gałąź niewykupiona” (task, To do 4 and 5). The code is shared with the purchase (`purchaseOpen`, `startRun`) and behaves correctly in the slice-9 reviewer's probe, so this is coverage only.
3. `tests/view/judging-cache.test.mjs:4` („the stored form of version 3 of the cache”) and `tests/view/judging-cache-gear.test.mjs:257` („put under the key of version 3”, while `ALA_KEY` at line 27 is the key of version 4): comments that name the old version (M-2 of slice 9).
4. `tests/sim/take-back.test.mjs:131`: `assert.equal(BRANCHES.keenEye.costs[0], 1, …)` after the actions, in a case about the count. It guards nothing there; `guidelines/testing.md`, „Behaviour, not implementation”, asks for a precondition before the action, labelled as one (M-3 of slice 9).
5. `guidelines/testing.md:178` (row of `src/browser/view/judging-cache.ts`): it names the new count and the key of version 3 as refused, but never says that the stored form is now version 4 (M-4 of slice 9).
6. `tests/sim/take-back.test.mjs:194-198`: `assert.equal(character(taken, 1), character(bought, 1), …)` asks for the same object, not the same content. A correct take-back that copied every entry of the team would fail it; `assert.deepEqual` says what is required (F-1 of the fix of slice 9).
7. `tests/sim/saved-game-tiers.test.mjs:7-8`: the header says „Kontra” „costs 2 for its one rank”. It has two ranks at 2, 2 (D-498; `costs: [2, 2]`) (M1 of slice 10).
8. `tests/sim/saved-game-tiers.test.mjs:190-191`: „Catches a load that admits the map run's character's ranks the team's character lacks” names the bug backwards. The case asserts that the load admits them, so it catches a load that refuses them (M2 of slice 10).
9. `tests/sim/saved-game-tiers.test.mjs:193, 229, 243`: `decision:` lines on cases of admission quote sentences these cases do not hold. The clearest is the line 243 quotation of D-144 („only while the character holds no shield in the second hand”) on a case that admits damage with a shield. A later search of the tests for D-144 would read the shield clause as held here (M3 of slice 10).
10. `src/browser/view/character-trees.tsx:48-98` (`BranchTile`): a keyboard player who presses „Cofnij” on the last bought rank of a branch, or „Kup” on the last affordable or last rank, sees the button disable itself, and the focus falls to the page. The player then starts the screen from its top. `guidelines/styleguide-browser-view.md:909-919` („Focus does not fall to the page”) names an element that vanishes, not one that is disabled, but its reason applies. The same file, lines 283-285, and `guidelines/coding-browser-module.md:342-343` say the screen puts the focus back after a button that disables itself. „Kup” behaved so before the change; „Cofnij” is new. D-42 adopts no focus-order criterion of WCAG, so this is Minor. The executor of slice 14 named it.
11. `.claude/skills/loop2-balance/SKILL.md:439` and `.agents/skills/loop2-balance/SKILL.md:439`: „thresholds, tiers, prices, branches and their tiers” names tiers twice. Edit both copies together, since a test keeps them byte for byte equal.
12. `guidelines/coding-saved-game.md:181-193` (example „Umiejętności postaci i wprawa”): it lists what `characterSkills` checks and leaves out the new check of a rank against the level of its tier. The rule at line 124 names it.
13. `guidelines/coding-browser-module.md:285-288`: „Przycisk „Kup” … jest wyłączony tylko wtedy, gdy przejście ręczne trwa”. It speaks of `purchaseOpen` alone, while „Kup” is now disabled also at a tier not reached. „Cofnij”, which follows the same rule, is not named.
14. `tests/sim/combat-spells.test.mjs:231`: the title „… a bite a dodge brought to 0 counted …” now stands on a bite that the dodge of 6 and a shield of 2 bring to 0 together (fixture at 240-246).
15. `tests/view/branch-words.mjs`: it builds a line format, „{name} {r}/{m} — {description} · {value} · cena {c}”, that lives only in tests (see I3). It goes with I3.
16. `.runs/task-cycles/specjalizacja-w-drzewach/reports/executor-11-report.md`, case 5 of the walk that slice 11 took over from slice 1: „the new thresholds in the lines of the trees” was walked at 100 practice of Eksploracja („100 / 200”), a line the base draws too, so it tells nothing of the new thresholds. The walk of slice 14 („340 / 540” after, „najwyższy” before, with screenshots) does show them, so the requirement is met.
17. Outside the task: `src/browser/view/combat-line.ts` (`creatureTurnWords`) writes a bite a shield takes whole as „Wilk gryzie: −0”. This stood before the change; the executor of slice 6 named it.

The Minor finding 1 of the review of slice 7 (`guidelines/testing.md:177`, „od 1 do 21, a 21 jest bieżącą”) is fixed: the row reads „od 1 do 22, a 22 jest bieżącą”.

## Declined to judge

- „Las — matecznik” passing the measurement with 0 % for the opener's character (`reports/executor-16-report.md`, observation): an edge of the balance that the base already had, and the condition of D-448 holds. Outside the task.
- `npx prettier --check` failing on `guidelines/styleguide-browser-view.md`, `AGENTS.md` and both copies of the balance skill: the executors show it fails on the base too. These files are outside the gate's Prettier patterns, since `tests/quality/test_quality_invariants.py` passes.
- Firefox, Edge and a real phone: left by D-396 to a manual check outside the agent's walk.

## What the change meets

To do 1 to 14 and the *Acceptance criteria* were checked against the commits, the reports and the runs below. Each holds except where a finding above says otherwise:

- **To do 1 (thresholds, tiers, prices, shares):** the thresholds, tiers, prices and shares of all fifteen trees agree with To do 1 (63 to 71 % for the fourteen deepened trees, „Wytwarzanie prostych narzędzi” 30 %), and every tree's branches stand in the data in ascending tiers. Evidence: `reports/review-whole-shares.mjs` and its output `reports/review-whole-shares.txt`.
- **To do 1 and 2 (the purchase):** a branch above its tier is refused, and a branch that acts on another branch's action is bought without it and gives nothing until then.
- **To do 3:** the test of the points of every tree stands at `tests/sim/counter.test.mjs:213`.
- **To do 4 to 6 (the take-back):** the take-back works as the task gives, and it erases the character's judgings through the one count `judgingResets`, read under the key of version 4.
- **To do 7 to 10 (the screens):**
  - the tiles in tiers, „Cofnij”, the greyed tier, the sentence of D-287, Wiedza's „· od poziomu {n}” and the styleguide rules all stand;
  - touch targets and the absence of sideways scrolling are measured in the walks of slices 11, 12, 14 and 15;
  - slice 14 departed from the look of the answer to Q7 (its report gives what and why) and stayed within the threshold of Q7, punkt 7.2.
- **To do 11 (screenshots):** the screenshots before and after are pushed as D-418 gives, with the practice and ranks of both sides.
- **To do 12 (the full measurement):** one full `progression` run passed every map, 29 of 29; no number changed.
- **To do 13 (foundation and instructions):** D-492 to D-498, the glossary term `tier`, the changes of D-200, D-287, D-416, D-440, D-441, D-463 and D-144, and the rule of row 7 in both skill copies and `AGENTS.md` stand. D-199 is the exception (I3).
- **To do 14 and *Acceptance criteria*:** the computation, rerun at the head, reproduces slice 5's table byte for byte, and the condition holds in every row.
- **Spec, decision 2:** saved-game version 22 stands. The load refuses a rank above its tier at the team, at a manual map run and at a loop's map run, and the damage of „Odskocz” where the map run's character bought no „Kontra”. Crafted values there throw nothing.

## Trust boundary

`src/browser/sim/saved-game.ts:503-504` and `:1091-1096`:

- both checks read only values the load has already built, so no crafted value reaches them unchecked;
- `tierReached` reads fixed identifiers of the data, so no document value can make it throw;
- the dodge check reads `branchRank` of the map run's skills, as spec decision 2 gives;
- every mutant StrykerJS made on those lines was killed (23 of 23).

`src/browser/view/judging-cache.ts`:

- the renamed field is checked as a whole number from 0;
- the key prefix moved to `loop2-judging-4|`, so values of version 3 are neither read, written nor removed (cases in `tests/view/judging-cache.test.mjs` and `judging-cache-gear.test.mjs`).

No operation that cannot be undone.

## Structure of the code the change leaves

- `python -B .the-way/task-cycle/change_file_sizes.py aaa97ac4… 8c35e670…` (exit 0): 72 files, +3331 lines. The largest code growths:
  - `src/browser/sim/data/skills.ts` 492 → 684, data;
  - `src/browser/view/character-trees.tsx` 148 → 218;
  - `src/browser/view/character-skills.ts` 116 → 179;
  - `src/browser/sim/skills.ts` 338 → 399;
  - `src/browser/sim/combat.ts` 402 → 439;
  - `src/browser/character-screen.css` 458 → 556;
  - `src/browser/sim/game.ts` unchanged at 1066 (about 796 lines of code, 4 under D-425's limit).
- The invariant `function-and-file-size` is not marked violated. Its test, `npm test -- tests/quality/test_function_and_file_size.py`, passes on a worktree of the base and on one of the head (exit 0 on both), so the change pushed no function or file over a threshold.
- `branchText` is gone with no user left. `branchCard` and `branchTiers` are used. No name that stopped being true was found in product code beyond the comments listed under Minor.

## Changed invariant tests

No file under `tests/invariants/` changed. New cases marked `// invariant: save-version`:

- `tests/sim/saved-game-tiers.test.mjs`: the refusals of a rank above its tier at the team, at a map run and at a loop's map run, and the refusal of a dodge's damage without „Kontra”;
- `tests/sim/saved-game.test.mjs:2967`: „the document of version 21 is refused as version, whatever its game holds”.

## Slices without a review of their own, and walks taken over

- **Slices 1-6, 8 and 11-16** were judged here as section 2 judges a slice, their own-work checks included.
- **Own-work checks:** each fits a weak spot of its slice. Three are weak:
  - Slice 4's own-work check reasoned through the mutation that I1 shows surviving, and thought its no-rank case would catch it („the no-rank tests should fail”); it does not.
  - Slice 5's report named the lost shield case (I2) and left it.
  - Slice 8's check stands inside its reaches: a `node -e` probe of `tierReached`. It fits its tests-only slice.
- **Walk of slice 1, taken by slice 11:**
  - the refusal at a tier not reached is walked, with a case and a verdict (case 1);
  - the thresholds case (case 5) does not tell new thresholds from old (Minor 16), but slice 14's walk shows them.
- **Walk of slice 6, taken by slice 14:** the paragraph of an encounter with „Kontra” with no shield and with a shield that breaks, in both layouts. Both cases have a verdict.
- **Cases left unchecked:**
  - slice 4: the fight with a weakened blow in the browser, with a reason (the random attack did not come); slice 6's probe shows the words below the browser;
  - slice 12: its screenshots are not published, and none was shown to the human.

## Checks

| Check | Command or method | Exit / result |
|---|---|---|
| Head | `git rev-parse HEAD` in the reviewed worktree | `8c35e670…`, as given |
| Pin | `git -C .the-way rev-parse HEAD` against `git ls-files --stage -- .the-way` | both `c81d2fa3…` |
| Instruction files | `python -B .the-way/instruction-files/check_instructions.py`, in the reviewed worktree | 0; 0 error, 0 warn, 126 info |
| Foundation | `python -B .the-way/elements/common/foundation_check.py`, in the reviewed worktree | 0; 0 errors |
| File sizes | `python -B .the-way/task-cycle/change_file_sizes.py aaa97ac4… 8c35e670…` | 0 |
| Size rule on the base | `npm test -- tests/quality/test_function_and_file_size.py` in a worktree of `aaa97ac4` | 0; 2 tests OK |
| Size rule on the head | the same in a worktree of `8c35e670` | 0; 2 tests OK |
| Build | `npm run build` in the head worktree | 0 |
| Focused simulation tests | `node --test` on `tiers`, `counter`, `weakening`, `cheaper-spells`, `deeper-branches`, `take-back`, `saved-game-tiers`, `skills`, `combat`, `combat-spells`, `shield`, `spells-data`, `saved-game-suppression`, `saved-game-spells`, `saved-game-spells-cast`, `saved-game-pieces`, `previous-programs`, `gear-acts` (`tests/sim/*.test.mjs`), head worktree | 0; 254 pass |
| Focused view and load tests | `node --test` on `tests/sim/saved-game.test.mjs` and `tests/view/` `character-screen`, `character-skills`, `spell-trees`, `knowledge-lines`, `knowledge-screen`, `judging-cache`, `judging-cache-gear`, `judging-cache-record`, `combat-line`, `combat-line-spells`, `maps-screen`, `character-gear-pick` | 0; 423 pass |
| Shares and tier order of every tree | `node shares.mjs` against the head's `dist/`; kept as `reports/review-whole-shares.mjs`, output `reports/review-whole-shares.txt` | 0; as To do 1 gives |
| The computation of To do 14 | slice 5's `reports/executor-5-computation.mjs`, import paths pointed at the head worktree's `dist/`, output diffed with `reports/executor-5-computation.txt` | 0; identical, the condition holds in every row |
| Mutation analysis | `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/skills.ts:81-84,src/browser/sim/skills.ts:322-329,src/browser/sim/skills.ts:358-399,src/browser/sim/combat.ts:155-200,src/browser/sim/combat.ts:284-295,src/browser/sim/saved-game.ts:503-504,src/browser/sim/saved-game.ts:1091-1096,src/browser/sim/program.ts:84-92,src/browser/sim/run.ts:357-360"` in the head worktree, 23:54-00:02 (7 min 18 s, 4 test runner processes, the `concurrency` of `stryker.config.json`); output `reports/review-whole-stryker.txt` | 0; 125 mutants, 112 killed, 13 survived, classified below |

Survivors of the mutation analysis, classified as `guidelines/testing.md`, „Mutation testing”, asks:

- `combat.ts:163` (two mutants): a real gap, I2.
- `combat.ts:186`: a real gap, I1.
- `combat.ts:159` (three mutants: `true`, `>=`, `Math.max`): equivalent. Only „Odskocz” sets `pendingDodge`, and always with a reduction of at least 5, below every blow of the data (7, 8, 12).
- `combat.ts:166` (`pendingDodge: true` after a blow): equivalent. The reduction is 0 then, and every setter of a reduction sets the flag.
- `combat.ts:285` (`else if (true)`): equivalent. Only the dodge reaches that branch.
- `skills.ts:328, 363, 370, 372, 397` (non-empty `events`): behaviour not worth pinning; no caller reads the events of a refusal.

Not run:

- the full gate `npm test` with no file, held back by the orchestrator until its start signal;
- a walk in the browser of my own: the walks of slices 11, 12, 14 and 15 cover the screens, and none of my findings needs one.

The two checks the one command also runs, `foundation_check.py` and `check_instructions.py`, did run on their own above.

No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `foundations/decisions.md`:
  - D-481 (14216-14253), its binding text and *Verification*, but not its *Rationale*: the test change of slice 5;
  - D-42: to judge the grade of Minor 10;
  - D-201, D-374, D-377, D-378, D-479 and D-489: read whole as they stood in the range of D-199 to D-498.
- `foundations/invariants.md`: `save-version`, `judging-cache-reading`, `nature-energy-range`, `action-duration-minimum` and `function-and-file-size`, for the touched parts.
- `src/browser/sim/combat.ts:120-420`, `src/browser/sim/saved-game.ts:475-506`, `1040-1130`, `1500-1620`, `src/browser/sim/skills.ts` (`skillProgress`, `skillBonus`, `branchActionAvailable`): the callers of the change.
- The handoffs' reports of the slices of 7, 9 and 10, and `slice-9-findings.md` and `slice-10-findings.md`: to see what their fixes covered.

## Working copies

- `.runs/review-whole/head`, a worktree of `8c35e670` with `.the-way` initialized and `npm ci`, and `…/.runs/review-whole/base`, a worktree of `aaa97ac4` with the same. Both removed with `git worktree remove --force`, then `git worktree prune`; `git worktree list` no longer lists them.
- `.runs/review-whole/` (the decision index, logs, scripts and outputs): removed.
- Kept in `reports/`, as the findings need them: `review-whole-stryker.txt`, `review-whole-shares.mjs` and `review-whole-shares.txt`.
- The reviewed worktree is clean (`git status --short` prints nothing).

## Unread material

**Decisions:** the index of my selection has 84 decisions in full and 373 by heading; I read 18 of them whole. Read whole:

- D-144, D-199, D-200, D-379, D-416 and D-492 to D-498;
- D-201, D-374, D-377, D-378, D-479 and D-489.

Bearing on the change and not read whole:

- D-287, D-440, D-441 and D-463: their binding text from the index and every hunk the change made in them, from the diff. Their unchanged *Verification* and *Rationale* outside those hunks are unread.
- D-481: its binding text and *Verification*, not its *Rationale*.
- D-191, D-206, D-438, D-448, D-449 and D-488: binding text from the index only.

Of the headings run through, D-42 and D-481 were opened. D-363 (where the player reads what an action costs) and D-329 (what stands at each character in „Kto idzie”) were judged to bear on the walks, which the executors' reports cover, and were not opened.

**Guideline files not read whole:**

- `guidelines/styleguide-browser-view.md`: lines 1-933 and 1208-1488 read. Lines 933-1207 (menu bar, screen Mapy) and 1489-2616 (program editor, window of a rule, hints, scene, body row, Siedziba, chronicle, end-of-run window, list of accounts, examples, Where in code) were not read: they hold no rule of the screens this change touches.
- `guidelines/testing.md`: all read but rows 179-185 of the table of trust boundaries, the boundaries this change does not touch. Row 185 alone is 14 KB.
- `guidelines/coding-balance-instrument.md`: not read. Its *When to read* names a file of the instrument's code, and the change touches only the players' JSON in `balance/players/`.

Read whole: `guidelines/coding.md`, `coding-simulation-module.md`, `coding-content-data.md`, `coding-saved-game.md` and `coding-browser-module.md`.

**Part map, glossary and reports:** `foundations/part_map.md` read whole. `foundations/glossary.md`: the new entry `tier` only. `reports/executor-16-progression.md` read in its two tables and the final line, not its 1256 lines whole. `reports/review-slice-7-report.md`, `review-slice-9-report.md`, `review-slice-10-report.md` and the fix reports: not opened beyond the summaries the handoff quotes and the two findings files.

## Searches not found or unclear

- A test in which a dodge brings a creature's blow to 0 and the shield stays unworn: none found, and the mutation analysis agrees (I2).
- Whether the departure of D-199 from the task's *Decisions in play* was decided anywhere: neither the foundation step's report nor the plan says that the second paragraph was kept on purpose. The plan's *Choice* „quoted passages” is the only ground found.
