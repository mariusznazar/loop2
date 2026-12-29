# Planner report — rzeczy-z-pieca

**Status:** done with concerns

- Plan: `.runs/task-cycles/rzeczy-z-pieca/plan.md`
- Size report: `.runs/task-cycles/rzeczy-z-pieca/plan-size.md`. 20 slices (1-5, 6, 6b, 7-19), all fit; slice 4 fits by ranges of `tests/sim/saved-game.test.mjs`. Nothing unchecked.
- No open design choice and no reserved choice found.

## Order around branch task/praca-w-obozie

Slices 1 and 2 before its merge; slices 3 and later after it. Slice 3 takes the next saved game version; slices 3 and 4 name 38, and the file names `carried-document-37.mjs` and `carried-fields-37.test.mjs`, on the assumption that main stands at 37 then. If that branch is not merged in time, slice 4 uses the real numbers and the merge renumbers.

## Departures and order

- Slice 1 is a move without change of behaviour: `items.ts` holds 742 counted lines of 800 (D-425) by my own count (comments and blanks stripped by a regex, not by the size test); two items would pass the limit.
- `program.ts` holds 796 by the same count. Slice 7 may add at most 3 lines and returns otherwise. `run.ts` 768 and `maps.ts` 780 are not expected to pass 800; the maps go into `map-rows-furnace.ts`.
- The styleguide's order-of-work example was not read and is not followed as an order: the order here is set by the item data and the saved game version.

## Minor findings of PR 283

- (5) is in slice 8, (6) in slice 6.
- (4) `furnace-walk.test.mjs`, (8) `furnace-fire.test.mjs`, (9) `camp-programs.ts` and `program-editor.ts`: no slice touches these files, so they stay.

## Concerns

1. Sentences of the foundation beyond *Settlements to record*: D-471 (numbers of a piece), D-466 (list of the order of maps), D-998 (what a lighting brings), D-456 and D-540 may list kinds or things that do not name the two new items or maps. The task settles the behaviour, so this is no design choice; whoever writes the foundation entries or brings the foundation into line should check them.
2. The names of the failing tests in slices 3, 6, 6b, 11, 14-16 are predicted from the commits of task 13, not measured. Each of those slices reports what fails outside its list.
3. The drawing folder `.runs/project-refinement/rzeczy-z-pieca/rysunki/` did not exist when I looked. Slices 10 and 12 stop and return if it still holds no drawing.
4. Slices 17-19 rest on measurements. The instrument makes no furnace thing on maps up to the first furnace map (D-1001), so acceptance criterion 2 is measured by a test or script (slice 18). The short check in slice 19 may run over 30 minutes and then goes to the leading session.
5. `balance/overlay.mjs` was not changed by any slice: an overlay may not be able to add the new distance datum of a resource. It is not needed for the short check.

## Guidelines missing or uncertain

- No guideline says how a slice with the walk fits its reading: the styleguide (144k characters) with `testing.md` (76k) leaves little room under the limit, so view slices read the skills `loop2-play` and `loop2-scene-art` by ranges.

## Reaches beyond the dispatch

- `.the-way/task-cycle/slice_size.py`: the form the plan has to have.
- `guidelines/coding-saved-game.md` whole: the steps of a version change. Heads of `coding.md` and `testing.md`; `coding-content-data.md` only its table of files (grep).
- Code, read in parts: items, furnace data, maps rows, layout, map-defs, pieces, worn, combat, extraction, mending, program, saved game reader, view dressing and held things; listings and greps over `src/browser`, `balance`, `tests`. Purpose: name files and reading of each slice.
- `git log` of the furnace change (PR 283): which files an item, a version and a map touch.
- `git -C .../praca-w-obozie diff` (stat, and `saved-game.ts` and `carried-save.ts` in part): overlap with this task.
- `foundations/decisions.md`: D-425 read; other entries located by line range only. `foundations/invariants.md`: ranges only.
- `.claude/skills/loop2-balance/SKILL.md`: the short check; `loop2-play` and `loop2-scene-art`: headings.

## Working copies

No worktree or clone. `.runs/planner/` held an index, line ranges and two scripts that edited the plan; all four files were removed. The empty directory `.runs/planner/` stays.

## Unread material

- Foundation entries the handoff names: not read whole: D-18, D-24, D-42, D-64, D-136, D-144, D-187, D-438, D-448, D-456, D-466, D-469, D-472, D-479, D-481, D-540, D-561, D-562, D-621, D-622, D-953, D-959, D-993 to D-998, D-1001, D-992, D-792. I relied on their first paragraphs as quoted in the task (old numbers) and on their line ranges; D-42 and D-64 are in no slice's reading.
- `foundations/part_map.md`: the opening of the balance-tools part and ranges; not whole.
- `guidelines/coding.md`, `guidelines/testing.md`: heads only. Kind files other than saved-game, and the styleguide: not read.
- `.the-way/task-cycle/plan/SKILL.md`, the task and the handoff: whole.

## Searches not found or unclear

- `rysunki/` folder: not found.
- A map "Zbocze — odkrywka" (task 15): not in the data, so item 8 of the task asks nothing of it.

## Questions

none
