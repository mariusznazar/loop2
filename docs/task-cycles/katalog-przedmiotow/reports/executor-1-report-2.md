# Report 2 — executor of slice 1 of the task katalog-przedmiotow

The step of `executor-1-handoff-2.md`: the places outside *Change* that still stated what the slice
altered. `executor-1-report.md` stands for the slice itself.

## Status

`done`

## Commits and files

Over `acea52f5`, on `task/katalog-przedmiotow`:

- `8c613011` docs: the comment of the resource actions in the program editor
- `f8912f0b` docs: the *Verification* of five decisions, with the `decision:` lines their new clauses rest on

| File | Added | Removed | Against *Change* |
|---|---|---|---|
| `src/browser/view/program-editor.ts` | 4 | 3 | **outside**, on the orchestrator's word; the comment of `ResourceAction` alone |
| `foundations/decisions.md` | 25 | 16 | **outside**, on the orchestrator's word; *Verification* of D-380, D-63, D-72, D-177, D-363, no binding sentence changed |
| `tests/sim/rule-signs.test.mjs` | 2 | 0 | in *Change*; comment lines `decision:` for D-72 and D-177 |
| `tests/sim/action-targets.test.mjs` | 2 | 0 | in *Change*; comment lines `decision:` for D-63 and D-177 |

The two places of `tests/invariants/test_simulation_inputs.py` were left to the slice that changes
that file, as the handoff gives.

## What each *Verification* now says

All the cases named are those of slice 1, with a food, fuel or thing to light laid in a test.

| Decision | Mark | Now held | Still unheld | Pairs |
|---|---|---|---|---|
| D-380 | row 2 | the refusals of the three verbs with a target other than the berry and the stick, and their order | „Obchód” with a full backpack, „Zapal — ognisko” short of nature energy | the „Szczapa” examples and „brak opału: szczapa” removed |
| D-63 | row 5 | another thing to light as a target of „Zapal”, its price, what leaves at the end, nothing where it is gone | the lightings as ordinary actions outside combat; another thing's piece and energy staying while the lighting goes on and through an attack | the „Pochodnia” example and the two violations now held removed; the examples of the combat part stay; none stands for the second unheld part |
| D-72 | row 5 | another thing to light feasible on a revealed tile, refused for the tile on one not revealed where the backpack holds none | such a thing carried on a tile not revealed; the program passing over the rule and carrying it out after „Eksploruj” | unchanged |
| D-177 | row 7 | „Zapal” with another target refused with no nature energy, and its 10 energy leaving at the end | „Zapal — ognisko” passed over, the rule staying in the program, and with another target the passing over and energy equal to the price | unchanged |
| D-363 | row 2 | in the simulation, the price of the three verbs at a target and none without one | the row of a rule with „Ucisk”; all the rule panel shows of the prices of the three | „„Zjedz — Grzyb” priced at one berry” removed |

No pair of examples was added, so no entry becomes `the cycle's`.

Meaning of each entry, unchanged by this step:

- D-380: Each refusal of an action has fixed words, and those of „Zjedz”, „Zasil” and „Zapal” name
  the target after a reason of the tile or the campfire. / Każda odmowa czynności ma ustalone słowa, a
  odmowy „Zjedz”, „Zasil” i „Zapal” nazywają cel po powodzie kafelka albo ogniska.
- D-63: A mage lights a campfire and every thing to light with Płomyk, the pieces and the nature
  energy leaving when the lighting finishes. / Mag zapala ognisko i każdą rzecz do zapalenia
  Płomykiem, a sztuki i energia natury schodzą, gdy zapalanie się kończy.
- D-72: A campfire is crafted and every thing to light is lit on a revealed tile alone. / Ognisko
  powstaje i każdą rzecz do zapalenia zapala się tylko na odsłoniętym kafelku.
- D-177: With too little nature energy a rule with a spell is passed over and names what is lacking.
  / Przy zbyt małej energii natury reguła z czarem jest pomijana i nazywa, czego brakuje.
- D-363: The player reads what an action costs in the rule panel, for „Zjedz”, „Zasil” and „Zapal” at
  their target. / Gracz czyta cenę czynności w panelu reguły, a dla „Zjedz”, „Zasil” i „Zapal” przy
  celu.

## Checks

| Command | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` (before the commits and on `f8912f0b`) | 0 | 0 errors |
| `npm test -- tests/sim/rule-signs.test.mjs` | 0 | 41 pass |
| `npm test -- tests/sim/action-targets.test.mjs` | 0 | 20 pass |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 tests |
| `npm run typecheck` | 0 | |
| `npx eslint` on the three changed source and test files | 0 | |
| `npx prettier --check` on the same three | 0 | |
| `npm test -- tests/view/program-editor.test.mjs` | 1 | 58 pass, 6 fail, the counts of the first report; the *Goal* leaves it failing until Slice 7 |

Not run: the full gate and everything else the first report lists as not run. The change of this step
is comments and the prose of *Verification*, so it alters nothing the player sees and has no walk.
Own-work check: each new clause of *Verification* was read against the assertions of the case it
rests on; where a case holds less than the first report said (D-72: the tile's refusal only where the
backpack holds none of the thing), the clause says the narrower thing.

## Other places that state what changed

Searched `foundations/decisions.md` and `foundations/invariants.md` for every entry whose
*Verification* says „test holds” of a part naming „Zjedz”, „Zasil”, „Zapal”, a food, a fuel or a thing
to light. Besides the five changed: D-193 (the practice of another food), D-290 (one cell each in the
pick), D-318 (where the mage goes), D-379 („Szybka ręka” and „Szybki posiłek” on every target), D-401
and D-443 (the translation of the former actions). No case of this slice holds what they call unheld,
so they stay true and unchanged. Nothing else states what this step altered.

## Reaches beyond the dispatch

- The files the decisions' `SKILL.md` leads to: `skill/read.md`, `skill/decide_entry.md`,
  `template.md`, `examples.md` with WAY-03, `elements/common/rules.md`, `way_of_working.md`, and
  `task-cycle/skill/foundation_step.md`.
- `guidelines/styleguide-browser-view.md`, which the repository's `AGENTS.md` asks for before a change
  of a `browser-view` file and the handoff does not name.
- A search of the two foundation files, as above.

## Working copies

`.runs/executor-1/` held the search output, two edit scripts, commit messages and logs; it was removed
by its full path. `.runs/base/` was not touched.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1-590 and 1353-1438 (the roles, the rules up to
  the page of all states, „Program editor”); lines 591-1352 and 1439-2260 not read. The change of that
  part is one comment.

## Searches not found or unclear

none
