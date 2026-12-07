# Return step report — stopnie-drabiny (step 11)

**Status:** done. One commit on `task/stopnie-drabiny`: `e71f3142`, on top of the reviewed head `2692586f`. Files, added by path:
`foundations/decisions.md` (1 line), `.claude/skills/loop2-balance/SKILL.md` and `.agents/skills/loop2-balance/SKILL.md` (3 lines each,
byte-equal after the change), `src/browser/sim/data/maps.ts` (a comment of 5 lines, no code).

## The foundation compared with the code

Each entry the change wrote or changed, read whole and compared with `src/browser/sim/data/maps.ts`, `skills.ts`, `tests/sim/reference-programs.mjs`:

- **D-485** (a line of rungs that grows from a wall or a map with a new rule has 1 to 3 rungs): true of the data. Las — głębiej has 3, Las — wyręb 1,
  Pustkowie — legowisko 1, Pustkowie 2 (II, III), Zbocze — grań 2, Zbocze 2, Martwa strefa 2, Las — jar 2, Las — wataha 2. No line stands above 3.
- **D-449** (the new sentence): matches the two lines of one rung (Las — wyręb and Pustkowie — legowisko), each shortened where a second rung cut
  the margin of Zbocze — grań to 1 run of 500. The complies and violates parts it added agree with the data.
- **D-482 *Rejected***: the reason of row 4 stands; the binding sentence and the styleguide agree (checked by the review).
- **D-379**: „Ucisk”, price 1 in the binding sentence, in the clause of *Verification* and in the *Rationale* (which gives the reason: the maps before
  Las — matecznik reach the first threshold of the tree, 10, and no other); `skills.ts` has `costs: [1]`. The tests that quote it carry the line
  `decision:` with the new text and pass.
- **D-448 and D-438**: no exception of Pustkowie left; Pustkowie at ambient -5 in the data; its comment says it is harder than Las (D-448).
- **D-466**: its first sentence, the order of the 29 maps in *Verification* and the second sentence (which Slice 17 and fix 1 wrote) agree with the
  order test of `tests/sim/data.test.mjs`. **One mismatch corrected** (N-1, below).

## Decisions written or changed

None written, none changed beyond one wording of D-466's *Verification*:

- **N-1 of the review of fix 1, corrected.** `foundations/decisions.md`, D-466 *Verification*, second *complies* example. Was: "a rung that Las — głębiej IV
  opens standing after Las — wyręb, …" — that subject is Las — głębiej V, which D-485 gives as a violation. Now: "a new map that Las — głębiej IV
  opens standing after Las — wyręb, which Las — głębiej IV opens too, and after Las — wyręb II, … and before Pustkowie". Las — wyręb is a map
  that Las — głębiej IV opens (`forestClearcut`, `opensAfter: "forestDeep4"`), so the example is true by the first sentence and the data, and
  D-485 forbids nothing in it. No sentence a test quotes changed.

## Invariants, environment facts, glossary terms, part-map changes, projected entries

- **Invariants:** none written. The task, its decisions and the human set no rule that an invariant would hold and a decision does not (WAY-22).
- **Environment facts:** none. The change rests on no source outside the product the foundation lacks; its measurements are the product's own.
- **Glossary:** none. `rung` stands as it is (D-464); "line of rungs" is defined in D-465 and used in that meaning in D-485, D-449 and D-466;
  `wall` is used as its entry gives. No term is used against its entry.
- **Part map:** no change. The change adds no file (`git diff --name-status e322afab..HEAD` shows only `M`), so every file stays in the part it
  belonged to; `foundation_check.py` reports no file claimed by no part.
- **Projected entries:** none assigned to this task's code beyond those the task names as already written by task 3 (D-438, D-448, D-449); none left.
- **Rows of *Settlements to record*:** rows 1 (D-485), 2 (D-449), 4 (D-482) were written by the foundation step (`aa7584bf`, report
  `foundation-report.md`) and are true of the final data; row 3 stands in the data, the programs and D-379 (Slice 8 and 9). The return step writes
  no row again.

