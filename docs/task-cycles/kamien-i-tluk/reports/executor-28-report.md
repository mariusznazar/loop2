# Report - executor of Slice 28 (stage `make-change`, variant "a slice")

**Status:** done with concerns

## Commits and files

Base `bfda011f580cf0f63b54eac6d6a750a90e059be6`, branch `task/kamien-i-tluk`, not pushed.

- `0c784aec` test: :white_check_mark: two reference programs at the end of the list (Zbocze, Las — jar).
- `cb1b32d1` fix: :bug: Las — jar asks two beaten attacks of the fox in place of five, its two sentences following.
- `cdf9ec55` test: :white_check_mark: the two cases of `tests/view/map-lines.test.mjs` read the jar's beaten attacks and sentence from its data (section "Repair of map-lines").

| File | Added | Removed |
|---|---|---|
| `tests/sim/reference-programs.mjs` | 145 | 0 |
| `src/browser/sim/data/maps.ts` | 3 | 3 |
| `tests/view/map-lines.test.mjs` | 6 | 4 |

`src/browser/sim/data/items.ts` and `tests/sim/data.test.mjs`, named in the slice's *Change*, are unchanged: no map already in the game lost its order or its solvability, so the limits of blows stay (To do 15 not triggered), and `data.test.mjs` holds no number the slice changed (small mismatch with the plan, adapted).

## What the slice did

- `slopeStoneKeeper` (P25), for Zbocze: gathers stone away from its campfire, walks to known stone or wanders for it until ten are in the backpack, keeps them to the completion; cold first (below 36 degrees it walks back, lights or feeds, and with no campfire builds one where it stands); keeps 3 sticks and 2 berries beside the stones; takes 8 sticks and 7 berries; its list „Wynieś” brings stone out (stone 15, sticks 15, berries 15).
- `ravineClub` (P26), for Las — jar: the settling program with a group "Walka" of `equip club` („Załóż — Tłuk”) over `strike club`, then `strike stick`, then `kick`; makes the rope from the jar's fibre and the club from carried stone, a stick and the rope (group "Narzędzia": club while none is in the backpack, rope while none); gathers fibre away from the campfire only while warm (above 36.6), walks to known fibre from the campfire; takes 2 stones, 8 sticks, 5 berries.
- Helpers `strikeWith(item)`, `equip(item)`, `craft(item)` added to the notation of the file.
- Las — jar: `defeatedAttacks` 5 → 2, `solvingText` „… oraz dwie pokonane napaści lisa”, `goalText` „Dziewięć godzin bez zmiany programu i dwa pokonane lisy.” (To do 14). Why: on the branch with every program the jar read „Can be solved: no” (0 % for every program). Overlays on the jar, swept on seeds 1-500 with the stick programs that are best on its chain (P10, P23, P9): 4, 3 beaten attacks → 0 % for each; 2 → 6.4 % (P10); cooldown 180 or chance 0.01 with 5 → 0 %. A fox (36 health, strike 8) takes about 48 health per fight from a character with a stick, so a third fight is lost; one number changed by the least that makes a seed solvable is 5 → 2. No decision or invariant names the jar's beaten attacks (searched `foundations/` for the jar, fox and five beaten attacks).
- Zbocze: no number changed — it reads „Can be solved: yes” (4.2 %) and „Harder than the opener: yes” (4.2 % < 91.6 %).

## Measurements (labels only, D-428, D-429)

