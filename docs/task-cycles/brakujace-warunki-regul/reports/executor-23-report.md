# Slice 23 — the reference programs give the same results as before

**Status:** done

## Result of the sweep

- 59 programs of `REFERENCE_PROGRAM_MAPS` compared, seeds 1-500, 29500 rows a side, at least 500 rows in each file.
- `cmp` of each pair of files: 59 identical, 0 different. No difference to report.
- Side before: detached worktree of `a4ce2d949de5629a41ea07c4f17fba260478d573`, `.the-way` at `bc3ad67ededbeea53e6687c27bc387b96603abf7` (the commit its gitlink records), `npm ci` and `npm run build` through `heavy.py`.
- Side after: the worktree at `fd851157`, built with `npm run build`. The slice's own commit changes only two test comments, which the balance instrument does not load.
- Time: before 14:23:42-14:26:56 (about 3 min 14 s), after 14:23:44-14:27:09 (about 3 min 25 s); both ran at once, through `heavy.py`.
- The old side ran old code: its `dist/browser/sim/rule-conditions.js` has no `opposite` (0 lines), the new one has it (14 lines).

## Commands

One list for both sides, `reports/executor-23-sweep-commands.json` (59 entries), made by `reports/executor-23-commands.mjs` from the data of the change and run on each tree by `reports/executor-23-run-side.mjs`:

- `node .runs/executor-23/commands.mjs` (exit 0)
- `python ../../heavy/heavy.py -- node .runs/executor-23/run-side.mjs .runs/executor-23/base` (exit 0, 59 commands, 0 failed)
- `python ../../heavy/heavy.py -- node .runs/executor-23/run-side.mjs .` (exit 0, 59 commands, 0 failed)

Each command is `node balance/cli.mjs sweep --map <map> --program <id> --seeds 1-500 [--ranks ...] [--gear ...] [--chest ...] --out .runs/executor-23/out/<id>.json`, and `slopeFlintCamp` has `--overlay .runs/executor-23/craftsman-slope.json` (`{ "MAPS": { "slope": { "measuredBy": "craftsman" } } }`), at the same relative path on both sides. The flags of `forestLairClub` and `slopeFlintCamp` equal the two examples of the balance skill. `--ranks` holds the branches of `REFERENCE_PROGRAM_NEEDS` and those that open an action the rules use, at the highest rank; `--gear` the needed items in slots they fit; `--chest` the take list. No reference program holds a condition that a branch opens.

The command is `node balance/cli.mjs` after one `npm run build` per side, not `npm run balance` 59 times (which only builds and then runs the same file).

## Files and commit

- `tests/sim/branch-condition.test.mjs` +1 -1: header comment names „Czas do możliwej napaści”.
- `tests/sim/pick-reading.test.mjs` +1 -1: comment names „Tu leży”.
- `tests/sim/pressure.test.mjs`: not changed. Its two sentences („Zdrowie poniżej 8”, „Zdrowie poniżej 50”) already read as the new name with its direction, and no title or comment of it holds an old name. This is narrower than the slice's *Change*, which lists three files.
- Commit: `d5eedde0` test: :white_check_mark: name the conditions by their new names in two comments of the tests. Not pushed. Worktree clean.

## Checks

| Command | Exit | Result |
|---|---|---|
| `python ../../heavy/heavy.py -- npm test -- tests/sim/branch-condition.test.mjs` | 0 | 8 of 8 |
| the same for `tests/sim/pick-reading.test.mjs` | 0 | 8 of 8 |
| the same for `tests/sim/pressure.test.mjs` | 0 | 17 of 17 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `npx prettier --check` on the two changed files | 0 | pass |

Not run: the full gate (CI on the pull request, by the handoff). No test was written first: the slice changes comments only.

## Own-work check

Requirement most likely not met: task point 9, that the sweep really compares old conditions with new ones (a comparison of one tree with itself would pass too). Check: the old side's built `rule-conditions.js` holds no `opposite`, the new one does, and the diff of `tests/sim/reference-programs.mjs` against the base is the one helper `itemAtLeast`, now `itemBelow` with `opposite: true` (the take lists are unchanged, so one command list fits both sides).

Limit of the proof, not a fault: the only condition of the reference programs whose stored form changed is the former „Mam co najmniej”. The sweep says nothing about the other second directions; the balance skill's section also leaves out programs on another map and code that runs only with practice gained.

Walk through the running product: the slice alters no behaviour a user sees (two comments).

## Working copies

`.runs/executor-23/` held the base worktree (`.runs/executor-23/base`), the two scripts, the command list, logs and result files. The worktree was removed with `git worktree remove --force` and `git worktree prune`, then the whole directory was removed. The command list and the two scripts are kept beside this report. The result files are not kept.

**Other places that state what changed:** searched the tracked files (without `.the-way`) for „Napaść możliwa za mniej”, „Przeciwnik ma poniżej”, „Zostało mniej niż”, „Z dala od —”, „Mam co najmniej”, „Tu leży mniej niż” and „Puste” used as names. Changed the two comments above. Named only, all outside my *Change*:

- `src/browser/view/rule-picks.ts:345` and `:362-363`: comments name „Puste”, „Tu leży mniej niż”, „Zapas poniżej” and „Mam co najmniej” as the conditions.
- `src/browser/sim/gear-places.ts:16`: „Puste — {miejsce}”. `src/browser/sim/element-words.ts:43`: „Puste — Głowa” as an example of a dash joint.
- `tests/sim/element-words.test.mjs:43`: title with „Puste — Głowa”.
- `tests/sim/completed-understanding.test.mjs:171`, `tests/sim/carried-versions.test.mjs:456`: „Napaść możliwa za mniej niż”.
- `tests/sim/condition-tree.test.mjs:327`: case name „Tu leży mniej niż”.
- `tests/view/extraction-pick.test.mjs:58`, `:60`, `tests/view/program-editor.test.mjs:453`: „Tu leży mniej niż”.
- `tests/sim/carried-versions.test.mjs:393`, `tests/sim/carried-decisions.test.mjs:305`: „Mam co najmniej”, which may mean the old stored form on purpose.
- `foundations/decisions.md`: the hits read at 7844, 9192-9196, 9896, 11702 and 11733 stand in *Rejected*, which stays as it is.

„Zapas poniżej” in the tests reads as the new name with its direction and was left.

**Unread material:** `tests/sim/reference-programs.mjs` was read from line 1980 to the end and searched elsewhere; the balance skill lines 700-778; the rest named by the handoff was read.

**Searches not found or unclear:** none.

## Reaches beyond the dispatch

- `balance/cli.mjs`, `balance/engine.mjs` (`buildSkills`, `buildGear`), `src/browser/sim/data/gear.ts`, `scripts/build.mjs`: to build the flags of the commands.
- `foundations/decisions.md:11690-11705`: to see whether the old name at 11702 stands in *Rejected*.

## Choices

- The command list is generated from the data rather than written by hand. Rejected: 59 hand-written commands. Cost if the generator is wrong: a program would play with less of the game's code on both sides alike, which the two examples of the skill argue against but do not rule out for every program.
- Both sides ran at the same time in separate trees. Cost if wrong: none seen; the runs share no file.
