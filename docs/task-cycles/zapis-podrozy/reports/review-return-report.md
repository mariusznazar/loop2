PASS 8a11e93727bd09a6a752a252570a077b6d7d16de

Review of the return step, range `afe01c778..8a11e9372`: one commit, one line of `foundations/glossary.md` (the term **copy**).

## Findings

**Critical:** none. **Important:** none.

**Minor**

1. `foundations/glossary.md:207`, "whose changes reach a program by the player's save". The corrected sentence now says this of a journey too. Today the only way the changes of a journey's copy reach the player's list is the game's own keeping at a carrying or a reset (`keepCopy`, `src/browser/sim/kept-copy.ts`; D-546). The two saves of the player, `saveCopyIntoProgram` and `saveCopyAsNewProgram` (`src/browser/sim/programs.ts:699`, `:737`), require a map run. The clause is older than this change and had the same gap for a map run. The rationale of D-546 names the exception ("a copy reaches the list of programs with no act of the player (D-164)"), and the saves of a journey come with its screen. I found no sentence of the foundation read wrongly for it, so it does not block.

## What was verified

- A journey carries out a copy taken from a program of the player at its start: `startJourney`, `src/browser/sim/journey.ts:102`.
- „Restart” of a journey carries on that copy, unsaved changes included: `restartJourney`, `src/browser/sim/journey.ts:209`, held by `tests/sim/journey-run.test.mjs:510`.
- The entry agrees with D-169, D-546, D-1450 and D-1451, which speak of the copy of a journey. It stays one sentence with its *Not* field, as the glossary template asks.
- Changed meaning (WAY-97): I repeated the search for "copy" and "copies" over the decisions, glossary, guidelines and source. Uses naming a map run stay true as they are; the bare uses concern the program screen or the saves of a map run, or hold for both outings. No sentence has to be rewritten. D-164 names the copy of a map run and of an earning loop and is silent on a journey; it denies nothing.
- The other glossary terms of the area (map run, map run restart, completion, journey, at the camp) remain true. Leaving *completion* alone is right: the entries call the end of a journey a return.
- Settlements: each of rows 1-8 stands in the entry the author names: D-212, D-169, D-546, D-208, D-1450, D-1451, D-1010.
- The author's list of parts and tests: for D-169, D-212, D-546, D-1010, D-1450 and D-1451 the `decision:` lines stand in the files named. This range alters no binding sentence of a decision and no invariant, so I did not judge those tests anew.
- No walk is due: nothing a user sees changes. No invariant test changed.

## Declined to judge

- Whether D-164 should also name the journey among the outings that carry out a copy: the journey came with an earlier task, and nothing here contradicts it.

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 error, 0 warn.
- `node --test tests/sim/journey-run.test.mjs`: 21 passed, 0 failed.
- `git rev-parse HEAD` is the head of the range; the worktree was clean.
- Not run: the whole set of tests, which is the cycle's own run. The last successful CI run I saw on the branch (53068451553) is on `46272d243`, two commits before this head, so CI has not yet confirmed `afe01c778` or `8a11e9372`.

No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- D-164, D-546 and D-1010 whole, and lines found by search in D-168, D-169, D-1450 and D-1451: to compare the term with its uses.
- `.the-way/elements/glossary/template.md`: the form of an entry and the rule of a changed meaning.
- `src/browser/sim/journey.ts`, `kept-copy.ts`, `programs.ts`, in passages: to check the definition against the code.
- The list of CI runs of the branch: to see what was confirmed.

**Working copies:** none made; `.runs/review-return/` was not created.

**Unread material:** the handoff names no foundation entry by identifier. Of the entries the author lists as compared, D-208, D-212 and D-213 and the invariants were not read whole, since the range does not touch them.

**Searches not found or unclear:** the handoff gives the entry the step corrects by no name; I took it from the diff.
