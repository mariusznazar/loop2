# Executor of slice 5 — report

**Status:** done with concerns

The full measurement agrees with the quick one on all 53 maps (0 differences), D-448 excepts the two wolf
packs, and the skill tells how to measure in groups. No new task comes from the comparison.

## Commits and files

- `1b31c9e6f` docs: except the two wolf packs in D-448 and tell how to measure in groups
- `bc6e438cc` docs: name the four maps of the way not chosen in D-448
- From 5ae5e411b: `.claude/skills/loop2-balance/SKILL.md` (+83 −22), `.agents/skills/loop2-balance/SKILL.md`
  (+83 −22, the same bytes), `foundations/decisions.md` (+8 −6)

## Comparison of the full and the quick measurement (commit 4836552c6)

Compared to the character by `executor-5-probes/compare.py` (M6 against the four files of M7): the four
groups hold 11 + 9 + 23 + 10 = 53 maps, each once; 53 rows of the second table, 53 best rows, 53 entries of
the sentence on the stocks, the text of that sentence before its parenthesis: 0 differences. The line of the
rules: 11, 9, 23 and 10 maps checked, none failed, against 53 and none in M6. The line „Worn enchanted” of a
full file names every program, so it holds more than the quick one and nothing of the quick one is missing.
Not compared by the script: the lines „Measured with the cook/craftsman”, read by eye, where the groups'
names together are those of M6.

## Material for the request (point 10)

The measurement covers project 7, on commit 0b3b7d76a of main.

### Corrected numbers (only `chancePerMinute`; every `cooldownMinutes` stays)

Share of the best program with the opener's character, against the opener's best share.

| Map | Number, before → after | Map's result before | after (quick = full) |
|---|---|---|---|
| Las — wyręb | 0.018 → 0.03 | 92.4 % against 57.4 % | 53.6 % against 57.4 % |
| Las — wyręb II | 0.018 → 0.027 | 91.2 % against 94.4 % | 67.2 % against 67.8 % |
| Las — wilczy trop | 0.05 → 0.172 | 42.6 % against 29.8 % | 29.6 % against 29.8 % |
| Las — wilczy trop II (inherits) | 0.05 → 0.172 | 44.6 % against 48.2 % | 33.6 % against 35.4 % |

The opener's share of wyręb II and of wilczy trop II moved with the correction of its opener. The „before”
figures are those of the report of slice 3 (M3).

- **Las — wilczy trop passes by one map run of 500** (148 against 149), in the quick and in the full
  measurement alike; on seeds 501-1000 by two (31.4 % against 31.8 %). The threshold does not fail in the
  full measurement, so nothing is done. Had the full one differed from the quick one, the difference would
  be a new task; had the map failed in the quick one of the final state, it would go back to 0.05 with an
  exception in D-448.

### Programs, apart from the numbers

`slopeHutTwoDishes` replaced in place (D-1350 holds: two dishes, both fed): twelve sticks, the leather tunic
enchanted with `warmth` instead of the fibre tunic, the branch `neatConstruction` added, the campfire where
sticks and mushrooms lie, new thresholds of eating and feeding.

| Map | Before | After |
|---|---|---|
| Zbocze — chata, own character | 29.6 % | 51.8 % |
| Zbocze — chata against Las — rozstaje (83.8 %) | 16.6 % | 19.6 % |
| Pustkowie — rozbity wóz, own character | 46.6 % | 46.6 % |
| Wóz against the hut | 45.4 % against 29.6 % (not harder) | 45.4 % against 51.8 % (harder) |

The map of the hut did not change. A test followed the program (`tests/balance/craftwork.test.mjs`).

### Checks outside the measurement of maps (point 8)

No number changed. The four answers are the day's advisor's, not confirmed by the human.

- **Practice at the camp:** grows every skill but `fireStriking` more than 2 times faster than the fastest
  loop (about 2 to 44 times), with material given without end. Unchanged (D-1003 accepts it).
- **Food at the camp:** berries alone feed at most 0.97; everything at most 2.75 by a loop that lasts;
  3.37 over 24 h alone by loops that use up sword, shield and breastplate (1.18 over 72 h). Not counted as
  crossed; unchanged.