Files (the instrument's outputs, untracked): `.runs/executor-28/progression-1.md` (full `progression`, every map, every reference program, seeds 1-500, run 9 min 26 s) and `.runs/executor-28/comparison-1.md` (`progression --maps forestRavine --thing-program ravineClub`, 8 min 5 s); copies in `.runs/task-cycles/kamien-i-tluk/reports/executor-28-tables/progression-all-maps.md` and `.../comparison-jar-club.md`. The measurement on the slice's base (no new program, jar at 5) is `.runs/executor-28/base-progression-bfda011f.md`, copied as `.../executor-28-tables/progression-base-bfda011f.md`. The first table of each file (260 rows for the full run) stands in the files; the second tables and the comparison follow word for word.

Full run, second table (after the change):

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Skraj lasu | 97.4 % | yes | — | — | — | — |
| Las | 99.4 % | yes | Skraj lasu | 97.4 % | 71.8 % | yes |
| Las — głębiej | 91.6 % | yes | Las | 99.4 % | 91.6 % | yes |
| Las — wataha | 45.4 % | yes | Las — głębiej | 91.6 % | 45.4 % | yes |
| Las — głębiej II | 87.8 % | yes | Las — głębiej | 91.6 % | 87.8 % | yes |
| Las — głębiej III | 78.2 % | yes | Las — głębiej II | 87.8 % | 78.2 % | yes |
| Las — głębiej IV | 65.4 % | yes | Las — głębiej III | 78.2 % | 65.4 % | yes |
| Zbocze | 4.2 % | yes | Las — głębiej | 91.6 % | 4.2 % | yes |
| Las — matecznik | 0 % | no | Las — wataha | 45.4 % | 0 % | yes |
| Las — jar | 6.4 % | yes | Las — wataha | 45.4 % | 6.4 % | yes |

Sentence under the first table: „Each map was measured with the practice and ranks from the first solvings of the maps before it, each by that map's best program, and with the stock its program takes, brought out by manual runs of solved maps (Skraj lasu: no manual run, the stock not gathered in full; Las: 3 manual runs; Las — głębiej: 3 manual runs; Las — wataha: 3 manual runs; Las — głębiej II: 3 manual runs; Las — głębiej III: 3 manual runs; Las — głębiej IV: 3 manual runs; Zbocze: 3 manual runs; Las — matecznik: no manual run; Las — jar: 3 manual runs).”

Rows of the new maps that are not 0 %: Zbocze P25 4.2 %, median 2738, hunger 161, cold 190, combat 98, cap 30. Las — jar P9 3.6 % (603), P10 6.4 % (586, combat 396, cold 72), P24 4.6 % (603), P26 3.2 % (603, combat 305, cold 179).

Comparison of the jar (third table of `comparison-1.md`):

| Map | Program | Solved (seeds 1-500) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Las — jar | P10 | 6.4 % | 586 | combat 396, cold 72 | 0 |
| Las — jar | P26 | 3.2 % | 603 | combat 305, cold 179 | 0 |

„… (Las — jar, the stock from Skraj lasu, Las, Las — głębiej, Las — wataha, Las — głębiej II, Zbocze: P10 3 manual runs, P26 100 manual runs, the stock not gathered in full).”

Every map already in the game keeps its share, its solvability and its order exactly as on the base (base: the same nine rows for those maps); Las — matecznik is solved on no seed, so its exception stands and nothing goes to the human on that count. No stop of the *Goal* was met.

## Concerns

1. **The club row of the comparison gets no stone.** The row of P26 plays without the club, so the table shows no effect of the club. Evidence: the comparison's sentence („P26 100 manual runs, the stock not gathered in full”), and a check run through `measureProgression` (programs P23, P10, P24, P25, P26, seeds 1-100): the widened candidates were Skraj lasu, Las, Las — głębiej, Las — wataha, Las — głębiej II, Zbocze; P26's stock came from Las, 0 stones, incomplete, in both the main check and the comparison. Cause, verified by sweeps: the stock's manual runs (`stockOnMap`) start from an empty chest, and Zbocze's best program from an empty chest solves 0 of 500 seeds (with its take list filled, 4.2 %); variants I tried that first gather sticks and look for food reached at best 1 of 500 seeds from an empty chest. So the stone that D-468 routes from Zbocze never comes out while Zbocze is this hard from nothing. I did not tune Zbocze's numbers for this: the comparison is no requirement, and the cycle tunes no number to it (joint question, D-449). This is for the orchestrator to put before the human (the request's comparison table is shown, but it says nothing about the club).
2. **Repaired (see "Repair of map-lines").** As first reported: **a test outside the slice's *Change* now fails, a fault of that test per the *Goal*.** `tests/view/map-lines.test.mjs`, cases „the short sentence of each map's demand comes from its data and gives the hours and the attacks of its condition” (expects „… i pięć pokonanych lisów.”) and „the table „Żąda” gives the streak in hours, or in minutes where it is no whole hour, and the attacks to beat with the creature's icon” (expects `row("do pokonania", "5", null, ["fox-head"])`). No decision or invariant holds the jar's five. On the base data both pass (17 of 17); after the change 15 of 17 pass. I did not edit the file (outside *Change*); the fix is `"2"` and „Dziewięć godzin bez zmiany programu i dwa pokonane lisy.”.
3. Zbocze is solvable only on 4.2 % of seeds by its best program, with 190 cold and 161 hunger deaths: it enters hard for the built character (accepted by D-438 and D-449), and the player meets it so.

## Checks run

