PASS f9ad7c48fd18b0b87f947d9720b77b74d7f94d2e

# Review of the fix — opisy-czynnosci-i-przedmiotow

Range `af7e1457ab3b8ecd991101e40342ecff1d415b54..f9ad7c48fd18b0b87f947d9720b77b74d7f94d2e` (five
commits `d57d6fc3`, `f0673b0c`, `a608fc08`, `2537189c`, `f9ad7c48`; 11 files, +233 −65); `git
rev-parse HEAD` in the worktree gave the head named, and the eight earlier commits are untouched.
Bounded by `reports/review-whole-findings.md` (B1, M1–M5). The author contests none.

## Each finding

- **B1 — fixed.** `stryker.config.json` lists `"tests/sim/descriptions.test.mjs"` (`d57d6fc3`).
  `python -B -m unittest test_mutation_test_selection` (from `tests/quality/`) on a worktree of the
  head → 0, where it gave 1 on `af7e1457`.
- **M1 — fixed.** `actions.ts:344` „Czar walki, który na chwilę odbiera stworzeniu ruch.” — true
  against `combat: { losesTurns: 2 }` and D-144 („takes the creature's next two turns”), with no
  count. `items.ts:374` „Gęste futro, materiał na ciepłe ubranie.” — no ranking. `items.ts:545`
  „Narzędzie, które przyspiesza zbieranie jednego zasobu.” — true against `serves: { verb: "gather",
  target: "stick" }` and D-387, and no longer claims gathering in general. No other file holds the old
  wordings (searched `src`, `tests`, `guidelines`, `foundations`).
- **M2 — fixed.** `campfireBaseValues` (`knowledge-facts.ts`) adds „wytwarzanie 20 min” from
  `ACTIONS.craftCampfire.minutes`, read from the data; the case of base values and the drawn screen's
  case expect it; the styleguide's rule "The screen Wiedza" says it; D-416's Verification („the
  minutes of a making read from the data”) holds as it stands.
- **M3 — fixed.** Every number of the base-value line is joined to its unit or noun by U+00A0
  (`NUMBER_SPACE`, `withUnit`, `counted`). It reaches what the screen draws:
  `tests/view/knowledge-screen.test.mjs` reads the campfire's line from the drawn screen with
  `\u00a0` in it and passes. No other test reads that text (searched `tests/` for „Bazowo”). The origin
  line keeps the shared price text of `item-target-pick.ts`, which the finding did not name.
- **M4 — fixed.** `tests/view/descriptions-game.test.mjs` builds `createGameView` on jsdom over the
  window's storage, opens a rule window on Programy by „+ reguła” and sees „Opisy” pressed with a
  description, and, with `loop2-descriptions-1` = `off` stored, sees it off with none; and
  `createProgramPanelActs` takes the setting as a required argument (`program-panel-acts.ts:30`), so a
  caller that leaves it out fails the type check. My probe: with `openDescriptionsSetting(null)` in
  `game-view.ts` the new test file → exit 1 (1 pass, 1 fail); restored → 0.
- **M5 — fixed.** The hook `useDescribed` and `closeConfirmingTyped` move into `rule-window.tsx`;
  the body of `closeConfirmingTyped` is the former `close()` unchanged (the focused `input` inside the
  window blurs, so the number or the name typed is confirmed, then `onClose`), and `RulePanelView`
  calls `useDescribed` at the same place among its hooks, before any early return, as the rules of
  hooks ask. The case „Escape in the number field of the window confirms the number typed, closes the
  window and gives the focus to the row” (`tests/view/rule-window.test.mjs`) passes. The product's
  size run reports nothing over a threshold.

## New findings in the fix diff

None Critical or Important.

- **Minor (new, within the task):** `guidelines/styleguide-browser-view.md:1232` — the added sentence
  „Ognisko ma wśród wartości bazowych także minuty swojego wytwarzania, jak przedmiot z przepisem.”
  and the rest of that line overrun the file's wrap width (169 characters, the lines around it about
  100–114). Polish of the text only; no reader is misled.

## Declined to judge

none

## Checks run

In the reviewed worktree:

- `python -B .the-way/instruction-files/check_instructions.py` → 0 („0 error, 0 warn, 124 info”).
- `python -B .the-way/elements/common/foundation_check.py` → 0 („0 errors”).

In a worktree of the head (`node_modules` linked from the reviewed worktree):

- `npm run build` → 0; `npm run typecheck` → 0.
- `node --test tests/view/*.test.mjs tests/sim/*.test.mjs tests/balance/*.test.mjs` → 0, 4108 tests,
  4108 pass (12:38:12–12:39:53).
- `node tests/quality/eslint-size-rules.mjs` → 0, „0 functions and files over a threshold in 479
  files”.
- `python -B -m unittest test_mutation_test_selection` from `tests/quality/` → 0.
- `npx eslint --max-warnings 0` on the changed TS/TSX/MJS files → 0; `npx prettier --check` on them
  and `stryker.config.json` → 0.
- Probe of M4: `openDescriptionsSetting(storage)` turned into `openDescriptionsSetting(null)` in
  `src/browser/view/game-view.ts`, `npm run build` → 0, `node --test
  tests/view/descriptions-game.test.mjs` → 1 (1 pass, 1 fail); the file restored with `git checkout`.

Not run: the full `npm test` (CI is the final gate); a browser look at a narrow column (the no-break
space is held by the drawn-screen test's string, not by a look); StrykerJS (the fix changes only
description strings of the simulation's data, on which my earlier run made no mutant).

## Working copies

A worktree of the head at
`.runs/worktrees/opisy-czynnosci-i-przedmiotow/.runs/review-fix/wt-head` with a
junction to `node_modules`, and logs and the fix diff in `.runs/review-fix/`: the junction removed
first, the worktree with `git worktree remove --force` and `git worktree prune`, then the directory;
all removed, no remainder. Nothing kept in `reports/` (no remaining finding needs a probe).

## Unread material

The findings file read in its headings and B1; M1–M5 are in my own words from my first report. The
author's fix report read whole. No decision opened beyond those of my first review (D-144, D-387 and
D-416 rechecked for M1 and M2).

## Searches not found or unclear

none
