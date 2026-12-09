# Author return-step report — opisy-czynnosci-i-przedmiotow

**Status:** done — one commit, `acda13e7` (head before: `f9ad7c48`).

## Return step

- Foundation compared with code: compared with the code at `f9ad7c48`: D-486, D-487, D-416, D-444, the invariant `descriptions-setting-reading`, the part-map entry `browser-view`, the styleguide rules "States of shared controls", "The kitchen-sink page", "The screen Wiedza" and "The window of a rule and of a rule group", and the trust-boundary row of `guidelines/testing.md`. Also compared: the entries the task names (D-18, D-306, D-288, D-289, D-293, D-363, D-328, D-44, D-396, D-121, D-131), those the foundation step's search found (D-441, D-211, D-294), and what my own search found by the names and words the code adds („Opisy”, `loop2-descriptions-1`, `descriptions-setting`, `pick-cell-description`, `knowledge-facts`, „Skąd:”, „Bazowo”, `RuleWindowTop`, `useDescribed`, `closeConfirmingTyped`, the old wordings of the three descriptions). What no longer matched, and the corrections:
  - (a) D-486's pair of examples kept parts that tests now hold. Turning the switch off changes no rule, closes no window and leaves the open field (`tests/view/rule-panel-descriptions.test.mjs`), and the game's own wiring is held too (`tests/view/descriptions-game.test.mjs`). The *Verification* `tests:` clause now names the game-view cases. The pair keeps only what no test holds: the touch target in the phone layout, the description standing at rest and breaking in its cell, and the switch drawn only in the computer layout.
  - (b) D-416's *Verification* did not say that the campfire's making minutes are among the base values, or that each number is joined to its unit by a no-break space. Both now stand in its `tests:` clause. D-416's binding sentences already cover both.
  - (c) The styleguide named the parts of the window in `rule-window.tsx` without the switch; it now names „Opisy” and „✕” in the heading.
  - (d) The Minor finding of the review of the fix: the line of the Wiedza rule that ran to 169 characters is re-wrapped, with its wording unchanged.
  - Everything else matched: D-487 (its sentences and its pair, which no test holds), D-444, the invariant, the part map, the testing row, the three reworded descriptions, the required argument of `createProgramPanelActs` (described in `src/browser/view/program-panel-acts.ts`), and the comments of `rule-panel.tsx`, `rule-window.tsx`, `knowledge-facts.ts` and `game-view.ts`. The decisions the task names hold as the code does.
- Decisions written or changed: D-486, D-416 (in this step); D-487 and D-444 unchanged here.
- Invariants written or changed: none in this step (`descriptions-setting-reading`, set by D-486, stands as the foundation step wrote it).
- Environment facts: none.
- Glossary terms: none.
- Part-map changes: none in this step (`browser-view` stands as the foundation step wrote it).
- Projected entries written whole or in part: none.
- Rows of *Settlements to record* written: none in this step. The foundation step wrote them: row 1 → D-416, row 2 → D-486, row 3 → D-487, row 4 → D-487, row 5 → D-444.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` → 0 ("0 errors").
- `python -B .the-way/instruction-files/check_instructions.py` → 0 ("0 error, 0 warn, 124 info").
- No test ran: the step changed only `foundations/decisions.md` and `guidelines/styleguide-browser-view.md`, which no test reads beyond these two checks. No full `npm test`, as the handoff gives.

## Unread material

none

## Searches not found or unclear

none

## Other places that state what changed

- Searched with `git ls-files -z -- ':!.the-way' | xargs -0 rg -n -U` for: „where the page gives one”, „następne tury”, „najcieplejsze”, the old statement that the campfire's making minutes are left out, `loop2-descriptions`, `useDescribed`, `closeConfirmingTyped`, `RuleWindowTop` and „Bazowo”.
- Every hit is either the code that defines or uses these names, or a test, or the styleguide line already corrected. No place states the old thing.

## Working copies

`.runs/author-return/` (logs of the two checks): removed before return.
