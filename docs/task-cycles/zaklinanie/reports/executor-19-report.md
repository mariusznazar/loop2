# Executor report — slice 19: the guideline of the saved game names every optional key

**Status:** done

## Files changed and commits

- `guidelines/coding-saved-game.md` — 10 lines added, 1 removed.
- Commit `cbfe317a` — `docs: :memo: name every optional key of a saved game (creatureEffects, power)`. Base was `ac9cea10`. Nothing pushed.

## What changed

1. The sentence in the section "Odmowa zamiast wyjątku" that lists the optional keys now names all four: `enchantment` on a piece, `madeHere` on a map-run piece, `creatureEffects` in a combat turn, and `power` in a character's combat action. It previously named only the first two.
2. A new paragraph after the `madeHere` paragraph states the conditions the load checks, read from `src/browser/sim/saved-game.ts`:
   - `creatureEffects` (`exchange`, lines 1094-1123, and `creatureEffects`, lines 1076-1087): absent when neither `burn` nor `slow` acted. When present, it holds at least one of them, each present only where it acted, and no other key.
   - `power` (`characterAction`, lines 1021-1053): absent, or one of `flame`, `ember`, `frost`. Only on a `strike` that left the creature with health (`creatureHealth !== 0`). A killing strike and every other action refuse it.
   - The new paragraph is in Polish, to match the file. No code changed.

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| Foundation check | `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | 0 | `0 errors` |
| Instruction files | `python -B .the-way/instruction-files/check_instructions.py` | 0 | `0 error, 0 warn, 134 info` |

No test was written or run. The slice has no code, and its *Risk* is none.

## Own-work check

- **Requirement:** the guideline sentence names every optional key of a saved game and gives the load's conditions for `power`, exactly as `saved-game.ts` enforces them.
- **Check:** I read the code paths listed above line by line against the new text. I also grepped the repository (excluding `.the-way/`) for the old list. Only this one sentence named the optional keys.
- **Result:** the text matches the code. No automated check covers this prose.

## Walkthrough

Not applicable. The change alters no behaviour a user sees, only a guideline's text.

## Reaches beyond the dispatch

- I read `guidelines/coding.md` whole, `guidelines/coding-saved-game.md` whole and `src/browser/sim/saved-game.ts` whole. All three are named by the slice's *Read*.
- I did not open `task.md` or `plan.md`. The handoff gives the slice's section word for word, and it asks for no more.

## Working copies

None made. Nothing to remove.

## Other places that state what changed

- **Search:** `rg -U` for the phrase "nieobowiązkowe są tylko" and the words `enchantment`, `madeHere` and "optional key" across all tracked files, excluding `.the-way/`.
- **Found and changed:** `guidelines/coding-saved-game.md` only, the sentence above.
- **Found and only named:** none.
- **Repeats of code taken over:** none. The change adds prose only.

## Foundation entries

The slice writes none, and the handoff says none of the plan's entries is mine to touch. No test holds a sentence of a foundation entry, so nothing needed a note.

## Unread material

- `.runs/task-cycles/zaklinanie/task.md` and `plan.md`: not read. The handoff's *Read* list did not name them, and it gives the slice's text.
- Decision D-791, which the new `power` text cites: not read whole. I took the reference from the existing guideline sentence and the code comment.

## Searches not found or unclear

- The handoff's *Current ranges* section is empty. I located the code by its names (`characterAction`, `creatureEffects`, `exchange`) and not by line numbers from the plan.

## Choices made

- I wrote the new paragraph in Polish to match `coding-saved-game.md`, which is written in Polish. I did not rewrite the file in English. The coding guideline's language rule leaves a Polish file in Polish.
- I placed the new paragraph right after the `madeHere` paragraph. That keeps it next to the other per-piece and per-turn optional-key rules and out of the long sentence that lists them.

## Problems observed

- The first `git commit` call was blocked by the `rules-on-demand` hook. The hook showed the git rules and asked for a re-run. The second call, with the same message and add-by-path, succeeded. Nothing was committed by the first call, and no content changed.
