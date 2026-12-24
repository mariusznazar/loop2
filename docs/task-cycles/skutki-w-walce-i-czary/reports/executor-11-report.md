# Report — executor of slice 11

- **Status:** done with concerns. The ten files pass. `tests/sim` and `tests/view` were not run whole (orchestrator's note). The foundation check still has 6 errors, none in my files.

## Commit and files

Worktree `.runs/worktrees/skutki-w-walce-i-czary-wpisy`, branch `task/skutki-w-walce-i-czary-slice-11`, base 54d1999f.

Commit 8d514017 (added/removed):
- `tests/sim/archetype-reason.test.mjs` 10/1
- `tests/sim/data.test.mjs` 33/14
- `tests/sim/former-names.test.mjs` 4/0
- `tests/sim/program-closed-lists.test.mjs` 4/0
- `tests/sim/skills.test.mjs` 2/0
- `tests/sim/spells-data.test.mjs` 144/25
- `tests/sim/team.test.mjs` 3/1

`content-identifiers`, `rule-pick-data` and `archetypes` of the slice's *Change* are unchanged: each passed on the base and after, and none holds a list the new content enters.

## Checks

On the base (54d1999f, before any edit), `npm test -- tests/sim/<file>.test.mjs`: failures in program-closed-lists (1), former-names (1), data (7), spells-data (4), team (1); content-identifiers, rule-pick-data, skills, archetypes, archetype-reason passed.

After the last edit, `npm test -- tests/sim/<file>.test.mjs`, each exit 0: program-closed-lists 5/5, content-identifiers 6/6, former-names 17/17, rule-pick-data 4/4, skills 27/27, archetypes 5/5, data 71/71, spells-data 15/15, archetype-reason 6/6, team 28/28.

- `npx prettier --check tests/sim/*.mjs` exit 0; `npx eslint` on the seven changed files exit 0.
- `python -B .the-way/elements/common/foundation_check.py` exit 1, 6 errors:
  - `tests/view/pressure-pick.test.mjs:74`, `repair-pick.test.mjs:75` and `:139`, `spells-pick.test.mjs:83` and `:104`: the quotation of D-290 stands in no binding sentence. Outside my files. `pressure-pick.test.mjs` is not named in my section among the files left for slices 12 and 13, so check that one of them holds it.
  - `foundations/invariants.md:1551`: `craftsman-first-maps` reads `test` and no test cites it.
  - The first run after my edit also showed the D-143 and quote-start errors of my own lines; they are fixed.
- Not run: `npm test -- tests/sim` and `npm test -- tests/view` whole (orchestrator's note: it runs them after both slices are on the task branch). The base of these errors was not measured in a separate copy; the check was not run before the edit.

## Own-work check

Requirement most likely missed: "a craftsman's rule with „Żar” or „Szron” gives „robi to mag”, and the test shows it". A test over unchanged product code can pass for the wrong reason, so I added `emberSpell` and `frostSpell` to the craftsman's predispositions for a moment and ran `npm test -- tests/sim/archetype-reason.test.mjs`: exit 1, `actual: 'tylko w walce'`, `expected: 'robi to mag'`. Restored with `git checkout`; the run after it exit 0.

No test was written first: the slice changes tests of behaviour that slices 6-8 already made.

## Walk

The change alters no behaviour a user sees: it changes test files only.

## Choices

- Icons of „Żar” and „Szron” are not asserted. The data hold `whirlwind` for both (`src/browser/sim/data/actions.ts`), a stand-in until the icons arrive. The list `SPELLS` in `spells-data.test.mjs` stays at six for the icon test; the two new spells are asserted for label, group, minutes, price, status, reveal and effect beside it. Rejected: asserting the stand-in. Cost if wrong: the slice that adds the icons must add them to `spells-data.test.mjs` (task, point 2, names that file for the icon lists); please check that this slice has it in its *Change*.
- No branch tiers added: none of the ten files holds a list of the tiers of every branch.
- Beyond the plain lists, `spells-data.test.mjs` now asserts the two spells' combat effects, the six new branches' effects and that their previews start from the spells' numbers. Rejected: names, prices and descriptions only.
- "The tripwire" of the Goal for the actions is the one of `program-closed-lists`; the one of `content-identifiers` covers maps, resources, items and archetypes alone, so the skills and branches have no tripwire there.
- Changed expectations, cause in the requirement: the set of combat is revealed by `attackedByAny` (D-143, D-128) in `data.test.mjs` and `spells-data.test.mjs`; the counts 18 -> 20 skills and the slices from the end 5 -> 7 (D-150, D-495). Test titles that named a count were renamed.

## Reaches beyond the dispatch

- `src/browser/sim/data/actions.ts`, `skills.ts`, `conditions.ts`, `revelations.ts`, `former-names.ts`, `archetypes.ts`: the identifiers and order of the content the lists write out.
- `task.md` lines 35-130 and 315-330: wider than the lines named, the plan itself not opened.
- `tests/sim/skills.test.mjs`, `data.test.mjs` and others by ranges and search.
- The environment named `.../skutki-w-walce-i-czary` as the working directory and the handoff the `-wpisy` worktree; I worked in the handoff's.

## Working copies

`.runs/executor-11/` in the `-wpisy` worktree held two edit scripts, a backup of `archetypes.ts` and test logs; removed. No worktree or clone made.

## Other places that state what changed

Searched with `rg -U` over the tracked files for "six spell trees", "five spell trees", "the five trees", "six spells stand", "three spells of combat each". Named only, all outside my *Change*:
- `foundations/decisions.md:8455` ("each of the five spell trees", a *Verification*)
- `foundations/decisions.md:8604` ("the six spell trees ... among the eighteen character skills")
- `foundations/decisions.md:8756` ("the five spell trees", *Rationale*, a record that stays)
- `tests/view/spell-trees.test.mjs:32` and `:242` ("five spell trees")
- `tests/sim/suppression-effects.test.mjs:4` and `tests/sim/saved-game-suppression.test.mjs:50` ("six spell trees")

No repeat of code was taken over.

## Unread material

none

## Searches not found or unclear

- `tests/view/pressure-pick.test.mjs` has a D-290 quotation that the new sentence broke, and my section names it in no later slice.
- Which slice adds the two spells' icons to `tests/sim/spells-data.test.mjs` is not said in my section.
