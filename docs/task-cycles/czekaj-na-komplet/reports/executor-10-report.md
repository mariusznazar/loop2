# Report: executor of slice 10

**Status:** done

## Files and commit

Commit `afdfc7abe` — `feat(simulation): :sparkles: judge a waiting program with the whole set`

| File | Added | Removed |
| --- | --- | --- |
| `src/browser/sim/judging.ts` | 51 | 7 |
| `src/browser/sim/judging-record.ts` | 12 | 6 |
| `src/browser/sim/types.ts` | 3 | 1 |
| `tests/sim/judging-whole-take.test.mjs` (new) | 133 | 0 |

`tests/sim/judging.test.mjs` stands in the slice's *Change* and is unchanged: no case of it needed an edit.

## Checks

- Test first: `node --test --test-concurrency=2 tests/sim/judging-whole-take.test.mjs` before the code — all 4 cases failed on assertions (`wholeTake` undefined, the equipment cut by the chest). The command was piped into `grep`, so its exit code was not observed. An earlier run of the file failed for a fault of the test itself (the map `forestDeep` was not open in its state); the test's state was corrected before the failing run above.
- `npm run build` (through the queue) — no error.
- `node --test --test-concurrency=2 tests/sim/judging-whole-take.test.mjs tests/sim/judging.test.mjs tests/sim/judging-record.test.mjs tests/view/judging-cache.test.mjs tests/view/judging-lines.test.mjs` — 173 tests, 173 pass, 0 fail (piped into `grep`, the counts read from the output).
- `npx eslint` on the four files — exit 0; `npx prettier --check` on them — pass.
- `python -B .the-way/elements/common/foundation_check.py`, after `git add` — exit 0, 0 errors.
- `sweep` comparison, base `b36ae9aa2` against the change, seeds 1-500, through the queue, about one minute for both sides — exit 0. `forestDeepBest` on `forestDeep` (`--chest stick=8,berry=7`) and `ravineClub` on `forestRavine` (`--chest club=2,berry=5`): `cmp` exit 0 for both. The script is `reports/executor-10-sweep.sh`. No `--ranks` and no `--gear`: neither program needs a branch or gear.
- Not run: `npm test`, the full gate (not this stage's), StrykerJS (the reviewer's).

## Own-work check

- Requirement most likely missed: "Przy „Wchodź z tym, co jest” ... ocena ... daje z tego samego ziarna ten sam wynik co przed zmianą". `sweep` plays no judging, so it does not show this.
- Check: `reports/executor-10-probe.mjs` runs `judgeOnSeeds` without the switch on the base build and on the change — 4 reference programs, 3 chests each, pieces of unequal wear among them; `wholeTake` removed before comparing.
- Result: `judgings 12, distinct 10, differing 0`, exit 0. Command: `node executor-10-probe.mjs <file URL of a built base checkout> <file URL of the built change>`.

## Walk

The change alters what a user sees only for a program with „Czekaj na komplet”: its judging and its mark. Point 12 of the task is left to Slice 14, as the slice's *Goal* says; the switch has no screen control before Slice 12. The rest, the unchanged judging and map runs without the switch, has no screen to walk that differs: it was read from the `sweep` command and the built simulation.

| Case | By what | Verdict |
| --- | --- | --- |
| Without the switch a map run gives the same result from the same seed | `npm run balance -- sweep`, base against change | passed |
| Without the switch a judging gives the same output | the built simulation of both sides, by the probe | passed |
| Side observation | — | nothing noticed |

Not checked: the screen in a browser (no browser was opened).

## Choices

- The entry of the twelve runs is one private function, `judgingEntry`, in `judging.ts`. Rejected: the branch written inline in `judgeOnSeeds`, which would mix the two ways of entering into a long function. Cost if wrong: small.
- `judgingEntry` takes the chest's pieces entry by entry and hands the rest on, so a thing standing in two positions of a list takes each piece once, as `tripMissing` counts it.
- The mark reads the switch from the program on the list, not from the record: the record stands only while that program's content fingerprint matches, so it is the judged trip plan, and neither the record nor the cache changes shape.
- `wholeTake` is true for a plan with the switch also where the chest holds the whole set.

## Reach beyond the dispatch

- `.the-way/task-cycle/change/walkthrough.md`: the method asks for it where a slice leaves a walk to a later one.
- D-425 in `foundations/decisions.md`: the thresholds of size, before adding to `judging.ts`; both stand far under.
- `tests/sim/pieces-transfer.test.mjs` (the judging case with two clubs) and `tests/sim/judging.test.mjs` in parts: how a judging with pieces is set up.
- `tests/sim/reference-programs.mjs`, searched: the programs with a list „Zabierz” and their needs.

## Working copies

- `.runs/executor-10/` in the task's worktree: a worktree of `b36ae9aa2` at `.runs/executor-10/base` (with `.the-way` and `npm ci`), the sweep outputs, the script and the probe. The worktree was removed with `git worktree remove --force` and pruned, the directory removed. The script and the probe are kept beside this report.
- One edit script in the session's scratch directory, `a file outside the repository`, outside the rule's place; it is left there.

## Other places that state what changed

Searched, outside `foundations/` and `tests/`, for: short stock, badge goes out, `z zapasem`, cut by (what lies in) the chest, judging takes/took/enters, remembered judging.

- Changed: the comments of `judgeOnSeeds`, `Judging`, `JudgingMark` and `markOfRecord`.
- Still true, unchanged: `src/browser/view/judging-lines.ts:39` and `:118`, `src/browser/maps-screen.css:763`, `guidelines/styleguide-browser-view.md:1212` (all speak of a short stock, which now never arises with the switch), `src/browser/sim/judging-record.ts` comments on the equipment the judging took.
- Foundation: D-439, D-440 and D-243 already state the new rule.
- Repeats: none added.

**Unread material:** `tests/sim/judging-record.test.mjs` read in lines 1-120 only, as the handoff's "head and first tests"; `.claude/skills/loop2-balance/SKILL.md` and `foundations/part_map.md` in the named ranges; `task.md` in the named lines.

**Searches not found or unclear:** none.

## Problems observed

- For Slice 14: `sameLines` in `src/browser/view/judging-lines.ts` compares results only, so it does not read `wholeTake`; whether the sentence under the result needs more than the standing judging is that slice's to see.
