# Author report — balans-raz-na-projekt

- **Status:** done
- **Commit:** eff7702e `docs: :memo: measure every map at the end of a project, not before each merge`
- **Files** (added / removed):
  - `.claude/skills/loop2-balance/SKILL.md` 144 / 81
  - `.agents/skills/loop2-balance/SKILL.md` 144 / 81 (byte-identical copy)
  - `AGENTS.md` 1 / 1
  - `foundations/decisions.md` 10 / 8
  - `guidelines/coding-simulation-module.md` 6 / 5
- No code, numbers or reference programs changed.

## Foundation entries

| Entry | Mark | Meaning (EN) | Sens (PL) |
| --- | --- | --- | --- |
| D-449 | row 4, row 6, row 7 | At the end of a project only what it, or a change outside a project since the previous full measurement, added or changed is corrected; other maps keep their numbers, and removing a map from the game is the human's. | Na końcu projektu poprawia się tylko to, co wniósł on albo zmiana spoza projektu od poprzedniego pełnego pomiaru; inne mapy zostają, a usunięcie mapy rozstrzyga człowiek. |
| D-438 | no row; task *Decisions in play* (Verification only) | A new or changed map is measured before its merge, every map at the end of a project that changed play. | Nową albo zmienioną mapę mierzy się przed scaleniem, wszystkie na końcu projektu. |
| D-448 | no row; *Decisions in play* (violating example only) | The violation is a project closed with a map not harder than its opener. | Naruszeniem jest projekt zamknięty z mapą nie trudniejszą od otwierającej. |
| D-980 | no row; *Decisions in play* (Rationale only) | What waits for the measurement is a map change's merge and a project's closing. | Na pomiar czeka scalenie zmiany mapy i zamknięcie projektu. |

No binding sentence of D-438, D-448 or D-980 changed. D-449 gained a second paragraph in place of its third sentence; its Verification, Rationale and Rejected follow (Rejected takes the ways not chosen of task questions 3, 6 and 7). Nothing is marked `the cycle's`, no pair was added beyond the edited examples.

Rows 1, 2: `AGENTS.md`, both skill copies. Row 3: the simulation guideline and the skill. Rows 5, 8: the skill.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, 0 errors (before and after the commit).
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, 0 error, 0 warn.
- `python -B -m unittest tests.agent_workflow.test_loop2_balance_skill` — 3 tests OK.
- `cmp` of the two skill copies — identical.
- Not run: the full gate (CI is the gate, per the handoff). No test written: prose and instructions only.

## Commands the instructions newly give, each on a small case

- `progression --maps forest --tuning-seeds 1-100 --saved "$main/.runs/pomiary/saved" --jobs 2` — ran, about 5 s; wrote both tables and the rules line.
- The same without `--tuning-seeds` — ran, about 6 s.
- `progression --maps forest --tuning-seeds 501-1000` (margin pair; existed before) — ran, 39 s.
- `sweep --map forestLair --program forestLairClub --seeds 1-500 --ranks secondSkin=1,strongerSpark=3,pressure=1 --gear mainHand=club,pocket1=bandage,pocket2=bandage,pocket3=bandage --chest stone=1 --out ...` — run twice, files identical; 387 of 500 solved.
- `sweep --overlay <craftsman-slope.json> --map slope --program slopeFlintCamp --seeds 1-500 --chest stone=1,stick=9,berry=5 --out ...` with `{"MAPS":{"slope":{"measuredBy":"craftsman"}}}` — ran, 22 % solved. The overlay works: with `--ranks keenEye=3` added on both sides, 32.6 % with the overlay (two identical runs) and 0 % without it (no fire in any run).
- The flag rule of the proof applied to all 59 reference programs by a throwaway script, seeds 1-2: 59 accepted, 0 failed, 18 s; only `slopeFlintCamp` needs the overlay.
- Not run: the quick measurement over every map and `--full` (both commands existed unchanged; the task forbids measuring every map).
- Free memory before the measurements: 14.4 GB. The runs used the shared saved-results directory of the main checkout (tool-made files).

## Own-work check

Requirement most likely missed: "no place in the repository still asks to measure every map before merging a change of play, or refers to the night measurement". Check: search of tracked files (without `.the-way`) for `full measurement|--full|night|advisor|before the merge|pełn… pomiar|nocn`, the old headings and `doradca`. It showed only the places changed here; the other hits are the nightly backup, the night scene, deploy steps and "answer of the day's advisor" in rationales, none about balance measurement. The one remaining two-full-measurements case is the rebuild of code of enchanted things, which changes no play (task point 5).

## Walk

The change alters no behaviour a user of the running product sees: instructions, one guideline and decision texts only.

## Other places that state what changed

- Searched: the words above; `loop2-balance`, the section headings, `D-449`, `line of rungs|shortened|retuned`, `waits for this measurement`, over tracked files.
- Changed: `AGENTS.md` paragraph; skill sections and the `--tuning-seeds` flag's reference to the renamed heading; `guidelines/coding-simulation-module.md`; D-438, D-448, D-449, D-980.
- Left as is: D-429 and D-468 cite D-449 for what is no requirement, still true; `balance/cli.mjs` help says nothing of when to measure.
- Outside the repository (task *Out of scope*): the paragraph on the full measurement in the doradca-dnia skill, and the end-measurement task in the plan of project 3.
- Repeats taken over: none.

## Choices (way rejected, cost if wrong)

- Skill structure: "Adding a rung of the ladder" (renamed), then new sections "The short check of a new or changed map", "The measurement at the end of a project" (with margins and what may be corrected), "A rebuild of the simulation". Rejected: keeping one section under the old headings, which would be untrue. Cost: a rename.
- Rebuild touching enchanted things: two full measurements *instead of* the `sweep` proof, not beside it. Rejected: both. Cost: a program that plays no enchanted thing is compared only by the full ones, which cover it.
- The old sentence that a change first follows the failure rule its own task document accepted is dropped: the correction rule of point 4 replaces it. Cost: a project that wants another rule has to change the skill.
- "A difference between quick and full becomes a new task" kept; "or a map that fails" dropped, since the end task fixes failures itself.
- D-449 also says a line of rungs is shortened only by the human (row 7), and counts the end-of-project rules in a paragraph of their own.

## Reach beyond the dispatch

- `.the-way/elements/decisions/skill/` (SKILL, decide_entry, read), `template.md`, `elements/common/way_of_working.md`: to write the entries.
- `balance/cli.mjs`, `character.mjs`, `progression.mjs`, `engine.mjs` (parts), `tests/sim/reference-programs.mjs` (exports and `slopeFlintCamp`), `src/browser/sim/data/` (branches, gear slots): to make the flag rule of the proof true.
- Not done from the foundation step: the critique before collective review and a separate foundation-wide search beyond the word searches above.

## Working copies

`.runs/author/` in the worktree held the edit scripts, the draft sections, the probe script, the overlay and probe outputs; removed whole. No worktree or clone was made.

## Unread material

none

## Searches not found or unclear

none

## Problems observed

- A first Bash call and the first commit call were stopped by the machine's rules-on-demand hook (it prints a rules file once per session); both were repeated.
