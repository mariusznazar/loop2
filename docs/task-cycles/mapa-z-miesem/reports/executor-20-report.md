# Executor report — Slice 20 (the test of who has solved what counts „Las — wykrot”)

**Status:** done

## Files changed
- `tests/view/maps-who.test.mjs`: 3 insertions, 3 deletions.
  - line 170: `"Kuba: 1 z 24"` → `"Kuba: 1 z 25"`
  - line 449 (comment): "Las holds twenty-four maps" → "Las holds twenty-five maps" (the comment states the same count; kept in step)
  - line 463: `"· Kuba: 1 z 24"` → `"· Kuba: 1 z 25"`

No other assertion changed.

## Commits
- `444224142` — `test(view): :white_check_mark: count Las — wykrot among the maps of Las`

## Checks
1. Base run, before the change: `npm test -- tests/view/maps-who.test.mjs`, exit 1. Two failing cases, as the plan names:
   - the case at line 135 ("with a character picked a map only somebody else solved ..."): `expected "Kuba: 1 z 24", got "Kuba: 1 z 25"`
   - the case at line 435 ("with a character picked the bar of a region ..."): `expected "· Kuba: 1 z 24", got "· Kuba: 1 z 25"`
   The other eleven cases passed on the base.
2. After the change: `npm test -- tests/view/maps-who.test.mjs`, exit 0. `tests 13, pass 13, fail 0`.
3. Memory before each run: about 11 GB free (checked through CIM before the second run; the first run started at 03:40:00 and the check was made in the same shell session).
4. Not run: the full test set, `tests/sim`, `tests/view` directories, `tests/quality`, the foundation check and the instruction-files check. These are outside this slice's Checks and the rules of this computer.

## Own-work check (section 3)
- Requirement: the two cases count the maps of Las as 25 (24 plus „Las — wykrot”), and no other assertion changes.
- Check: the diff touches only the three expected-value lines above; the base run showed the two failing cases and the rerun shows all 13 passing.
- Note on the value: the expected 25 comes from the plan (24 before Slice 5 added „Las — wykrot”, plus one). I did not re-derive the count from the map data independently. A quick count of `region: "Las"` in `src/browser/sim/data/` gives 16 map rows, but the region also comes from a land-level default in `src/browser/sim/data/lands.ts:36`, so that count alone does not settle it. The test at line 435 also checks the bar (8, then 4): 2/25 and 1/25 round to those values, so those assertions hold on either count.

## Other places that state what changed
- Searched: the count „z 24” and „twenty-four” in `tests/view/maps-who.test.mjs` only. Found and changed: the three places above. No other place in this file.
- Not searched: the rest of the repository for another copy of the Las count in tests. The handoff did not ask for it, and the slice's Change names only this file.

## Unread material
- `guidelines/coding.md`, `guidelines/testing.md` read whole.
- `.the-way/task-cycle/change/SKILL.md` and `slice.md` read whole.
- `guidelines/styleguide-browser-view.md` and `src/browser/AGENTS.md` were named by the handoff's reading list and the dispatch, but I did not open them: the change touches only expected values in one test file, so they do not bear on it. Stated as unread.
- `.runs/task-cycles/mapa-z-miesem/plan.md` and `task.md`: not opened; the handoff carries the slice's section word for word, which I followed.

## Searches not found or unclear
- The report file did not exist before this run (read failed); I created it.
- The rules hook asked for a repeat of the first `git commit` call; the repeat was made unchanged, since the commit already met the rules it quoted.

## Working copies
- `.runs/executor-20/` holds two run logs (`base-run.txt`, `after-run.txt`). Their relevant lines are copied above. The directory is removed before return (see the result below).
- No worktree was made for a commit; the change was made in this worktree.

## Defects left uncorrected
- none observed in this slice's scope.
