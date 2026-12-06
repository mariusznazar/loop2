# Report 2 — foundation entries, three additions (task cycle `sciany-drabiny`)

**Status:** done with concerns

Rows 29 and 30 and the comment of `src/browser/sim/loot.ts` are committed. One more entry states the old bound and no row covers it: the *Verification* of D-369.

## Concern

**D-369, *Verification*, will be false after Slice 6**, and my first report missed it: its search matched line by line, and the words stand wrapped there ("above the carrying / capacity", `foundations/decisions.md`, heading `### D-369`). The sentence of that report that the search showed D-188 and D-439 as the only statements left is wrong for this reason. Slice 6 makes the load check the pieces a manual map run entered with against the backpack's height.

- Recommended edit: in *Verification*, "and items out of order or above the carrying capacity" to "and items out of order or above the height of the character's backpack (D-64)"; *Relations* may gain `derives from D-64`.
- The binding sentence ("or add up to more pieces than the character carries") stays true and needs no change, so no quotation changes.
- Not written: this handoff bounds me to rows 29, 30 and the comment.

## Files and commits

- `foundations/decisions.md` — rows 29 and 30
- `src/browser/sim/loot.ts` +3 −2 — a comment only, **changed outside my entries**, as the orchestrator sent me back to it

Commits (on `0a891e18`):

- `fd7c309e` — D-188, D-439, D-466
- `8d62b254` — the comment of `loot.ts`

## Entries: meaning and mark

| Row | Entry | Mark | Meaning (EN) | Znaczenie (PL) |
|---|---|---|---|---|
| 29 | D-188 | the cycle's | The warning of a cut trip plan compares the map's entry cap with the take list and the height of the character's backpack, and is absent where the backpack alone cuts the plan. | Ostrzeżenie o przyciętym planie wyprawy porównuje pułap wejścia mapy z listą „Zabierz” i wysokością plecaka postaci i nie stoi, gdy plan przycina sam plecak. |
| 29 | D-439 | the cycle's | A judging cuts the take list by the chest, the height of the character's backpack and the map's entry cap. | Ocena programu przycina listę „Zabierz” zawartością skrzyni, wysokością plecaka postaci i pułapem wejścia mapy. |
| 30 | D-466 | the cycle's | The list of the maps of the region Las in the order of the data names Las — wyręb between Las — głębiej IV and Las — matecznik. | Lista map regionu Las w kolejności danych wymienia „Las — wyręb” między „Las — głębiej IV” a „Las — matecznik”. |

D-188 gains `derives from D-64` in *Relations*; the *Relations* of D-439 stay, as the recommended edit gave none there. The sentences of D-188 and D-439 that stay true are word for word.

## Added examples, word for word

Kept for now: no test holds the raised height at these two places yet.

#### D-188
- complies (added): the line standing for a character wearing the item of „Plecy” whose plan asks for more than a map lets in, the map's entry cap standing above its carrying capacity and below the height of its backpack
- violates (added): the line absent there, the entry cap compared with the carrying capacity

#### D-439
- complies (added): a character wearing the item of „Plecy” judged with its take list packed above its carrying capacity, up to the height of its backpack
- violates (added): a judging that cuts the take list of that character at its carrying capacity

## Checks

| Command (from the worktree's root) | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` (with the edits, before the commits) | 1 | 18 errors, all quotations, listed below; 1 listed line |
| the same at head `8d62b254` (output discarded, exit code read) | 1 | no file changed since the run above |
| `npx --no-install prettier --check src/browser/sim/loot.ts` | 0 | formatted |
| `npm test`, the tests of `loot.ts`, the type check | not run | the handoff rules out `npm test`; the change of `loot.ts` is a comment |

The run with `--skip-test-citations` was not repeated: before these additions its output was identical to the full run.

### Quotations the check reports

New with row 29 (the "Slice" column is what I read in the plan before this handoff; the orchestrator edits the slices):

| File and line | Entry | Slice that lists the file |
|---|---|---|
| `tests/sim/trip.test.mjs:281` | D-188 | 5 |
| `tests/sim/trip.test.mjs:282` | D-188 | 5 |
| `tests/view/maps-screen.test.mjs:976` | D-188 | 28 |
| `tests/view/end-window.test.mjs:634` | D-188 | none found |
| `tests/view/run-header.test.mjs:383` | D-188 | none found |
| `tests/view/trip.test.mjs:157` | D-188 | none found |
| `tests/view/trip.test.mjs:158` | D-188 | none found |
| `tests/sim/judging.test.mjs:269` | D-439 | 5 |
| `tests/sim/pieces-transfer.test.mjs:466` | D-439 | 8 |

Standing from the first handoff:

| File and line | Entry | Slice |
|---|---|---|
| `tests/sim/gear-state.test.mjs:47` | D-456 | 5 |
| `tests/sim/loot.test.mjs:80` | D-64 | 5 |
| `tests/sim/loot.test.mjs:103` | D-64 | 5 |
| `tests/sim/loot.test.mjs:149` | D-64 | 5 |
| `tests/sim/trip.test.mjs:431` | D-187 | 5 |
| `tests/sim/saved-game.test.mjs:5002` | D-456 | 7 |
| `tests/balance/progression.test.mjs:577` | D-468 | 11 |
| `tests/balance/progression.test.mjs:604` | D-468 | 11 |
| `tests/sim/data.test.mjs:459` | D-438 | 13 |

Listed line, no error: `foundations/invariants.md:978`, the reworded sentence of trip-transfer with no citing file changed.

## Own-work check

Requirement most likely unmet: no statement of the foundation, and no comment the additions name, still bounds a trip by the carrying capacity. Check: a search of the binding sentences and verifications of every decision and of the invariants, glossary and part map that matches across line breaks, and a multiline search of `src/`, `balance/` and `guidelines/` for "carrying capacity", "eight slots" and "chain of openers". It showed D-369 (above); the hits in D-64, D-187, D-188, D-192, D-439 and D-456 are true as they stand. In `guidelines/` and `balance/` it showed no place my first report did not name.

## Other places that state what changed

- D-466: no place beyond those of the first report (the `--map` list of the skill `loop2-balance` and its copy still lacks the three walls).
- D-188 and D-439: `src/browser/sim/judging.ts:46`, `trip.ts:40`, `types.ts:530`, `character.ts:30`, `saved-game.ts:1175` (comments), and the views that pass the carrying capacity to the warning, `src/browser/view/maps-screen.tsx:262`, `run-header.tsx:75`, `end-window.tsx:112` (Slices 6 and 21). `types.ts` is not in the files of Slice 6. Named only.
- `src/browser/sim/loot.ts`: changed. Until Slice 6 the comment is ahead of the code, whose `backpackCap` still gives the carrying capacity alone, and no item for „Plecy” exists yet.

## Reaches beyond the handoff

`guidelines/coding.md`, `guidelines/coding-simulation-module.md` and `src/browser/AGENTS.md`, read whole before the change of `loot.ts`, as the repository's instructions ask; D-188, D-439, D-466 and D-369 in the log.

**Unread material:** none of what the handoff names.

**Searches not found or unclear:**

- No slice found, in my last reading of the plan, that lists `tests/view/end-window.test.mjs`, `tests/view/run-header.test.mjs` or `tests/view/trip.test.mjs` in its *Change*.
- The searches of the first report matched line by line and missed wrapped words; the one miss found is D-369.

## Working copies

None under `.runs/foundation/` this time. Against the paragraph on working copies, I wrote the output of one search into the session's scratch directory, `the session's scratch directory, x.txt`; I read it and removed it. Nothing remains.
