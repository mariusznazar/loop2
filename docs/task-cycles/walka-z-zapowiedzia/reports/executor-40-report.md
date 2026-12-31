# executor-40 — Slice 40

**Status:** done with concerns

## Changes

Commit `0396cb2ee` — test: answer the round with two turns in the reference programs.

- `tests/sim/reference-programs.mjs` (213 changed lines): every program that fights holds „Odskocz”, a strike or spell, and „Kopnij” as the last resort. No rule reads a strong blow, and no program of a wolf map kicks into the defence.
  - Mage with fire (lit by a spell, lantern or „Otul”): each paid action of a fight is under „Energia natury co najmniej 25 + price” OR „Zdrowie poniżej 50” (`sparing`).
  - Mage with no fire (the four Martwa strefa programs): no reserve.
  - Craftsman and cook: „Zawsze → Odskocz”, „Wytrzymałość od 50 → Uderz” (with a weapon too), „Zawsze → Kopnij”. In the tool fights the „Załóż — patyk” rule has the same stamina condition, so a tired character does not swap the pickaxe out for nothing.
  - Bear maps (the four Pustkowie — legowisko programs and the two Las — matecznik ones): „Przeciwnik szykuje obronę → Kopnij” below the spells of the den programs and above the club strike of matecznik.
- `tests/sim/fight-losses.test.mjs` (180 changed lines): written anew as the acceptance criteria, 1000 fights each, seeds 1–1000 and attack minutes 0, 7, …, 6993, 100 health, stamina, no shield.

## Concerns

1. **No program of stamina is written for a bear map.** The *Goal* says a stamina character's program of a bear map kicks into the defence; the bear maps (`wastelandDen`, `wastelandDen2`, `forestLair`) have mage programs only, and every craftsman and cook program stands on a wolf, a fox or no attacker. I added no program. What holds it today is the acceptance test.
2. **The mage's reserve needs an exit, and I chose it.** A reserve with no exit kills the mage against the bear when it enters with less than full energy: in single fights (600 each, stick and „Iskra”) a reserve of 10 at 60 energy died in 100 % of fights, against 20 % with no reserve. With the exit „health below 50” and a reserve of 25 it died in 17 % at 60 and 0 % at 100, but loses 40 health at 100 against 16 with no reserve. Slice 9 should check the bear maps with this in mind. Probe: `reports/executor-40-reserve.mjs` (last variant run; it stood in `.runs/executor-40/`, from which its relative imports resolve).
3. The measurement is not made (see below), so whether each map is still solved by some reference program is unknown.

## Checks

| Command | Exit | Note |
| --- | --- | --- |
| `heavy.py -- npm run build` | 0 | several runs; 14.7 GB free at the last reading |
| `heavy.py -- node --test --test-concurrency=2 tests/sim/fight-losses.test.mjs` (new test, programs not yet changed) | 0 | 4 pass: the criteria already hold on today's numbers, so no failing run came from the code as it stood |
| the same after breaking the built game: bear health 66 → 600 | 1 | „kicks … dies to the bear” fails (916 of 1000) |
| bear health 66 → 1 | 1 | „strikes alone always dies to the bear” fails |
| fox strong bite 8 → 80 | 1 | „never dies to the fox” fails |
| „Przeciwnik szykuje obronę” read as never true | 1 | the wolf ratio fails (5.55 against 5.25), and the bear test too (63 of 1000) |
| wolf defence regain 30 → 0 | 0 | a break the ratio does not catch: with one defence a fight both programs gain |
| `heavy.py -- node --test --test-concurrency=2 tests/sim/fight-losses.test.mjs tests/sim/rule-faults-reference.test.mjs tests/sim/unusable-rules.test.mjs tests/sim/gone-part-check.test.mjs` | 0 | 93 pass, 0 fail |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 127 errors, the count executor-39 reported before this slice; none names a file of mine; one listed line at `foundations/invariants.md:248` (`program-rule-pick`). Not run on the slice's base |
| `eslint` and `prettier` on the two files | 0 | |

The builds after each break restored `dist/`; the last one stands on the committed code.

**Not run:** the tests *Goal* lists as left failing; and the other tests that import the reference programs and are not named by the *Checks* (most of `tests/balance/`, and e.g. `tests/sim/acceptance.test.mjs`, `craftsman-run`, `craftsman-first-maps`, `weapon-wear-runs`, `new-account-first-pass`, `first-map-balance`), so whether the new rules change their results is unknown until CI.

## Measurement left to the orchestrator

Workflow `measure-progression.yml`, on the pushed commit:

`--maps forestDeep,forestPack,forestDeep2,forestDeep3,forestDeep4,forestClearcut,forestClearcut2,wastelandDen,wastelandDen2,slope,slopeRidge,slopeRidge2,slopeRidge3,slope2,slope3,forestGlade,forestGlade2,slopeScree,slopeScree2,slopePass,slopePass2,forestWolfTrail,forestWolfTrail2,slopeGully,slopeGully2,slopeFurnace,slopeLong,slopeForge,forestLair,forestRavine,deadZone,deadZone2,deadZone3,forestRavine2,forestRavine3,forestPack2,forestPack3 --jobs 4`

