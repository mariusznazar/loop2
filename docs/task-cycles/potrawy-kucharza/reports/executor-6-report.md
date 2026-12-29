# Executor-6 report — slice 6, the tree „Gotowanie” of the cook

**Status:** done with concerns

Concerns in short: the walk checked the tree, the pick and the „robi to kucharz” case, but not a finished cooking and not the real meeting of the cook (both unchecked, reasons below). One design point in the pick outside a run is flagged for the orchestrator (walk case 4).

## Commit and files

- Commit `fa6a17ae3` on `task/potrawy-kucharza`: "feat: :sparkles: add the cook's tree Gotowanie with its four branches" (author address as the repository's configuration gives it).
- 9 files, 251 insertions, 12 deletions:
  - `src/browser/sim/data/branches-of-cooking.ts` (new, +48): the four branches.
  - `src/browser/sim/data/skills.ts` (+10): skill `cooking` „Gotowanie” after `enchanting`; `...BRANCHES_OF_COOKING` after `...ENCHANTING_BRANCHES`; import.
  - `src/browser/sim/data/branch-effects.ts` (+12, −1): kind `extraPortion` added to the amount kinds; kind `embers` (no amount).
  - `src/browser/sim/data/archetypes.ts` (+2): `"cooking"` in the cook's predispositions.
  - `tests/sim/cooking-tree.test.mjs` (new, +153): 9 tests.
  - `tests/sim/data.test.mjs` (+19, −11): the free-action list loses `cookDish`/`cookPot`; the pair list gains „Gotowanie”; the group test becomes four groups (cook's alone = group 3, last); skill count 23 → 24.
  - `tests/sim/spells-data.test.mjs` (+10, −6): the spell trees are checked before `enchanting` and `cooking` last; count 23 → 24.
  - `tests/sim/former-names.test.mjs` (+5): register gets `cooking` and the four branch identifiers (required by the content-data guideline for new identifiers).
  - `tests/sim/archetypes.test.mjs` (+4, −2): the cook's predispositions now include `cooking` (see reaches below).
- Nothing under `.runs/` committed.

## Checks

- Failing first: the new test file was written before the code. To record a failing run I reverted the code changes in the worktree, built, and ran it: `node --test tests/sim/cooking-tree.test.mjs` exit 1, 0 pass / 9 fail, each failing on its own assertion (e.g. "the tree is in the data"). Then I restored my changes, rebuilt and ran again: exit 0, 9 pass / 0 fail.
- `npm run build`: exit 0.
- Handoff's focused set (`node --test --test-concurrency=2` over the 13 files named in the handoff, cooking-tree first): exit 0, 269 pass / 0 fail. The first run had 6 failures, all in the tests listed in the Change list or in archetypes.test (see reaches); fixed, then rerun.
- Wider related set (tiers, effect-branches, hints, rule-faults-reference, branch-condition, deeper-branches, saved-game-suppression, item-sources, program-closed-lists, rule-pick-data, tests/view character-skills and program-panel, suppression-reasons, carried-trees, carried-team, condition-contradictions, cooking-start, archetype-condition): exit 0, 319 pass / 0 fail (run together with the focused set's files that are shared).
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, "0 errors". The first run had 2 errors, both my decision quotations not matching the decision text exactly; corrected in `tests/sim/archetypes.test.mjs` (D-479 sentence) and `tests/sim/cooking-tree.test.mjs` (D-479 sentence), rerun clean.
- `npx prettier --check` on the changed files: pass. `npx eslint` on the changed files (main config): exit 0.
- Size rule, `node tests/quality/eslint-size-rules.mjs` (repository-wide, as the size test runs it): exit 0, "0 functions and files over a threshold in 1141 files".
- Not run, with reasons: full `npm test` (the shared-computer rule forbids it here; the cycle's run or CI does it). `tests/balance/*` (they read the skill data but the handoff does not name them; I did not run them). `tests/quality/*` (heavy queue; not named). `python -B .the-way/instruction-files/check_instructions.py` (not named by the handoff). Mutation testing with StrykerJS (per `guidelines/testing.md`, "Mutation testing": the reviewer of the whole change runs it; I did not).

## Own-work check (slice Goal against the change)

- Requirement most likely unmet: the „Gotowanie” tree's grow at the end of a finished cooking inside a real map run. I did not run one (see walk case 6). Covered only by `practiced({}, "cookDish", …)` and `skillsGrowing` in the test file.
- Requirement: the meeting of the cook brings the cooking, both dishes and the tree at minute 20. Covered by the test `the meeting of the cook brings…` in the sim (through `advanceMinutes` on Las — głębiej, the same way as `archetype-meeting.test.mjs`).

## Walk (`task-cycle/change/walkthrough.md`)

Does the change alter behaviour a user sees? Yes: the tree on the card of the cook, the pick of „Ugotuj” and „Ugotuj garnek”, the Wiedza screen.

Way to the product: `npm run local` (line `Local game: https://127.0.0.1:64570`), `playwright-cli` 0.1.22, headless Chromium, one browser at a time; free memory 13 GB at the start. The state was composed by `compose-cook.mjs` (copy in `reports/executor-6-walk/`): mage „Agent” plus cook „Kucharz” (archetype `cook`), the Understanding given the cooking, both dishes and the tree (what the meeting brings, D-1017; set directly, not by the meeting), 25 practice in „Gotowanie”, „Szybkie gotowanie” 1 and „Duży garnek” bought. The document was sent through `PUT /api/saved-game` (`200 {"revision":1}`) and loaded after a reload.

| # | Case | By what | Verdict |
|---|---|---|---|
| 1 | Card of the cook, tab Umiejętności: the tree „Gotowanie” at level 5, 25 / 40, with the four branches, their tiers, prices and states (`stopnie 1 z 3`, `Duży garnek` bought, `Gotowanie na żarze` bought 0 of 1) and the preview „teraz 2 min skrócenia → po kupnie 4 min skrócenia” | snapshot of the page, Chromium, https://127.0.0.1:64570/#/postac/2 | pass (matches D-495 level 5 at 25 practice, D-1026 prices, D-496 tiers; points 0, „Kup” disabled) |
| 2 | Program editor of a map run as the cook: action group „Żywność”, „Ugotuj” enabled, „Ugotuj garnek” enabled (Duży garnek bought) | map run „Skraj lasu” entered as „Wejdź jako Kucharz →” (https://127.0.0.1:64570/#/postac/2/przejscie) | pass |
| 3 | Same editor as the mage „Agent” in its map run: „Ugotuj robi to kucharz” and „Ugotuj garnek robi to kucharz”, both disabled | map run of „Agent” (https://127.0.0.1:64570/#/postac/1/przejscie) | pass (the Slice 5 case that the handoff gave) |
| 4 | Program editor outside a run (page „Programy”, program „Program”): „Ugotuj” enabled; „Ugotuj garnek” disabled with the reason „wybierzesz w przejściu postaci, która ją kupiła”, although the cook has bought „Duży garnek” | snapshot of the page | as designed in the code (`src/browser/view/rule-picks.ts`, `PICK_REASONS.branchWithoutRun`, used where no run exists, so the editor cannot know which character bought the branch). Flagged: the Goal's sentence about the pot being unavailable until bought is written for the camp program (slice 21); the map editor's behaviour is pre-existing for every branch-opened action. Orchestrator to decide whether this is a remark or accepted. |
| 5 | Wiedza screen lists „Ugotuj nowe” and „Ugotuj garnek nowe” | snapshot | pass (state composed, not met) |
| 6 | A finished cooking in a map run grows „Gotowanie” by 1 | — | unchecked: a cooking needs a campfire burning on the tile and the ingredients; the composed state has neither and I did not build a map run with them. Left unchecked with that reason; the rule is covered by the unit tests only. |
| 7 | The meeting of the cook by exploring reveals the cooking, the dishes and the tree in the game | — | unchecked in the browser: the state was composed. Covered by the sim test that runs the meeting on Las — głębiej at minute 20. |
| 8 | Effects read later: the chance of „Dodatkowa porcja” and the try on embers | — | not walked: no reader exists yet (Slices 14 and 16, by plan). |
| 9 | Side observation: the sentence „Kucharz jeszcze nie gotuje. Potrawy dojdą w jednej z następnych zmian gry.” still stands on the card of the cook and in the Umiejętności tab | snapshot | expected: it is removed by Slice 25 (plan), not by this slice. |

Console: `reports/executor-6-walk/console-2026-12-29T02-24-22-342Z.log`; the only error is the expected `401` of `/api/account` before sign-in. The page's chronicle („Kronika”) was not saved to a file; the console file is the saved evidence.

Cleanup: browser closed (`playwright-cli close`), server stopped (`npm run local:stop`: 1 start stopped), `.playwright-cli/` and `.runs/executor-6/` removed. Kept in `reports/executor-6-walk/`: `compose-cook.mjs`, `state.json` (the composed document; no account or session in it), the snapshots used above, and the console log.

## Reaches beyond the dispatch

- `tests/sim/archetypes.test.mjs` is not in the Change list. Cause: its test „the cook's predispositions are the eight skills…” asserts the cook's predispositions exactly, and D-479 and D-1026 make `cooking` one of them. Changed: `cooking` added to the expected list and the title, with the D-479 sentence quoted.
- The walk and the composer: `loop2-play/SKILL.md` lines 31–115, 391–465 and 756–772, plus the „Save the console and the chronicle” section (line 290).
- I wrote the code before reading `guidelines/coding.md` and `guidelines/testing.md`. I read them after, in part: `coding.md` headings and „Size of a function and a file” (D-425), „Comments” (D-28), „No re-export in the simulation”; `testing.md` „Where the expected value comes from”, „Test inputs and expected values”, „Changing an existing test”, „Behaviour, not implementation”, „Test files in the gate”, „Mutation testing”; `coding-content-data.md` whole; `src/browser/AGENTS.md` whole. Nothing in them asks for a change beyond what I made; the size check above is the result of the one size rule. The changed existing-test expectations are justified in Choices and Reaches.
- Foundation passages read for the code: D-1026 and D-479 (quoted), D-495 and D-496 (cited levels and tiers), D-1024 (embers try), D-1017 (meeting), D-425 (size), `task.md` lines 40–60 (items 6–13 of the Goal).

## Other places that state what changed

- `guidelines/coding-content-data.md`, the table „Files of this kind” (lines 13–72): lists every data file, `branches-of-furnace.ts` included, and does not list the new `src/browser/sim/data/branches-of-cooking.ts`. Named, not changed: this is a guideline file (maintained with `the-way-maintain-coding-guidelines`). Searched: all `.md` and `.ts` rows of `src/browser/sim/data/` against the table.
- Searched `src`, `tests`, `guidelines` and `docs` for `SKILLS).length`, `BRANCHES).length`, „eight skills of survival”, „twenty-three”: found the three changed tests only. The quoted sentences „The twenty-two character skills…” in `tests/sim/tiers.test.mjs` and `tests/sim/tending.test.mjs` are decision quotations of D-495 and stay as they are; D-495 itself already states 24 skills.
- Decision texts (`foundations/decisions.md`) are not changed by this slice.

## Defects left uncorrected

None found in the walk beyond the expected sentence of case 9 (Slice 25).

## Unread material

- `foundations/invariants.md` understanding-order (1218–1226), former-identifiers (1438–1446), action-duration-minimum (998–1006): not read; the tests of those invariants (`understanding-order.test.mjs`, `former-names.test.mjs`) ran and passed.
- Decisions D-193 (8361–8382), D-195, D-121, D-1023, D-22, D-770: not read whole; used only through the tests.
- `tests/sim/counter.test.mjs` 205–227: not read; the file ran and passed.
- `guidelines/coding.md` and `guidelines/testing.md`: only the parts listed above, see Reaches.

## Searches not found or unclear

- The guideline table of `coding-content-data.md` does not list the new data file (see Other places).
- Whether the map editor's „wybierzesz w przejściu postaci” reason for a branch-opened pot is intended outside a run (walk case 4): the code says yes; the Goal reads as if the reason is only for camp programs.
- No ambiguity over the placement of the tree: see Choices.

## Choices made

- Placement of the tree and its branches: at the end of `SKILLS` and of `BRANCHES` (after `enchanting`), as the group of the cook alone (group 3 in the test). Rejected: between the craftsman's and the mage's trees — that would break the test's sorted-groups order and put the cook among the spell trees. Cost if wrong: the group test changes, nothing else.
- Effect kinds: `extraPortion` (amount 0.15 per rank, as `gatherChance` is a fraction) and `embers` (no amount). Rejected: reusing the kind `action` for the embers — it would open an action, not a try. Cost: Slices 14 and 16 read these names.
- Preview of „Dodatkowa porcja”: base 0, step 15, unit „%”. Rejected: a base like the 70 of „Wprawne oko”, which has a base chance. Cost: none known.
- Descriptions and names: as in the Goal; the description of „Gotowanie na żarze” says „w ciągu godziny” (60 minutes, D-1024).
- Test expectations of existing tests changed, each with its cause: `data.test.mjs` free list (the cook's actions now grow a skill, D-479), pairs and groups (new tree, D-1026), count 23 → 24 (D-495 has 24), `spells-data.test.mjs` count and order (same), `former-names.test.mjs` register (content-data guideline), `archetypes.test.mjs` predispositions (D-479, D-1026).

## Problems as observed

- Walk case 4 (above): the editor outside a run offers „Ugotuj garnek” greyed with the reason to choose it in the buyer's walk. Observed, not corrected; it is the existing design for branch-opened actions.
- Walk case 6 is unchecked for want of a campfire and ingredients in the composed state; a finished cooking was not seen in the running product.

## Guideline files changed outside the Change (coordinator's request)

The coordinator asked for the new files to be listed in the „Files of this kind” tables, since no slice of the plan changes the guideline files. Commit `9654cbec0`, "docs: :memo: list the cook's branches, dishes and cooking in the guidelines' files tables", with two files:

- `guidelines/coding-content-data.md` (+2): `src/browser/sim/data/branches-of-cooking.ts` (before `branches-of-extraction.ts`) and `src/browser/sim/data/item-rows-dishes.ts` (before `items.ts`), each `copy | —`, the marking of the neighbouring files of that kind. Table order is alphabetical.
- `guidelines/coding-simulation-module.md` (+1): `src/browser/sim/cooking.ts` after `completed-understanding.ts`, `copy | —`.

`python -B .the-way/elements/common/foundation_check.py` after the edit: exit 0, "0 errors".
