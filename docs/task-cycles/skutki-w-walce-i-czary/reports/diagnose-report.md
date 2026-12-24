# Report — why Las — wataha II fails, and the smallest change that fixes it

**Status:** cause found; the second of two attempts passes the condition on the measurement's seeds 1–500. It does not pass on seeds 501–1500, where `main` without this task fails too. The change is committed as 3f6e5392, with its tests and decisions; see "Applied change" at the end. The sections before it describe the diagnosis.

## Cause

„Szron”, cast by the task's new program P45 (`ravineFrostEmber`). No tree branch, threshold, discovery or gear is involved.

- The 60.8 % is P45 with the character of Las — wataha. The best older program, P41 (`forestClearcut2Bandages`), has 44 %, the figure of the crafting task.
- That character has the same practice on `main` without the task: exploration 5, small items 98, campfire 3, eating 42, „Płomyk” 17, „Iskra” 8. For P45 it has no bought rank, and 0 practice in both new trees.
- P45 counts on Las — wataha II because it is written for Las — jar, an earlier map in the data. It does not count on Las — wataha, for which it is too late. So the 46.6 % of the opener is measured without „Szron” and the 60.8 % with it. P45 itself solves 77 % of Las — wataha: for this program too, wataha II is the harder map.

Experiment: P45 with spells removed from its group „Walka”; same character, stock and seeds 1–500.

| Spells in „Walka” | Las — wataha | Las — wataha II |
|---|---|---|
| Szron, Żar, Iskra (P45) | 77 % | 60.8 % |
| Szron, Iskra | 78.8 % | 64.4 % |
| Żar, Iskra | 46.6 % | 7.2 % |
| Iskra | 46.6 % | 7.2 % |
| none | 45 % | 5.8 % |

„Żar” is really cast in the third row (2664 casts); its 12 damage replaces two „Iskry”, and the share stays the same.

## Attempts (two, both on „Szron”, from the task's list in To do, point 6)

| | P45, wataha II | Best share with the opener's character | Opener | Harder |
|---|---|---|---|---|
| before | 60.8 % | 60.8 % (P45) | 46.6 % | no |
| 1: 30 nature energy instead of 25 | 57.4 % | 57.4 % (P45) | 46.6 % | no |
| 2: slowing for 2 turns instead of 4, 25 energy | 4.8 % | 44 % (P41) | 46.6 % | **yes** |

3 turns is no smaller step: the creature still loses its first and third turn, as with 4.

## Recommended change

- `src/browser/sim/data/actions.ts`, `frost`: `turns: 4` → `turns: 2`.
- `src/browser/sim/data/skills.ts`, `longerFrost.preview`: `base: 4` → `base: 2` („2 tury → 4 tury”).

No map, reference program, price, tier or threshold changed.

## Evidence

- `progression --maps forestPack2,forestPack3 --jobs 8`, seeds 1–500, 19 min: wataha II 100 %, 44 % against 46.6 %, `yes`; wataha III 89.6 % against 100 %, `yes`; rules line: none failed.
- Seeds 501–1500, the character still from seeds 1–500:

| State | Opener | Best share with the opener's character | Harder |
|---|---|---|---|
| before | 46.5 % | 60.7 % (P45) | no |
| recommended | 46.5 % | 46.9 % (P41) | **no** |
| `main` 7a970dd2, without the task | 46.5 % | 46.9 % (P41) | **no** |

P41 casts neither new spell, so no number of this task can move the 46.9 %. The 2.6 points on seeds 1–500 are within what the choice of seeds moves; P41 and the opener's best are practically level. This was so before the task. Fixing it needs a map's number or a reference program, which the task may not change.

- Other maps: in the full measurement of f693afa9, the opener column of wataha II is the only cell of the second table that differs from the crafting measurement. None of P43–P45 sets a figure on another map. That the weaker „Szron” moves none of them is expected, not measured: **the full `progression` by the orchestrator is still needed.**

## Acceptance condition of the fight calculation

It still holds, now in one place for „Szron”: the bear in S1. All three creatures were run on the changed code. Cells: health lost / energy spent.

