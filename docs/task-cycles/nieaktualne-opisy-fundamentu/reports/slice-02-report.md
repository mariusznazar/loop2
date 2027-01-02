# Report — slice 2

**Status:** done

## Files and commit

- `foundations/decisions.md` — 69 lines added, 63 removed.
- Commit `e3e55690d` "docs: :memo: correct the stale decisions of the game and its look that leave the lines of the tests as they are".
- No file of the tests or of the code changed.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, "0 errors" (run before and after the commit).
- `git ls-files -z -- ':!.the-way' | xargs -0 rg -U 'D-265\s+leaves|single\s+target,\s+that\s+gives'` — no match.
- No test run: the slice's *Checks* name no test file and no test file changed. The `tests/` gate and the rest of the full suite were not run.

## Own-work check

Requirement most likely missed: "a part whose test lacks the line goes to the unchecked parts" for the four `tests:` clauses, and no quotation of a test broken. Check: listed every `decision:` line for D-03, D-317, D-529 and D-555, read the bodies of the tests behind the doubtful parts, and ran the foundation check (it compares each quotation with the binding words): 0 errors.

How the `tests:` clauses ended (what an agent compares):

- D-03: its one part is held by the line in `tests/invariants/test_browser_view_framework.py`; the rest of the field stays as it was.
- D-317, unchecked: an effect shows no text at 8× and 16×; a creature running off is gone after 300 ms (the test in `tests/view/scene-fight-end.test.mjs` carries only a D-316 line); the run of a creature is dropped at a reading that carries no attack (the test "at any other reading than the one of its attack the wolf stands at once" carries only a D-316 line); under reduced motion the light returns at once after a loss of the streak (held under D-620 lines only). The parts the old field already named (state of the whole scene, weather's flash, flash of the whole area) and its pair of examples stay.
- D-529: every part of the old clause is held. Only the new sentence on the menu „Konto” is unchecked.
- D-555, unchecked: a frame in the player's pause after the scene's pictures have loaded, and after a load. As the plan expected.

Added sentences that no test line holds were put into the unchecked part of their decision: D-44 (collapser), D-128 (`revealedBy`), D-338 (both; its *Verification* was `none`), D-507 (confirming button), D-528 (every window and step waits), D-529 („Konto”).

## Walk

The change alters no behaviour a user sees in the running product: it edits the decision log only.

## Other places that state what changed

Searched over `git ls-files` without `.the-way`: `run of (a|the) wolf|wolf's run`, `effects of the wolf`, `1.19:1`, `green and the amber bar`, `„Wytwórz — tłuk”`, the old question of D-218, `Las — głębiej rozwiązany”.`, `under the world on the screen`, `three tiles`, `red sign|red stands at rest`, `D-265 leaves|screen D-265`, `until a hint exists|lights very often|fewer sticks than|fourth threshold dropped/kept`, the "position shifts when a character before it leaves" phrases. Nothing else needed a change in `foundations/decisions.md`:

- *Rationale* of D-317 still says "the run of the wolf" — left, a record of the reasons, with an example that is still true.
- D-19 and D-346 say "under the world on the screen" about their own matter, not D-338's statement — left.
- The other hits (test titles and comments, `src/browser/character-screen.css:98`, `src/browser/view/character-gear.tsx:83`, `tests/sim/world.test.mjs:191`) are about other things and outside *Change*.

No code was taken over, so no repeat to merge.

## Choices (way rejected, cost if wrong)

- D-56: the reason without removal of characters is "the position number follows the order of the list, which may change (D-54)", in *Rationale* and *Rejected*. Rejected: dropping the position number from the reason, which leaves the rejected way with no cost. Wrong: one phrase to reword.
- D-44, *Rationale*: the sentence now ends "red stands at rest on every button that may drop something; one look more of the shared button to keep." The clause on what the earlier wording kept off red for went whole with it. Rejected: rewording it as a present drawback (red may drown out the state of the character), which the ready words do not give. Wrong: one clause to add.
- D-123: *Relations* gets `derives from D-482` (the plan says "names D-482"; the list of relation types is closed).
- D-317: the unchecked parts and the former "For the state of the whole scene, ..." sentence are now one list followed by "An agent compares a change with that part" and the same pair.
- D-507: the new sentence stands after the „Zablokuj” sentence, in its paragraph; its *Verification* excepts „Tak, wyrzuć”, which its own sentence and tests hold.
- D-338: "on the screen" leaves with the replaced words, as the row of the task gives them.

## Reach beyond the dispatch

- Bodies and `decision:` lines of tests under `tests/view/scene-*`, `tests/view/tutorial-*` and the D-03 invariant test — to match the parts of the `tests:` clauses and to judge the added sentences.
- D-147 (heading and binding words) — for the added sentence of D-338.
- `src/browser/sim/data/` (archetypes, item `club`, tiers of the branches: at most two branches of a skill share a tier), `src/browser/sim/element-words.ts` (`targetName` capitalizes, hence „Wytwórz — Tłuk”), `src/browser/view/tutorial-tracker.ts`, `controls/tutorial-reach.ts` — to check the facts the new words state.

## Working copies

`.runs/slice-02/` (scripts that print and edit entries, text dumps) — removed. No worktree or clone was made.

## Unread material

`foundations/decisions.md` read only by the entries named in the dispatch (and the reaches above).

## Searches not found or unclear

none