I checked that these 37 are exactly the maps with an attacker today. The earlier run of the same flags took 2396 s. The result has to show, against `measurements/base/` and `measurements/branch/`: every map solved on `main` still solved by its best reference program (mage and characters of stamina), the seven maps of Slice 39 each harder than its opener (D-448), Martwa strefa harder than Las — jar; watch Pustkowie — legowisko and Las — matecznik (concern 2).

## Own-work check

Requirement most likely missed: „each program that fights holds the rules of the new fight, and no wolf program kicks into the defence”. A script over `REFERENCE_PROGRAMS` checked every fighting program for „Odskocz” and „Kopnij”, no strong-blow condition, a defence rule on bear maps only, stamina strikes under „Wytrzymałość” and no mage rule on stamina: no finding (the first run flagged the six bear programs through the script's own wrong field name). 41 mage and 17 stamina programs fight.

## Walk

The change alters no behaviour a user sees: it changes only test programs and a test, which the tests and the balance instrument read and the game does not ship.

## Other places that state what changed

Searched the files git tracks outside `.the-way`, `foundations` and `tests` for „reference program(s)” within a sentence that names a blow, guard, announcement, kick or dodge, and for „fight-losses” and „compare the losses”; and `foundations`, `guidelines`, `.claude`, `balance` for the same in English and Polish („programy wzorcowe”): no hit. Comments in `reference-programs.mjs` that stated the old rules I changed.

Named only, outside my *Change*, and left by an earlier change (Slice 39): `.claude/skills/loop2-balance/SKILL.md:298` says `forestDeepSoup` „fights both wolf attacks”; the attacker of Las — głębiej is now the fox.

No code was taken over.

## Choices

- Reserve of 25 (one „Otul”, two campfires), exit at health below 50 (the threshold of „Ucisk”). Rejected: no exit (deaths, above); a reserve on spells and strikes only (kicking while dodging spends the reserve on dodges). Cost if wrong: the mage stops dodging in a long fight while healthy and loses more health.
- No reserve for the Martwa strefa programs, which light nothing. Cost if wrong: they reach a later map with less energy.
- The prices of dodge, strike and spells are literals in the programs, as a player's numbers are. Cost if wrong: a tuning of costs in Slice 9 has to change them here too (`SPELL_PRICES`, `sparing(5, …)`, `sparing(4, …)`, stamina 50).
- The naive program of Las — głębiej got the same fight rules as the other mage programs of a fire, reserve included. Cost if wrong: it is less naive in a fight than before.
- The acceptance programs stand in the test, not among the reference programs: they are inputs of the criteria, not programs a map is measured with.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/slice.md`; the user's `scripts.md` and `git.md`, shown by a hook.
- `src/browser/sim/combat.ts`, `fight-resources.ts`, parts of `program.ts`, `data/actions.ts`, `data/balance.ts`, `data/conditions.ts`, for the costs, the two turns and the conditions.
- `.runs/project-refinement/reakcje/` (main checkout): `mapy_role.md`, `mapy.mjs`, for the programs the task's reckonings were made with.
- `reports/executor-39-report.md`, for the count of the foundation check; `plan.md`, the section of Slice 9, to see what takes over.

## Working copies

`.runs/executor-40/` (break script, edit scripts, own-work script, probe) under the worktree: removed; the probe is kept beside this report.

**Unread material:** `guidelines/testing.md` read through the first part of „Trust boundaries” (lines 1–200), the rest not read; `guidelines/coding.md` read lines 1–75; `guidelines/coding-simulation-module.md` read the head, the file table and the first rule; `.claude/skills/loop2-balance/SKILL.md` the two ranges named. The other items of *Read* were read.

**Searches not found or unclear:** „a program of a map with a bear may, and a stamina character's does” has no program to apply to (concern 1).

## Addendum: the skill `loop2-balance`, sent back by the orchestrator

Commit `eccc63399` — docs: say that the cook's program of Las — głębiej fights foxes. Changed outside my *Change*, by the orchestrator's message: `.claude/skills/loop2-balance/SKILL.md:298` and `.agents/skills/loop2-balance/SKILL.md:298`, „fights both wolf attacks” → „fights the foxes that attack there” (the number „both” dropped, since the attacks of a map run are drawn). This settles concern 3.

Other sentences: I searched one copy (the two are identical, `diff` exit 0, before and after) for the words of creatures, attacks, strikes, kicks, dodges, the two map families of Slice 39, reference programs, nature energy and sticks, and read the passages that could be touched (the lines on what a reference program names, the comparison of a wall, the example at line 193): no other sentence that this slice or Slice 39 made untrue. Line 515 names `ravineClub` and `forestSettledWrap` as staying „as they are” under the rule on the order of groups; my slice changed fight rules of `ravineClub`, not the order of its groups, so I left it.

Checks: `python -B .the-way/instruction-files/check_instructions.py` exit 0 (0 errors, 0 warnings); no test run for a change of prose.