## The choices that may bind after the merge (none is an entry)

The plan test of the decisions template: a choice is an entry only where its rule still binds after the merge and passes the five questions of
"Where it goes". Each choice, with its place:

1. **Lines of Las — wyręb and Pustkowie — legowisko have one rung.** Row of the questions table; no entry. D-485 already allows 1 to 3 and D-449's new
   sentence already says that a line is shortened where it overturns a check; the length of one line is a number of the data (D-449: data of the
   moment, question 3 of "Where it goes"). The reason stands where the value stands: the comment of `wastelandDen2` already said it
   (`maps.ts`, "The line of the legowisko stops at this one rung …"), and the comment of `forestClearcut2` did not, so the return step
   **added it** (5 lines, in the same words and style, with the measured margin 219 → 1 run of 500 from `executor-4-report.md`). It says the margin
   "still read „yes”; it was taken as the check overturned", as M-2 of the review of the whole change asked.
2. **The price of „Ucisk” is 1 because the maps before Las — matecznik pay 11 practice and the first threshold is 10.** No entry. The price is a number
   of D-379, which holds it in its binding sentence and gives the reason in its *Rationale* (written by Slice 9). A sentence "the maps before the
   lair give 10 practice" is a fact of the data of the moment (D-449), not a rule that a later change must keep; it stays in the report of the cycle.
3. **Pustkowie's frost is -5 degrees.** No entry: a number of one map, which no decision names (D-449); its reason is in the comment of `wasteland`
   in `maps.ts` ("Its frost, -5 degrees, is what makes it harder than Las, which opens it").
4. **Rungs of Zbocze keep 10 stones.** No entry: a number of the data (question 3 of "Where it goes"); the rows of `slope2` and `slope3` carry it
   (not checked by me against a comment; the review found nothing wrong with them).

## Fixes of the review's two minor findings

- **N-2, corrected.** `.claude/skills/loop2-balance/SKILL.md:453-454` and `.agents/skills/loop2-balance/SKILL.md` (equal by `cmp` after the change):
  "a run naming four of the last maps of the 29, 19 min 25 s" became "a run that measured four maps at the end of a ladder of 29, one rung and three
  variants of the next laid by an overlay, 19 min 25 s". `executor-11-report.md` line 93 gives the run: "29 maps, ladder named by hand, 4 maps measured
  … 3 variants of the third rung beside the second rung", 19 min 25 s.
- **The rest of the review's report** names nothing more for the return step. Its two figures for the request (the base column of the margins from
  `baseline-margins.md`, not from executor 11's column; the wording "the margin fell to 1 run of 500 and the cycle took that as overturned" for both
  short lines) are the orchestrator's for the description of the request.

## My own search

One search by the names and words the code adds, in every file git tracks (the pinned `.the-way` and the records of earlier cycles left out), with
`git grep`:

- the 14 identifiers of the rungs: found in `.claude/skills/loop2-balance/SKILL.md` and its twin (the list of maps, true), `tests/invariants/*`,
  `tests/sim/catalog-maps.test.mjs`, `tests/view/catalog-lines.test.mjs`, `tests/sim/data.test.mjs`, `maps.ts`, `reference-programs.mjs`: all state
  the 29 maps and agree.
- "Pustkowie", `wasteland`: in the skill (the list of maps), `guidelines/testing.md:176` (a pointer about the saved game, not about the map), the comment
  of `creatures.ts:56` (the bear is also the attacker of Pustkowie — legowisko: true). No place says that Pustkowie is let through.
- "let through", "one map that is not harder", "exception of Pustkowie": no place left (the one hit in the skill, line 294, is about another thing).
- `forestClearcut2Bandages`, `slopeBandages`, `forestLairClub`: only `reference-programs.mjs` and the skill's list of programs.
- counts: "15 maps", "fifteen maps", "40 programs", "30 programs": the comments and names of tests that say "fifteen maps of Las" state the region of Las
  (15 of the 29, which is true: the review checked it); `tests/view/map-catalog.test.mjs:676` says "the fifteen maps this case solves, of the
  twenty-nine"; the skill says 29 maps and 42 programs. "With 30 programs it took 56 seconds" is a dated measurement. No place states 15 maps in all or
  40 programs as what holds today.