- **„Pemikan”:** with it Las — młodnik (80 % against 56.4 %) and Zbocze — hala (96.4 % against 76.8 %) are
  not harder than their openers. The smallest change found that ends it (75 % to 45 %) makes Pustkowie —
  rozbity wóz unsolvable. Unchanged. The openers were not played with „pemikan”.
- **Backpack:** with 17, 18 or 19 places Zbocze is solved on 98.4 % against 90.8 % of Las — głębiej, so it is
  not harder; `slope2` and `slope3` stay harder. Unchanged. For information, 20-23 places: Zbocze and Zbocze
  III not harder, Zbocze II harder.

### Las — wataha, apart

Las — wataha went from 46.6 % to 98.8 % of map runs solved after the new combat; its opener Las — głębiej
went from 92.8 % to 90.8 %. It is not harder than its opener, and neither is Las — wataha II (100 % against
98.8 %). Both stay, as exceptions in D-448; Mariusz may still decide about Las — wataha.

Variant a of question 7: correct also Las — wataha III, Las — jar, jar II, jar III and Martwa strefa, at most
four rounds of about 40 minutes. Up to 11 maps the player knows would change difficulty, and the rounds may
not suffice: Las — wataha would have to fall below 90.8 %, while Las — jar, which it opens, has 95.4 %;
Las — wataha II below 98.8 %, while Las — wataha III has 98.8 %.

### Close pairs (margin under 20) and the second seeds

Margin = (opener's best share − share with the opener's character) × 5, in map runs of 500.

| Map | Seeds 1-500 | Seeds 501-1000 |
|---|---|---|
| Las — głębiej | 14 | 7 |
| Las — wyręb | 19 | 30 |
| Las — wyręb II | 3 | 4 |
| Pustkowie | 17 | 18 |
| Pustkowie — legowisko | 3 | 0 |
| Pustkowie II | 2 | 2 |
| Pustkowie III | 1 | 0 |
| Zbocze — grań II | 1 | 0 |
| Zbocze — grań III | 16 | 16 |
| Zbocze III | 18 | 15 |
| Las — wilczy trop | 1 | 2 |
| Las — wilczy trop II | 9 | 9 |
| Zbocze — długi stok | 11 | 24 |
| Las — jar | 17 | 21 |
| Las — jar II | 2 | 1 |
| Las — wataha III | 6 | 5 |
| Las — trzy niedźwiedzie | 15 | 19 |

On seeds 501-1000 Pustkowie — legowisko, Pustkowie III and Zbocze — grań II are solved exactly as often as
their openers, so „not harder” there; the seeds 1-500 alone decide. **The limit of 20** fits: no pair's two
figures lie 20 or more apart (at most 13, Zbocze — długi stok), and not all lie only a few apart.

### Fallen margins against `progression-03cca193.txt` (by half or more)

| Map | From | To |
|---|---|---|
| Las — wataha | 231 | −40 (excepted) |
| Las — wataha II | 23 | −6 (excepted) |
| Las — wyręb | 86 | 19 |
| Las — wyręb II | 11 | 3 (may be chance) |
| Pustkowie | 38 | 17 |
| Pustkowie — legowisko | 10 | 3 (may be chance) |
| Pustkowie II | 19 | 2 (may be chance) |
| Pustkowie III | 22 | 1 |
| Zbocze — grań II | 24 | 1 |
| Zbocze — grań III | 44 | 16 |
| Zbocze — przełęcz II | 71 | 32 |
| Las — wilczy trop | 50 | 1 |
| Las — wilczy trop II | 45 | 9 |
| Las — matecznik | 233 | 98 |
| Las — jar | 45 | 17 |
| Las — jar II | 29 | 2 |
| Las — wataha III | 35 | 6 |
| Martwa strefa III | 170 | 58 |

## Foundation entries

- **D-448** — row 5 (Foundation entries, row 5). English: Las — wataha and Las — wataha II are excepted from
  being harder than their openers, and the human may still make Las — wataha harder. Polish: „Las — wataha”
  i „Las — wataha II” mogą być łatwiejsze od map, które je otwierają, a o utrudnieniu „Las — wataha” Mariusz
  może jeszcze zdecydować. Also changed: *Verification* (the excepted maps are unchecked; `violates` now
  leaves them out), *Rationale* with their results, *Rejected* with variants a and c of question 7. The
  example `complies` named Las — wataha as a map that measures harder, which no longer holds; it now reads:
  „Las — głębiej II added as a row of the game maps' data, opened by Las — głębiej and differing from it by
  its numbers alone, measured with the character the mode `progression` builds for Las — głębiej, its best
  reference program solving a smaller share of its map runs than the best program of Las — głębiej does of
  theirs; a map whose solving condition brings in combat, with the next map after it opened by it”.
