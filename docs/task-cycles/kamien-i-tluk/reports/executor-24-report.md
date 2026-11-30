# Report of executor 24 — Slice 24, the chronicle's entry of the break

**Status:** done with concerns (one reach beyond the slice's *Change*: `src/browser/view/chronicle.ts`, see "Reaches beyond the dispatch").

**Base:** `e54597bca19fc9fcee69285c34fe16015ca49e2d`. **Commit:** `8cb681ba4ecb1718e2ee4c5b72fcd6665f22301f` on `task/kamien-i-tluk` (one commit, by path; nothing pushed).

## Files changed (base..HEAD)

| File | Added | Removed |
|---|---|---|
| `src/browser/view/chronicle-entries.ts` | 71 | 18 |
| `src/browser/view/chronicle.ts` | 4 | 5 |
| `tests/view/chronicle.test.mjs` | 172 | 70 |

## What was done

- `chronicle-entries.ts`: `refillEntry` (the existing refill entry, moved out of `eventEntry`) and the new `breakEntry` read the turn's own record (`exchange.characterAction.refill` / `.broke`, the action's item through `breakWords` / `refillWords` of `combat-line.ts`, slice 23). The new exported `eventEntries(event, after)` gives, for a turn, the refill entry and then the break entry (kind `action`, role `text`, the turn's `event.minute`), and for every other event the one entry `eventEntry` gives, or none. No comparison of readings anywhere. `eventEntry` keeps its contract for the turns (still the refill entry only), so `tests/view/gear-words.test.mjs` and `tests/view/chronicle-entries.test.mjs`, which call it on turns, are untouched and pass.
- `chronicle.ts`: the `default` branch of `record` adds each entry of `eventEntries(event, state)` in order (it added the one of `eventEntry` before). The events of an encounter come one per turn in the order of the turns, so the entries stand: refill of a turn, break of the turn, refill of the next turn. The paragraph's place is set at `attacked`, so all of them stand after the paragraph (above it, newest first).
- `tests/view/chronicle.test.mjs`: the two cases that failed for the strike's former kind (`strikeWithStick` → `{ kind: "strike", item }`) are repaired; four new cases (cases written first, seen failing before the code).

## Checks (command, exit code)

| Check | Exit |
|---|---|
| base: `npm test -- tests/view/chronicle.test.mjs` on the slice's base (before any change) | 1 — 2 failing: "an encounter whose strike refilled the main hand …" (`TypeError … reading 'combat'` in `refillWords`, the strike's former kind `strikeWithStick`) and "a real encounter in which the strike takes a stick into the empty hand …" (`TypeError … reading 'alsoInCombat'`), both failed on the base; both are the slice's by its *Goal* and are repaired |
| red run, tests written first, code not yet written: `npm test -- tests/view/chronicle.test.mjs` | 1 — 4 failing by assertion for the missing break entry (the break case, the order case, the real encounter with a stick, the real encounter with a club); the refill case (repaired fixture) passed |
| one mutation (break pushed before the refill in `eventEntries`), `npm test -- tests/view/chronicle.test.mjs` | 1 — the order case and both real-encounter cases failed; mutation reverted (file restored from a copy before the commit) |
| green: `npm test -- tests/view/chronicle.test.mjs` | 0 — 33 pass, 0 fail |
| `npm test -- tests/view/tabs-area.test.mjs` | 0 — 14 pass |
| `npm run typecheck` | 0 |
| `npx eslint` on the two source files and the test file | 0 |
| `npx prettier --check` on the same three files | 0 |
| also run, beyond the *Checks*: `npm test -- tests/view/gear-words.test.mjs`, `…/chronicle-entries.test.mjs`, `…/combat-line.test.mjs` | 0, 0, 0 |
| also run: `python -B .the-way/elements/common/foundation_check.py` (checks the `decision:` quotations of the new cases) | 0 — "0 errors" |
| also run: `node tests/quality/eslint-size-rules.mjs` | one line printed, none of my files (the files stand at 479, 262 and 998 lines; the limits are 800 for a source file and 200 per function) |

