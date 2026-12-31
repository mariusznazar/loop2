# Report: executor of Slice 10

- **Status:** done with concerns (screenshot of the changed creature card not made; two view tests outside *Change* updated)
- **Base:** 38307e2770a7f6caa2df761d3cd3e9ee20ea2f92
- **Commits:** a4d1239df (feat: code and tests), 9c3e1366e (docs(foundations): Verification fields). Not pushed.

## Files changed (+/-; total 329 / 31 by `git diff --stat`)

- `src/browser/sim/completed-understanding.ts` 34, `data/creatures.ts` 6, `game.ts` 3, `loot.ts` 31, `random.ts` 4, `run.ts` 14 (changed lines)
- `tests/sim/completed-understanding.test.mjs` +51, `loot.test.mjs` 173, `random.test.mjs` +15
- `tests/view/knowledge-card-facts.test.mjs` 12, `knowledge-card.test.mjs` 5 (**outside *Change***)
- `foundations/decisions.md` 12 (Verification of D-480 and D-548; named as the slice asks)
- `tests/sim/catalog-loot-weapons.test.mjs` is in *Change* and needed no change.

## Checks (command, exit code)

Written first, failing on their assertions:
- `npm test -- tests/sim/loot.test.mjs` exit 1 (14 pass, 7 fail)
- `npm test -- tests/sim/completed-understanding.test.mjs` exit 1 (23 pass, 2 fail)
- `npm test -- tests/sim/random.test.mjs` exit 1 (20 pass, 1 fail)

After the code, all exit 0:
- `tests/sim/loot` (21), `completed-understanding` (25), `catalog-loot-weapons` (10), `discovery` (75), `loop` (47), `judging` (22), `random` (21)
- `tests/balance/agreement` (21), `engine` (11)
- `tests/view/knowledge-card-facts` (14), `knowledge-card` (7). These two were not run before their expected line was updated; their old expectation "skóra wilka, kieł wilka" cannot match the new creature row (reading, not a run).
- `python -B .the-way/elements/common/foundation_check.py` 0 ("0 errors")
- `node tests/quality/eslint-size-rules.mjs`: 0 over a threshold
- `npx eslint`, `npx prettier --check` on the changed files: 0

Not run: the full suite; `tests/sim/carried-*`, `tests/sim/breastplate.test.mjs` and the other callers of `stepMinute`/`finishMinute` outside my Checks; `tests/browser/`; `tests/quality/`.

## Own-work check

Requirement most likely unmet: the list „Wynieś” is read the same by the balance instrument (and not only by the manual run and the loop). Probe: `runOnce` on `forestPack`, seeds 1-5, program kick + explore, with `bring` empty and with `wolfCarcass 1`. With the list, the two seeds that beat a wolf (1, 4) hold 1 carcass; without it 0; minute and outcome equal in both (147 death, 112 death, 221 death, 127 death, 163 death). The judging passes no list, so it takes the same default from the program; no test or probe of mine reads a carcass inside a judging.

## Walk

No walk with cases: the plan's *Goal* leaves it to Slice 18, "since the game shows it wholly only then". Left to Slice 18: To do 2 (the carcass coming into the backpack, on screen) and To do 8 (what a loaded older save gets). No screenshot was taken.

What a screen shows differently already after this slice: the card of the wolf and of the bear on Wiedza now lists the carcass in „Łup” (for the wolf: „1 skóra wilka, 1 kieł wilka, 1 tusza wilka”), read from the creature's row. Held by the two view tests; not inspected in a browser (deferred with the walk, so it is unchecked on screen). Slice 18 should look at it.

## Choices

- A carcass is recognised by the `dressing` property of its row (rejected: a list of identifiers in `loot.ts`; cost if wrong: a later thing with `dressing` would be gated by „Wynieś” too).
- `lootBeaten` takes `bring` as a required fifth argument; the default lives in `stepMinute` and `finishMinute`.
- `provenBeaten` reads held items only, as D-548 says "a thing held"; a held action or creature proves no beating.
- The card shows the carcass in „Łup” (it follows D-480 "a thing of its loot"). Rejected: hiding it on the card, which would need code outside the slice.
- Test expectations changed in the two card tests and in the data-row case of `loot.test.mjs`, because the requirement adds the carcass to the creature's row. No assertion weakened.

## Foundation

Lines `decision:` added: D-480 and D-439 in `tests/sim/loot.test.mjs`, D-548 in `completed-understanding.test.mjs`, D-22 on the new stream in `random.test.mjs`.
- D-480 *Verification*: took out "when a carcass comes into the backpack"; left the cook's case and the limit-of-turns/death part, with the pair narrowed to the cook.
- D-548 *Verification*: took out "or for a beaten creature" and its two examples.
- D-439 *Verification* unchanged: its unchecked part speaks of the twelve runs of a judging, which no test of mine holds.

## Other places that state what changed

Searched (rg over tracked files without `.the-way`, decisions and `.mjs`/`.json` excluded) for "skin and fang", "wolfHide…wolfFang", "skóra i kieł", "for a beaten creature", "crafting a held action", "streams of the map"; and for readers of `CREATURES[..].loot` in `src`, `balance`, `tests`. Changed: the header comment of `loot.test.mjs` and of `completed-understanding.ts`, the two card tests. Readers that now see the carcass with no code change: `knowledge-card-facts.ts:114` (card „Łup”), `knowledge-facts.ts:94` („Skąd: łup po pokonanym ataku” on a carcass), `rule-faults.ts:237` (counts a carcass as something the map's attacker can bring even when „Wynieś” does not name it; Slice 16 adds the mark for that). Nothing else to change. No code taken over.

## Reaches beyond the dispatch

- `plan.md`, searched for "Łup", "knowledge-card", and read lines 196-217 (end of Slice 14, Slices 15 and 16): to see whether a later slice owns the card line. Slice 15 names `knowledge-card-facts` among its Checks but not in its *Change*.
- `foundations/decisions.md` D-548 (whole), `elements/decisions/template.md` "Verification".
- `task-cycle/change/walkthrough.md`, `ui_check.md`; `src/browser/view/knowledge-card-facts.ts`, `knowledge-facts.ts`, `src/browser/sim/rule-faults.ts`, `understanding.ts` (`programInRepertoire` keeps the trip plan).
- A probe of the carried test documents: none holds in its Understanding a thing that proves a beating, so by reading the `carried-*` tests are not moved by the new rule.

## Working copies

`.runs/executor-10/` (runner, edit scripts, probes, test outputs): removed. No screenshot, no worktree.

## Unread material

- `guidelines/coding.md`, `testing.md`, `coding-simulation-module.md`, `coding-content-data.md`, `coding-saved-game.md`: read whole.
- Invariants `rule-state-from-pick`, `understanding-order`, `catch-up-state`, part `simulation`, glossary "beaten attack", "manual map run", "judging", D-388: not read.
- `src/browser/sim/gathering.ts`, `trip.ts` (only `tripLoot`), `loop.ts` and `balance/engine.mjs` (named ranges): the rest not read.
- `task.md` To do 2 and 8 and Acceptance criteria: read from the handoff.

## Searches not found or unclear

none

## Process notes

- The handoff's Checks leave out `tests/view/knowledge-card*.test.mjs`, which the change to the creature rows breaks.
