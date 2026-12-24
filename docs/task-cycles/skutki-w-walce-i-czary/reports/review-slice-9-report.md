PASS 8e019e8c0b75ff493c71c2a5d47b083050d95048

Review of slice 9, range `54d1999f..8e019e8c`. No blocking finding, 5 Minor (one of them out of scope).

## Findings

### Critical

None.

### Important

None.

### Minor

1. **`src/browser/sim/saved-game.ts:1101` — in a fight where the character acts first, the fire's part of the last turn is not compared with the missing action of the creature.** `if (endedByCharacter && turn.characterAction !== null) return;` leaves before `burnedDown` is asked, so a turn with an action of the character, no action of the creature and `creatureEffects` loads whatever the effects say. The probe shows four such crafted documents admitted: the fire left 5 health (the paragraph then reads „lis 5/36 · Lis pokonany.”), the fire `ends`, slowing beside the fire, and the outcome `characterFled` with a fire. The game writes none of them: where the character's own action ends the fight, `combatTurn` returns no effects, so effects on such a turn can only mean the fire's death. D-213 counts the agreement of a document's own fields to its build.
   Why only Minor: the executor's reading is open in the *Goal* ("only where today's rule lets it, or where the fire left 0 health"), nothing throws, the harm is the crafting player's alone (D-07), and the load already leaves other health numbers of a fight uncompared, such as `creatureHealth` of the result against `outcome`.
   A repair is one condition: take the early return only for a turn with no `creatureEffects`. It also gives a meaning to `first ||` in `burnedDown`, which today decides nothing: replacing `(first || turn.characterAction === null)` by its right half alone leaves the tests green and is equivalent in behaviour.
   Evidence: `reports/review-slice-9-probe.mjs`, the `craft` lines; `reports/review-slice-9-mutations.mjs`, the sixth mutation.

2. **`src/browser/sim/saved-game.ts:1038-1066` — a turn in which the fire left 0 health and the creature still strikes loads.** The type (`CombatExchange`) says the creature has no action there; the two fields disagree without game data. The *Goal* lists the checks and does not name this one, and the executor says so. The consequence is as in finding 1: a crafted save alone, and a paragraph that reads oddly („lis 0/36 · Lis gryzie: −5”). Evidence: probe line "dead by fire yet strikes".

3. **`tests/sim/saved-game-spells-cast.test.mjs:370` — the case "no effect" passes for another reason than the check it names.** It empties `creatureEffects` of the last turn, whose creature part is none, so the load refuses it as an unexplained missing action. With `if (acted.length === 0) refuse();` removed, `saved-game-spells-cast`, `saved-game-spells` and `carried-combat-set` stay green. The product code is right: the requirement "the field holds at least one effect" is met, but no test holds it. Emptying the effects of the turn at `taken`, with its lost turn kept, would hold it. Evidence: `reports/review-slice-9-mutations.mjs`, first line `SURVIVED`.

4. **`tests/sim/saved-game.test.mjs:285` — `trees: 12` is no longer the length of the list.** The case is named "a count of the Wiedza from 0 up to the length of its list loads"; the fixture now holds 16 trees (14 before this slice), so the upper edge of the trees is not tried there any more. The refusal one above the length is still tried, from the document itself. The executor names the place and left it, as the file is outside *Change*; it is one number.

5. **`foundations/decisions.md`, D-548, *Verification* — "For an attack of any creature, which no test holds yet" is not true after this slice.** `tests/sim/carried-combat-set.test.mjs` holds both the example that complies (the bear alone brings the set) and the one that violates (no creature, no set). Out of scope for this slice, which does not write the foundation; the return step should correct it.

## Against the requirements

