# Handoff — executor of slice 1, task mapy-maga

## Delegation

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send questions to the orchestrator in your report; never ask the human, never label anything as the human's approval.

## Worktree, method and boundary

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-maga`; the base of your slice: `888be596422cdd5c4f8a3b979eaca73e3a4c178d`.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), your variant: "a slice, or the retry of a slice". Read it whole; read a file it names only when the step or variant that names it comes.
- Your stage: make slice 1 of the plan and nothing of any other slice; commit your work by path on the task branch; return before review.
- The frozen task: `.runs/task-cycles/mapy-maga/task.md`; the reviewed spec: `.runs/task-cycles/mapy-maga/spec.md`; the plan: `.runs/task-cycles/mapy-maga/plan.md`. Read of them the passages copied below.

## Answers of the two questions at start

- Trust boundary: yes — `src/browser/sim/saved-game.ts` (slice 9).
- Irreversible operation: no.

## Your slice, word for word from the plan

### Slice 1 — Overlays: one made-up map in place of Pustkowie and Martwa strefa

- **Goal:** `balance/overlays/wasteland.json` and `balance/overlays/dead-zone.json` are removed, and a new overlay `balance/overlays/example.json` adds one made-up map whose identifier and name stand nowhere in the game's data and are neither `wasteland` nor `deadZone`, as change 351845ad moved the example and the tests to Pustkowie when the wolf pack entered the data. The tests of the instrument that used the two overlays (`tests/balance/check-map.test.mjs`, `tests/balance/cli.test.mjs`, `tests/balance/overlay.test.mjs`, `tests/balance/gear.test.mjs`) use the new overlay, and their preconditions that `MAPS.wasteland` is `undefined` move to the new map, so that they pass on the base data and stay passing once Slice 2 adds `wasteland` and `deadZone` to the game's data. The help of the flag `--maps` in `balance/cli.mjs` names the new overlay's map, and in both copies of the skill of the instrument the paragraph that begins with „`balance/overlays/wasteland.json` is an example” names the new overlay and its map; the list of the game's maps at the flag `--map` stays as it is (Slice 13 changes it). The made-up path `balance/overlays/wasteland.json` in the control case of `tests/invariants/test_balance_instrument_file_writes.py` stays: it names no file that has to exist.
- **Change:** `balance/overlays/wasteland.json` · `balance/overlays/dead-zone.json` · `balance/overlays/example.json` · `balance/cli.mjs` · `tests/balance/check-map.test.mjs` · `tests/balance/cli.test.mjs` · `tests/balance/overlay.test.mjs` · `tests/balance/gear.test.mjs` · `.claude/skills/loop2-balance/SKILL.md` · `.agents/skills/loop2-balance/SKILL.md`
- **Read:** `.runs/task-cycles/mapy-maga/task.md:45-45` To do, item 7 · `guidelines/coding.md` · `guidelines/coding-balance-instrument.md` · `guidelines/testing.md` · `balance/overlay.mjs` · `foundations/decisions.md:12929-12945` D-428 · `foundations/decisions.md:12946-12960` D-429 · `foundations/invariants.md:1448-1457` balance-instrument-file-writes
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/balance/overlay.test.mjs` · `npm test -- tests/balance/check-map.test.mjs` · `npm test -- tests/balance/cli.test.mjs` · `npm test -- tests/balance/gear.test.mjs` · `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` · `npm test -- tests/invariants/test_balance_instrument_file_writes.py` · `python -B .the-way/elements/common/foundation_check.py` · `git ls-files balance/overlays` lists `balance/overlays/example.json` alone
- **Depends on:** none

## Passages your *Read* names, word for word


`.runs/task-cycles/mapy-maga/task.md:45-45` To do, item 7:

7. Nakładki `balance/overlays/wasteland.json` i `balance/overlays/dead-zone.json` cykl usuwa: nakładka scala się z mapą danych o tym samym identyfikatorze (`balance/overlay.mjs`, funkcja `mergeInto`), więc nadpisywałaby mapy, które już stoją w danych gry. Testy przyrządu balansu, które z nich korzystają (`tests/balance/check-map.test.mjs`, `cli.test.mjs`, `overlay.test.mjs`, `gear.test.mjs`), zostają i dostają nową nakładkę w `balance/overlays/`, która dodaje wymyśloną mapę spoza danych gry — tak, jak zmiana 351845ad przeniosła przykład i testy na Pustkowie, gdy wataha weszła do danych; warunki wstępne tych testów (`MAPS.wasteland` równe `undefined`) przechodzą na tę mapę. Przykład nakładki w skillu przyrządu balansu (`.claude/skills/loop2-balance/SKILL.md` i kopia w `.agents/skills/loop2-balance/SKILL.md`, akapit, który zaczyna się od „`balance/overlays/wasteland.json` is an example”) i pomoc flagi `--maps` w `balance/cli.mjs` wskazują nową nakładkę, a lista map gry przy fladze `--map` w obu kopiach skilla dostaje Pustkowie i Martwą strefę.

## Foundation entries to read, each whole, with their current ranges

- D-428: `foundations/decisions.md:12980-12996`
- D-429: `foundations/decisions.md:12997-13011`
- balance-instrument-file-writes: `foundations/invariants.md:1448-1457`

## Guidelines, code and tests to read

- `guidelines/coding.md`
- `guidelines/coding-balance-instrument.md`
- `guidelines/testing.md`
- `balance/overlay.mjs`

## Your files

- Do not read `.runs/task-cycles/mapy-maga/cycle.md` or other files of the record directory, other than those this handoff names.
- Your directory for working copies: `.runs/executor-1/`.
- Report: `.runs/task-cycles/mapy-maga/reports/executor-1-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as your method gives it, with each check's command and exit code, your own-work check, the sections **Unread material** and **Searches not found or unclear** (`none` where nothing) and your line on working copies. Return your status, your commits, a one-line check result and the report's path.

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.

## A rule of this session

Never run `npm test` without a file, or any other full run of the product's test gate: the human asked that the full gate wait for a signal of the day's advisor, which only the orchestrator handles. A focused test runs with `npm test -- <one file>`, as your slice's *Checks* give.
