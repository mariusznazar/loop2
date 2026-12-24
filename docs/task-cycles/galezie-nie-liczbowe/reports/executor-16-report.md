# Executor report, Slice 16

**Status:** done

## Commit and files

Commit `aa0e6e26` on `task/galezie-nie-liczbowe`, base `952e6d17`, not pushed.

| File | Added | Removed |
|---|---|---|
| `src/browser/view/rule-picks.ts` | 69 | 24 |
| `src/browser/view/program-editor.ts` | 21 | 3 |
| `src/browser/view/rule-sentence.ts` | 6 | 5 |
| `tests/view/branch-picks.test.mjs` (new) | 166 | 0 |

What changed:
- „Przywołaj” is a resource action: its rule reads „Przywołaj — Jagoda”, its second step offers only food, and switching to it writes a food, not the stick that stands first.
- The condition of a branch not bought now has its cell, greyed with „gałąź niewykupiona”, or with „wybierzesz w przejściu postaci, która ją kupiła” with no map run.
- The order of the cells, „Rzuć” with its question, target price and no backpack note, and the price of „Przywołaj” already came from the data; the new tests hold them.

**Note from the review of Slice 6:** verified in the walk that „Przywołaj” offers the pick of the thing („Co przywołać?”: „Jagoda” with „leży na tej mapie”, „Grzyb” greyed with „nie ma go na tej mapie”; no stick).

## Checks

| Command | Result |
|---|---|
| `node --test --test-concurrency=2 tests/view/branch-picks.test.mjs` before the code | exit 1, 5 of 8 failed on their assertions (a missing cell for the condition among them); 3 passed, holding what the data already gave |
| `npm run build` | exit 0 |
| `node --test --test-concurrency=2 tests/view/branch-picks.test.mjs tests/view/condition-edits.test.mjs tests/view/rule-signs.test.mjs` | exit 0, 38 of 38 |
| `npm run typecheck` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` (after `git add`) | exit 0, 0 errors |
| `prettier --check` and `eslint` on the changed files | exit 0 |
| Queued batch of 12 older pick tests | 150 of 158 passed, 8 failed (below) |

Not run: `npm test` and any whole gate (cycle rule); no `progression` measurement.

### The 8 older tests that fail, measured on the base `952e6d17`

All 8 compare a list of cells or of data kinds that lacks the new entries, which the *Goal* announces as red for Slices 21 and 22.

| Test | On the base |
|---|---|
| `gear-editor.test.mjs:202` („Załóż” at the end of „Żywność i walka”) | fails too |
| `program-editor.test.mjs:840` (every program the editor builds) | fails too |
| `program-editor.test.mjs:1131` (six groups of actions) | fails too |
| `rule-picks.test.mjs:101` (six groups of actions) | fails too |
| `spells-pick.test.mjs:82` („Czary”) | fails too |
| `spells-pick.test.mjs:103` (spells of combat) | fails too |
| `program-editor.test.mjs:1205` (four groups of conditions) | passes; fails after this slice (the new condition cell) |
| `rule-picks.test.mjs:58` (four groups of conditions) | passes; fails after this slice (the new condition cell) |

For the repair slice: `program-editor.test.mjs:840` fails at its two hard-coded lists of condition and action kinds. A temporary copy without those two assertions passed against this slice's build (copy removed). Its loop does not name `summon` in the `withActionResource` branch.

## Own-work check

Requirement judged most likely missed: picking „Przywołaj” must write a food, since the editor takes the first offered resource, which is the stick. Check: the case „„Przywołaj” has its price at the action, and picking it writes a food”; it failed before the code and passes now.

## Walk

Where: Windows 11, headless Chromium through playwright-cli, local start `https://127.0.0.1:52147`, computer layout 1280 × 720 and phone layout 360 × 740 with touch. 8.3 GB free before the start; one browser, closed; the local start stopped. State composed with the simulation: „Ala” with the seven branches, „Bez” with none, everything known (and a variant knowing no item but the stick).