- price of „Ucisk”: "3" appears for other branches (Obchód, Czysty płomień, Zwiad, Druga skóra, Naprawa) and in the `Rejected` of D-379 and in quotations; the
  card test carries „cena 1” (`tests/view/character-skills.test.mjs`) and no other tracked file outside the decisions states the price 3 of „Ucisk”; `decisions.md:7882` ("„cena 3” with no before-and-after values")
  is the verification of „Obchód” and „Czysty płomień”, not of „Ucisk”.
- "42 programs", "29 maps": the skill, both copies, line 128 and 449; true (the review ran `programs`).

Found and changed: only the three places above (N-1, N-2 and the comment of `forestClearcut2`). Every other hit states what holds today and holds.

## Checks

| Check | Result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` (after the edits, files staged) | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 error, 0 warn |
| `npx prettier --check src/browser/sim/data/maps.ts` | exit 0 |
| `npm test -- tests/sim/data.test.mjs` | exit 0 (log `.runs/return-step/return-step-data.test.mjs.log`) |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` | exit 0 (log `.runs/return-step/return-step-test_loop2_balance_skill.py.log`) |
| `cmp .claude/skills/loop2-balance/SKILL.md .agents/skills/loop2-balance/SKILL.md` | equal |

- Not run: the full gate (the cycle's own run, as the handoff says); the other focused tests of the change, which the two fixes cannot reach (a
  decision's example, a sentence of the skill and a comment). The test of the skill and the data test cover the two files a change of words touches.
- No check ran longer than 15 minutes. `git status` is clean at `e71f3142`.

## Other places that state what changed

Searched as given above. Changed: D-466 *Verification* (N-1); both copies of the skill (N-2); the comment of `forestClearcut2`. Only named: none.

## Defects left uncorrected

- **The margin of the practice for „Ucisk” is one point and no test holds it.** Review of the whole change, answer 3: the maps before Las — matecznik give
  11 practice of „Opatrywanie małych ran” against the 10 of the first threshold, so the rule of „Ucisk” in `forestLairClub` acts; only a progression run
  shows it, and a later change of the practice of Las — wyręb II or of Zbocze II and III can leave the rule dead again. D-449 makes the numbers data of
  the moment, and the task's acceptance criterion is a criterion of this change; the return step writes no test and no invariant for it. It belongs in
  the request's findings outside the task's scope, as a risk to name.
- `guidelines/styleguide-browser-view.md:1047-1050` (the view „Postęp” lists open maps and then empty places): executor 14 read it as differing from
  the product; the review declined to judge it; not touched, older than the change.

## Unread material

- `cycle.md` and the other files of the cycle directory, as the handoff says; the executors' reports (read only `executor-4-report.md` lines 1-70 and
  the line of `executor-11-report.md` that gives the 19 min 25 s run, for the two fixes).
- D-379, D-438, D-448, D-449, D-464, D-465, D-466, D-485: read whole. D-482: the *Rejected* and the binding sentence through the diff; not the whole
  *Verification*.
- `guidelines/coding.md` and `guidelines/coding-content-data.md`: read whole (a comment of the data changed). `guidelines/testing.md` and the styleguide:
  not read (no test and no screen changed).
- `.the-way/elements/decisions/skill/read.md`: not opened (the return step wrote no entry, so the reading it gives was not needed); `examples.md` the
  same.

## Searches not found or unclear

- The handoff names "the questions table of the decisions template"; the table is in `.the-way/task-cycle/record_template.md` ("Questions and
  autonomous choices"), the place where the cycle record keeps it, and the decisions template's "Where it goes" and plan test give the rule. I read
  the term that way.
- `rg` is not installed; `git grep` and the Grep tool served.
