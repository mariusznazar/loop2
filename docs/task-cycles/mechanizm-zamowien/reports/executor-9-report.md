# Executor report: slice 9

- **Status:** done
- **Commit:** cf56318e (base 0670fbfa)

## Files

| File | + | - |
|---|---|---|
| `src/browser/sim/solving.ts` | 55 | 11 |
| `src/browser/view/status-row.ts` | 11 | 3 |
| `tests/sim/order-run.test.mjs` (new) | 424 | 0 |
| `tests/view/order-header.test.mjs` (new) | 180 | 0 |

## Checks

- Red first: `npm test -- tests/sim/order-run.test.mjs`, exit 1 before the code, all 10 cases failing. Some failed on assertions (no `madeHere` requirement, completion without the pieces), others with a `TypeError` on the missing requirement. `tests/view/order-header.test.mjs` was written before the code too but was not run before it.
- Exit 0 after the code, run one at a time: `npm test -- <file>` for `tests/sim/order-run.test.mjs` (10), `tests/view/order-header.test.mjs` (4), `tests/sim/held-items.test.mjs` (10), `tests/sim/completion.test.mjs` (27), `tests/view/status-row.test.mjs` (20), `tests/view/held-items-bar.test.mjs` (8), `tests/view/run-header.test.mjs` (26), `tests/view/end-window-lines.test.mjs` (12), `tests/sim/content-identifiers.test.mjs` (6).
- `npx eslint` on the four files: exit 1 once (an unnecessary `!` in `status-row.ts`), exit 0 after removing it. `npx prettier --check` on the two source files: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1.
  - First run, 2 errors. One was mine: a quotation in `order-run.test.mjs` that did not begin a sentence of D-136. I fixed it and ran that test file again, exit 0.
  - After the fix, 1 error: `foundations/invariants.md:1551: craftsman-first-maps reads test and no test cites it`. It is not from this slice: at base 0670fbfa the entry exists (same line 1551 cited by `git grep`) and `git grep "invariant: craftsman-first-maps" 0670fbfa -- . ':!*.md'` finds nothing (exit 1). The base was checked by these searches, not by running the script there.
- Not run: full `npm test` (limit of the handoff), any `progression` measurement (limit), mutation testing (the reviewer's).

## Probe: today's maps play as before

- Script kept: `reports/executor-9-probe.mjs`.
- Command: `node executor-9-probe.mjs <base root> <this root>`, both built with `npm run build`; base = a detached worktree of bf4a94ca with `.the-way` initialised and `npm ci`.
- Result, exit 0: `{"maps":29,"runs":321,"minutes":175403,"ends":{"death":195,"solved":126},"faults":0}`. After every game minute the run, the events and the requirements were equal apart from `madeHereCounts`, which was `{}` in every minute.
- What it covers: each map with the reference programs written for it, or for the nearest opener that has one, seeds 1 to 3. The character is the balance instrument's, with practice 1000 in every tree, the program's named branches and gear, and a chest holding exactly its take list. It is the instrument's map run (`startOf` and `stepMinute`), so loops, saving and the team screens are not in it.
- A first run stopped on the probe's own error (practice given for a tree a new character lacks); the probe was corrected.

## Own-work check

Requirement my change could most likely break: on no map of today does the run or the requirement change. The check is the probe above: no difference.

## Walk through the running product

None. The change alters what a player sees only on a map that is an order, and no map of the data is one. No screenshot for the same reason; the header's drawing code is unchanged, and `tests/view/order-header.test.mjs` shows the bar on jsdom.

## Choices

- The requirement is built by `madeHereRequirement` in `solving.ts`; `kit` is `undefined` for one item. The alternative `null` would differ from the data's `MadeHereDef["kit"]`. Cost if wrong: low.
- New exported type `MadeHerePart` for the parts.
- `run-header.tsx` and `end-window-lines.ts` are unchanged: the header draws the new kind by the code it has.
- No test of an existing file changed.

## Reach beyond the dispatch

- `tests/sim/laid-map.mjs`, `understanding-fixture.mjs`, `program-fixture.mjs`, and the `made-here*.test.mjs` files of slices 5 to 8: to lay orders and reuse the established setups.
- `balance/engine.mjs`, `balance/character.mjs`, `tests/sim/reference-programs.mjs` (the maps and needs): for the probe.
- `src/browser/view/map-lines.ts` (`goalBars`) and `end-window-lines.ts`: to see who else reads the requirements.
- `task-cycle/change/slice.md`, `ui_check.md`, `walkthrough.md`, as the method asks.

## Working copies

- `.runs/executor-9/base` (worktree of bf4a94ca): removed with `git worktree remove --force` and `git worktree prune`; `.runs/executor-9/` removed.
- Temporary logs `.runs/executor-9-*.log`: removed.

## Other places that state what changed

Searched (tracked files outside `.the-way`, `tests/` and `foundations/decisions.md`): `SolvingRequirementKind`, "beaten attacks second", "backpack third", "w plecaku {count}", "streak, the beaten attacks", `requirementName`.

- Changed, in my files: the doc comments of `solvingRequirements`, `SolvingRequirement`, `RequirementCount.count`, `requirementName` and `requirementText`.
- Named only, outside my *Change*: `src/browser/view/map-lines.ts:98`, the comment of `goalBars`, which lists the order of the header as streak, beaten attacks, pieces in the backpack. `goalBars` draws no bar for an order yet, so „Cel” of an order would lack it; this belongs to whichever slice does „Cel” (task point 4).
- `src/browser/sim/data/maps.ts:53` already names the pieces made on the map; `programs.ts:492` and `:518` speak of other things.

## Unread material

- `guidelines/styleguide-browser-view.md:1-104`: the output of the opening and Roles was truncated by the tool, so I saw lines 67-104 whole and of lines 1-66 only the start. My change adds no style, colour or markup.
- `docs/task-cycles/mechanizm-zamowien/*` and the foundation entries: read as copied in the handoff and at the current ranges; glossary term „zamówienie” (row 17) was not opened.

## Searches not found or unclear

none
