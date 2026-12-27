# Slice 33 — report of the executor

**Status:** done

The state to be merged passes the quick `progression` of all 39 maps, the maps of the base measure as on the base, and D-959 and the two skills are written.

## Commits and files

`2ee217c2` docs: write what sharpening gives on a map with ore (D-959) and tell the two skills of the maps with ore.

| File | Lines |
| --- | --- |
| `foundations/decisions.md` | +15 |
| `.claude/skills/loop2-balance/SKILL.md`, `.agents/skills/loop2-balance/SKILL.md` | +24 −5 each |
| `.claude/skills/loop2-scene-art/SKILL.md`, `.agents/skills/loop2-scene-art/SKILL.md` | +14 −5 each |

In the record, which no commit takes: `measurements/progression-after.md`, `measurements/progression-close-pairs.md` (new), and a last section of `trial/results.md`.

## Foundation entry

- **D-959** — Foundation entries, row 4; `row 7` of *Settlements to record* (K7). English: on a map with ore sharpening beats not sharpening and making new pickaxes. Polish: na mapie z rudą ostrzenie wygrywa z brakiem ostrzenia i z robieniem nowych kilofów. It stands at the end of the section „Balance measurement”. Its *Rejected* takes the ways not chosen under Q2 and Q3, the source of the row. The pair of examples is the writer's addition, since no test holds the sentence; for the description, word for word:
  - complies: a new map with ore on which the program that sharpens solves more map runs than the program without sharpening and than the program that makes new pickaxes in its place; a set of several branches of „Wydobycie” together, other than „Bogata żyła” with „Wytrzymałe narzędzia”, that does without sharpening
  - violates: a map with ore on which a program making new pickaxes in as many places of the backpack solves as many map runs as the one that sharpens; a change of the pickaxe's price or uses after which the program making new pickaxes solves as many map runs as the one that sharpens

## The measurements

- All 39 maps: every „Can be solved” and „Harder than the opener” is `yes`; the line under the second table names no map. Zbocze — żleb 43.4 %, żleb II 40 %.
- Against `progression-base.txt`: for all 37 maps of the base, not the mage's alone, the second table, the best row of the first table and the manual runs of the stock are identical. The quick measurement prints no practice, so that is compared only through these.
- Margins under 20 on seeds 1-500 / 501-1000: Las — głębiej 6/7, głębiej II 14/12, wyręb II 11/−1, Pustkowie — legowisko 10/7, legowisko II 16/10, Pustkowie II 19/10, Zbocze III 18/22, żleb II 17/25. Only żleb II is new; the others are as on the base. Las — wyręb II reads not harder on 501-1000; the seeds 1-500 decide and these numbers are not this change's.
- The comparisons of slices 27 and 29 were not repeated: no number changed after them. `git diff 97fc638e HEAD -- src/browser/sim balance` shows only the rung's row, its layout and word, and the icon credit.
- `main` on the remote is still `51590dde`, the base, so the base measurement stands.

## Checks

| Command | Exit code |
| --- | --- |
| `heavy.py --free 10 -- npm run --silent balance -- progression --jobs 6 --saved …/.runs/pomiary/saved --out …/progression-after.md` (10 min) | 0 |
| the same with `--maps forestDeep,forestDeep2,forestClearcut2,wastelandDen,wastelandDen2,wasteland2,slope3,slopeGully2 --tuning-seeds 501-1000`, `--out …/progression-close-pairs.md` (1.5 min) | 0 |
| the comparison with the base, `reports/executor-33-compare.py` (output in `executor-33-compare.txt`) | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0, 0 errors, 0 warnings |
| `git diff --no-index --stat` of each skill and its `.agents` copy | empty, both |
| `python -B -m unittest discover -s tests/agent_workflow -p "test_*.py"` | 0, 89 tests |
| `npx prettier --check` on the skills and the decision log (not asked) | warns; it warns on the same files at `HEAD` before my change too |

Not run: the full `npm test` and `tests/quality` (the cycle's run); the full `--full` measurement (not before a merge).

## Own-work check

Most at risk: that the comparison with the base passes because it compares too little. The script takes every map of the base in the second table and each one's best row, and reports a missing or differing one; it reported none, and only the two ore maps as new. The sentence on the stocks, read beside each other, has the same run count for each of the 37.

## Choices

- **`--jobs 6`, not the 2 of the section's *Checks* and of the handoff's rule for runs of the instrument:** the launching message asked for as many as the test limit allows, and the handoff's line on test processes gives 6 with 10 GB free. The result does not depend on the number of threads. Cost if wrong: load on the computer for 12 minutes.
- **All eight close pairs measured again,** old maps included, as the balance skill asks.
- **The scene-art skill names the taken pairs of time and weather** of the kind `slope`, not the 49 free ones. Cost if wrong: a list to extend with the next map of the kind.
- **D-959 says „solves a larger share of the map runs”** for the row's „wygrywa”, with no margin; the margin of 4 in 100 was the task's measure for tuning.

## Problems

- `AGENTS.md` still does not list D-954 among the decisions whose change needs a measurement; `reports/foundation-report.md`, „After the report”, holds the change that needs the human's word.

## Walk

None: the slice alters no behaviour a user sees.

## Reaches beyond the dispatch

- `trial/compare.mjs`, `settings.mjs`, `suites.mjs`, `table.mjs`, `prepare.mjs`, `results.md`, and `reports/executor-28-report.md`, `executor-29-report.md`: what the comparisons were played with.
- `balance/extraction-stock.mjs`, `ore-things.mjs` and part of `progression-text.mjs`; D-952, D-954, D-955, D-956, D-464, D-465, D-794, D-980, D-981, D-982: what the skills and the entry state.
- `task.md`: lines 101-102, the answers Q1 to Q5 and Q9 to Q10; `assets/sprite-variants/README.md` and `landscape-words.ts`: held things and the layouts and pairs.
- The-way: `elements/decisions/template.md`, `skill/` and its `read.md`, `decide_entry.md`, `common/way_of_working.md`, `rules.md`, `task-cycle/skill/foundation_step.md`.

## Working copies

`.runs/executor-33/` held logs and scripts and is removed; the compare script, its output and the logs of both measurements are kept in `reports/`. No worktree was made and no `node_modules` touched. Saved results went to `.runs/pomiary/saved`.

**Other places that state what changed:** searched with `rg -U` over the tracked files for „seven props”, „seven places”, „55 programs”, „55 reference”, „37 maps”, `map-rows-orders.ts`) and „named by the data key”. Changed, all in my *Change*: the two copies of each skill (counts 55 to 57 and 37 to 39, the list of maps, the sentence that a map the mage does not measure gives him nothing, seven props to eight, the rows file of the ore maps, held things among the variants). No other place found.

**Unread material:**

- `guidelines/coding.md`: not read, since no code changed.
- `.claude/skills/loop2-balance/SKILL.md:460-723`: read; the rest of the skill by the passages I changed.
- `foundations/decisions.md`, D-466: read; `D-448`, D-438: read whole.

**Searches not found or unclear:** none
