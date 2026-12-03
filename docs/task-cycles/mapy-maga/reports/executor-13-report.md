# Report — executor of slice 13, task mapy-maga

**Status:** `done`

## Commits

- `44d1c60f` docs: the skill of the balance instrument (slice 13, D-468, D-477, D-428), on branch `task/mapy-maga`, base `3b5f41ce`.

## Files changed

- `.claude/skills/loop2-balance/SKILL.md`: +54 / −16 (with the commit's two copies, 92 insertions and 16 deletions in total).
- `.agents/skills/loop2-balance/SKILL.md`: +54 / −16, a byte-identical copy of the `.claude` file.

## What changed (against the goal of the slice)

- **Maps at `--map`:** the list of the game's maps now adds `wasteland` (Pustkowie, which Las opens) and `deadZone` (Martwa strefa, which Las — jar opens). Checked against `src/browser/sim/data/maps.ts`: `wasteland` opens from `forest`, `deadZone` from `forestRavine`.
- **Flags:** a new bullet for `--holder-programs <ids>` after `--thing-program`: what it does, what it leaves out, and the refusals as `balance/cli.mjs` (lines 524–557) gives them.
- **Section "Measuring whether each map can be solved…":** a new paragraph after the stock paragraph on the fed stock (D-477): the one-map runs first; a fed attempt only where no one map completes the list, for a candidate whose map lays a missing item and whose own best program took its stock from a supplier; the supplier fills the chest before each run, the closing fill at the end, the bound of 100 runs (`MAX_STOCK_RUNS = 100` at `balance/progression.mjs:65`); no practice, deaths unsettled, one level deep; the strict-better rule.
- **Section "Comparing a wall…":** the third table's sentence now names the holders as `--holder-programs` names them, what they leave out (only the first row), and what happens to a holder left out of the list. It also states the one exception: the cycle's description of the request for the merge names in each row the thing held or lacked, beside the label. The instrument's printed tables keep labels alone. The sentence under the third table now names the map and its supplier where a fed attempt gave the stock, as `rowStockText` in `balance/progression.mjs` prints it.
- **Section "Timing":** the old full-run figure (4 min 27 s) is replaced by the slice 11 figures given in the handoff: 1626 s for one full run on one core, 1303 s for the Las — jar comparison narrowed to that map, both with two other measurements side by side on other cores.
- Printed tables and the table text are unchanged. The diff removes only the lines that the edits replace.

## Checks

| Check | Command | Exit code |
|---|---|---|
| Focused skill test, first run (before the last reflow of Timing) | `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` | 0 (3 tests, OK) |
| Focused skill test, second run (before commit) | same | 0 (3 tests, OK) |
| Both copies identical | `git diff --no-index --exit-code .claude/skills/loop2-balance/SKILL.md .agents/skills/loop2-balance/SKILL.md` | 0 |
| Game's map list holds `deadZone` | `git grep -n "deadZone" -- .claude/skills/loop2-balance/SKILL.md` | 0 (line 47) |

No test was written first: the skill's tests check the byte identity of the two copies and the shape of the description, not the content, so the content was checked by the own-work check below, not by a failing test. The full suite was not run (rule of this session; the orchestrator runs the gate).

## Own-work check (section 3)

- **Requirement:** the two copies stay byte-identical, the description stays short and YAML-safe, and each named item of the goal is in the text.
- **Check:** the focused test and the `--no-index` diff above; a reading of the diff for each goal item (maps, fed attempt, holder flag, the exception sentence, the timing figures); `grep` for `1626`, `1303`, `--holder-programs`, `D-477`, `wasteland`, `deadZone`.
- **Result:** all pass. No check failed, so no rerun pair is needed.
- **Found in own check and fixed before commit:** a reflowed line of the Timing paragraph ran past the wrap width; rewrapped; the copy was then made again and re-verified (`diff --no-index` exit 0, test exit 0).

## Walkthrough

Not applicable: the change alters no behaviour a user sees in the running product; it changes only the text of a skill for agents.

## Reaches beyond the dispatch

- `balance/cli.mjs` (the flag help text, the refusals for `--holder-programs` at lines 524–557) and `balance/progression.mjs` (`MAX_STOCK_RUNS` at line 65, `rowStockText` at lines 760–772): read to check the flag's name and the sentence's wording against the code. Not in the dispatch; read to avoid writing a claim the code does not make.
- `src/browser/sim/data/maps.ts`: grep for the `opensAfter` of `wasteland` and `deadZone`, to check the openers stated in the goal.
- `foundations/decisions.md` at 12929–13045 (the handoff's ranges were stale for D-428 and D-468; I read the whole span covering D-428, D-468 and D-477 once).

## Working copies

None made. No copy to remove.

## Unread material

- `.runs/task-cycles/mapy-maga/spec.md` (lines 106–237, 269–279) and `.runs/task-cycles/mapy-maga/task.md` (lines 36–45): not opened by me; I worked from the passages the handoff copies word for word.
- `reports/executor-11-report.md` (the walk table behind the Timing figures): not opened, per the handoff's rule on other record files; I used the figures the handoff gives (1626 s and 1303 s).
- Foundation rows "D-468" and "New decision (balance-tools)" of the foundation's index: not read; see searches below.
- `tests/agent_workflow/test_loop2_balance_skill.py`: read whole.

## Searches not found or unclear

- A row "New decision (balance-tools)" in the foundation files: a grep of `foundations/*.md` for `balance-tools` together with `New decision` or `D-468` found no line. The row probably sits in a file I did not search (the index of the foundation). Not needed for the text of the change; left unresolved.
- The handoff's *Read* list gives D-468 and D-428 at old ranges (12961–12973 and 12929–12945); the handoff's own "Foundation entries" section gives the current ranges (13012–13028 and 12980–12996). I read the current span, so this is a stale range the orchestrator may want to correct in the handoff.

## Choices

- The paragraph on the fed stock is placed in the section that names how the stock is taken, after the stock paragraph, and says it applies to the check and both rows alike, as spec decision 1 says. Way rejected: a separate stock paragraph only in the comparison section (it would hide that the check uses the same function). Cost if wrong: a reader may take the check to have changed; the paragraph says the game's own maps are expected to change in none.
- The holder paragraph is placed in the comparison section, under the third table's sentence. Way rejected: putting it in the flag list only (the flag bullet alone would not say what the row without the thing excludes).

## Questions for the orchestrator

None.
