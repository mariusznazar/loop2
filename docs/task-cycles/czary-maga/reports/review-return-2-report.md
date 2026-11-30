PASS 9f1c2b85aa8cb7b1f43cf2c06dc5da2154a7cb1f

# Review of the return step repeated for correction 1 — task `czary-maga`

Range `2c7dafa4..9f1c2b85aa8cb7b1f43cf2c06dc5da2154a7cb1f`, one commit `9f1c2b85` (`foundations/decisions.md` +23 −14; one comment line `decision:` added in each of `tests/sim/spells-data.test.mjs`, `tests/view/character-screen.test.mjs`, `tests/view/knowledge-lines.test.mjs`, `tests/view/knowledge-screen.test.mjs`, and two in `tests/view/character-skills.test.mjs`). `git rev-parse HEAD` = `9f1c2b85aa8cb7b1f43cf2c06dc5da2154a7cb1f` (confirmed). Method: `.the-way/task-cycle/review/SKILL.md` section 2, against the task, the human's remarks of correction 1 (`reports/correction-1-remarks.md`) and the entries the return step writes or corrects.

Counts: blocking 0, Minor 0, out of scope 0.

## Findings

None blocking and none Minor. A note on the return step's report, which is not a change file, is under "Points checked" (5).

## Points checked

**(1) D-199 and D-416, the unit after a number.**
- D-199's new sentence (`foundations/decisions.md:7661`): „A unit after a number that inflects takes its Polish form by the value shown, „1 cios”, „4 ciosy”, „6 ciosów”, „3 obrażenia”, „5 obrażeń”, the forms standing in the data of the branch, and a unit that does not inflect, such as „min” or „energii natury”, stays one form.” The code matches:
  - `rankValue` (`src/browser/view/character-skills.ts:67-80`) takes the value after the floor (`Math.max(minimum, base + step × rank)`). A unit of one string stands as given; a unit of three forms goes through `countedName` (`src/browser/view/counted-name.ts:8-18`), which gives 1 the one form, 2 to 4 but not 12 to 14 the few form, and every other value the many form.
  - The forms stand in the data: `UnitForms`, `DAMAGE_UNIT` and `BLOW_UNIT` (`src/browser/sim/data/skills.ts`), and „kroki” for „Dalsze wyczucie”. The non-inflecting units stay strings: `"min"`, `"energii natury"`, `"szt."`, `"%"`, `"zdrowia"`, `"zdrowia na minutę"`.
  - Both screens use `rankValue`: the screen Postać through `branchText` (`character-skills.ts:83-96`), the screen Wiedza through `src/browser/view/knowledge-lines.ts:161-164`.
- The sentence answers remark 2(a) and is marked the cycle's in the report. D-199's paragraph now holds 3 sentences, and the foundation check, which counts the limits, passes.
- D-416's new sentence (`foundations/decisions.md:4855`) points back to D-199: „The unit of each value of the line of steps declines by that value as on the screen Postać (D-199).”
- D-199's *Rationale* gains one "Accepted with it" clause on the forms in the data and a fractional value keeping one form. It agrees with the data comment at `skills.ts` and with the test that asks for whole numbers beside the forms.
- The `tests:` clauses, read against their tests:
  - D-199 (`:7678-7684`). `tests/view/character-skills.test.mjs:150-199` covers 0, 1, 2, 4, 5, 11, 12, 14, 21, 22 and 25; the value from the rank (22) and after the floor; and „min” and „energii natury” unchanged. `:203-217` and `tests/view/character-screen.test.mjs:350-380` cover „Cięższy kop” 3/4/5 and „Głębsza odnowa” 4/6 on the screen. `tests/sim/spells-data.test.mjs:289-302` checks three non-empty forms and whole base and step for each of the 7 inflecting units. Held.
  - D-416 (`:4873-4875`). `tests/view/knowledge-lines.test.mjs:206-213` and `tests/view/knowledge-screen.test.mjs:283-307` give „3 obrażenia”, „4 obrażenia”, „5 obrażeń” and „4 ciosy”, „6 ciosów”, „8 ciosów”, „10 ciosów”. Held.

**(2) D-150.** The clause now reads „the trees „Rzucanie czaru Iskra” and „Rzucanie czaru Podmuch” among the elemental mage's predispositions” (`:7340-7341`). That is what the binding sentence says („both trees standing among the elemental mage’s predispositions”). `tests/sim/spells-data.test.mjs:173-182` asserts the last five predispositions, `sparkSpell` and `gustSpell` among them, and carries `decision: D-150` (`:174`). Held. The earlier Minor M-1 is resolved.

**(3) D-145 and D-451.**
- D-145's clause (`:7240-7245`), part by part:
  - „read „nic do naprawy” with an empty hand, another item in it or a club that has lost no blow” is held by `tests/sim/spells-actions.test.mjs:236-257`.
  - „landing with an empty hand … another item … a club that has lost no blow it takes no energy and gives no practice” is held by `tests/sim/sense-renew.test.mjs` „… landing with an empty hand …” (energy 50.5, practice 0), „… landing with another item in the hand …” (stick; 50.5, 0) and „… landing with a club in the hand that has lost no blow …” (50.5, 0).
  - „with another item in the hand changes no count and no piece” is held by the stick case: `wear` stays `{ stick: 6 }`, `gearPieces.mainHand` stays null, and `backpackPieces` and `backpack` are unchanged.
  - „with a club worn by 1 blow or by 12 it is carried out, paying 15 nature energy and giving one practice” is held by the case „… worn by 1 blow or by 12 …” (pieces 0 and 8, energy 35.5, practice 1).
  - All held. The earlier Minor M-2 is resolved, and the change now has tests rather than a narrower clause, which is what the remarks preferred.
