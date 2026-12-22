# Executor report: slice 16 — the combat record begins with the archetype's word

**Status:** done

**Commit:** `b0dc472d` feat: :sparkles: begin the rows of the combat record with the character's archetype word (branch task/spotkanie-rzemieslnika, on top of the slice base 3da23dcd).

**Check result (one line):** focused checks all pass; `tests/quality/test_function_and_file_size.py` passes; `npm run build` passes; `foundation_check.py` reports 1 error that is not this slice's (`tests/view/archetype-picks.test.mjs:86`, a `decision:` line with text after the quotation, present on the base and not touched here).

## Files changed (git show --stat of b0dc472d)

| File | Change |
|---|---|
| `src/browser/view/archetype-words.ts` | new, 36 lines: `archetypeWords(archetype)` and `runnerWords(state)`, both giving `{ lower, capital }` |
| `src/browser/view/combat-line.ts` | 44 lines changed: `combatText(combat, words)`; every character row and the death line start with `words.capital`; no literal „Mag” left in the file |
| `src/browser/view/end-window.tsx` | 6 lines: import, and the paragraph call passes `runnerWords(state)`. The statement grew from one line to four, so `EndWindowView` grew by 3 lines (within the allowed 3) |
| `src/browser/view/tabs-area.tsx` | 22 lines: `combat` and `words` travel to the chronicle list; the paragraph is still memoized on the encounter and the words, so the test „the paragraph is composed once for an encounter” (D-382) passes |
| `tests/view/archetype-words.test.mjs` | new, 50 lines |
| `tests/view/combat-line.test.mjs` | 58 lines: call sites go through a local `mageText` helper (expected texts unchanged); one new test for the craftsman's rows and death line |
| `tests/view/combat-line-spells.test.mjs` | 21 lines: same helper, expected texts unchanged |
| `tests/view/gear-words.test.mjs` | 9 lines: same helper, expected texts unchanged |

## Checks run (command, exit code)

- `npm test -- tests/view/archetype-words.test.mjs`, written first: exit 1, all three cases fail on the assertion (`actual: { lower: '', capital: '' }`, expected `{ lower: 'mag', capital: 'Mag' }`), log in `.runs/executor-16/run1-archetype-words-failing.txt`. After the implementation: exit 0.
- `npm test -- tests/view/combat-line.test.mjs`: exit 0 (final run).
- `npm test -- tests/view/combat-line-spells.test.mjs`: exit 0.
- `npm test -- tests/view/gear-words.test.mjs`: exit 0.
- `npm test -- tests/view/end-window.test.mjs`: exit 0.
- `npm test -- tests/view/tabs-area.test.mjs`: exit 1 on the first try, from my first version, which composed the paragraph on every render; the test „the paragraph is composed once for an encounter however often the list draws again” failed (`expected 2, got 6` reads). Fixed by keeping the memo keyed on `combat` and `words`, with `archetypeWords` returning one object per archetype so `words` keeps its identity. Final run: exit 0.
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0.
- `npm run build`: exit 0.
- `npm test -- tests/sim/content-identifiers.test.mjs`: exit 0 (not in the slice's list; run as a check of the word invariant).
- `npx prettier --check` on the eight changed files: exit 0.
- `npx eslint` on the eight changed files: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, one error, `tests/view/archetype-picks.test.mjs:86`, not from this slice (the file is unchanged here; the error is on the base).

Logs of these runs are in `.runs/executor-16/`. No working copy (worktree, clone, script) was made, so nothing needed removing.

## Own-work check (section 3)

- Requirement: every row about the character begins with the archetype word, capital first letter; the death line ends „Rzemieślnik zginął w walce.”; mage texts unchanged.
- Check: the new craftsman test in `tests/view/combat-line.test.mjs` (dodge with no damage plus a death) expects `Rzemieślnik odskakuje · Rzemieślnik zginął w walce.`; the mage's existing tests keep their expected strings.
- Result: pass. Note: the craftsman test was written after the implementation, not seen failing first; the archetype-words test was seen failing first.

## Walkthrough

Not run. The running product shows no craftsman before slice 24 (no control makes one), so there is no user-visible behaviour to walk in this slice, as the handoff states.

## Reaches beyond the dispatch

- Read `guidelines/styleguide-browser-view.md` whole (1763 lines, in three reads because the first read was capped).
- Read `src/browser/sim/understanding.ts` (its private `runnerArchetype`, around line 331) to mirror the team lookup; I did not import it.
- Read `src/browser/sim/types.ts` in parts (the `RunCharacter`, `Character` and `Team` types).
- Read `tests/view/archetype-picks.test.mjs` (the craftsman fixture) and `tests/sim/craftsman-run.test.mjs` (head), for fixtures.

## Other places that state what changed

Search: `Mag` in `src/browser/view/*.ts` and `*.tsx`, and `combatText` callers, with `rg`.

- Changed: `combatText`'s callers, `end-window.tsx` and `tabs-area.tsx` (both in my Change).
- Not changed, outside my Change, same words in other files:
  - `src/browser/view/chronicle-entries.ts`: uses `refillWords` and `breakWords` from `combat-line.ts` (signatures unchanged). Its own refill row prefix is a separate „Mag”-style text, to be handled by a later slice (chronicle).
  - `src/browser/view/now-lines.ts:28-30`: „Mag zamarzł”, „Mag umarł z głodu”, „Mag zginął w walce” (slice 17 or later).
  - `src/browser/view/judging-lines.ts` `deathWords` comment and the „mag” word in the judging text (slice 18 or later, D-334/D-368/D-344 family).
- Similar logic, deliberately different: `src/browser/sim/understanding.ts` `runnerArchetype` falls back to the created archetype when the character is missing; `runnerWords` in `archetype-words.ts` throws, because a missing character is a state the game never holds and a silent fallback would name the wrong archetype. Not merged; named here.

## Unread material / searches not found or unclear

- The handoff's foundation entry for this slice is **D-425** at `foundations/decisions.md:892-910`. What that range holds is the size-of-function-and-file rule (200 lines of a function, 800 of a file). It does not state the archetype-word sentence (the handoff's row 25 text, „Teksty śmierci i walki zaczynają się od słowa archetypu postaci”). I did not find the entry that carries it. My first version cited D-425 in code comments; I removed those citations because they were false. The decision line of my new test was dropped for the same reason. The orchestrator should say which entry is meant.
- `tests/sim/content-identifiers.test.mjs` passes; I did not check whether its word rule now covers the „Mag”/„Rzemieślnik” literals still in `now-lines.ts` (slice 17+).

## Choices made

- `archetypeWords` returns one shared object per archetype (not a fresh object per call), so the chronicle's memo keyed on the words holds. Rejected: a fresh object per call, which would make the memo recompute the paragraph on every clock reading (the D-382 test caught exactly that). Cost if wrong: an extra paragraph compose per read, no visible change.
- `runnerWords` throws on a run without its character instead of falling back to the created archetype. Rejected: the fallback, as in `understanding.ts`. Cost if wrong: a broken state shows the wrong word silently instead of stopping the page.
- `combatText(combat, words)` takes the words as a second argument (a required signature change). The mage's tests call it through a local helper `mageText`, so only the helper's body carries the new argument; the expected texts are unchanged.
- The rows of the character's turn and the death line read `words.capital`; the „Napada …” intro and the creature rows are unchanged.
- Comments in `combat-line.ts` changed where they named „the mage's own health” for „Ucisk”, now „the character's own health”, because the word is no longer fixed to the mage.
