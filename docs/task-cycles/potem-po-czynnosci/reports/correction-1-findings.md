# Findings of the review of correction 1, in the reviewer's words

Reviewed head `8880a4bfb51732df06c2cc0a67d968c5476ca64d`.

## Blocking

### Important

**1. The new sentence of D-309's *Rationale* says „Potem” always names the pick at the end of the
action outside the minutes of an attack, which D-335 denies in four cases.**

- Place: `foundations/decisions.md:10934-10936`, D-309 *Rationale*:
  „Fixing it once keeps every sign that names the rule that wins now, and „Potem” in the minutes of
  an attack, from counting those minutes in its own way; outside them „Potem” names the rule the
  pick takes when the action ends (D-335).”
- What is wrong: the clause after the semicolon states D-335 without the qualifications D-335's own
  binding sentences give. Outside the minutes of an attack, D-335 (`foundations/decisions.md:11796-11808`)
  and the code (`src/browser/sim/game.ts:293-313`) name another rule in these cases:
  1. an attack, a discovery, a death or a completion up to the end minute — the rule that wins now
     („Where an attack, a discovery, the death of the character or the completion of the map falls
     in the minutes up to that end, the end minute included, the row names the rule that wins now”;
     `game.ts:304-312`);
  2. the minute an attack resolves — the rule of the action started in that minute, not the pick at
     its end („In the minute an attack resolves … the row names the rule of the action that the game
     started in that minute”; `game.ts:294-299`). The code counts that minute outside the attack
     (`run.activeCombat` is null there, as the test „the minute an attack resolves names the rule of
     the action that started in it …” asserts as a precondition), so it falls under „outside them”;
  3. the screen after the end of a map run — the rule that wins at the stopped minute („On the
     screen after the end of a map run it names the rule that wins at the stopped game minute”;
     `game.ts:293`);
  4. no action under way or under a minute left — the rule that wins now (`game.ts:300-301`).
- Why it matters: remark 3 asked for this text to be corrected because „a contradiction left in a
  decision misleads the next agent”. The old text said „Potem” names the rule that wins now; the new
  one says, without a qualification, that outside an attack it never does. The first case above is
  exactly where it does. An agent reading D-309 alone — the decision a change of the attack's signs
  reads first — takes the fallback of D-335 for absent. The „(D-335)” pointer does not repair it:
  the sentence reads as a summary of D-335, not as a reference to it.
- Grade: Important by WAY-263 — the change writes D-309 and its file restates D-335 more broadly,
  without a qualification. The fix is one clause, for example „outside them „Potem” follows D-335”,
  or „outside them „Potem” names the rule the pick takes when the action ends, save where D-335 gives
  another”.
- Evidence: the two passages quoted above, side by side; the code lines named; the existing tests
  „a discovery in the minute the action ends gives the rule that wins now, the end minute included”,
  „an attack drawn from the generator before the end of the action gives the rule that wins now”,
  „the minute an attack resolves names the rule of the action that started in it …” and „after a
  death Potem names the rule that wins at the stopped minute”, each of which passes on the head
  (run below) and shows a case outside the attack's minutes where „Potem” does not name the pick at
  the end of the action.
- Contradiction: yes — D-335, its binding sentences on the fallback up to the end minute, on the
  minute an attack resolves and on the screen after the end of a map run.
