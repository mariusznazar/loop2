# Report — return step

**Status:** done

## Commit and files

Base 5a16299ec, commit `a281621ef` — `docs: :memo: bring the entries of the journey world in line with its code and tests`.

| File | What |
|---|---|
| `foundations/decisions.md` | *Verification* of D-1160 to D-1168; new D-1169 at the end of the section `Journeys` |
| `foundations/part_map.md` | the sentence of `simulation` names "the world of a journey" |
| `src/browser/sim/journey-tiles.ts` | the comment of `journeyPatch` cites D-1169 (+1 / -1) |
| `tests/sim/journey-tiles.test.mjs` | +5 lines `decision:` |
| `tests/sim/journey-world.test.mjs` | +1 line `decision:` |

## The choice made after the plan

The turned lattice binds after the merge: without an entry someone would fix the lattice, as the plan did, and the failing test would not say why. It answers a question of its own (it can change without the neighbour rule of D-1163, and no entry answers it), so it went to the decision log as **D-1169**, mark **the cycle's**, derives from D-1163. *Rejected* reads `unknown`, as the decisions' template gives for an entry the cycle writes whole; the two ways the handoff names (fixed lattice, patch centres shifted at random) are therefore not in it. The fixed lattice stands in *Rationale* with its measure. The request should say that this way is the orchestrator's choice and that the human did not confirm it.

- English: the patches of a journey's world are turned around the camp by an angle of its seed, out of many, so the lands lie elsewhere from world to world.
- Po polsku: płaty świata podróży są obrócone wokół obozu o kąt z ziarna, jeden z wielu, więc krainy leżą w każdym świecie gdzie indziej.

## Entries whose pair stays (now `the cycle's`, to quote in the request)

- D-1160 — unchecked: hexagonal tiles, rules the player can foresee.
  - complies: a journey's world of hexagonal tiles whose lands keep the same rules in every world
  - violates: a journey's world of square tiles, or a tile that takes a rule of its own, drawn at random
- D-1161 — unchecked: tiles and maps take the bounds of a land from one pattern in the data.
  - complies: a resource's stock raised on a map of Las together with the bounds of Las in the lands' data
  - violates: a journey with numbers of Martwa strefa of its own beside the land's
- D-1162 — unchecked: the skills a land suppresses stay the same at every distance.
  - complies: a tile of a land far from the camp and one near it suppressing the same skills
  - violates: a land that suppresses one more skill far from the camp than near it

D-1163 to D-1167 now read *Verification* `none`; D-1168 reads `invariants: journey-tiles · simulation-randomness.` Their pairs are gone, so they keep the marks `row <n>` of the foundation report.

## Where each settlement went

This step wrote one settlement: the turned lattice, into the decision log (D-1169). The ten rows and the projected entries stand where the foundation report gives them; I found none missed. No environment fact: the one outside source the code leans on (ECMAScript leaves `Math.sin` and `Math.cos` implementation-approximated and `Math.sqrt` not; checked in the text at tc39.es) supports a comment in the code, and no decision or invariant would name such a fact. No glossary entry: `journey` and `land` stand, and "patch" reads as the field reads it.

## Parts and their checks

| Part | Held by |
|---|---|
| D-1160 no bounds, made as the character goes | journey-tiles "a tile is made when it is asked for..." |
| D-1160 chances that change on the way | journey-tiles "each number is drawn from the half..." (line added) |
| D-1160 hexagonal tiles, foreseeable rules | unchecked |
| D-1161 tiles draw within bounds | journey-tiles "each number is drawn from the half..." (line added) |
| D-1161 maps keep within, suppressed skills included | land-bounds "each map of a land keeps within..." |
| D-1161 one pattern in the data for both | unchecked |
| D-1161 starts in Las | journey-tiles "the land of the start..." |
| D-1161 three lands that alternate | journey-tiles "two touching tiles..." (line added) |
| D-1162 nearer the hard end farther out | journey-tiles "each number is drawn from the half..." |
| D-1162 rules of the land stay (suppressed skills) | unchecked |
| D-1163 touching patches differ | journey-tiles "two touching tiles..." |
| D-1163 camp in the middle of a patch of Las | journey-tiles "the land of the start..." (line added); it holds Las within 3 steps, so a camp off the middle by one tile would pass |
| D-1164 both halves | land-bounds "control..." and journey-world "every resource of every land renews..." |
| D-1165, D-1166, D-1167 | their tests, whole |
| D-1168 seed, revealed tiles, missing state | journey-world "the saved form holds..." |
| D-1168 the rest made again from the seed | journey-world "a world written as JSON..." (line added) |
| D-1169 | journey-tiles "in one direction from the camp..." (line added); "any angle alike" is not in the sentence and not tested |

## For the request

- Sizes of the saved form (limit 16 384 bytes): exploring 11 643, gathering 10 244, typical 495.
- D-1163's *Rationale* keeps the model's "about 85 %"; the game's code gives about 82 % at the 26th tile (D-1169).
- The full gate has not run locally; it runs on GitHub.

## Checks

| Command | Exit |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` (after the last edit) | 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0, 0 errors, 0 warnings (run before a two-word edit of D-1169's *Rationale*) |
| `npm test -- tests/sim/<name>.test.mjs` for `journey-tiles`, `journey-world`, `journey-paths`, `land-bounds` | 0 each |
| `npx prettier --check`, `npx eslint` on the three changed code files | 0 |

Not run: the whole `tests/sim`, `tests/view`, `tests/quality` and the full gate (handoff). The added lines change no behaviour, so no break was made to see a test fail; the breaks of the executors, the fix and the reviews cover these tests.

**Own-work check:** the requirement most at risk was that each `decision:` line stands at a test that does hold the part. Read each against the assertions of its test; the one weak place is the middle of the camp's patch, given above.

**Walk:** no behaviour a user sees changes; nothing of the game imports the journey files.

## Other places that state what changed

- Part map sentence: searched "the map run, the character's program and the passing" across line breaks, files git lists without `.the-way`: no other copy.
- Search of the foundation by the names the code adds (journey, land, hex, seed, saved form, renewal): no other entry states what the change altered; D-22, D-24, D-67, D-120 speak of map runs and stay true.
- No repeat of code added.

## Choices (way rejected, cost if wrong)

- D-1169 as a new decision. Rejected: a sentence of D-1163, which can change on its own. Cost: two entries to merge.
- "the world of a journey" added to the part map. Rejected: leaving "the game" to cover it. Cost: a few words.

## Reaches beyond the dispatch

The decisions' template and skill, the skills of the part map, glossary and environment facts (and the facts' template), WAY-95, and the ECMAScript page on tc39.es.

## Working copies

`.runs/return/` (the downloaded page and the edit script): removed.

## Unread material

The guideline files the handoff names (`guidelines/coding.md`, `testing.md`, `coding-simulation-module.md`, `coding-content-data.md`): not read whole, only lines found by search; the change adds comment lines alone. `task-cycle/change/fix.md` and `ui_check.md`: not needed for this step.

## Searches not found or unclear

none
