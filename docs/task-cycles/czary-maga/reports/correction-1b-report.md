# Correction 1, part 2 (make-change, a correction for the human's remarks) — report

**Status:** `questions` (remark 2(d), first bullet, cannot be met as written: decisions forbid it). The second bullet is met by leaving the behaviour (a decision says the backpack is lost). No code or test changed; **no commits** (the head stays `59443b20`, the base of this part).

## Remark 2(d), first bullet — „Załóż — Tłuk" reads „już założone" in combat while other rows read „trwa walka"

**Not made. Question for the orchestrator** (the remark, word for word: „in combat „Załóż — Tłuk" reads „już założone" while the other rows read „trwa walka": make the reason agree with the other rows (the combat reason first)").

What I found, in the code and in the decisions:

- Code: `combatRefusal` in `src/browser/sim/program.ts:737-749` returns `actionRefusal(run, action)` first for an action whose data mark `alsoInCombat` („Załóż"), and `"trwa walka"` only for an action with no combat effect. The reason `„już założone: {rzecz}"` comes from `equipRefusal` (`program.ts:489-499`). So the difference between the rows is made on purpose.
- D-140: „Combat verbs can be carried out only in combat, and only they can be carried out in it, but for „Załóż" (D-458)." and „„Załóż" can be carried out in combat and out of it, and like every action it takes the one rule that a free minute or a turn of combat starts".
- D-309: „A rule with „Załóż", which D-140 lets be carried out in combat, is amber with neither reason, in those minutes or outside them" — its Verification: „a rule with „Załóż" amber with neither „trwa walka" nor „tylko w walce", in the minutes of an attack and outside them".
- D-380 (third paragraph): „„Załóż — {rzecz}" short of the thing in the backpack reads „brakuje 1 × {rzecz}", where the slot it fits already holds the thing „już założone: {rzecz}", and for an item of a pocket with every pocket taken „kieszenie pełne" in place of „już założone"" — and its Verification: „„Załóż — {rzecz}" reading „brakuje 1 × {rzecz}", „już założone: {rzecz}" or „kieszenie pełne"".
- D-310 puts combat first only for a rule „whose action cannot be carried out" by combat; „Załóż" is carried out in combat, so no combat reason exists for it.
- Tests that hold this today and would have to be inverted: `tests/sim/gear-combat-wear.test.mjs:206` (named „the combat pick takes „Załóż" with the refusals of its reasons, none of them „trwa walka"", with cases ending `["blocked", "już założone: patyk"]` at lines 226 and 232) and the second test at `tests/sim/gear-combat-wear.test.mjs:385` (line 421, `reason: "już założone: patyk"`); out of combat `tests/sim/gear-wear.test.mjs:249`.

So in combat the row for a stick or club already on the hand reads „już założone: tłuk" because „Załóż" is refused for the state of the slot, not for combat; the other rows read „trwa walka" because they cannot be carried out in combat at all. Making „Załóż" read „trwa walka" in combat would be false (the action does run in combat, D-140) and would contradict D-309, D-380 and three named tests.

- Cost if left as is: the two kinds of rows read differently in combat, as the remark saw; the difference is the one the decisions give and the human can read it as the rule of the game.
- Cost if changed as the remark says: D-140, D-309 and D-380 (and the Verification of D-309/D-380) become untrue and need an owner decision; the tests above are inverted; a player in combat is told „trwa walka" about an action that would start.
- **My recommendation: do not change the code.** Return the remark to the human with this: „Załóż" is the one action D-140 lets run in combat, so it names its own refusal (the slot already holds it) and not the combat one. If the human still wants the combat word, it is a change of D-140/D-309/D-380, to be decided by the human, not a correction.

Decisions that a change as written would make untrue: D-140 (second paragraph), D-309 (the sentence on „Załóż"), D-380 (third paragraph, the „Załóż" sentence). None is changed by me.

## Remark 2(d), second bullet — the chest after „Zakończ" on an unfinished run

**Met by leaving the behaviour; a decision says the backpack is lost.**

Reproduced first in the code with the game's own functions (probe `.runs/task-cycles/czary-maga/reports/correction-1b-repro-end.mjs`, run as `node .runs/task-cycles/czary-maga/reports/correction-1b-repro-end.mjs` from the worktree root after `npm run build`, exit 0): a new game with an edge solved, a chest of stick 10, club 1, rope 1, berry 4, moss 2, a trip plan taking club 1 and rope 1, `send` to forest, then `end`:

- backpack in the run: `rope: 1, club: 1` (the rest 0);
- chest after `send`: `club: 0, rope: 0` (the pieces left the chest at the entry);
- run after `end`: `null`; chest after `end`: `club: 0, rope: 0` — the pieces taken at the entry are not given back, the backpack is gone.

That is the browser observation (an empty chest, a club and a rope that were in the backpack).

What the decisions say:

- **D-183** („What happens to carried items when the player stops a run or completes with items outside its plan?"): „When „Zakończ" or „Restart" ends a map run before completion, or „Zatrzymaj" stops an earning loop in the middle of a map run, that map run's carried items — brought in and gathered — are lost." Its rejected list: „„Zakończ" before completion giving back to the chest what the character brought in — „Zakończ" as a free undo of the withdrawal from the chest". Its rationale: „Accepted with it: „Zakończ" after the character has brought a stock onto a map not yet solved loses that stock".
- The invariant `trip-run-end` (`foundations/invariants.md:988`): „Death, ending or restarting an unfinished map run, or stopping the earning loop it belongs to, returns none of its carried items to the chest".
- The existing test `tests/sim/trip.test.mjs:300` (the line `// invariant: trip-run-end`) holds it: after `end` the chest equals the chest after the entry.
- The gear is not a carried item (D-183, D-455): a club in the main hand stays with the character; a club in the backpack is lost. In the observation the club and the rope stood in the backpack, so both are lost by D-183.

I changed no code and no decision and wrote no test; the behaviour is by decision, and a test already holds it. **Name D-183 (the sentence above) in the description of the request.**

## Checks

- `npm run build` — exit 0 (to run the probe).
- The probe above — exit 0, output as given.
- Not run, because nothing changed: `foundation_check.py`, `check_instructions.py`, the size-rule test, the mutation-selection test, test files. The full gate was not run (handoff).

## Working copies

`.runs/corr-1b/` held the probe; it is removed. The probe is kept as `.runs/task-cycles/czary-maga/reports/correction-1b-repro-end.mjs` (paths adjusted to run from there). `dist/` was rebuilt by `npm run build` (ignored product output).

## Reaches beyond the dispatch

None beyond the decisions the handoff names: I also read D-458 (the action „Załóż") and D-173/D-53 (what „Zakończ" does with the copy and where it leads) to be sure of the end of a run; and the invariant `trip-run-end` for the end of an unfinished run.

**Unread material:** `guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `src/browser/AGENTS.md` — not read: no code was to be changed once both bullets were settled by decisions. `.the-way/task-cycle/change/ui_check.md`, `walkthrough.md` — not read: no screen changed. Decisions D-309, D-310, D-380, D-140 and D-183 read whole; D-458, D-173, D-53, D-368 read in part (their statement and, for D-183, verification and rationale).

**Searches not found or unclear:** the handoff's base line says „(the head after part 1: confirm with `git rev-parse HEAD`)"; the head is `59443b20` (the plural fix of part 1). The „Załóż" combat remark conflicts with decisions (above), which is why it is returned.