| Creature, state | neither | without Żar | without Szron | whole set | whole set before |
|---|---|---|---|---|---|
| bear S1 | 60 / 90 | 48 / 90 | 48 / 85 | **36 / 100** | 36 / 70 |
| bear S0 | — | — | — | — | — |
| fox S0 | 40 / 90 | 40 / 90 | 32 / 85 | 32 / 85 | 32 / 80 |
| fox S1 | 8 / 90 | 8 / 90 | 8 / 90 | 8 / 90 | 8 / 90 |
| wolf S0 | 7 / 100 | 7 / 100 | 7 / 95 | 7 / 95 | 7 / 95 |
| wolf S1 | 7 / 50 | 7 / 50 | 7 / 50 | 7 / 50 | 7 / 50 |

- „Żar” is best on the bear S1 and the fox S0. „Szron” is best on the bear S1 only; on the fox S0 it no longer saves energy.
- „36 zamiast 60” stays true, but costs all 100 energy and needs „Zawierucha” and energy conditions: „Energia natury poniżej 41 → Iskra; poniżej 71 → Żar; poniżej 61 → Szron; Zawsze → Zawierucha”. The simple „Zawsze → Szron; Zawsze → Żar; Zawsze → Iskra” now loses 48 for 100 energy in 8 turns (before: 36 for 70 in 7).
- „Około 15–30 walk” stays: the best program casts each new spell once a fight, so 30 practice takes 30 fights; two casts a fight give 15.
- Second table (weapon and combat branches), only rows with four spells change. Bear with the stick: 36 → 48 lost with no branch, 44 with „Parowanie”, 47 with „Kontra”. Bear with the spear: same loss, 90 energy instead of 15. Fox with the spear: 8 → 16 with no branch, 12 with „Parowanie”. Fox with the stick: 14 → 16 with „Kontra” or all three. Wolf: same loss, 10–15 more energy. The sentence on the fox with the stick without spells (48 → 28) is unaffected. Both tables in full: `diagnose-fight-tables.md` beside this report.

## For the human to weigh

- **„Szron” with no bought branch is now a poor cast.** It costs the mage a turn and 25 energy and takes one turn from the creature. On Las — wataha P45 falls to 37 %, below „Iskra” alone (46.6 %). The spell pays from „Dłuższy szron” on.
- **The description no longer fits the unbought spell:** „przez kilka jego tur traci co drugą”, while it loses one turn of two. The text was accepted by the human, so I left it.

## What the change touches (as found before it was finished)

- **D-582:** „sets it slowed for a base 4 of its turns” → 2, through `the-way-record-decision`. D-581 stays word for word in its rule (+2 turns a rank), but its *Verification* says „two of „Dłuższy szron” slowing for 8” → 6.
- **Task document and request:** „Szron” 4 → 2 turns; preview „4 tury → 6 tur” → „2 tury → 4 tury”; order of the steps tried; the tables above.
- **Tests**, ten failing, each on the old number (build, then `node --test` on all of `tests/sim` and the spell, description, fight-paragraph, character and understanding tests of `tests/view`: 2472 run, 2462 pass):
  - `tests/sim/effect-branches.test.mjs`: the six branches (`base`); two ranks of „Dłuższy szron” (8 → 6 turns, title too); „Kruchy lód” (the frost now ends after two turns, so its casts and energy need new hand-worked values). Its header comment says 4 turns.
  - `tests/sim/effect-spells.test.mjs`: „Szron” cast again (now frost, spark, frost, spark, spark, spark).
  - `tests/sim/spells-data.test.mjs`: the five spells; the numeric branches.
  - `tests/sim/suppression-effects.test.mjs`: Martwa strefa 4 / Las — jar 6 → 2 / 4, title too.
  - `tests/sim/saved-game-spells-cast.test.mjs`: precondition „the slowing ended once” — it now ends twice.
  - `tests/view/spell-trees.test.mjs`: the screens Postać and Wiedza.

## Not checked in the diagnosis

- The full `progression`, `npm test` as a whole, the foundation and instruction checks, and the rest of `tests/view` and `tests/balance`.
- `guidelines/coding.md` and `guidelines/testing.md`: the output was cut, so I read only their beginning.
- D-581 and D-582 were read whole; the other places that name „Szron” only as search lines.

## Choices

- The cause and both attempts were measured with the instrument's own `measureProgression` over a shortened order of maps (the four maps up to Las — wataha, then wataha II). It gives the same opener's character and the same 60.8 / 46.6 / 44 % as the full run, in about 3 minutes.
- Energy was tried before turns, as the milder of the two steps.
- The tests and D-582 were left, since the handoff asks for a proposal; they belong to the step that commits the change.

