# Report — executor of slice 2

**Status:** done with concerns (the concerns lie outside this slice's *Change*, see "Problems observed")

## Commit and files

`e8401a99` feat: burning and slowing act in combat, and a weaker reduction replaces no stronger one (slice 2, D-140, D-144)

| File | added | removed |
|---|---|---|
| `src/browser/sim/combat-spells.ts` | 52 | 14 |
| `src/browser/sim/combat.ts` | 59 | 14 |
| `tests/sim/combat-effects.test.mjs` (new) | 263 | 0 |
| `tests/sim/weakening.test.mjs` | 38 | 39 |

## Checks

Failing first, before the engine change:

- `npm test -- tests/sim/combat-effects.test.mjs` — exit 1, 10 of 10 failed on assertions.
- `npm test -- tests/sim/weakening.test.mjs` — exit 1, 10 passed, the 2 new „keeps the dodge's stronger reduction” tests failed.

After the change, last run (all exit 0):

- `npm test -- tests/sim/combat-effects.test.mjs` (10), `weakening` (12), `combat` (20), `combat-spells` (9), `rozblysk` (5), `counter` (10), `judging` (21)
- `npm test -- tests/quality/test_function_and_file_size.py` (2)
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` — 0 errors. Its first run gave exit 1 with 3 errors (lines 62, 85, 137 of the new test quoted D-140 from mid-sentence); the quotations were corrected.
- `npx prettier --check` and `npx eslint` on the four files — clean. Their first run failed (Prettier on `combat-spells.ts`; an unused `SELF_HURT` in `weakening.test.mjs`); both corrected.
- `python -B .the-way/elements/common/foundation_check.py` (without the flag, not in *Checks*) — exit 1: the 3 quotation errors above (since corrected) and `craftsman-first-maps` reads `test` and no test cites it. The latter is not from this slice: `git grep "invariant: craftsman-first-maps" 6f5f50a5 -- . ':!*.md'` finds nothing. Not run again after the quotation fix.

Not run: the full gate (handoff), Stryker (the reviewer's).

## Own-work check

Requirement most likely unmet: "health never below 0, at 0 the fight ends as beaten, no action of either side after it, and a fight won by fire gives the whole health to the record of judgings (D-440)", plus the join with the strict load. Checks: the two fire-kill tests (both orders of the sides) pass; `judging.ts` reads `health - result.creatureHealth`, which fire brings to 0. Reading the strict load shows it does not take the new records yet (below).

## Walk through the running product

The change alters what a user sees: the numbers in the paragraph of a fight where a weaker reduction used to replace the dodge's. Burning and slowing are reached by no spell, so no walk can show them; they are left to the slices that bring the spells.

System: Windows 11, Playwright CLI, `npm run local` at `https://127.0.0.1:62582`, computer layout 1280x720. State composed with the simulation: a character with „Kontra”, „Zawierucha” and „Podcięcie”, on Skraj lasu, with a wolf attack under way; program „Przeciwnik ma poniżej 24 → Kopnij; Energia natury poniżej 100 → Odskocz; Zawsze → Zawierucha”.

| Case | By what | Verdict |
|---|---|---|
| „Kopnij” with „Podcięcie” after „Odskocz”, while the wolf loses turns, leaves the dodge's reduction: the next bite takes 2, the one after it 5 | fight paragraph on the run screen | passed: „Mag odskakuje: wilk 22/24 · Wilk zbiera się z ziemi · Mag kopie: wilk 19/24 · Wilk gryzie: −2 · Mag kopie: wilk 16/24 · Wilk gryzie: −5” |
| The fight ends as the simulation gives it | run screen | passed: „Wilk pokonany.”, Zdrowie 76 (the same as `resolveCombat` in Node) |
| Side observation | console | no errors |

Not checked: practice of the dodge on the screen Postać (held by the tests), „Parowanie” in the browser, the phone layout (no layout change). One screenshot was looked at and not published: no screen design changes, only numbers in a paragraph; it was removed with the working copies. Console saved to `.runs/checks/executor-2-console.txt`.

The first two walk attempts showed no dodge in the browser: my composed state did not hold the condition „Energia natury poniżej” in the Understanding, so the game rightly passed the rule over (`programOf`). A fault of the composed state, not of the product.

## Choices

- Slowing keeps `takesNext` in `Fight.lasting`, flipped at each counted turn. Rejected: keeping the total turns and deriving parity — one number more that a recast must keep in step. Cost if wrong: internal type only.
- `startedTurn` replaces `losingTurn` in `combat-spells.ts`; `creatureTurn` is split into `creatureAction` (the old strike/dodge code) and the wrapper with effects, in the same commit. Rejected: growing the one function.
- Where the fire beats the creature, the turn's record holds `burn` alone, no `slow`: slowing takes or leaves an action, and there is none. Cost if wrong: one field in the record of such a turn.
- `ends` is false for both effects in any turn whose creature part ended the fight, the creature's lethal blow included (reading of the `types.ts` comment).
- A weaker reduction: the guard is in `weakenedAfter` alone. A dodge (5 or 6) is never weaker than a weakening (at most 4), so „Odskocz” needs none. An equal one replaces, as D-144 *Verification* says.
- A `refused` effect cast again still sets the turns anew in the engine; slice 6 keeps the program from casting it.
- Tests changed for the requirement (To do, point 10): the two „replaces the dodge's reduction” tests give way to two that hold the opposite, on the „Zawierucha” course; `SELF_HURT` went with them; two quotations of the changed D-144 sentence updated, and the file head.

## Other places that state what changed

Searched: "replaces the waiting/dodge", `losingTurn`, "lost to „Zawierucha”", "no test holds yet".

- Changed: comments of `weakenedAfter`, `combatTurn`, `resolveCombat`, the creature's turn; the head of `weakening.test.mjs`.
- Named, outside *Change*:
  - `src/browser/sim/types.ts:197` — "its turn lost to „Zawierucha”"; slowing loses turns too.
  - `src/browser/view/combat-line.ts:105` — the same in the comment of `creatureTurnWords`; a turn slowing took reads „Wilk zbiera się z ziemi” (slice 3's file, as the handoff says).
  - `foundations/decisions.md:7639` (D-140 *Verification*) — "the effects over turns, which no test holds yet"; `tests/sim/combat-effects.test.mjs` holds them now.
  - `foundations/decisions.md:7809` (D-144 *Verification*) — "For a weaker reduction set later … which no test holds yet"; `weakening.test.mjs` holds it now.

No code was taken over, so no repeat to merge.

## Problems observed

- The strict load does not take the new records: `exchange` in `src/browser/sim/saved-game.ts` reads exactly the keys `creatureAction`, `characterAction` (`fields` refuses any other), so a turn with `creatureEffects` is refused; and `exchanges` refuses `creatureAction: null` unless the character acted first, so a fight the fire won with the creature first (both actions `null`) is refused too. Unreachable while no action of the data `leaves` burning or slowing; the slice that changes the save must cover both before a spell carries one. Found by reading, not by a test.

## Reach beyond the dispatch

- `judging.ts` and `saved-game.ts` (exchange reading) — own-work check.
- `combat-line.ts`, `run.ts`, `game.ts` (`programOf`), `understanding.ts`, built `dist/` — the walk and finding why the browser passed the dodge rule over.
- `walkthrough.md`, `ui_check.md`, `.claude/skills/loop2-play/` — the walk.
- `tests/sim/program-fixture.mjs` — composing the walk's state.

## Working copies

`.runs/executor-2/` (composed state, compose and probe scripts, logs, screenshot) and `.playwright-cli/` (walk scripts) stood in the worktree root; both removed. The local start was stopped. `.runs/checks/executor-2-console.txt` stays, as `loop2-play` gives. No worktree or clone was made.

## Unread material

`foundations/decisions.md`, D-141: the entry's head and *Verification* read, not its *Rationale* (the dispatched range ends before it). `tests/sim/combat.test.mjs` is not among the *Read* files and was only run. Everything else named was read in the dispatched ranges or whole.

## Searches not found or unclear

none
