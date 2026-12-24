# Planner report — skutki-w-walce-i-czary

- Status: done with concerns
- Plan: `.runs/task-cycles/skutki-w-walce-i-czary/plan.md`, 16 slices
- Size report: `.runs/task-cycles/skutki-w-walce-i-czary/plan-size.md` — every slice fits; slices 5 and 6 fit by ranges of one file each (`tests/sim/carried-documents.mjs`, `src/browser/sim/saved-game.ts`)

## Checks

- Passed: `.the-way` stands on the pinned commit 49639a42; `HEAD` has the tree of the base dba8ff75; `slice_size.py` ends with 0.
- Not run: no test, no foundation check, no type check, no measurement. That the named tests go red at slice 6, and that nothing else does, was read from the tests and not tried in a copy.
- The size run of ESLint did not run, since the worktree has no `node_modules`. The sizes of files against the 800 lines of D-425 are my own count of lines without comments and blanks, so approximate.

## What the base answers to *Questions carried to cycle*

- No difference changes what the game is to do. Wordings differ: D-495 says eighteen trees; D-199 and D-416 no longer list the branches with no number, so „Podsycenie” and „Kruchy lód” need nothing in D-416.
- The word of the archetype in the paragraph comes from the archetype's words, not from „Mag” in the code.
- „robi to {archetyp}” is derived from predispositions for every action, so „robi to mag” needs a test alone.
- The craftsman's predispositions are a list of their own.
- `fullUnderstanding` takes every action of the data and the character measured is a mage by default.
- Reasons of refusal on screens: `ruleSigns` judges a fight before its first turn alone. After the merge it is checked again (slice 14).
- The version of the saved game is 27. The reader of older saves reads no record of a fight. This comes from a search for `lastCombat` and `activeCombat` in the carrying files; slice 9 proves it.
- `revealedByHeld` accepts the attack of a named creature already known, so „Żar” and „Szron” come to an older save with no change; it knows no attack of any creature.
- D-548 does not clearly cover the attack of any creature: its events are the discovery of an entry held. Row 19 of the plan's table adds it.
- The instrumental is in the data of the items. The trees stand as shared, craftsman's, mage's.
- The scene: `main` holds nothing the base lacks. The scene has no picture of a spell and no fight blow by blow, so the fight from project 5 is not merged at the base; the plan holds a *Conditional item*.
- The results of the full measurement of the other task do not exist yet; slice 16 needs them as its point of reference.

## Concerns

1. `guidelines/testing.md` and the styleguide are named by ranges. Whole, they are about 162,000 tokens together, over the limit of a slice alone. The plan of `wytwarzanie-rzemieslnika` does the same. The reading rule asks for whole files, so the orchestrator accepts or widens this.
2. The balance skill asks a pair of identical `progression` runs for moved code of the simulation. Slice 4 moves types and names of units only, and the plan asks for no such pair, since no run may start before the signal. Proposed answer: the full run of slice 16 is enough.
3. Tests stay red between slices: from slice 6 to slices 7, 11, 12 and 13, and from slice 8 to slice 11. Slice 6 names each file. The eight files of the pick and the icons stay red over the border of stages 2 and 3, since the other task's part 33 changes some of them. A gate run between those stages therefore fails.
4. Both spells borrow the icon of „Zawierucha” until slice 13.
5. Between stages 2 and 4 the branch holds twenty trees while D-495 says eighteen.
6. Slice 6 makes the two spells pickable but leaves its walk to slices 7 and 13, since their trees are empty until slice 7.
7. D-199 (592 words), D-416 (590) and D-144 (576) stand near the limit of 600. New content of D-144 in stage 2 will probably need an entry of its own, from D-582 on.
8. `data/skills.ts` is left with about 770 of 800 lines by my estimate, so the merged state is counted again in slice 14.
9. No file outside the dispatch's list for stage 1 is changed, save tests. `src/browser/sim/saved-game.ts` stays untouched there, because the new field of a turn is optional.

## Guidelines missing or uncertain

- None missing. Uncertain: the reading of long guideline files against the size limit of a slice (concern 1).

## Order against the styleguide's example

The styleguide's order for a user-interface change — environment, values, one screen, states — is an example and not a rule. This plan goes engine and paragraph, then data and content, then icons and pick, because the stages of the dispatch wait for the other task's parts. No new control or value of the look is needed.

## Reaches beyond the dispatch

- The plan and size report of `wytwarzanie-rzemieslnika` in its worktree, to know which files its parts 22 to 40 change. Read only.
- `git log` of `main` and the list of worktrees, for the question about the scene.
- The scene's files `scene-fight.ts` and `scene-actions.ts`, for the same question.
- The plan adds to `AGENTS.md` and both copies of the balance skill the new decision on the prices of the branches (slice 10), beside D-562, which the task does not ask for.

## Working copies

None made. My directory `.runs/planner/` held only the scripts and drafts of this plan, and is removed.

**Unread material:**

- Decisions named by the dispatch: read by their binding sentences; *Verification*, *Rationale* and *Rejected* only of the ones the task changes. *Based on* and the examples were not read.
- `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`, `guidelines/coding.md` and the coding files of the kinds: headings and the passages the plan uses, not whole.
- `foundations/part_map.md`: the entries of the parts the task touches, not whole.
- The large test files (`data.test.mjs`, `saved-game.test.mjs`, `program-editor.test.mjs` and others): by search and passages.
- `cycle.md` and the log of the base's tests: not opened, as the dispatch says.

**Searches not found or unclear:**

- Whether a test of the balance instrument counts the reference programs by hand: none found by search; slice 10 reports one if it fails.
- Whether other tests of the view list the spells in a way a search for „Zawierucha”, `gale` and `gustSpell` does not show; slice 11 runs `tests/view` whole for this.

## Open questions

None that stops the plan.
