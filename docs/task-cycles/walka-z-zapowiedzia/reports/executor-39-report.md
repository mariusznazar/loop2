# executor-39 — Slice 39

**Status:** done

## Changes

Commit `13b34a753` — feat: let the fox attack on Las — głębiej and the wolf on Las — jar.

- `src/browser/sim/data/maps.ts` (+22 / -22): attacker `fox` on `forestDeep`, `forestDeep2`–`forestDeep4` (chance and cooldown unchanged); attacker `wolf` on `forestRavine` (0.024, 60), `forestRavine2` (0.028, 50), `forestRavine3` (0.032, 45); `solvingText` and `goalText` of the seven maps; the comment above `forestRavine2` says wolves.
- `tests/sim/map-attackers.test.mjs` (new, +72): every map with `attackers` names, in `solvingText`, `goalText` and `completionText`, no creature that does not attack there. The declension forms are literals; a precondition fails when a creature of `CREATURES` has no forms.

## Checks

All through `heavy.py` where the *Checks* say so; 15.4 GB of memory free before the first build.

| Command | Exit | Note |
| --- | --- | --- |
| `npm run build` | 0 | before the failing run |
| `node --test --test-concurrency=2 tests/sim/map-attackers.test.mjs` | 1 | failing run: attackers changed, sentences not yet; `forestDeep solvingText names the wolf, which does not attack there` |
| `npm run build` | 0 | |
| `node --test --test-concurrency=2 tests/sim/map-attackers.test.mjs tests/sim/catalog-maps.test.mjs` | 0 | 4 pass, 0 fail |
| `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` | 0 | 2 tests |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 127 errors, each "the quotation stands in no binding sentence"; all in test files (`tests/sim/`, `tests/view/`) that this slice does not change; plus one listed line for `program-rule-pick` in `foundations/invariants.md:248`. None in my files. Not run on the slice's base for comparison |
| `node_modules/.bin/prettier --check` on the two files | 0 | |

The test passes on the base as it stands (the sentences there match the attackers there), so its failing run is the intermediate state above. No test holds which creature attacks: D-388 *Verification* says no test checks it, so I added none and no `decision:` line.

The failing tests the plan's *Goal* announces were not run.

**Own-work check.** Requirement most likely missed: the right Polish form with the same counts on all seven maps (and the card of the map showing the new numbers). Check: read the seven map pages in the running game. It showed the right animal, form, count, chance and quiet time on each.

**Short check of the seven maps:** not run; it is the orchestrator's (plan, steps of the orchestrator, 4).

## Walk

The change alters behaviour a user sees. Checked on Windows 11, headless Chromium through Playwright CLI, computer layout, `npm run local` at `https://127.0.0.1:60731`. States were composed with the functions of the simulation and sent by the ordinary save request.

| Case | By what | Verdict |
|---|---|---|
| Pages of Las — głębiej I–IV: goal, solving sentence, creature, chance, quiet time | `#/mapy/forestDeep…` | pass: „lis”, 2/3/4/5 as „lisy, lisy, lisy, lisów”; 1 % 180, 1 % 150, 1,2 % 120, 1,4 % 100 |
| Pages of Las — jar I–III: the same | `#/mapy/forestRavine…` | pass: „wilk”, „wilki”; 2,4 % 60, 2,8 % 50, 3,2 % 45 |
| Maps that keep their animal (Las — wataha, Martwa strefa) | their pages | pass: „wilk”, numbers unchanged |
| A wolf attacks in a map run on Las — jar | run played at speed in the browser | pass: minute 77, „Napada wilk (24/24)”, „Walczy z wilkiem” |
| A fox attacks in a map run on Las — głębiej | composed run stopped at its first attack (body held warm by the composing script) | pass: minute 203, „Napada lis (24/24)”, „Walczy z lisem” |
| Side observation | console | no errors |

A plain run on Las — głębiej with an empty program died of cold at minute 228 with no attack, also after each „Restart” (8 times), hence the composed state.

**What I did not check:** the catalogue of Mapy („Co daje”, search) and the cards of Wiedza for the new animals; the phone layout; attacks on the rungs II–IV and II–III; the course of a fight and its scene (other slices); whether „Wznów” continues the composed fox state (after one click the line still read „Minuta 203 (pauza)”; the click's result was not read, so I do not know why). No requirement of this slice is left to a later slice.

**Errors outside the task's scope:** `src/browser/sim/data/maps.ts`, the comment above `deadZone`, says its attacks „come more often here than on any other map”; `forestPack3` (0.04) and maps with 0.05 in `map-rows-orders.ts` and `map-rows-furnace.ts` have a higher chance. It held before this slice too; not changed.

## Other places that state what changed

Searched `git ls-files` without `.the-way`, `foundations`, `tests` and `src/browser/drawings` for a line naming Las — głębiej or Las — jar (or their identifiers) together with a wolf or fox word: no hit outside `maps.ts`. In `maps.ts` I read every comment that names a wolf or fox. In `foundations/decisions.md` the hits that name these maps (D-388, D-327, D-328) already state the new animals. Tests are owned by the later slices the *Goal* lists.

Kept on purpose: the comment above `forestClearcut` compares its wolves' 40 minutes of calm with 100 on Las — głębiej IV and says they come oftener; both stay true.

No code was taken over.

## Choices

- Test covers the sentences only, not the attacker identifiers (way rejected: an assertion of the seven attackers, which would make D-388 *Verification* stale outside my *Change*). Cost if wrong: a swapped attacker with matching sentences passes until a later test holds it.
- Forms of the names written out in the test (rejected: a stem match, which would hit „listy”). Cost if wrong: a sentence using a form not listed, such as an adjective („wilczy”), passes.

## Reaches beyond the dispatch

- D-388, D-327, D-328 read by identifier, for the sentences of the plan's rows 34 and 35.
- `src/browser/sim/data/creatures.ts`, for the creature identifiers and names.
- `.the-way/task-cycle/change/slice.md`, `walkthrough.md`, `.claude/skills/loop2-play/SKILL.md`, for the walk.
- `scripts.md` and `git.md` of the user's rules, shown by a hook before a script and a commit.

## Working copies

`.runs/executor-39/` (scripts, composed states, logs) and `.playwright-cli/` in the worktree: removed. The local game and the browser are stopped. The console of the check is in `.runs/checks/executor-39-console.txt` (no chronicle saved: no error occurred).

**Unread material:** `guidelines/testing.md`: the sections read were those through "Register of flaky tests"; the rest (from "Tests on a document imitation") not read. `.runs/task-cycles/walka-z-zapowiedzia/plan.md`: only the slice headings and line numbers of a few test files, beyond what the handoff copies. Everything else named was read, `maps.ts` whole.

**Searches not found or unclear:** none.
