FAIL a433af1371c8cf47c86a3fc44072ef072a42ae87

Review of the whole change `1e83181b..a433af13` against `task.md` and `plan.md` (no spec), the foundation and the guidelines, with the conflict resolutions of 763d68d0, 573988d4 and e7940623.

Counts: Critical 0, Important 2 (both blocking), Minor 16, out of scope 0. No question for the orchestrator.

The simulation, the reader of older saves and the balance instrument do what the task asks, as far as I read and ran them. The two blocking findings are small: a line of the item card and a comment the task names.

The full `progression` measurement (slice 40) was still running beside this review. This report says nothing about its result, and the merge needs it.

## Critical

None.

## Important

### I1. The cards of the hatchet and of the clothing leave out what „Naostrz” and „Załataj” give back

- **Place:** `src/browser/view/knowledge-facts.ts:143-146`, `gearParts` (through `itemBaseValues`). The screen Wiedza shows the line, and the details of a chest tile repeat it (D-503).
- **What:** the line of base values writes „Napraw oddaje 10 ciosów” for the mark `repair` of the club and the spear. It writes nothing for the new marks `sharpen` (10 uses, the hatchet) and `patch` (120 minutes, five pieces of clothing).
- **Why it matters:** D-416 says the card holds "its base values, each number the game's data hold for the thing that the player feels in the game". Task, *To do*, point 12: in the remaining places that name actions, „Naostrz” and „Załataj” follow „Napraw”. A player reads on the card of the club what a repair gives, but cannot read it on the card of a hatchet or a tunic. The numbers stand only at the branches.
- **Evidence:** `reports/review-whole-probe-base-values.mjs`, run from the worktree's root after `npm run build`. It prints `club … · Napraw oddaje 10 ciosów · …`, but for `stoneHatchet` (`sharpen … wear: 10`) `Zbierz — Patyk o 4 min szybciej · wytrzymuje 30 użyć · wytwarzanie 15 min`, and for `fiberTunic` (`patch … minutes: 120`) `−16 % chłodu · wytrzymuje 600 min noszenia · wytwarzanie 20 min`. The reviews of slices 26 (finding 2) and 27 (Declined to judge) pointed at this place and asked that a later slice cover it; none did.
- **Note for the fix:** `tests/view/knowledge-facts.test.mjs:115` pins a line of clothing without the part. Its expectation changes by D-416.
- **Contradiction:** yes — D-416.
- **Slice:** none, a gap of the plan. Slices 26 and 27 brought the marks and held no view file; the *Goal* of slices 33 and 34 did not name this place.

### I2. The comment over `deadZone` still says the map must be lived through without fire

- **Place:** `src/browser/sim/data/maps.ts:711-712`: "with Płomyk suppressed the mage lights no fire at all, so the map must be lived through without fire."
- **What:** the task says of this very sentence (`task.md:318`): „Komentarz nad `deadZone`, „so the map must be lived through without fire”, jest odtąd prawdą tylko o magu i cykl go poprawia.” `maps.ts` is not in the change.
- **Why it matters:** it is an explicit requirement of the task that was missed. The comment gives a false reason to whoever next tunes the map: a craftsman lights a fire there with „Skrzesaj”.
- **Evidence:** `git diff --stat 1e83181b a433af13 -- src/browser/sim/data/maps.ts` prints nothing; the lines stand as quoted.
- **Contradiction:** no.
- **Slice:** a gap of the plan. The nearest is slice 37 (last commit 1d4d68a4), whose *Change* held `maps.ts` but whose *Goal* named only the comment on Zbocze — grań. The same words stand over `deadZoneClubAndBandages` in `tests/sim/reference-programs.mjs:916` ("which lays no stone and lights no fire").

## Minor

New in this review:

1. **Comments that say the archetype must be held.** `src/browser/view/item-target-pick.ts:119` ("while another archetype the Understanding holds does") and `src/browser/view/rule-picks.ts:245-246` ("when another archetype the Understanding holds teaches it", "for an action no held archetype teaches"). Since slices 14 and 34 the reason names an archetype not met too (D-289, D-310).
2. **`src/browser/sim/mending.ts:1-2`** tells the history: "„Naostrz — {narzędzie}” now, and the patching of clothing after it". Both actions stand in the file. `guidelines/coding.md`, "Comments".
3. **Comments of `BranchEffect` in `src/browser/sim/data/skills.ts`:** the comment about `flintSpare` stands above a union with other kinds, and the one about `cleanFlint` above the union shared with `cleanFlame` and `scout`, so each reads as if it described its neighbours.
4. **`TargetProperty` in `src/browser/sim/data/items.ts`:** the comment on `lightable` names „Zapal” and not „Skrzesaj”. `genitive` is optional in the type while the price text prints it with no guard; the data hold it wherever it is read today.
5. **`guidelines/coding-balance-instrument.md`, "Files of this kind", has no row for the new `balance/craftwork.mjs`** (slice 18). The table lists the instrument's other modules. The same gap for `mending.ts` was closed by the fix of slice 26.
6. **`tests/view/archetype-picks.test.mjs:101`** says „Napraw” belongs to „Wytwarzanie prostych narzędzi”, a tree that left the game; it is „Wytwarzanie broni” (D-562).
7. **`slopeBandages` and `slopeStoneCarrier` are now one program under two identifiers** (`tests/sim/reference-programs.mjs`, slice 20), so a full measurement runs the same rules twice on each map where both count. The comment says so, and nothing breaks.
8. **Clauses "which no test holds yet"** in *Verification* of D-560, D-561, D-467, D-469 and others are untrue now. The foundation report leaves them to the return step; it has to take them out.

Left open by the slice reviews, checked at this head and still standing:

9. **D-96 cited where D-563 holds the rule,** or where D-96 settles nothing: `src/browser/sim/carried-programs.ts:46,57,74,394`, `src/browser/sim/carried-save.ts:80,130,132`, `tests/sim/carried-save.test.mjs:187`, `tests/sim/carried-versions.test.mjs:145`. `tests/view/carried-notice.test.mjs:118-119` says no decision line holds the sentence, and line 133 says so of the wording; D-563 holds the first word for word (reviews of slice 13 and its fix).
10. **Comments the flint made false or incomplete** (review of slice 25, M3): `src/browser/sim/pieces.ts:80-81` ("names no action it serves yet (D-469)"), `tests/sim/pieces.test.mjs:410`, and `src/browser/view/program-editor.ts` over `actionTime` (names only the toporek) and over the price (names only pieces and nature energy). `rowOfKind` now needs no exception for a tool that shortens nothing, since the flint names what it serves.
11. **`src/browser/sim/carried-save.ts`: an unknown identifier in the Understanding's `trees` is dropped in silence,** where one in `actions` is named (review of slice 12, M3). Only a damaged or crafted document reaches it.
12. **Tests of the carrying** (reviews of slices 6 and 12): no case with a gone skill's practice both at the character and at a loop, named once; `tests/sim/carried-save.test.mjs:228` is named "carried with no loss" while its expectation holds a loss; the version 26 case asserts the programs' names and not their rules; the comment over `NOW` says "both documents" of three.
13. **`tests/sim/flint.test.mjs`** (review of slice 25): no case for an attack that interrupts „Skrzesaj” and takes neither the pieces nor the use; line 40 picks the stick by its place in the data, against `guidelines/testing.md`, "Test inputs and expected values".
14. **`tests/sim/mending.test.mjs`** (review of slice 27): every refusal and effect of „Załataj” is on the torso, so a wrong place for the cap or the leggings would pass.
15. **No test holds the range check of `flintRandom` in the strict load** (review of slice 29); the check itself is right.
16. **`guidelines/coding-simulation-module.md:55`:** the row of `mending.ts` stands before `map-card.ts`, out of the table's order (review of the fix of slice 26).

For the description of the merge request (review of slice 4): the alert table of `executor-4-report.md` leaves out the open alert 30 (tar, high), and point 13 of the task asks for every alert that stays open. Slice 20 also asks it to say that Las — matecznik is measured with 2 bandages, not 3. Slice 36 gives the counts the acceptance criterion asks for: craftsman 11 and 8 of 12, mage 11 and 9 of 12.

## What was checked and holds