- D-451's clause (`:13131`) adds „and with an empty hand or another item in it renewing no club of the backpack”. The empty-hand and stick cases assert `backpackPieces` equal to `[club(10, 18, 9)]` and carry `decision: D-451`. Held. The chest pair from the fix `de0c8734` still stands (`:13132-13134`), and no test reads a chest.

**(4) Only D-199 and D-416 changed outside *Verification*, and the test lines are comments.**
- A script compared every decision of `2c7dafa4` and `9f1c2b85` with the *Verification* bullet left out: 469 and 469 decisions, differing only in D-199 and D-416. So binding sentences, fields, *Rationale* and *Rejected* of every other decision are unchanged.
- The diff of `tests/` holds no added or removed line other than a `// decision:` line, so no assertion changed. Each quotation stands in the sentence the test holds, and the foundation check, which reads every quotation, passes.

**(5) What needs no entry.**
- D-379: its binding sentences (read) give thresholds, effects and prices and name no unit, so the rule of forms makes none of them untrue. Its *Verification* names the branches' units standing in the data, which stays true. The report cites D-379's „sentence („units … standing in the data”)”, but that phrase is in its *Verification*, not its binding sentences. The judgment is unaffected and no change file is wrong.
- D-363 (binding sentences read): it covers prices in the rule panel, whose forms already stand in the data of things, and nothing in it changes.
- The kinds of source: the invariant `design-token-sources` (`foundations/invariants.md:508-514`) asks only for a `Source:` comment with further text, and names no kinds. The `tokens.css` change keeps that form.
- Remark 2(d): D-183's binding sentence („that map run's carried items — brought in and gathered — are lost” on „Zakończ” before completion, the gear staying) settles the backpack after „Zakończ”. So the second item is no defect, and D-183 belongs in the request's description. The correction changes no code of „Załóż”, because part 2 returned that change to the human. With no code changed, the entries on „Załóż” (D-140, D-309, D-380) cannot have drifted from the code. No entry is needed. Sound.

## Declined to judge

- Whether „Załóż” in combat should read the combat reason (remark 2(d), first item): the correction returned it to the human, and this review checks only that the foundation still matches unchanged code.

## Checks run

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, `0 errors`.
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, `0 error, 0 warn, 118 info`.
- Script comparing the decisions of `git show 2c7dafa4:foundations/decisions.md` and `git show 9f1c2b85:foundations/decisions.md` without their *Verification* — exit 0, 469 and 469 decisions, differing: D-199 D-416.
- `git diff 2c7dafa4..9f1c2b85 -- tests | grep -E '^[+-][^+-]' | grep -v 'decision: D-'` — no line found (grep exit 1), so the test diff is `decision:` lines alone.
- Not run, by the dispatch: `npm test` and `python -B scripts/test.py` with no file. No test file was run; the commit adds comment lines only, and the claims rest on reading the tests named above.

## Reaches beyond the dispatch

- `src/browser/view/character-skills.ts:55-96`, `src/browser/view/counted-name.ts`, `src/browser/sim/data/skills.ts` (the `UnitForms` type, the two unit constants and every `unit:` field), and the uses of `rankValue` in `src/browser/view/knowledge-lines.ts`: to judge (1).
- `git diff 1a21bc9a..2c7dafa4 -- tests/sim/sense-renew.test.mjs` (the three new cases) and `git diff --stat` of the correction: to judge (3).
- `foundations/decisions.md`: the binding sentences of D-379, D-363 and D-183; `foundations/invariants.md:508-514`; the `tokens.css` lines of the correction: to judge (5).

## Working copies

- `.runs/review-return-2/` (the saved diffs, the copies of `foundations/decisions.md` at both commits, the comparison script, extracts): removed before returning, by its full path. Nothing of it is needed by the report. No worktree, clone or checkout was made.

## Unread material

- `reports/correction-1a-report.md`, `correction-1b-report.md`, `correction-1c-report.md`: not read. The code, the tests and the return step's report stood in for them.
- `guidelines/styleguide-browser-view.md` change of the correction (`28982d78`): not read, since the dispatch asks only whether the foundation needs an entry for it.
- D-140, D-309, D-380 on „Załóż” in combat: not re-read for this review, because the code they govern did not change in the correction (`git diff --stat 1a21bc9a..2c7dafa4` lists no simulation code but `src/browser/sim/data/skills.ts`).
- D-38: not read; the invariant `design-token-sources` was read instead.
- The test bodies outside the cases named above.

## Searches not found or unclear

- Not found: a mention of a unit in D-379's binding sentences. A search of its text for „unit” found none, although the return step's report cites one there (see (5)).
- Unclear: none.
