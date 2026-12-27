PASS ed7ad687852ffe19619a91718ef8b2672eec5bf5

The whole change, `7f5d6658..ed7ad687`, judged against D-131 alone, by reading. No finding: the change keeps D-131, and no doubt called for a test run.

## What I found

- **The code that resets is untouched.** `withCopyProgram` in `src/browser/sim/programs.ts:416-451` compares the rule groups and the identity counters before and after an edit. Where they differ in a run not ended, it sets the streak, the beaten attacks and the count of pieces to zero. The change alters nothing in it, and every edit of the copy still goes through it: editor, `editCopy`, `setProgram`.
- **Copying a rule or a group resets, as D-131 asks.** `duplicate()` in `src/browser/view/rule-editing.tsx:318` commits a program with one more rule or group, so the rules differ. The disabled button (D-547) and an unknown rule commit nothing.
- **The player is told first.** The sentence „Zmiana zeruje passę tego przejścia.”, or its form for the map (D-302), stands above the copying button in the editing of the copy.
- **A suggested action adds no second reset.** The condition and the action it writes go in one commit (`choose()` in `rule-panel.tsx`, `after()` in `action-suggestion.ts`), so the streak is lost at most once per pick.
- **A pick that changes nothing keeps the streak.** Clicking the action already held on the same thing gives null and commits nothing. Clicking it when it starts from another thing (D-306) changes the rule, and so resets.
- **Edits D-990 now lets through behave the same.** An edit of the rules in a copy naming a resource the map lacks used to throw; it now passes and resets. A change of the trip plan alone in such a copy now passes too, and keeps the streak, since the rule groups stay equal.
- **The group „Grupa {n}” the game adds at the first chill** takes the same path as before; only its name changed. D-131 speaks of the player's edits, so it does not reach this.
- **The text of D-131 needs no change.** "An edit after which the copy's rules or rule groups differ" covers copying, and its list after the dash gives cases of it. The invariant `streak-program-change` holds the general rule, on an edit handed to the game, whichever button made it.

No test copies a rule at a streak above zero and reads zero. I raise no finding: the general rule is held by the invariant, and copying has no path of its own past it.

## Not covered here

The two commits after my last review, `c76f3254` and `ed7ad687`, I read only for what bears on D-131. This is no review of D-990 or of their tests.

**Checks:** reading only; no test was run. Working copies: none.

**Unread material:** none for this question. D-131 and D-302 were read whole, as was the invariant `streak-program-change`; the other three invariants D-131 names (`saved-program-edit`, `copy-save`, `trip-plan-progress`) I read only as statements in the earlier review. The diff of the last two commits was cut off in the tests, after `tests/browser/screen-acts.test.mjs`.

**Searches not found or unclear:** none.
