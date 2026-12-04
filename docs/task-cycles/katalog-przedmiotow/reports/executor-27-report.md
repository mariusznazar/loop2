# Report of the executor of slice 27 — the branches „Oszczędne dorzucanie” and „Mocniejszy zwój”

**Status:** done with concerns. The change is made and its focused checks pass. The walk of the running product was not performed (see the walk section): the cases are unchecked, and the change is verified only at the view-function layer in jsdom.

**Commit:** `758fde21cca9d3b84274de0913252417c4abb7a1` on the task branch `task/katalog-przedmiotow` (short `758fde21`), on top of the base `d48391f7`. Subject: `fix: :pencil2: the branches „Oszczędne dorzucanie” and „Mocniejszy zwój” speak of every fuel and every healing item`.

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/data/skills.ts` | 4 | 4 |
| `tests/view/character-skills.test.mjs` | 5 | 5 |
| `tests/sim/tending.test.mjs` | 2 | 2 |

What changed in the data (`skills.ts`):
- `carefulFeeding`: description „Dłuższe palenie po dorzuceniu patyka” → „Dłuższe palenie każdego dorzuconego opału”; preview `{ base: 20, step: 5, unit: "min" }` → `{ base: 0, step: 5, unit: "min dodatkowego palenia" }`.
- `strongerRoll`: description „Opatrunek leczy więcej.” → „Leczenie przedmiotem leczy więcej.”; preview `{ base: 25, step: 5, unit: "zdrowia" }` → `{ base: 0, step: 5, unit: "dodatkowego zdrowia" }`.

Test expectations changed in step with it (the requirement changes them, the cause lies in the task's words and in D-379 row 6):
- `character-skills.test.mjs`: the four rank lines of „Mocniejszy zwój” (ranks 0 to 3: „teraz 0 dodatkowego zdrowia → po kupnie 5 dodatkowego zdrowia · cena 1”, then 5→10 at cost 1, 10→15 at cost 2, and 15 alone at rank 3) and the „Oszczędne dorzucanie” line at rank 1 of 3 („teraz 5 min dodatkowego palenia → po kupnie 10 min dodatkowego palenia · cena 1”). The expected values were derived by hand from base 0 and step 5, not from the code.
- `tending.test.mjs`: the `deepEqual` on `BRANCHES.strongerRoll` (description and preview).
No assertion was weakened and no test was skipped or removed. Every other case of the two files keeps what it checked.

## Commits

- `758fde21` — the change above, with the three files named by path (`git add` by path, no `-A`).

## Checks

Test-first: the two expectations were changed before the data.

| Check | Command | Result |
|---|---|---|
| red, before the data change | `npm test -- tests/view/character-skills.test.mjs` | exit 1: assertion on the line of „Oszczędne dorzucanie 1/3”, actual „…Dłuższe palenie po dorzuceniu patyka · teraz 25 min → po kupnie 30 min · cena 1”, expected the new words. The failure is the expected one. |
| red, before the data change | `npm test -- tests/sim/tending.test.mjs` | exit 1: `AssertionError` (strict deep equal) on `BRANCHES.strongerRoll`, the old description and preview. |
| green, after the change | `npm test -- tests/view/character-skills.test.mjs` | exit 0 |
| green, after the change | `npm test -- tests/sim/tending.test.mjs` | exit 0 |
| focused, the slice's Check | `npm test -- tests/sim/skills.test.mjs` | exit 0: 26 tests, 26 pass, 0 fail |
| foundation check | `python -B .the-way/elements/common/foundation_check.py` | exit 0, `0 errors` |
| format | `npx prettier --check` on `src/browser/sim/data/skills.ts`, `tests/view/character-skills.test.mjs`, `tests/sim/tending.test.mjs` | exit 0 on all three, "All matched files use Prettier code style!" |

Not run: the full gate, `npm test` with no file. The handoff forbids it (several gigabytes of memory; a start signal from outside this cycle). Tests of other slices (`gear-editor`, `gear-rule-panel`, `program-editor`, `repair-pick`, `gear-state`, `gear-wear`, `gear-combat-wear`, `combat`, `pressure`, `actions`) were not run, so no failing result of them is reported here. The `tests/sim/tending.test.mjs` file is the only one whose green run covers the data change in the simulation's branch table; `tests/sim/saved-game.test.mjs` and `tests/sim/craft-and-tend.test.mjs` quote the healing branch by its rank and effect, not its words, and were not run.

Failing tests named on the base: none. The two red runs above fail only because the expectations were changed ahead of the data, as section 2 of the method gives; they are not failures on the base.

## Own-work check (section 3 of the method)

- **Requirement most likely not met:** the two branches must tell the truth for every fuel and every healing item, not only for the stick and the bandage, and their previews must count from 0 (task row, passage `task.md:44`: the words name the stick and the dressing; the previews start at 20 and 25). A preview that counted from the wrong base, or a description that still named one item, would pass the old tests and miss the task.
- **Check written and run:** the exact rendered strings of both branches at each rank (0 to 3, through `branchText`), in `character-skills.test.mjs`; the description and preview of `BRANCHES.strongerRoll` in `tending.test.mjs`. Both pass after the change, and both failed before it.
- **Code path, read, not run:** the fuel bonus is applied to each feeding of the campfire with `skillBonus(skills, "fuel")` (`src/browser/sim/run.ts:372`), and the healing bonus to each healing item with `healingOf` (`src/browser/sim/skills.ts:123` and its callers, `src/browser/sim/combat.ts:118`, `src/browser/sim/run.ts:433`). Both read every item whose data carry `fuel` or `healing` (`actions.ts:205`, `actions.ts:228`, `actions.ts:308`), so the words „każdego dorzuconego opału” and „każdy przedmiot leczący” are true in the simulation. This is a reading of the code, not a run of the product.
- The new descriptions name no item: „Dłuższe palenie każdego dorzuconego opału” and „Leczenie przedmiotem leczy więcej.”.

## Walk of the running product (walkthrough.md)

The change alters text that a user sees on the screen Postać (the branch rows of the „Umiejętności” tree): the change is user-visible, so the method asks for the walk. **The walk was not performed.** Reasons: (1) a branch row shows only once its tree is known, and that needs a played state, a map run reached through the browser, which the foundation's way (`npm run local` plus the browser steps of `.claude/skills/loop2-play/SKILL.md`) needs a built and running game and a long browser session for; (2) the handoff states this computer is short of memory and sets the focused checks as the work of this stage. So every case of the walk is unchecked, and its requirements are unchecked in the product. What was checked is the view function's output in jsdom, the layer the focused tests reach.

Plan of cases, all unchecked (not run, for the reason above):
1. Postać, tree „Opatrywanie małych ran” known, „Mocniejszy zwój” at rank 0: shows „teraz 0 dodatkowego zdrowia → po kupnie 5 dodatkowego zdrowia · cena 1”. Unchecked.
2. Postać, „Mocniejszy zwój” bought: the preview moves by 5 per rank. Unchecked.
3. Postać, tree „Wytwarzanie ogniska” known, „Oszczędne dorzucanie” at rank 0: shows „teraz 0 min dodatkowego palenia → po kupnie 5 min dodatkowego palenia · cena 1”. Unchecked.
4. Feeding a firewood into a fire with the branch bought: the fire burns the 5 minutes more. Unchecked.
5. Side observation: none recorded, the walk did not start.

Unchecked, for the orchestrator to decide whether it wants this walk before the request: all five cases.

## Other places that state what changed

Search: the whole repository except `.the-way/` (the pinned the-way, excluded by the method) and `.runs/` (the record directory, excluded by the handoff) for the old description and preview words: „Dłuższe palenie po dorzuceniu patyka”, „Opatrunek leczy więcej”, „po dorzuceniu”, „leczy więcej”, „dodatkowego zdrowia”, „dodatkowego palenia”, „Oszczędne dorzucanie”, „Mocniejszy zwój”, and the old preview numbers (20 and 25) on those rows.

Found and changed: the three files of the Change above.

Found and not changed (stated, and true after the change):
- `foundations/decisions.md:7002` — the Rationale of a decision says that one stick adds 20 minutes to a burning fire without „Oszczędne dorzucanie” (D-379). The fact still holds: the stick's own minutes are unchanged, only the branch's preview moved to add-on minutes. Not changed.
- `foundations/decisions.md:7881` and `:7889`, `:7898`, `:7921` — the Rationale and Verification of D-379 name „Mocniejszy zwój” (+5 health from every item that heals) and „Oszczędne dorzucanie” (+5 minutes from a piece fed to a campfire). Those words describe the effect, which is unchanged; they do not quote the old description or preview. Not changed.
- The lines of `decisions.md` that the search listed only as omitted long lines (around `:7181`, `:7242`, `:7296`, `:7275`, `:7205`) match „Mocniejszy zwój” as a name in the context of the poultice's bought ranks (D-144, D-145). I did not open them in full. The search for the old description words and for the new preview units found no match in any of them, so none quotes the changed words. Stated as not read in full.
- The task record at `.runs/task-cycles/katalog-przedmiotow/task.md:44` quotes the old words („Dłuższe palenie po dorzuceniu patyka”, „Opatrunek leczy więcej.”), as the handoff quotes it. The record directory is outside my reading and search by the handoff; it stays as it is, since a record of the cycle is not rewritten.

Changed outside my Change: none.

## Reaches beyond the dispatch

- `tests/view/character-skills.test.mjs:340-379`: read to see how a preview of value 0 renders for a non-inflecting unit (the „Sprawne ręce” lines). Reason: to check the format of the expected strings.
- `tests/sim/tending.test.mjs:225-234`: read for the test's context above the changed test. Reason: the surrounding helpers.
- `src/browser/sim/run.ts:372`, `src/browser/sim/run.ts:433`, `src/browser/sim/combat.ts:118`, `src/browser/sim/skills.ts:123`, `src/browser/sim/data/actions.ts:205,228,308`: found by grep, not read beyond their lines. Reason: to confirm that the words of the two branches are true for every fuel and every healing item (own-work check).
- `.claude/skills/loop2-play/SKILL.md`: grep only, for the start command and the browser steps. Reason: to state the walk's way and why it was not performed. It is not read whole.
- `foundations/decisions.md` grep matches outside my named ranges: lines matching the old and new words, as listed above.

## Working copies

- No working copy of a worktree, clone, screenshot or script was made. The only files I wrote outside the Change were my own log files under `.runs/executor-27-*.log`; all of them were removed before this report was written. No `.runs/executor-27/` directory was created.
- The report itself is the one file kept, at `.runs/task-cycles/katalog-przedmiotow/reports/executor-27-report.md`.

## Unread material

- `guidelines/styleguide-browser-view.md` — read whole (2286 lines, in chunks).
- `guidelines/coding.md` — read whole.
- `guidelines/testing.md` — read whole (510 lines, in chunks).
- `guidelines/coding-content-data.md` — read whole.
- `foundations/decisions.md` D-379 (`7875-7937`) — read whole; D-199 (`7748-7785`) — read whole.
- `foundations/part_map.md` (`1-66`, browser-view `3-32` and simulation `34-65`) — read whole.
- `tests/view/character-skills.test.mjs` `240-379` — read; `340-379` read as a reach (see above).
- `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md` — read whole.
- Not read: `.runs/task-cycles/katalog-przedmiotow/task.md` (except the passage quoted in my handoff, which I used as given), `plan.md`, the other handoffs and reports of the record directory, by the handoff's instruction.
- The `decisions.md` lines that the search listed only as omitted long lines — not read in full (see above).

## Searches not found or unclear

- The search for the old words found no other product file stating them. Searches in `.the-way/` and `.runs/` were excluded by the method and the handoff.
- The walk's way (the browser steps of `loop2-play`) is unclear to me beyond the grep: I did not read that skill whole, because the walk was not performed.
- Nothing else looked for and not found.

## Choices made

- Units: „min dodatkowego palenia” and „dodatkowego zdrowia”, as the task's words give them. Both are written as one string, which the view shows for any value, so every rank reads the same form. Way rejected: a unit with three inflected forms, as „Mocne wiązanie” has, since these words do not change with the number in the task. Cost if wrong: a count of 2 to 4 would read in the wrong form; the values here are multiples of 5, so the words read right at the ranks shown in the tests, and the cost is small.
- Base 0 and step 5 for both previews, as the task states. Way rejected: keeping the old base (20, 25) and changing only the words. Cost if wrong: the preview would count the stick's 20 minutes and the dressing's 25 health, which the task names as wrong.

## Adaptations of section 4

None. The plan and the code agreed: the slice's paths and names matched the files.

## Changed invariant test

None. No test with an invariant mark changed.

## Questions

None open for the orchestrator to answer before the request, except the walk: whether the five unchecked cases should be walked before the request (see the walk section).
