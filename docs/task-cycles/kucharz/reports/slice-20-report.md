# Slice 20 — report

**Status:** `done with concerns`

One question for the orchestrator (details in "Concerns"): the Goal says the lantern's words „Latarenka — {n}/360 min” appear in the name and the details of its chest tile. The tile's name carries them; the details dialog shows the numbers alone under the heading „Latarenka” (`300/360 min`), which is how D-467 describes the details of every piece. Full words in the details would need `src/browser/view/item-details` to change, which is outside the slice's *Change*.

**Commit:** `31f003a8` on `task/kucharz` (base `3b941f30`), message `feat: :sparkles: show the lantern's minutes in the chest, in Wiedza and in the chronicle`.

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/view/gear-lines.ts` | 2 | 0 |
| `src/browser/view/knowledge-facts.ts` | 5 | 1 (the doc line of `gearParts`) |
| `src/browser/view/chronicle-entries.ts` | 8 | 0 |
| `tests/view/lantern-words.test.mjs` (new) | 70 | 0 |

What each change does:
- `gear-lines.ts` `kindNumbers`: a lamp piece reads `{n}/{limit} min` (was falling through to the weapon branch and printing `undefined obrażeń`).
- `knowledge-facts.ts` `gearParts`: a lamp with its row's minutes adds the fact `pali się 360 min` to the base values. The price „40 energii natury” already came from `itemOrigins` through `priceText`, unchanged.
- `chronicle-entries.ts` `eventEntry`: `lanternWentOut` gives `{kind: "world", text: "Latarenka zgasła", role: "text"}`.

## Test first

Test file written first: `tests/view/lantern-words.test.mjs` (7 cases). Red run before any source change (`npm test -- tests/view/lantern-words.test.mjs`, exit 1, log `docs/task-cycles/kucharz/reports/slice-20-red-run.log`):
- chest tiles: `Latarenka — 360/360 ciosów, undefined obrażeń` instead of `… min` (fail);
- Wiedza base values: `Bazowo, bez wprawy i umiejętności: wytwarzanie 10 min`, no `pali się 360 min` (fail);
- chronicle: `null` instead of the entry (fail);
- the 40-energii origin line and the 0-floor case passed already (the data and `priceText` were right).

Mutation thought: removing the lamp branch breaks the chest and the words cases; removing the chronicle case breaks the going-out case; removing the `lamp` fact breaks the Wiedza case. Each assertion is on the expected words written out by hand.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm run typecheck` | 0 | clean |
| `npm test -- tests/view/lantern-words.test.mjs` | 0 | 7 of 7 pass |
| `npm test -- tests/view/gear-words.test.mjs` | 0 | 12 of 12 pass |
| `npm test -- tests/view/chronicle-entries.test.mjs` | 0 | 19 of 19 pass |
| `npm test -- tests/view/knowledge-facts.test.mjs` | 0 | 8 of 8 pass |
| `npm test -- tests/view/chest-pieces.test.mjs` | 0 | 5 of 5 pass |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | `0 errors` |

All runs went through `heavy.py` (log `slice-20-checks.log`). Nothing ran longer than 15 minutes. The full suite was not run, as the cycle's rule says. The one-command gate is not run here.

## Own-work check (section 3)

- Requirement most likely unmet: „Latarenka — {n}/360 min” in the details of the chest tile (Goal, and the D-467 complies example).
- Check: walk in the browser, opening the tile's details dialog.
- Showed: the dialog heading is `Latarenka`, its paragraph is `300/360 min`. The tile's own name (button label) reads `Latarenka — 300/360 min`.

## Walk (`walkthrough.md`)

Setup: `npm run local` (Loop `http://127.0.0.1:58921`, Local game `https://127.0.0.1:58922`), one account made through the login card, a state composed by `slice-20-compose-lantern.mjs` (a character with the cook met on „Las — głębiej”, chest with two lanterns, 0 and 60 minutes burnt; state in `slice-20-state.json`), sent by `PUT /api/saved-game` (200, revision 3). Browser: Playwright CLI 0.1.22, headless, one at a time, closed afterwards; local start stopped.

Plan of cases and verdicts:

| # | Case | By what | Verdict |
|---|---|---|---|
| 1 | Chest shows one tile per lantern, each with its own minutes | Snapshot of Siedziba › Skrzynka | Pass: `Latarenka — 360/360 min`, `Latarenka — 300/360 min`; chest count `2 / 60` |
| 2 | Details of the 300-minute tile | Click the tile, read the dialog | Partly: heading `Latarenka`, `300/360 min`, `Wytwórz (6 patyków, 2 włókna, 40 energii natury)`, `pali się 360 min · wytwarzanie 10 min`. Full words not in the dialog (see Concerns) |
| 3 | Page of the lantern in Wiedza (Przedmioty tab) | Click the entry, snapshot and text | Pass: `Skąd: Wytwórz (6 patyków, 2 włókna, 40 energii natury)`; base values `pali się 360 min · wytwarzanie 10 min` |
| 4 | Backpack shows a count alone | Not reached: no map run with lanterns in the backpack in this walk | Unchecked (reason: the walk stopped at the chest and Wiedza as the Goal names) |
| 5 | Chronicle „Latarenka zgasła” when a backpack lantern goes out | Not reached | Unchecked; the Goal leaves this walk to Slice 23. Covered by the unit case only |
| 6 | Side observation | — | Login page reported `Console: 1 errors` before any action; not investigated |