| Case | By what | Verdict |
|---|---|---|
| Groups of the pick: „Rozbierz — ognisko” ends „Ogień”, „Rzuć” after „Uderz”, „Kopnij w łapę” after „Kopnij”, „Przywołaj” after „Wyczuj”, „Wielka odnowa” after „Odnów”, icons | pick on Programy | pass |
| Prices: „Przywołaj (35 energii natury)”, „Wielka odnowa (30 energii natury)” at the action; „Rzuć” none at the action, „Tłuk (1 tłuk)” at the target; no backpack note | pick | pass |
| Condition last in „Inne”; with no map run „wybierzesz w przejściu postaci, która ją kupiła” on it and on the five actions | pick on Programy | pass |
| A rule with each of the five actions and the condition, icons in the rows | map run Las — wyręb | pass |
| ✓ and ✗ at the condition for „Ala” (✗ at 40 min, ✓ at 240 min) | rule editing | pass |
| „Bez”: every such rule „gałąź niewykupiona”, ✗ also where the value would hold, the cells greyed with that reason | map run of „Bez” | pass |
| „Rzuć” and „Przywołaj” „nie znasz jeszcze celu” while only the stick is known | map run, stick-only state | pass |
| Postać: seven branches with „cena 3”, no „teraz → po kupnie” | `#/postac/2` | pass |
| Wiedza: seven branches with description, „3 pkt”, „od poziomu 4” | `#/wiedza`, tab Umiejętności | pass |
| Cards of the five actions and their icons; „Rzuć” has „Czas: tura” and no „Zużywa” | `#/wiedza`, tab Czynności | pass |
| Credits of the five icons | „Autorzy grafiki” on Siedziba | pass |
| Phone layout: open pick with the step of „Przywołaj”, rule editing with the condition pick, Postać with trees open, Wiedza with trees open | `phone-measure.js` | pass (only the tab bar of Wiedza scrolls, as D-276 allows) |
| Side observation | the whole walk | Las has no attackers, so the condition shows ✗ there at any number (D-376); no defect |

**What I did not check:** the carrying out of the five actions and their scene (earlier slices); the reason „wygaszone na tej mapie” at the condition (no map of the data suppresses „Unik przed ciosem”); Firefox, Edge and a real phone; the chronicle was not saved to `.runs/checks/` before the browser closed. The console was saved (`.runs/checks/executor16-console.txt`, `executor16-console-files.txt`) and holds no `uncaught`, `saved-game-load` or `scene-not-drawn` line. No requirement is left to a later slice, and I saw no error outside the task's scope.

**Screenshot** (phone layout, the open pick with „Przywołaj”; pushed to the screenshots repository as `loop2-play` gives, only the made-up account exists in that start and none shows):

![pick of a rule with „Przywołaj”](https://github.com/mariusznazar/screenshots/blob/0b0623d50841e915ca2be68323ad58b938ad1f42/loop2/galezie-nie-liczbowe/executor-16-pick-summon-phone.png?raw=true)

## Choices

- The narrowing to food is read from the data (`resourceTargets`) by one helper `targetableResources` in `program-editor.ts`, used by the switch, the pick, the target step and the archetype probes. Rejected: a „summon” case in each of them. Cost if wrong: small.
- The condition cells list every condition the Understanding holds (`state.understanding.conditions`); `repertoireOf` narrows conditions by bought branches alone, so that is the known set. Rejected: `knownRepertoire`, which gives the same list through a longer route.
- A bought branch's condition that the map suppresses reads „wygaszone na tej mapie”, as `conditionReason` in the simulation does. No data reaches it, so no test holds it.

## Reach beyond the dispatch

- `sim/understanding.ts` (the repertoires), `view/rule-pick.tsx`, `view/rule-panel.tsx` (callers of the picks), `view/scene-picture.ts` and `scene-gathering.ts` (other users of `namesResource`, to see that „Przywołaj” does not break them), `sim/data/conditions.ts`, `branches-without-number.ts`, `sim/attack-cooldown.ts` and `data/maps.ts` (to reach ✓ in the walk), and the older pick tests.

## Working copies

- A worktree of the base at `.runs/executor-16/base`: removed, pruned.
- `.runs/executor-16/` (scripts, composed states, logs), `.runs/executor-16-build.log`, `.playwright-cli/` and the clone `.runs/screenshots`: removed.
- `tests/view/zz-executor16-probe.test.mjs`, the temporary test copy: removed.
- The database of the local start stays under `.runs/local-start/`, as `loop2-play` leaves it.

**Other places that state what changed:** searched for the lists of the resource actions („Obchód” with „Wyczuj”, „the resources for”, „names a resource”, `RESOURCE_ACTION`) outside the foundation and tests. Changed: the comments in `rule-sentence.ts`, `rule-picks.ts` and `program-editor.ts`. No other place needed a change. The repeated choice between the two reasons of a branch not bought is now one function, `branchReason`.

**Unread material:** none.

**Searches not found or unclear:** the handoff's „the pick of a rule or of a run” was read as the pick of a rule outside and during a map run; no separate pick of a run for resources was found.
