# Return report — potem-po-czynnosci

## Status

done

## What was compared, and what no longer matched

Compared the change `f38cb91e..9a844927` with the foundation entries the handoff names, reading each against the code and tests the change touched:

- D-335 (rewritten): binding sentences of the four paragraphs against `nowAndNext`/`nextLine` in `src/browser/sim/game.ts` and `nowLine` in `src/browser/sim/now-next.ts`. Each sentence matches the code: the pick at the end of the action (forecast on the state, which is pure); the fallback to the rule that wins now for an attack, a discovery, a death or a completion up to the end minute (events `attacked`/`discovered`, `mapRunEnded`); the combat rule in the minutes of an attack (`activeCombat` branch); the resolution minute (`lastCombat.resolveMinute === minute`, current action started that minute); the screen after the end (`mapRunEnded` branch, winner at the stopped minute); the warning text when no rule is picked (the view reads `next: none`).
- D-309: the *Rationale* was corrected in this change (`9a844927` clause); its binding sentences, Verification and Relations match the code (`ruleSigns` and the combat branch are unchanged).
- D-308: the background `rule-winning` stays on `ruleSigns` at the current minute; unchanged code, still matches.
- D-334: the row „Teraz” (`nowLine`) moved to `now-next.ts` without change; the words and the rules match.
- D-336: a click on either row names the program rule of that row; `now-rows.tsx` takes the rule from `nowAndNext`, so the click follows the new „Potem”; matches.
- D-147: „Teraz” reads the creature fought through the resolution minute; `nowLine` unchanged; matches.
- D-311: the world holds the scene, „Teraz” and „Potem”, the body row; the layout is unchanged; matches.
- D-22: the generators come from the map run's state; the forecast draws from the same state; matches.
- D-20: an attack interrupts the action, a program change leaves it running, the program chooses again at the next free minute; the forecast uses the same pick at the end minute; matches.
- D-118 and D-122: a discovery stops game time; the forecast falls back at a discovery in the window; matches.
- Invariant `rule-state-from-pick`: „Potem” still comes from the function that picks the rule (`advanceMinutes` over the pick, or `ruleSigns`); matches.
- Part map `simulation` (`src/browser/sim/**`, which covers `now-next.ts`) and `browser-view`: the new module is claimed by the existing pattern; the foundation check reports no unclaimed file. No change needed.

Search of the foundation and of the other places, by the names and words the change's code adds (`now-next`, `nowLine`, `nextLine`, `pickedLine`, `forecast`, `Potem`, `wins now`, `rule that wins`):

- `forecast` appears in `foundations/decisions.md` only in D-335 *Rejected* (ways not chosen), which stays as it is by the method.
- `Potem` in `src/` comments: `game.ts` (`nowAndNext` doc, correct: the fallback names the winner now), `now-lines.ts`, `now-rows.tsx` (header corrected in `eb3170b4`), `body-row-cells.tsx` (a position note), `world-area.tsx` and `run-screen.tsx` (click notes under D-336). None states the rule outside the minutes of an attack as the old rule.
- `guidelines/coding-simulation-module.md`: the new row for `now-next.ts` is in place (`eb3170b4`).
- `guidelines/styleguide-browser-view.md` line 32 (the warning text of „Potem”): still true.
- No match in `foundations/glossary.md` for „Teraz”, „Potem” or „forecast”.

No entry in the foundation no longer matches the code. Nothing was corrected in this step.

## Decisions written or changed

- D-335: rewritten in place earlier (`92b047f4`); its four settlement rows stand in it (see below). Relations gained D-22, D-20 and D-118 in `92b047f4`.
- D-309: *Rationale* clause corrected in `9a844927` (the only change to D-309; binding sentences unchanged).
- No new decision written in this step.

## Invariants, environment facts, glossary terms, part-map changes