Screenshot shown to the human: `.runs/show/slice-20-wiedza-latarenka.png` (the lantern's page in Wiedza with its facts).

## Concerns and choices

- **Question 1 (details words).** The Goal wants „Latarenka — {n}/360 min” in the details of the lantern's tile. D-467 says the details of an item write its numbers alone under its name, and the example in its complies line shows the full words in both the name and the details. Options: (a) keep as is; the full words are the tile name, the details carry the numbers under the name, as for every piece; (b) change `item-details` so a lantern's details show the full words. Recommendation: (a), and amend the Goal's „details” wording, because (b) changes the details of every piece or needs a special case. Not changed in this slice.
- **Choice:** lamp fact wording `pali się 360 min` (the campfire's own wording, „pali się … min”). Rejected: „świeci się 360 min”, which reads well but breaks the family of the fire facts. Cost if wrong: one string.
- **Choice:** the chronicle entry takes the lantern's name from `ITEMS.lantern.name`, as the campfire entry takes its name from `CAMPFIRE.name`.

## Working copies

- Playwright snapshots in `.playwright-cli/` made during the walk (within the last 3 hours) were removed; the screenshot kept is the one in `.runs/show/`.
- `.runs/executor-20/` (composer copy, state, probe, logs, snapshots) was removed after the useful files were copied to the reports folder: `slice-20-compose-lantern.mjs`, `slice-20-state.json`, `slice-20-checks.log`, `slice-20-red-run.log`.
- No git worktree was made; nothing left to prune.

## Other places that state what changed

Searched the product for the lamp's words and the lantern's chronicle text: `src/browser/sim/data/items.ts` (the lantern row), `src/browser/sim/pieces.ts` (`lamp` limit), `src/browser/sim/burning-pieces.ts` (burning), `foundations/decisions.md` D-1016, D-467, D-344 (the decisions these words come from; not edited). No other place states the changed words. Outside the *Change*: none edited.

## Defects left uncorrected

- Login page console error on first load, unexplained (see side observation above). Not in the slice's scope.

## Unread material

- `docs/task-cycles/kucharz/plan.md` (head and the Foundation entries rows): not read; the dispatch's words for the section, rows 4, 9, 14 and the Settlements rows 1–3 were taken from the handoff. The entries read: D-1016, D-467, D-344 (in `foundations/decisions.md`).
- `src/browser/sim/pieces.ts` read at lines 1–120 and 150–175; `tests/view/gear-words.test.mjs` read at 1–60 only; `.claude/skills/loop2-play/SKILL.md` read at 1–135 and 385–470, not the other sections.

## Searches not found or unclear

- The backpack's count of lanterns: where it is drawn in the view was not located in this slice's files; left unchecked.
- The Goal's „in the details” against D-467's rule for details (Question 1).

## Fix: decision lines of the lantern test (coordinator's message)

The foundation check had four errors, "`decision:` has text after the quotation", at lines 34, 39, 51 and 56 of `tests/view/lantern-words.test.mjs`; my earlier "0 errors" ran before those lines stood. Fixed in commit `77f1cc6f2` (`test: :white_check_mark: end the decision lines of the lantern words with their quotations`), touching only that file:
- each remark moved to its own line above the `decision:` line, which now ends with its quotation;
- the first pass then showed two quotations that stood in no binding sentence (D-1016 at the chest test, D-344 at the Wiedza test). Replaced with verbatim sentences of the decisions: D-1016 „It starts with 360 minutes, …takes one.” and D-344 „„Latarenka zgasła” stands there too, … (D-1016).”, checked by grep in `foundations/decisions.md`.

Checks after the fix:
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, `0 errors`.
- `npm test -- tests/view/lantern-words.test.mjs`: exit 0, 7 of 7 pass.

Note: the foundation check's earlier "0 errors" in section "Checks" above is superseded by this fix. The lantern commit `31f003a8` is still in the history of `task/kucharz`; commit `452a54b68` from another session sits above it.

## Fix: content identifier in the chronicle (coordinator's message)

`tests/sim/content-identifiers.test.mjs` failed on `src/browser/view/chronicle-entries.ts`: the „Latarenka zgasła” case named the item by `ITEMS.lantern.name`, which the scan reads as the identifier `lantern` outside the data. Fixed in product code, not in the scan: the chronicle now takes the name from the data row whose lamp mark stands there (`burningPieceName()`, a `Object.values(ITEMS).find` on `lamp`), so no literal item identifier is left. The event shape (`lanternWentOut`, `minute` only) and the other tests are unchanged. Commit `5eaa364c6` on `task/kucharz`, touching only `src/browser/view/chronicle-entries.ts`.

Trade-off: the lookup takes the first row with the lamp mark. With one lamp item, as the data hold now, it is the lantern. If a second lamp item is added, the chronicle would name the first one for every going out; the fix then needs the event to carry the item kind (a change to `lanternWentOut` and to `lantern-burning.test.mjs`).

Checks, all exit codes:
- `npm run typecheck`: exit 0.
- `npm test -- tests/sim/content-identifiers.test.mjs`: exit 0, 6 of 6 pass.
- `npm test -- tests/view/lantern-words.test.mjs`: exit 0, 7 of 7 pass.
- `npm test -- tests/view/chronicle-entries.test.mjs`: exit 0, 19 of 19 pass.
- `npm test -- tests/sim/lantern-burning.test.mjs`: exit 0, 8 of 8 pass.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0.

Log: `docs/task-cycles/kucharz/reports/slice-20-content-identifiers-fix.log`.