- The game's own records are admitted (D-386): 60 000 fights of random programs of 1 to 4 rules from „Żar”, „Szron”, „Iskra”, „Podmuch”, „Zawierucha”, „Kopnij” and „Odskocz”, with random bought ranks, health and energy, against every creature, saved and loaded: 0 refused, 0 changed. 1774 ended in a death by fire, 963 of them with the mage acting first; 7213 had a turn taken by slowing. All four outcomes occurred.
- Reading `startedTurn`, `creatureTurn` and `combatTurn` agrees: a death by fire holds `burn` with 0 health, `ends` false and no `slow`; `takesTurn` stands only with a lost turn.
- Hostile input at the new field: null, a number, a text, a list, an empty object, an own `__proto__`, a foreign key, an effect of null or of a list and an undefined effect are each refused with no exception.
- The version stays 28, as slice 5 raised it for the whole task. The fields of version 27 are checked. The three cases of the carrying agree with point 11 of the task. In mutations of the reader (set by the wolf alone; set always; spells by any creature) the new test fails each time.
- The full document has turns of both effects with their ends, a program with „Żar” and „Szron”, and both skills with bought branches.
- No code made for a test, no reserved choice, no expectation of an existing test weakened. The case of version 26 became a loop over 26 and 27 with the same assertions. No invariant test lost a check.
- The executor's walk agrees with the change: a reload after such a fight now keeps the game. Its cases follow from the task and its unchecked cases have reasons. Its own-work check (D-386) is the right weakest place; my run confirms it with bought ranks and other programs.

## Declined to judge

- The words of the paragraph of a crafted fight (`src/browser/view/combat-line.ts`): view code of another slice.
- Whether `src/browser/sim/completed-understanding.ts` is built right: slice 8. I judged only that this slice's tests catch its breaking.

## Checks

In the worktree at 8e019e8c, one after another:

| Command | Exit | Time |
|---|---|---|
| `npm test -- tests/sim/saved-game-spells-cast.test.mjs` | 0 | 60 s |
| `npm test -- tests/sim/carried-combat-set.test.mjs` | 0 | 40 s |
| `npm test -- tests/sim/saved-game.test.mjs` | 0 | 300 s |
| `npm test -- tests/sim/saved-game-spells.test.mjs` | 0 | 42 s |
| `npm test -- tests/view/combat-line-spells.test.mjs` | 0 | 54 s |
| `npm test -- tests/sim/saved-game-admitted.test.mjs` | 0 | 45 s |
| `npm test -- tests/sim/carried-save.test.mjs` | 0 | 463 s |
| `npm test -- tests/sim/carried-fields.test.mjs` | 0 | 372 s |

In my working copy, built with `tsc -p tsconfig.browser.json` (exit 0):

- `node tests/sim/review-probe.mjs`, exit 0: the fights and crafted documents above. Kept as `reports/review-slice-9-probe.mjs`; it runs from `tests/sim/` of a built checkout.
- `node mutate.mjs`: 12 hand mutations of the built load and reader, 10 killed, 2 survived (findings 1 and 3). Kept as `reports/review-slice-9-mutations.mjs`; it runs from the root of a built checkout and restores each file.

Not run: the full suite, `foundation_check.py`, ESLint and Prettier (the cycle's own full run holds them); the walk in a browser (not repeated; the executor's report is the only evidence of it). No check ran longer than 15 minutes.

## Reach beyond the dispatch

- `src/browser/sim/combat.ts`, `src/browser/sim/combat-spells.ts`: which records the game writes.
- `src/browser/view/combat-line.ts`: what an admitted crafted fight does on the page.
- `src/browser/sim/document-checks.ts`: how the shared checks treat foreign and inherited keys.
- `src/browser/sim/data/actions.ts`, by search, and D-548 whole: which event reveals the set and the spells.
- `tests/sim/saved-game.test.mjs`, by search: the counts of the Wiedza.

## Working copies

`.runs/worktrees/skutki-w-walce-i-czary-fundament/.runs/review-slice-9/`, with a worktree of 8e019e8c in `wt/`, a run script and logs: removed, `git worktree prune` run. The checks rebuilt the ignored `dist/` of the reviewed worktree; its tracked files are unchanged.

**Unread material:** `tests/sim/carried-versions.test.mjs` read to line 330. Everything else the dispatch names was read whole or in the ranges it gives.

**Searches not found or unclear:** the handoff gives `.runs/review-slice-9/` without its root; I took the worktree it says to read from.