| Command | Exit | Result |
|---|---|---|
| `npm run --silent balance -- progression --out .runs/executor-28/progression-1.md` | 0 | table above |
| `npm run --silent balance -- progression --maps forestRavine --thing-program ravineClub --out .runs/executor-28/comparison-1.md` | 0 | table above |
| `npm test -- tests/balance/progression.test.mjs` | 0 | 22 of 22 |
| `npm test -- tests/balance/check-map.test.mjs` | 0 | 8 of 8 |
| `npm test -- tests/sim/data.test.mjs` | 0 | 59 of 59 |
| `npm test -- tests/sim/first-map-balance.test.mjs` | 0 | 5 of 5 |
| `npm test -- tests/balance/agreement.test.mjs` | 0 | 13 of 13 |
| `npx eslint tests/sim/reference-programs.mjs src/browser/sim/data/maps.ts` | 0 | clean |
| `npx prettier --check tests/sim/reference-programs.mjs src/browser/sim/data/maps.ts` | 0 | clean |
| `npm test -- tests/view/map-lines.test.mjs` (extra, after the change) | 1 | 15 of 17, the two cases of concern 2 |
| the same on the base's `maps.ts` (file swapped in the worktree and restored, dist rebuilt after) | 0 | 17 of 17 |
| `npm run --silent balance -- progression` on the base, before any change | 0 | `base-progression-bfda011f.md` |

Not run: the product's gate (`npm test`), as the handoff says; no Python test was named. The test files ran before the two commits on the same content as committed. No test was written: the slice adds reference programs and a data number; its check is the measurement.

## Repair of map-lines

On the orchestrator's answer to concern 2, which adds `tests/view/map-lines.test.mjs` to the *Change*:

- Case „the short sentence of each map's demand comes from its data and gives the hours and the attacks of its condition”: the expectation for Las — jar is `forestRavine.goalText` in place of the literal „… i pięć pokonanych lisów.”; the other six maps keep their literal sentences, so the case still catches a sentence taken from another map and the long solving text in its place. The comment above the case says the jar's beaten attacks are a free number of its data (D-449), so its sentence is read from the data.
- Case „the table „Żąda” gives the streak in hours, …”: the jar's row is `row("do pokonania", String(forestRavine.solving.defeatedAttacks), null, ["fox-head"])` in place of `"5"`; „passa 9 h” and the fox's icon stay literal, so the case still catches the wrong unit of the streak, a missing row and a missing or wrong icon.
- Search of `tests/` and `src/` for the jar's five foxes or its two sentences (patterns `pięć`, `lisów`, `pokonane lisy`, `napaści lisa`, `defeatedAttacks…5`, `5 do pokonania`, `"do pokonania", "5"`, and every use of `forestRavine`): no other place expects them. The remaining hits are Las — głębiej IV (`maps.ts:389-392`, five beaten wolves), `tests/flaky-tests.md:36` (prose) and `tests/view/status-row.test.mjs:364` (a made-up condition on Las — głębiej). `tests/view/catalog-lines.test.mjs:260-261` expect „2 do pokonania” and „6 do pokonania” for the solved Las — głębiej and Las — wataha, not the jar.

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/map-lines.test.mjs` | 0 | 17 of 17 |
| `npm test -- tests/view/maps-screen.test.mjs` | 0 | 53 of 53 |
| `npm test -- tests/view/map-catalog.test.mjs` | 0 | 14 of 14 |
| `npm test -- tests/view/catalog-lines.test.mjs` | 0 | 16 of 16 |
| `npm test -- tests/sim/data.test.mjs` | 0 | 59 of 59 |
| `npx eslint tests/view/map-lines.test.mjs` | 0 | clean |
| `npx prettier --check tests/view/map-lines.test.mjs` | 0 | clean |

Mutation in mind: a `demandRows` that writes a fixed 5, or a `goalSentence` that gives the jar another map's sentence, fails the cases against the data's 2 and the jar's own sentence. No process is left running: the local start was stopped and the browser closed before this repair, and no measurement ran during it.

## Own-work check

Requirement most likely unmet: „w głównym sprawdzeniu jaru program z tłukiem gra bez kamienia … a kamień ma tylko w wierszach porównania” (To do 12, 13). Check: `measureProgression` on the jar with the thing program named, reading the stone of P26's stock in its main row and in its comparison row. Result: main check 0 stones (as required), comparison 0 stones too (not as intended) — concern 1.

## Walk through the running product

The change alters what a player sees: the card and the catalog row of Las — jar and its solving condition. Way: `npm run local` (address `https://127.0.0.1:56526`, Windows 11, Playwright CLI 0.1.22, Chromium), a made-up account at `example.test`, a state composed with `newGame`, `createCharacter` and the solved maps Skraj lasu, Las, Las — głębiej, Las — wataha, checked with `loadSavedGame` and sent by `PUT /api/saved-game` (200, revision 1).

