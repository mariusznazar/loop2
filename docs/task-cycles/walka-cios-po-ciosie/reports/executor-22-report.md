# Executor report — slice 22, the end of a fight

- **Status:** done with concerns
- **Commit:** `ebf96c39` on `task/walka-cios-po-ciosie` (author address `mariusznn@gmail.com`).

## Concerns

1. D-316 now says a departing creature leaves by the edge on its side. That holds only where the readings bring turns. `src/browser/view/scene-host.ts:168` brings none, so the running game still runs a departing creature off to the right until Slice 24 (the section: "Without a plan all is as today").
2. `guidelines/styleguide-browser-view.md:1867` says the met archetype leaves "jak stworzenie, które odchodzi: biegnie do prawej krawędzi". The archetype still runs right; a departing creature no longer always does. The file is outside my Change, so it is named and not changed.
3. Two files outside the Change list were edited (see Adaptations).

## Files (added / removed)

| File | + | - |
|---|---|---|
| `src/browser/view/scene-fight.ts` | 43 | 2 |
| `src/browser/view/scene-timeline.ts` | 66 | 11 |
| `src/browser/view/scene-memory.ts` | 43 | 8 |
| `src/browser/view/scene-archetype.ts` | 17 | 8 |
| `src/browser/view/scene-fight-shown.ts` | 31 | 5 |
| `src/browser/view/scene-fight-frame.ts` | 1 | 1 |
| `tests/view/scene-fight-end.test.mjs` (new) | 288 | 0 |
| `foundations/decisions.md` | 5 | 5 |

`scene-timeline.ts` and `scene-memory.ts` stay under 800 lines (722 and 777 lines), so no part was moved out and no line of `guidelines/coding-browser-module.md` was added.

## Checks