- **D-449** — rows 3 and 5. One clause added: „save on a map that D-448 excepts from being harder than its
  opener.” Without it D-449 orders a correction of the two maps that D-448 leaves as they are. English: the
  correction of attack frequency skips the excepted maps. Polish: częstości napaści nie poprawia się na
  mapach wyłączonych w D-448.
- **Row 4** — no entry; written in the skill, „What the end of a project may correct”.

## Checks

| Command | Exit |
|---|---|
| `cmp` of the two copies of the skill | 0 |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` | 0 (3 tests) |
| `npm test -- tests/agent_workflow/test_tracked_file_private_paths.py` | 0 (1 test) |
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors (run again after the last edit) |
| `python -B .the-way/instruction-files/check_instructions.py` | 0, 0 errors (run again after the last edit) |

The two `npm test` files ran before the last edit, which touched `foundations/decisions.md` alone.
Not run: the whole test set, as the handoff forbids. No long command.

**Own-work check:** the requirement most likely unmet was that the skill gives a working way to check that
the groups hold every map exactly once. Its command, taken from the skill, on the four lists of M7 gave 53
maps and three empty lists; on `forest,forest,nomap` it listed the missing maps.

**Walk:** the change alters nothing a user sees, since it changes a skill and the decision log alone.

## Concerns

1. D-449's *Rejected* still turns down „the map left as it is, with an exception written into D-448” as the
   general way for an older map, while D-448 now does so for two maps. I left it: it is what row 3 was
   written against.
2. Group 3 took 10671 s, about half the 6 hours a GitHub run may last. The skill says to move some of its
   maps to a faster group; no new division is measured.
3. The skill's sentence that Las — rozstaje solved 29 % with the opener's character against 68 % of Las —
   głębiej (`SKILL.md`, paragraph on the cook) is older than this measurement, which gives 38.4 % against
   68.2 %, on 500 seeds and not 100. The verdict it states still holds. My change did not alter it; not
   changed.

## Choices

- The skill names the four groups with their times under „Timing” rather than as a fixed division, since maps
  get added. Cost if wrong: one more place to update.
- The check of the groups is a `node -e` command in the skill, rejected: a new script, outside the slice's
  *Change*.
- The measured results of the two maps stand in D-448's *Rationale*, not in its binding sentences, as the
  template asks for the product's own measurements.

## Other places that state what changed

Searched tracked files (without `.the-way`) for: one full measurement, previous full measurement,
`pomiary/full`, `--full`, ten sticks, „A map is harder than”, every program on every map. Changed, all in my
*Change*: the flag `--full`, the table of the quick and full measurement, the two „Every `no`” and „all three
conditions” sentences, the section on a rebuild (a full measurement in groups as „before”). Named only:
`balance/cli.mjs:166` already says what `--maps` does with `--full`; `balance/progression.mjs:845`,
`guidelines/coding-simulation-module.md:20` and the workflow's field description stay true. No repeat of code.

## Reach beyond the dispatch

- `plan.md`, section *Measurements* (lines 7-54): the four lists of groups, which the handoff points to.
- `tests/sim/reference-programs.mjs`, `slopeHutTwoDishes` and its needs: to state what the program takes.
- `gh run view` of the five runs of M6 and M7: the date and the wall time for „Timing”.

## Working copies

`.runs/executor-5/` (scripts): removed. `compare.py` is kept in `reports/executor-5-probes/`; it reads
`.runs/measure/` and `.runs/pomiary/full/` by full path. `dist/` was rebuilt and is ignored by git.

**Unread material:** `foundations/decisions.md` D-438, D-429, D-980, D-1030 read whole; none of the named
passages left unread. Of `.the-way/elements/common/rules.md` and the template all read;
`elements/decisions/template.md` examples (`examples.md`) not read, as an existing entry was edited.

**Searches not found or unclear:** none
