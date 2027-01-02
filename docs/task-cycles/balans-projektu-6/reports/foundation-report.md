# Report — foundation step, rows 1-3

## Status

done with concerns

## Files and commits

- `foundations/decisions.md` (17 added, 11 removed lines)
- Commit 97df8773c `docs: :memo: let a full measurement go in groups of maps and correct the attacks of an older map`

## Entries

No new decision, no new number, no question for the human.

### D-980 — `Foundation entries, row 1` — mark: row 1

- EN: A full measurement whose command names maps plays only those maps to the last seed, counts every other map it measures as the quick one does, and takes and saves no saved result.
- PL: Pełny pomiar, którego polecenie wymienia mapy, gra do ostatniego ziarna tylko te mapy, pozostałe mierzone liczy jak szybki i nie bierze ani nie zapisuje wyników zapisanych.
- Changed: a new binding paragraph, *Verification* (unchecked part and a pair), *Rationale*, *Rejected* (ways a and c of question 1). The old sentences stand word for word, so the `decision:` quotations of the tests still hold.
- The pair is kept only until a test of slice 2 holds the paragraph. Word for word:
  - complies: a full measurement that names two maps and plays every program to the last seed on those two, while an unnamed map that opens one of them stops its programs as the quick measurement does
  - violates: a full measurement that names two maps and plays every program to the last seed on the maps before them too, or takes the saved result of one of those maps
- For slice 2 or the return step: the new tests carry `decision: D-980` lines quoting "Where the command of a full measurement names maps, those maps alone are played so, ..." and "A map counted either way takes no saved result and saves none."; then the unchecked part and the pair go.

### D-1030 — `Foundation entries, row 2` — mark: row 2

- EN: A full measurement may be divided into groups of maps counted on several machines side by side, each giving its group's file.
- PL: Pełny pomiar można podzielić na grupy map liczone obok siebie na kilku maszynach, a każda oddaje plik swojej grupy.
- Changed: a third sentence of the first paragraph, *Relations* (`derives from D-980`), *Verification* (unchecked part), *Rationale*, *Rejected*. The way "a rebuild of the instrument so that it counts on several machines" left *Rejected*, since the new wording takes it; ways a and c of question 1 entered. The sentence the workflow test quotes ("One machine counts a whole measurement, ...") stands word for word, with the division as its exception ("may instead").
- No pair: the entry is held by an invariant and tests, and the boundary of the new sentence is clear.

### D-449 — `Foundation entries, row 3` — mark: the cycle's

- EN: Where a change of the game's rules took an older map's difficulty, the end of the project also corrects how often that map is attacked, by the smallest change, and not the strength of its animals.
- PL: Gdy zmiana zasad gry zabrała trudność starszej mapie, na końcu projektu poprawia się też częstość napaści na tej mapie, najmniejszą zmianą, a nie siłę zwierząt.
- Changed: a third binding paragraph, the `violates` example of the pair, *Rationale*, *Rejected* (ways b and c of question 2).
- Why marked the cycle's: the row does not give the wording of the example. The clause added to the `violates` example "a map that neither the project being closed nor a change outside a project ... made harder or easier in its numbers only so that the check of D-438, D-448 or D-488 passes for it", word for word:
  - ", save how often an older map is attacked where a change of the game's rules has taken its difficulty"
- "so that it no longer measures harder than the map that opens it (D-448)" spells out what "took the difficulty" means, from point 4 of the task.

## Checks

- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` before the commit: exit 0, 0 errors.
- `python -B .the-way/elements/common/foundation_check.py` after the commit: exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py` before the commit: 0 errors, 0 warnings.
- No tests run: the handoff allows only the checks of the foundation, and no code changed.

## Own-work check

The requirement most likely missed: the entries must not break the `decision:` quotations that tests hold for D-980 and D-1030, whose test files are outside this step. Check: the foundation check without the skip switch on the committed state; 0 errors.

## Concerns

1. `.claude/skills/loop2-balance/SKILL.md:850-852` and its copy in `.agents`, section "What the end of a project may correct", say that only what the project or a change outside a project added or changed is corrected and "Every other map and reference program stays as it is (D-449)". After row 3 this is incomplete. The goal of slice 5 names only row 4 for that section; its handoff needs the D-449 exception too.
2. D-449's new sentence gives the correction of attacks, and point 4 of the task also allows an exception in D-448 without the human deciding at the request, while D-449 says "Where these corrections do not suffice, the human decides". The consent stands in the task (the day's advisor, unconfirmed by the author), and row 5 writes the exception into D-448; D-449's sentence is left as it is.

## Reach beyond the dispatch

- D-142, D-144 (passages), D-429, D-482/D-483 area, D-981, D-982, the log's lines that name attacks or "on GitHub", found by search, to see that no other decision answers these questions or collides.
- Environment facts `github-actions-public-runs-free`, `github-actions-job-time-limit`, `github-actions-public-linux-runner`; invariant `measurement-workflow-input`; the-way's `WAY-03` as the example of the decision form.
- `.github/workflows/measure-progression.yml`, `tests/agent_workflow/test_measure_workflow.py` (lines 112-145), the `decision:` lines of `tests/balance/`, `guidelines/testing.md` lines naming D-1030.

## Working copies

`.runs/foundation/` in the worktree (decision index and two outputs of the check): removed before return.

## Other places that state what changed

Searched with `rg -U` over the files git lists: `full measurement`, `--full`, `one machine`, `keeps its numbers`, `added or changed`, `every program on every map`, `pełny pomiar`, and the numbers D-980, D-1030, D-449. None changed; each is outside this step's file:

- `.claude/skills/loop2-balance/SKILL.md` and `.agents/skills/loop2-balance/SKILL.md`: lines 39, 130-133, 577-586 (the full measurement plays every map), 667 (one Linux machine), 711, 833-836, 850-860 (slice 5; concern 1).
- `balance/cli.mjs:166` (help of `--full`), `balance/cli.mjs:774`, `balance/progression.mjs:17, 466, 898, 924, 938` (slice 2).
- Left as they are, still true for one order: `.github/workflows/measure-progression.yml:5`, `tests/agent_workflow/test_measure_workflow.py:130-139`, `guidelines/coding-simulation-module.md:20`.

## Unread material

The decision index (`--part balance-tools` with D-980, D-1030, D-449, D-448, D-438) was written and not read through; the entries of the dispatch and those found by search were read instead. `.the-way/elements/common/critique/SKILL.md` was not needed. The glossary was read by search only.

## Searches not found or unclear

none

## Choices

- Kept the old sentences of D-980 and D-1030 word for word and wrote the new rule as an exception, rather than rewording them; rewording would have broken `decision:` quotations in test files this step does not change. Cost if wrong: a reader takes the older sentence before its exception.
- D-1030 got `derives from D-980`; the alternative `none` leaves the link to the narrowed measurement unwritten. Cost if wrong: one line.