| Command | Exit | Note |
|---|---|---|
| `npm run build` (before the code) | 0 | for the failing run |
| `node --test --test-concurrency=2 tests/view/scene-fight-end.test.mjs` (before the code) | non-zero | 14 tests, 10 failed on assertions, 4 passed (behaviour that already held) |
| `npm run build` after the first code | 0 | |
| `node --test --test-concurrency=2 tests/view/scene-fight-end.test.mjs` after the first code | 1 | 13 passed, 1 failed: the archetype stood at 172 and not 116, since `figureThings` did not pass the lying creature on. Fixed. |
| `npm run build` | 0 | |
| `node --test --test-concurrency=2` on `scene-fight-end`, `scene-timeline-effects`, `scene-timeline-moments`, `scene-archetype`, `scene-memory`, `scene-memory-fight`, `scene-picture` | 0 | 197 of 197 |
| the same seven with `scene-timeline`, `scene-timeline-fight`, `scene-fight-frame`, on the committed content | 0 | 261 of 261 |
| `npm run typecheck` | 0 | |
| `python the shared queue script of the main checkout -- npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 tests |
| `python -B .the-way/elements/common/foundation_check.py` (first) | 1 | one quotation of my test did not begin a sentence of D-316; fixed |
| the same again | 0 | 0 errors |
| `npx prettier --check` and `npx eslint` on the changed `.ts` and `.mjs` files | 0 | prettier was run again on the test after its last edit |

Not run: the full gate (CI on the request); the simulation isolation test (nothing under `src/browser/sim/` changed); a browser (no change a user sees, below). The plan's Limits say typecheck goes through the queue; the handoff's point 11 holds over it, so build and typecheck ran outside the queue with 7 GB free.

## Own-work check

- **Requirement most likely unmet:** "the character stands where it fought, its next walk held at the start", with `round` set and under reduced motion, where a held walk would otherwise count as over.
- **Check:** `a mage that goes on round a prop after the fight stands where it fought until „Wznów”` (both motion settings) and the reduced-motion half of the lying test.
- **Showed:** failed on the base for want of the lying wolf, passes after the change with the character at 144.

## Walk through the running product

The slice alters no behaviour a user sees: every new path needs a reading that brings turns, and the only caller in the product (`scene-host.ts:168`) brings none. No walk. Left to Slice 24: the walk of To do 4 (the fall in the last turn, departure in both forms, the lying creature, the archetype beside it, the death).

## Choices

- **The gate is "the readings bring turns"** (new memory field `turnsTold`), not "a plan is kept at this moment". Rejected: gating on the kept plan, which cannot hold after a load, where the section still wants the lying creature. Cost if wrong: after a return to the screen, the reading that ends a fight shows no fall although no turn of it was seen.
- **The end of a fight reuses the run in and the data's movements:** `endedThing` walks the run in backwards with `fall`, `runOff` or `blownOff` of `creature-movements.ts`. Rejected: a second placing of the creature in the timeline. Cost if wrong: small.
- **Blown off:** the data's tumbling frames, carried to the edge, facing the mage. Under reduced motion it stands at its place on the movement's still image (death frame 1); running off stands on run frame 0, as today. Cost if wrong: the look of one still picture.
- **The lying creature gets no facing turn of the mage after a load:** the section does not ask for it, so a mage placed at the right edge can face away from it. Cost if wrong: one rule in `facingAfter`.
- **D-316, *Rejected*:** added "for the edge a departing creature leaves by: unknown", since record Q-10 is not mine to read. Cost if wrong: a rejected way recorded there is missing.

## Foundation entry changed

- D-316 (`row 8`): the departing creature leaves by the edge on its side; the archetype sentence no longer compares its run to the right with a departing creature; the two places of *Verification* follow.
  - English: A creature that departs runs, or is blown, off to the edge of the frame on the side it stands on.
  - Polish: Zwierzę, które odchodzi, ucieka albo jest odrzucane do tej krawędzi kadru, po której stronie stoi.

## Adaptations

- `src/browser/view/scene-fight-shown.ts`, outside the Change list: `endedThing` stands there, beside the placing of the fight's creature it reuses; `creatureThing` takes only the two fields it reads.
- `src/browser/view/scene-fight-frame.ts`, outside the Change list: `creatureImage` is now exported.
- The new files the section foresaw were not needed.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/skill/SKILL.md` and `template.md` (parts printed), `.the-way/task-cycle/skill/foundation_step.md`: to edit D-316. `read.md` and `decide_entry.md` of that skill were not read.
- `.the-way/task-cycle/change/slice.md` and `walkthrough.md`: the method.
- `guidelines/styleguide-browser-view.md`: AGENTS.md asks for it before a change of the view.
- Code read to place the change: `scene-fight-shown.ts`, `scene-picture.ts`, `scene-round.ts`, `scene-closer-view.ts`, `scene-fight-plan.ts`, `scene-thing.ts`, parts of `creature-movements.ts`, and the tests of the memory's fight, the effects, the moments and the archetype.

## Working copies

`.runs/executor-22/` held edit scripts and logs of the checks; removed whole. No worktree or clone was made.

## Other places that state what changed

Searched with `rg -U` over tracked files outside `.the-way`: "runs/running/blown off to the right|edge|it", "as a creature that departs", "as a departing creature", "departs does", "do prawej krawędzi".

- Changed: D-316 binding sentences and *Verification*; the comments of `scene-fight.ts`, `scene-timeline.ts`, `scene-archetype.ts`.
- Named only, outside my Change: `guidelines/styleguide-browser-view.md:1867` (concern 2).
- Left as they are: the *Rationale* of D-316 (`foundations/decisions.md:13843`); names of tests in `scene-timeline-effects.test.mjs` and `scene-picture.test.mjs` that say a departing creature runs off to the right, which stays true without turns; `scene-fight.ts` comment on the effect without turns.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1–868 of 1954, then searched the rest for the scene's rules and read the lines found. The dispatch's *Read* does not name it; AGENTS.md does.
- Everything the dispatch names was read whole or as the passages it gives; of `.the-way` material see "Reaches".

## Searches not found or unclear

- Record Q-10, which the section cites for the edge a creature leaves by, is not among the files the handoff lets me read, so the ways weighed for it are not known to me.
- The plan's *Change* does not list `scene-fight-shown.ts` and `scene-fight-frame.ts`, where the placing and the image of the creature that the end of a fight needs already stand.