- Invariants: none written or changed; `rule-state-from-pick` still matches.
- Environment facts: none. The change rests on no source outside the product; the behaviour comes from the product's own simulation.
- Glossary terms: none written. The words „forecast” and „Potem” are used in code comments and in D-335 with their ordinary meaning; the glossary holds no entry for them and none was needed, because no product term was defined by this change.
- Part map: no change; `src/browser/sim/**` already claims `now-next.ts`.

## Where each row of *Settlements to record* went

All four rows went into D-335 in `92b047f4`:

- Row 1 (Potem names the rule the pick takes when the action under way ends, on a rewound copy of the state; the panel says now, Potem says after the action): D-335, first paragraph and the second paragraph's first sentence, and the fourth paragraph's „The row says what comes after the action in progress”.
- Row 2 (attack, discovery, death or completion up to the end minute gives the rule that wins now): D-335, second paragraph, second sentence.
- Row 3 (in the minute an attack resolves, the rule of the action started in that minute): D-335, third paragraph, second sentence.
- Row 4 (other minutes of an attack and the screen after the end of a map run unchanged): D-335, third paragraph, first sentence, and the fourth paragraph's last sentence.

Each row stands in D-335 with its meaning; none is marked as the cycle's, and no pair of examples was added.

## Files changed

None in this step. The change to compare ends at `9a844927`; the working tree is clean.

## Commits

None in this step.

## Checks (command and exit code)

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, "0 errors".

## Own-work check (section 3 of SKILL.md)

- Requirement most likely missed: that a sentence of D-335 or D-309 still matches a code path the change touched, especially the minute-of-resolution and the screen-after-end branches. Check: each binding sentence of D-335 read against the branch of `nextLine` that implements it, and each of the four rows against its paragraph. Showed: all match; the one loose point is „rewound”, which the code implements as a pure forward run over a copy of the state, the same meaning.
- Foundation check exit 0 confirms format; the reading above is the check of meaning.

## Working copies

None made.

## Reaches beyond the dispatch

- `.the-way/task-cycle/skill/return_step.md` and `foundation_step.md`, read whole.
- `foundations/part_map.md`, read in the sections named (`simulation`, `browser-view`) and its file patterns.
- D-147, D-308, D-334, D-336, D-311, D-22, D-20, D-118 and D-122 read in part (their binding sentences and the sentences that bear on the change), not in full.

## Other places that state what changed

- `reports/correction-1-report.md` and `reports/fix-2-report.md` describe the earlier D-309 clause (the stage records); they are records of earlier stages and stay as they are.
- `tests/sim/rule-signs.test.mjs` header (line about 880, "the one function beside ruleSigns") — still accurate.

## Unread material

- `guidelines/coding.md` and `guidelines/testing.md`: not needed in this step (no test or code change here).
- `guidelines/styleguide-browser-view.md`: only line 32 checked; the rest not read.
- `reports/review-*` files of earlier stages: not read in this step.
- Foundation entries D-147, D-308, D-334, D-336, D-311, D-22, D-20, D-118, D-122: read in part as stated above; their full text was not re-read.

## Searches not found or unclear

- Whether the word „forecast” needs a glossary entry under WAY-95: I judged no, since it is an ordinary word in code comments and no product term was defined; a reviewer may judge otherwise.
- Whether the binding sentence „the row names the rule of the action that the game started in that minute” covers a wait started in that minute (the row then reads the warning, not a rule): I read the warning as the decision's own rule for „no rule picked”; not clearly stated in D-335.

## Choices made, with the way rejected and its cost if wrong

1. No glossary entry for „forecast”. Rejected: a glossary entry defining the forecast (it would add a product term nobody else uses). Cost if wrong: one missing glossary line; the next reader finds the word in D-335 and the code comments.
2. No new change in this step, since no entry mismatched. Rejected: a further clarification of the wait case in D-335 (it would change a binding sentence after the human's acceptance). Cost if wrong: the wait case in the minute of resolution stays implicit in the warning rule.