| Case | By what | Verdict |
|---|---|---|
| The catalog row of Las — jar names two attacks to beat | text of the screen Mapy | pass: „Las — jar 9 h · 2 do pokonania · bez ognia 33 min” |
| The card's sentence under the heading gives two foxes | text of `#/mapy/forestRavine` | pass: „Dziewięć godzin bez zmiany programu i dwa pokonane lisy.” |
| „Żąda” holds 9 h and 2 to beat with the fox's icon | text and DOM of the row | pass: „passa 9 h”, „do pokonania 2”, icon `/icons/fox-head.svg` |
| The condition sentence | text of the card | pass: „540 minut … oraz dwie pokonane napaści lisa” |
| A map run completes after two beaten foxes and a streak of 540 | the running product | unchecked: two fox fights and nine game hours in real time; measured by the instrument on the game's own `stepMinute` (solved runs, median 586 minutes) |
| side observation | console, rest of the card | console 0 errors, 0 warnings; Zbocze row „8 h · 10 × Kamień · bez ognia 33 min · krok 8 min” |

What I did not check: the completion in the browser (above); the phone layout; a screenshot (the change alters two strings and a number of the data, no component; I read the page's text and DOM instead and took no screenshot, so none is shown). Nothing fell wrong.

## Choices

- Zbocze's program builds its campfire where it first gets cold instead of looking for a tile with sticks and berries (way rejected: the settling search; on Zbocze it ran over 200 minutes cold, 0-2.6 %). Cost if wrong: a better program may exist; the share would only rise.
- Zbocze's take list 8 sticks and 7 berries (3 berries gave 2.6 %, 7 gave 4.2 %).
- The jar's program keeps the settling order (place before cold) and gathers fibre away only while above 36.6 degrees (first versions with cold first or fibre unconditioned: 0-5.4 % with stone, cold deaths 143); 5 berries (3 gave 5.4 %, 5 gave 7.2 % in a sweep with stone at two beaten attacks).
- The stick strike and the kick stay under the club's rules, so the club program fights in the jar's main check without stone (way rejected: club rules alone, which would leave it bare-handed there).
- The jar's change is one number, beaten attacks, by the least that solves a seed (ways rejected: chance or cooldown, each 0 % at 5; three or four beaten attacks, 0 %).
- Commit type `fix: :bug:` for the number of the jar, as the log has no type for a balance change.

## Reaches beyond the handoff

- `.runs/task-cycles/kamien-i-tluk/task-frozen.md:252-265` (*Settlements to record*), to learn what "Foundation entries: row 10" of the plan names: the comparison of a wall (D-468).
- `foundations/decisions.md:6040-6069` D-136 (named by the *Read*, read whole).
- Product code read to write the programs: `src/browser/sim/data/actions.ts`, `creatures.ts`, `balance.ts`, `campfire.ts`, `src/browser/sim/program.ts:380-620`, `src/browser/sim/game.ts:586-629, 855-934`, `src/browser/sim/types.ts` (action kinds), `balance/engine.mjs`, `balance/progression.mjs`.
- `tests/view/map-lines.test.mjs:30-99, 228-272` and a search of `tests/` for the jar's sentences and „do pokonania”, to find tests that expect the jar's five.
- `.the-way/task-cycle/change/walkthrough.md`, `ui_check.md`, `.claude/skills/loop2-play/SKILL.md` and its `compose-state.mjs`, for the walk.
- `tests/quality/eslint-size-rules.mjs` (size rule: files under `tests/` are exempt from the file rule).

## Working copies

All in `.runs/executor-28/` and `.playwright-cli/` of the worktree: tuning scripts (`variants.mjs`, `club-variants.mjs`, `summ.mjs`, `stone-check.mjs`), overlays (`ov-*.json`), program variants, traces, test logs, the local start's log, the composed state and its send script, the walk's text readings, a copy of `maps.ts` — all removed. The local start was stopped (`npm run local:stop`: 1) and the browser closed. Kept on purpose: `.runs/executor-28/progression-1.md`, `comparison-1.md`, their `.log` files (timing) and `base-progression-bfda011f.md`, named above, with copies in `reports/executor-28-tables/`. No worktree was made.

## Unread material

none — `guidelines/testing.md` read whole in three parts; `foundations/part_map.md`, `foundations/invariants.md` and `foundations/decisions.md` by the ranges given.

## Searches not found or unclear

- "Foundation entries: row 10" of the plan: unclear on its face; found as row 10 of the task's *Settlements to record* (D-468).
- Another place in `tests/` or `src/` that expects the jar's five foxes or its two sentences (repair of map-lines): not found.
- A decision or invariant naming the jar's beaten attacks, the fox's numbers on the jar, or Zbocze's numbers: not found (Zbocze appears only in D-136, D-466, D-468 and view decisions, none with its numbers).
