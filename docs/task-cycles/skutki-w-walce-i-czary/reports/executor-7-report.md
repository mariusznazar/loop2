# Executor of slice 7 — report

**Status:** done with concerns

The six branches act and Martwa strefa suppresses both new trees. The concern is a defect outside my *Change*, found by the walk: **the current saved game does not load after a fight in which „Żar” or „Szron” acted**.

## Concern: the saved game refuses a record with burning or slowing

- **What the player sees:** after a reload, „Zapis był uszkodzony. Gra wczytała z niego to, co się dało. / Trwające wyprawy i pętle zostały zakończone.” The map run is ended. Seen in the local game (Windows, Chromium through Playwright CLI, 1280 × 720, `https://127.0.0.1:59011`), console line `saved-game-rescue version=28 kind=shape place=view/app.startFrom`.
- **Where:** `src/browser/sim/saved-game.ts`, function `exchange`: `fields(value, ["creatureAction", "characterAction"])` refuses the key `creatureEffects` that `src/browser/sim/combat.ts` writes (`creatureTurn`). Verified by a stack trace of the refusal (`refuse` < `fields` < `exchange` < `exchanges`).
- **Probe:** `reports/executor-7-probe.mjs` (run from the worktree's root after `npm run build`) prints `sent true` and `after the fight false shape`.
- **Since when:** it can be reached by a player since slice 6 made the spells castable. It does not come from this slice's diff.
- **Why I did not correct it:** `saved-game.ts` is not in my *Change*, it is the cycle's trust boundary with its own guidelines, and I may not read the plan to see whether a later slice holds it. Slice 5 (a9e5d137) raised the version to 28 and changed only that line of the file.
- **Recommendation:** check that a slice of the plan makes the strict load read `creatureEffects` (task, point 5: the record carries each turn of an effect and its end; D-213). If none does, add it before the merge, with a test that saves and loads a fight with both effects. If left as is, every save after such a fight is damaged.

## Files and commits

Commit `13c1285f` (485 lines added, 18 removed):

| File | + / − |
|---|---|
| `src/browser/sim/combat-spells.ts` | 52 together |
| `src/browser/sim/combat.ts` | 2 together |
| `src/browser/sim/data/branch-effects.ts` | +15 |
| `src/browser/sim/data/maps.ts` | +2 |
| `src/browser/sim/data/skills.ts` | +53 |
| `tests/sim/effect-branches.test.mjs` (new) | +263 |
| `tests/sim/combat-effects.test.mjs` | 4 together |
| `tests/sim/tiers.test.mjs` | +10 |
| `tests/sim/suppression.test.mjs` | 20 together |
| `tests/view/spell-trees.test.mjs` | 65 together |
| `tests/sim/former-names.test.mjs` (outside *Change*) | +6 |
| `tests/sim/spells-data.test.mjs` (outside *Change*) | 5 together |
| `tests/view/map-lines.test.mjs` (outside *Change*) | +2 |
| `tests/view/map-page.test.mjs` (outside *Change*) | 4 together |

The four tests outside *Change* fail or fall out of date because of this slice's requirement:

- `former-names.test.mjs`: the six new branch identifiers go into the register (`guidelines/coding-content-data.md`).
- `spells-data.test.mjs`: the count of inflecting units goes from 13 to 16 (three new previews count damage or turns).
- `map-lines.test.mjs`, `map-page.test.mjs`: the page of Martwa strefa now reads „gasi:” for Żar and Szron too (task, point 4).

## Checks

Test first: `npm test -- tests/sim/effect-branches.test.mjs` before the code failed 7 of its 9 cases on assertions (exit code not captured, the output was piped). The two that passed say what must not happen (no fire lit by „Iskra”, no raised kick). After the code: exit 0.

`npm test -- <file>`, exit 0: `tests/sim/effect-branches`, `combat-effects`, `tiers`, `counter`, `cheaper-spells`, `suppression`, `deeper-branches`, `combat-spells`; `tests/view/spell-trees`, `knowledge-trees`, `combat-line-spells`; `tests/quality/test_function_and_file_size.py`.

- `npm test -- tests/view/character-skills.test.mjs`: exit 1 on the first run, exit 0 on the second. The first run's log was overwritten, so the failing case and the cause are unknown; it also passed in the joint run below. `tests/flaky-tests.md` not changed.
- `npm test -- tests/sim/former-names.test.mjs`: exit 1. Remaining: `actions ember`, `actions frost`, `skills emberSpell`, `skills frostSpell` missing from the register (slice 6). Fails on the base ef698097 too.
- `npm test -- tests/sim/spells-data.test.mjs`: exit 1, three cases, the same on the base.
- `node --test --test-concurrency=3 tests/sim/*.test.mjs`: exit 1, 2307 of 2322 pass. The 15 failures are in `data`, `flint`, `former-names`, `gear-wear`, `mending`, `pressure`, `program-closed-lists`, `spells-data`, `team`; those nine files on the base ef698097 give the same 15 failures. This was a whole test directory, more than the handoff's "focused test files", run once with over 6 GB free.
- Joint run of `map-lines`, `map-page`, `character-screen`, `character-skills`, `suppressed-pick`, `knowledge-view`, `knowledge-trees`, `spell-trees`, `combat-line`, `combat-line-spells`: 2 failures (the two „gasi:” lists), updated; `map-lines` and `map-page` then 31 of 31.
- `npx eslint` on the changed files: exit 0. `npx prettier --check tests src`: exit 0. Build (with type check): exit 0.
- `foundation_check.py --skip-test-citations`: exit 1, 20 errors before the fix of my four `D-581` quotations, 16 after; all 16 cite `D-143` or `D-290` in files this slice does not touch. Without the flag: one more error, `craftsman-first-maps` cited by no test. Not run on a copy of the base.
- Not run: the full gate, `progression`, `tests/balance/`, mutation (the reviewer's). The change adds prices of branches (D-497, D-581), so AGENTS.md asks a full `progression` measurement before the merge.

## Own-work check

Requirement most likely missed: „A creature burns or is slowed while at least one turn of that effect is left”, for „Podsycenie” and „Kruchy lód” in the last turn of an effect. Check: the turn-by-turn cases of `effect-branches.test.mjs` (the fed fire ends after exactly two added turns; the fifth „Iskra”, in the turn the frost ends, deals 12). Passed.

## Walk

Local game, Windows, Chromium through Playwright CLI; computer layout 1280 × 720 and phone 360 × 740 with touch. State composed with the simulation: a mage, Pustkowie — legowisko, stood before a fight with the bear; program „Szron; Żar; Kopnij; Eksploruj” (kick instead of „Iskra”, so that both effects end before the bear falls).

| Case | By what | Verdict |
|---|---|---|
| Both spells stand in the pick of the rule panel, „Żywność i walka”, after „Zawierucha”, with price and description | rule panel, both layouts | ok („Szron (15 energii natury)” with two ranks of „Tańszy szron”) |
| A rule with „Żar” is written by the player | rule panel, both layouts | ok |
| Sentences of casting, of each turn of each effect and of its end | chronicle, both layouts | ok: „Mag rzuca szron/żar”, „płonie”, „brnie przez szron”, „grzęźnie w szronie”, „gaśnie”, „otrząsa się ze szronu”; no end sentence in the turn that beats the bear |
| Neither spell cast again while its effect lasts, cast again after | chronicle | ok |
| Trees of Żar and Szron on Postać: tiers, dots, values, prices, no value at „Podsycenie” and „Kruchy lód” | Postać, both layouts | ok |
| „Kup” of „Dłuższy żar” and „Dłuższy szron” changes the preview | Postać, computer | ok (5 tur, 8 tur) |
| A rank bought during a standing map run waits for the next run (D-200) | the fight after the purchase | ok (4 burning turns, 6 slowed, as at the start of the run) |
| Trees on Wiedza: tiles of steps at numeric branches alone, forms „tury”, „tur” | Wiedza, both layouts | ok |
| Martwa strefa's page and fights without the new spells | tests only | not walked in the browser |
| Side observation: reload after the fight | reload, computer | **failed**: the saved game is refused (see *Concern*) |

**What I did not check:** „Podsycenie” and „Kruchy lód” in a fight in the browser (tests hold them); Martwa strefa in the browser; icons and their pick (slice 13 — both spells and „Zawierucha” show the same whirlwind icon today); the phone layout after a reload of the fought state. Side observations in the phone measure, all on elements that every tree or screen shares, not compared with the base: the collapsers of the tree rows are 40 × 40 px under the 48 px minimum; boxes report content 4–8 px wider than themselves; the tab strip of Wiedza scrolls inside its frame. No uncaught error in the console.

Requirements left to a later slice: icons and the pick (slice 13).

Screenshots (made-up account `walk7@example.test`, none visible in the pictures), one of the computer layout and one of the phone layout:

- ![the paragraph of a fight with both effects](https://github.com/mariusznazar/screenshots/blob/73f164f4ec73bac3e7bc0dca1291f4591625c028/loop2/skutki-w-walce-i-czary/slice7-fight.png?raw=true)
- ![the two new trees on Wiedza, phone](https://github.com/mariusznazar/screenshots/blob/73f164f4ec73bac3e7bc0dca1291f4591625c028/loop2/skutki-w-walce-i-czary/slice7-wiedza-phone.png?raw=true)

Consoles saved in `.runs/checks/slice7-desktop-console.txt` and `slice7-phone-console.txt`.

## Choices

- Identifiers `strongerEmber`, `longerEmber`, `emberFeeding`, `cheaperFrost`, `longerFrost`, `brittleIce`; effect kinds `burnDamage`, `burnTurns`, `slowTurns`, `burnFeed`, `slowedDamage`. They enter the saved game, so a later rename needs a row in `former-names.ts`.
- „Podsycenie” and „Kruchy lód” name the action `spark` and their amount (1 turn, 3 damage) in the data (D-581: no number of a branch in the code). Rejected: a flag with the numbers in the code.
- The three numbers of an effect are applied where the spell leaves it (`leftOn`, now taking the skills). Rejected: raising them at each turn of the creature, which would raise an effect left by any source.

## Adaptation

The *Goal* asks the comment of `creatureTurnWords` in `combat-line.ts` to name slowing beside „Zawierucha”. No comment there names „Zawierucha”, and the comment of `creatureActionWords` already names slowing, so `combat-line.ts` is unchanged.

## Other places that state what changed

Searched the tracked files (without `.the-way` and `decisions.md`) for `six\s+spell\s+trees|five\s+spell\s+trees|sześć\s+drzew|sześciu\s+drzew`, for `suppresses` and `BRANCHES)`, and `foundations/` for the Polish and English names of the spell trees' count.

- Changed: the doc of `castInCombat`; the head comment of `combat-effects.test.mjs`; the comment over `SPELL_ACTIONS` in `suppression.test.mjs`; the two „gasi:” lists.
- Only named, outside *Change*: `tests/sim/saved-game-suppression.test.mjs:50` ("The six spell trees of the mage, all of which Martwa strefa suppresses"; its list holds six); `tests/sim/suppression-effects.test.mjs:4` ("six spell trees"); test names that count five or six spell trees in `data.test.mjs:1714`, `spells-data.test.mjs:144`, `team.test.mjs:44`, `spell-trees.test.mjs:32` and `:242` (the last two still list the five they name).
- Only named, foundation: the *Verification* of D-496 (tiers of the two trees) and of D-497 („Tańszy szron”) says "which no test holds yet"; `effect-branches.test.mjs` and `tiers.test.mjs` now hold them. D-581's *Verification* is an agent's comparison, while the new tests now cite its first sentences.
- Foundation entries of rows 11–15 and 21 stood already at the base; I changed none.
- No code was taken over from existing code.

## Reach beyond the dispatch

- `tests/sim/former-names.test.mjs`, `spells-data.test.mjs`, `tests/view/map-lines.test.mjs`, `map-page.test.mjs`: failures caused by the slice.
- `src/browser/sim/saved-game.ts` (`loadSavedGame`, `exchange`, `record`): composing the walk's state and diagnosing the refusal.
- `src/browser/sim/skills.ts` (`buyBranch`) and D-200: why a bought rank did not act in the standing run.

## Working copies

- `.runs/executor-7/` (edit scripts, logs, compose script): removed.
- `.runs/executor-7/base` (worktree of ef698097, twice, `node_modules` as a junction): junction deleted first, worktree removed and pruned; the worktree's `node_modules` intact.
- `.playwright-cli/`, `.runs/screenshots/`: removed. The local start was stopped.
- Kept: `reports/executor-7-probe.mjs`.

**Unread material:** `guidelines/testing.md` lines 1–154 and 282–563 read; the styleguide ranges were printed but the tool cut the output, so of them I read only the opening lines of `1-104` and none of `1596-1630` and `1693-1714` — no view code changed. `ui_check.md`, `walkthrough.md`, `slice.md` read whole. `foundations/decisions.md` D-120 read only as quoted in the tests.

**Searches not found or unclear:** the comment in `creatureTurnWords` the *Goal* names (see *Adaptation*).