The full `npm test` was not run (the cycle's run).

## Own-work check

- **Requirement most likely missed:** the order of the entries of one encounter — "in one turn the refill before the break, a break of one turn before the refill of the next" (task To do 6, D-340) — and that the break reaches the chronicle from a real encounter, not only from hand-written events.
- **Check:** case "the entries of an encounter follow the order of its turns" (hand-written turns: refill+break, refill, break alone; expects, newest first, break, refill, break, refill) and two real-encounter cases (stick, club) with a character that has an empty hand, three pieces and 7 of 8 (stick) or 19 of 20 (club) blows lost, found by a seed loop whose encounter has two strikes of the character; the expected sequence is written out as literals. The mutation above showed the cases catch the swapped order.
- **Result:** pass; mutation caught.

## Walkthrough (`walkthrough.md`)

The change alters what the user sees: new lines in the chronicle of a map run. Checked in the running game: `npm run local` (build of this worktree), Playwright CLI 0.1.22 (Chromium), `https://127.0.0.1:59412`, on Windows 11, desktop layout (the default window; the phone layout was not entered: the change adds rows of text to a list that the screen already draws, no rule of layout is touched). The state was composed with the functions of the built simulation as `loop2-play` gives ("Compose a game state"): one character, `Program` = rule 1 „Zawsze → Eksploruj”, rule 2 „Zawsze → Uderz — Patyk”, trip plan taking 3 sticks and 2 clubs from a chest that held them, empty gear, 7 of 8 blows of a stick lost, all maps marked solved so „Las — wataha” (wolf, cooldown 90) is open; a seed found by the same functions, saved one minute before the attack (minute 102), sent by the page's own save request, the page reloaded.

| Case | By what | Verdict |
|---|---|---|
| A strike that takes a stick into the empty hand and breaks it at the blow that reaches the limit gives „Bierze patyk z plecaka do ręki” then „Patyk pękł”, and the next turn's refill „Bierze patyk z plecaka do ręki” follows, at the minute the turns resolve, all after the paragraph of the encounter | the screen of the map run, tab „Kronika”, filter „Wszystko”, read from the DOM after the encounter at 8× | passed: rows, newest first, `108 Bierze patyk z plecaka do ręki`, `108 Patyk pękł`, `108 Bierze patyk z plecaka do ręki`, then `103 Napada wilk (24/24) … Mag uderza: wilk 18/24 · Patyk pękł · Wilk gryzie: −7 · Mag bierze patyk z plecaka do ręki · …` (the paragraph at the attack minute 103, with the break right after the strike that caused it, slice 23); the three lines are in the order of the turns |
| Console | `playwright-cli console error` | passed: 0 errors, 0 warnings |
| The break of a club („Tłuk pękł”) in the running game | — | not checked in the browser (the test of a real encounter with a club, and the hand-written order case, hold it); the stick walk shows the same code path |
| Side observation | — | on „Skraj lasu” (`forestEdge`) no wolf attacks (the map has no attacker), and `Restart` replays the same seed; neither bears on the task |

What I did not check: the phone layout; the filters „Czynności” and „Walka” in the browser (the tests hold that the break stands among „Czynności” and the paragraph alone under „Walka”); a break of a weapon outside an encounter (none exists: only a strike breaks a weapon, and only in an encounter).

## Reaches beyond the dispatch

1. **`src/browser/view/chronicle.ts` was changed**, though the slice's *Change* names only `chronicle-entries.ts` and the test. Why: one event of a turn must give two entries (the refill and the break) in order, and `eventEntry` returns one entry or null — the only caller, `record` in `chronicle.ts`, adds that one. Returning an array from `eventEntry` would have broken the tests of `gear-words.test.mjs` and `chronicle-entries.test.mjs` (outside the slice) that assert it returns a single entry or null for a turn, so I added `eventEntries` and made `record` call it. Treated as a small mismatch between the plan and the code (a file the change needs), reported here; the change in `chronicle.ts` is the `import` and the `default` branch of `record` plus one line of its doc comment.
2. Read beyond the *Read*: `src/browser/view/chronicle.ts`, `src/browser/view/combat-line.ts`, `src/browser/sim/run.ts` and `combat.ts` (how the events of a turn and `broke` come), `src/browser/sim/types.ts` (the `CombatCharacterAction` and `Wear` types), `tests/view/gear-words.test.mjs` and `tests/view/chronicle-entries.test.mjs` (the tests of `eventEntry` on turns), `.claude/skills/loop2-play/SKILL.md` and `compose-state.mjs` (the walk), `.the-way/task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md`.

## Choices

- **`eventEntries` beside `eventEntry`, `chronicle.ts` changed** (above); rejected: `eventEntry` returning an array (breaks two test files outside the slice), and a break entry placed from the `combatEnded` event (cannot interleave with the refills of the next turns, which the order requires).
- **Kind `action`, role `text`** for the break entry, as the refill entry stands (D-340 rationale: both are changes of the gear the player follows among the actions); if the human wants another kind the cost is one line in `breakEntry` and the tests.
- **Test of a real encounter picks its seed by a precondition** (an encounter with two strikes of the character): a naked character dies in about two turns of the wolf, so the first encounter often has one; the precondition keeps the expected sequence refill, break, refill exact.

## Values that did not pass my reckoning

None.

## Working copies

My directory `.runs/executor-24/` held the debug scripts and the outputs of the runs (a script that composed the state, one that checked it, the run logs); it was removed, with the `.playwright-cli/` directory the CLI made in the worktree and the stray files at `.runs/executor-24-*.txt`. The local game was stopped (`npm run local:stop`: "Local starts stopped: 1") and the browser closed (`playwright-cli close`); no process of mine is left. No screenshot was made.

## Unread material

none — I read whole `guidelines/coding.md`, `coding-browser-module.md`, `testing.md`, `styleguide-browser-view.md` (every line), the two decisions (D-340, D-147, at the lines the handoff gives), the part map lines, `chronicle-entries.ts`, `combat-line.ts`, `chronicle.ts` and the test file's refill and chronicle parts (lines 1-480 and the changed region). `foundations/part_map.md` I read at lines 1-35 (the browser-view entry).

## Searches not found or unclear

- The plan's *Change* does not name `chronicle.ts`, which the two-entries-per-turn design needs (reported above).
- `tests/view/chronicle.test.mjs:300-400` named by the *Read* held the refill cases; the "strike's former kind" in the handoff is `strikeWithStick`, now `{ kind: "strike", item }`.