- **Data against the task and D-495, D-496, D-562, D-121, D-560, D-561:** trees, thresholds, tiers, prices, texts, previews, order of the three groups, recipes, marks, revelations.
- **Rules:** the order and words of the refusals; pieces and the use of the flint leaving together at the end; the draw of „Oszczędne krzesanie” from a generator of its own; the reasons in a map run and none outside it; „Zasil” alone after „Skrzesaj”.
- **Trust boundaries:** the strict load, the reader, the program check and the lockfile. I read the code and used the crafted-input probes of the slice reviews; I made none of my own.
- **Balance instrument:** the craftsman's things stand only after the meeting map, are gathered raw and made by the middle of the kind, and none is made short of an ingredient (D-438, D-477). The changes of slice 20 beyond point 8 of the task (bandages in `slopeStoneCarrier`, no stick in `ravineClub` and `forestClearcut2Bandages`) rest on the deputy's answer that report names; I did not see the answer itself.
- **Merges:** 763d68d0 (the timeline test), 573988d4 (the withdrawn facts, the discovery test) and e7940623 (D-318). Both sides stand in each and no rule is lost.
- **Walk:** slice 38 walked e7940623, before slice 39, so the walk to the fire for „Skrzesaj — ognisko” was seen in tests alone, never in the running game. I opened no browser, by the limits.
- **Invariants:** new `craftsman-first-maps`, cited by its own test and seen failing once by its author; `icon-credits` gains four facts. Changed test files that cite an invariant include `carried-*`, `saved-game*`, `former-names`, `program-closed-lists`, `simulation-randomness`, `skills`, `team`, `discovery`, `weapon-wear`, `agreement`, `icon-credits` and `scene-picture`. Where I read the diff, no expectation was weakened without a source in the data or a decision.
- **Other:** no screenshot is committed, no code is written for a test's input, no reserved choice is taken. The two copies of the balance skill are identical, and no code was moved because of a size threshold.

## Declined to judge

- The result of the full `progression` measurement (slice 40): it runs beside this review.
- Whether the measurement of Las — matecznik with 2 bandages is good enough: a choice slice 20 put to the orchestrator.
- The look of the four icons at 24 px (author's concern in slice 5): a matter of taste for the human.

## Checks

Run in the task's worktree at the head, one at a time, on a computer other agents kept at full load.

| Command | Result |
|---|---|
| `git rev-parse HEAD`, `git status --short` (start and end) | a433af13, clean |
| `npm run build` | exit 0 |
| `node --test --test-concurrency=3 tests/sim/<file>.test.mjs`, each alone: flint, mending, pieces, craftsman-first-maps, carried-save, carried-versions, carried-fields, saved-game, saved-game-pieces, former-names, data, skills, tiers, discovery, actions, rule-signs, archetype-reason, repertoire, program-closed-lists, content-identifiers, rules, gear-combat, hints | exit 0 each |
| the same for `tests/view/`: rule-picks, archetype-picks, knowledge-facts, carried-notice, scene-picture, scene-timeline, icon-credits | exit 0 each |
| the same for `tests/balance/`: craftwork, pieces, progression-character, progression-feed, agreement | exit 0 each |
| `python -B -m unittest discover -s tests/quality -p test_function_and_file_size.py` | exit 0, 2 tests; with a pass here, the comparison with the base was not needed |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 errors, 0 warnings |
| `python -B scripts/audit_dependencies.py` | exit 0 |
| Six mutations by hand of a built copy: `cleanFlint` ignored (flint), `kindled` dropped for the flint (discovery), `flintItem` out of the backpack notes (rule-picks), `patch` out of `USES_BACKPACK` (scene-picture), `heldActions` replaced by `actions` (archetype-reason), a threshold changed (skills) | each made its test file fail |
| `review-whole-probe-base-values.mjs` | exit 0, shows I1 |

Not run: the full gate, the full test set, any balance measurement, StrykerJS and a browser, all by the limits of the handoff; so neither CI's result nor the test files not named above are confirmed here. Prettier and ESLint: not run by me, only by the authors on their own files.

No single command ran over 15 minutes.

## Reaches beyond the dispatch

None beyond the files the methods name.

## Working copies

`.runs/review-whole/` in the task's worktree held a copy of the build and the tests for the mutations, the script that made them, and the index of decisions. It was no git worktree. It is removed. Kept: `reports/review-whole-probe-base-values.mjs`.

## Unread material

- Decisions whose binding sentences I read whole in my selection's index: 80 (sections "Items kept piece by piece", "Balance measurement", "Character skills and nature energy", "Discovery and the Understanding", and the decisions in play). The others of the touched parts, about 415, I ran through by heading.
- `foundations/decisions.md`: read by these sentences and by the whole entries of about eight decisions, not as a diff; the *Rationale* and *Rejected* of the other changed entries are unread.
- `guidelines/testing.md`: read to the start of the table of trust boundaries; the rest by headings. `guidelines/coding-browser-module.md`: its rules read, its table and examples not. `guidelines/styleguide-browser-view.md`: only parts of the sections on headings, Siedziba and Postać; the rest, the section on Wiedza included, is unread, so no screen's look was judged against it.
- The diffs of the tests: read whole for about fifteen files, by names and removed assertions for the rest. `tests/sim/carried-documents.mjs` was not read.
- Executor reports: read in the text of their first pages, without some tables and ends. `cycle.md` was not opened.

## Searches not found or unclear

None.