## Working files

Beside this report: `diagnose-pack.mjs` and `diagnose-isolate.mjs` (to repeat the diagnosis, copy them into `.runs/<name>/` of a built worktree as `pack.mjs` and `isolate.mjs`), `diagnose-progression-pack2-pack3.md`, `diagnose-fight-tables.md`. `.runs/diagnose/` and the copy of `main` in it were removed.

## Applied change

**Status:** done with concerns. Commit 3f6e5392; nothing pushed.

**What changed** (9 files):

- `src/browser/sim/data/actions.ts`, `src/browser/sim/data/skills.ts`: the two numbers above.
- `foundations/decisions.md`: D-582, base of 2 turns, with the reason in *Rationale* and the 4 turns (at 25 or 30 energy) in *Rejected*; D-581, *Verification*: two ranks slow for 6 turns.
- Ten tests in six files, each because the requirement changed (D-582), none removed or loosened:
  - `effect-spells`: 70 energy pays frost, spark, frost, spark; the recast now comes after two turns.
  - `effect-branches`: base 2; two ranks slow for 6 turns; „Kruchy lód” is tested with one rank of „Dłuższy szron” added, so it still checks three „Iskry” of 15 on a slowed bear and one of 12 after. The header comment is corrected.
  - `suppression-effects`: 2 turns on Martwa strefa, 4 on Las — jar.
  - `saved-game-spells-cast`: the precondition counts two ended slowings, one for each cast.
  - `spells-data`, `spell-trees`: the numbers and words of the data.

**Description of „Szron”: unchanged.** The frozen task gives its exact wording (To do, point 2: „Opis: „Czar walki, który spowalnia stworzenie, tak że przez kilka jego tur traci co drugą, a póki szron trzyma, nie da się go rzucić znowu.””), so I did not touch it. It fits the bought spell (4 or 6 turns); unbought, the spell slows for 2 turns and takes one. Changing it needs the human's word.

**Bear fight** (state S1, health lost / energy spent; the acceptance condition holds):

| Programs | before | after |
|---|---|---|
| neither new spell | 60 / 90 | 60 / 90 |
| without Szron | 48 / 85 | 48 / 85 |
| without Żar | 48 / 75 | 48 / 90 |
| whole set | 36 / 70 | 36 / 100 |
| „Zawsze → Szron; Zawsze → Żar; Zawsze → Iskra” | 36 / 70 | 48 / 100 |

In S0 no program beats the bear, before or after.

**Trained „Szron”** (this calculation was withdrawn; its last row had printed when I stopped it): with the same number of points in each spell tree, the best order of casts against the bear loses less health with „Szron” than without it at every level from 1 to 5 points, for example 24 instead of 36 at 5 points.

**Checks:**

| Command | Result |
|---|---|
| `npm run build` | exit 0 |
| `npm run typecheck` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `npx prettier --check` on the 9 changed files | exit 1: only `foundations/decisions.md`, which fails the same way before the change; not reformatted |
| `node --test --test-concurrency=2 tests/sim/*.test.mjs tests/view/*.test.mjs tests/balance/*.test.mjs tests/*.test.mjs` | exit 0, 6539 passed, 0 failed, 15 min |

The ten tests failed on the new number before they were corrected, and pass after.

**Not run:** the full `progression` (the orchestrator's), `npm test` as one command, `check_instructions.py`.

**Concerns:**

- The full `progression` has to confirm the other maps.
- On seeds 501–1500 Las — wataha II is not harder than its opener (46.9 % against 46.5 %), on `main` too.

**Other places that state what changed:** searched the tracked files (`foundations`, `src`, `tests`, `guidelines`, `balance`, `.claude`, `AGENTS.md`, `README.md`) for „Szron”, slowing, `longerFrost`, `slowTurns`. All found are changed above. D-140's „a slowing taking the first and the third of four” is about a slowing in general, held by a test with its own numbers, and stays. The frozen task still says 4 turns.

**Defects left uncorrected:** none beyond the concerns.

**Unread material:** `guidelines/testing.md` from the end of the part on trust boundaries on, and `guidelines/coding.md` beyond its beginning.

**Reach beyond the dispatch:** `decisions/template.md` of the-way („Changing a decision”, „Verification”) and `.ai/rules/git.md`, for the form of the entry and the commit.
