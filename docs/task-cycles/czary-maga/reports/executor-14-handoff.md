# Handoff — the executor of slice 14 of the task `czary-maga`

## The delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator. Answers the orchestrator gives are never the human's approval. Ask the human nothing; questions go to the orchestrator in your report (`questions`, `blocked`, `returned`).

## What you make and where
- You make **slice 14** of the plan, a slice of a planned change: variant of `make-change` "a slice, or the retry of a slice". Method: `.the-way/task-cycle/change/SKILL.md` (read it whole) and, for a slice, `.the-way/task-cycle/change/slice.md` (whole). Read `.the-way/task-cycle/change/ui_check.md` before you finish a change that alters what a screen shows, and `.the-way/task-cycle/change/walkthrough.md` before you finish a change that alters behaviour a user sees in the running product (SKILL.md section 3 says when).
- The worktree: `the task's worktree` (branch `task/czary-maga`); work from its root. **The base of this slice: `0c302d73d012c861640306c1b5dfb096043efb7a`** (the head of the branch now; your commits stand on it). Pinned the-way: the worktree's `.the-way` (`45802dc2`).
- Commit by path (`git add <path> ...`, never `git add -A`, `.` or `commit -a`), English messages in the form of the repository's own (`feat: :sparkles: ...`, `test: :white_check_mark: ...`, `docs: :memo: ...`). Commit before you return; return no uncommitted work. Do the work yourself; dispatch no subagent.
- Your report: `.runs/task-cycles/czary-maga/reports/executor-14-report.md` (its name begins with the role so that the harness does not refuse the write; the file is the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; if the harness refuses all the same, return the report whole as your answer). Return to the orchestrator the status, the commits, a one-line check result naming what failed or did not run, and the report's path.
- Your directory for working copies: `.runs/executor-14/` of the worktree.
- `cycle.md` and the other files of the record directory (other agents' handoffs, reports, findings) are not yours to read unless this handoff names them.
- **Never run the product's full gate**: not `npm test`, not `npm test -- ...` on many files, not `python -B scripts/test.py` with no file. Your checks are the focused ones of your slice's *Checks* (they run one test file: `npm run build`, then `node scripts/test-node-file.mjs <file>`, or `python -B scripts/test.py <file>`). The worktree has no `node_modules` of its own: link or install as the product's rules give (`AGENTS.md`, `guidelines/coding.md`), in your own directory or in the worktree where a check needs it and git ignores it.
- A command that may run longer than four minutes runs in the background; one not ended 30 minutes after it started is stopped and reported as unfinished.

## The answers of step 4 of the cycle
- Trust boundary: **yes** (`src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`, `assets/icons/**`). Slices that touch those files are reviewed by an agent of their own; check crafted input at the boundary where your slice touches it.
- Irreversible operation: no.
- A reviewed spec exists: `.runs/task-cycles/czary-maga/spec.md`; the foundation entries of the plan are written (commits `58718f34`, `50511556`, `b00bdf42`, before slice 1); the decisions you read are the ones now in the log.
- The tests of earlier slices the plan says it leaves failing stand in the *Goal* of the slice that makes them pass; you decide by a measure on your slice's base (`slice.md`) whether a failing test is your slice's fault.

## Working copies (word for word from the process)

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

## Your section of the plan (word for word from `.runs/task-cycles/czary-maga/plan.md`)

### Slice 14 — the body row under Otulina

- **Goal:** `src/browser/view/body-row.ts` says Otulina as spec D1 and D4 give and the changed D-337: `temperatureNoteText` writes the note of Otulina, „otulina {n} min” or with „Druga skóra” „otulina, {n} ciosów”, in `text-secondary`, from the note `needNotes` gives since slice 8; the frame of the temperature cell stands in warming while Otulina lasts — by the query of Otulina — as while something burns on the character's tile, also at 37,0 °C, also while chilled and on a map that does not cool the body, changing only when Otulina starts and ends or breaks; the explanation of the cell (`bodyExplanation`) stays as it is (spec, non-goals). A new test `tests/view/body-row-otulina.test.mjs` holds those states. The role `warming-frame` keeps its meaning and its value; no token changes. Whether the row holds at 360 px is slice 23's check; this slice checks the states in code and its report says that the screenshot is slice 23's.
- **Change:** `src/browser/view/body-row.ts` · `tests/view/body-row-otulina.test.mjs`
- **Read:** `.runs/task-cycles/czary-maga/spec.md:96-136` D1 · `.runs/task-cycles/czary-maga/spec.md:183-203` D4 · `foundations/decisions.md:11372-11491` D-337 · the plan's Foundation entries D-337 and D-39 · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build`, then `node scripts/test-node-file.mjs tests/view/body-row-otulina.test.mjs` written first and failing (under Otulina of 60 minutes, away from fire on a map of 7 °C: the note „otulina 60 min” and the frame warming; at 37,0 °C the frame still warming; chilled: „marznie” first and the frame warming; with a campfire „przy ogniu” first; with „Druga skóra” and 3 blows left „otulina, 3 ciosów”; Otulina ended: „bez ognia {n} min” and the frame cooling) · `node scripts/test-node-file.mjs tests/view/body-row.test.mjs` · `node scripts/test-node-file.mjs tests/view/body-row-cells.test.mjs` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 13

Rows of the task's *Settlements to record* that the section above names:


## The passages of the task, the spec and the plan your *Read* names (word for word; the file and its lines are the address)

### `.runs/task-cycles/czary-maga/spec.md:96-136` D1

```text
### D1. The frame under Otulina: amber, as at a fire

While Otulina lasts, the frame of the temperature cell stands in `warming-frame`, as it does while
something burns on the character's tile: also once the temperature stands at 37,0 °C, also while the
character is chilled, also on a map that does not cool the body, and with „Druga skóra” as long as
Otulina has blows left. The bluish frame stands while nothing burns on the tile, no Otulina lasts and
the map is colder than the body; the plain frame where none of the two warms and the map does not
cool. The frame changes when Otulina starts and when it ends or breaks, and at no other moment of
Otulina.

Why: the frame says what acts on the character, and under Otulina warmth acts on it, whatever the
net way of the number — exactly as at a campfire, whose warmth D-337 also shows in amber whether or
not it outweighs the map's cold. Loop, from which the amber is taken, shows its warm bar under the
wrap as at a fire. The meaning of `warming-frame` — something warms the character — does not change;
only the list of when it stands grows, so no new role, token or contrast pair enters.

Ways rejected:

- Bluish, as the code gives now, with D-337 reworded to „while nothing burns on the character's
  tile” — the least code, but the frame says „cools” while the temperature rises, the misreading the
  frame exists to prevent; and D-39's `chill-zone` clause and its Roles row („dopóki nic postaci nie
  grzeje”) would change to a meaning that is false under Otulina.
- Plain — says that nothing acts on the character while Otulina does; D-337 and the `chill-zone` row
  change all the same.
- A colour or role of its own for Otulina — a new role in D-39 or D-40, a token with its source, a
  contrast pair in D-42 and in the invariant `design-token-contrast` with its test, a sample on the
  kitchen-sink page: the most entries, for a distinction the note under the temperature already
  makes („otulina {n} min” against „przy ogniu”), and loop has no such colour.
- Amber under Otulina only below 37,0 °C — a second rule unlike the fire's, which keeps amber at
  37,0 °C because loop keeps its warm bar there; loop keeps it under the wrap too.
- A frame by the net way of the temperature — rejected by D-337 already.

Cost if wrong: one condition of `temperatureFrame` and its test, a sentence each of D-337 and D-39,
the Roles row of `warming-frame` and a paragraph of the styleguide's body-row rule; nothing saved,
cheap to reverse.

Entries this decision writes: D-337 (third paragraph and *Verification*), D-39 (the sentence of the
frame, its *Verification* and a line of its rationale), the styleguide's Roles row `warming-frame` and
its rule „The body row of a map run”, paragraph „Ramka komórki temperatury”. It leaves unchanged: the
Roles row `chill-zone` and D-39's `chill-zone` clause, whose words „while nothing warms the character”
already exclude Otulina; D-40; D-42; the token file.
```

### `.runs/task-cycles/czary-maga/spec.md:183-203` D4

```text
### D4. Three readings of the body row under Otulina (each picked, each written down)

- **The note's order.** Row 6 puts „otulina {n} min” and „otulina, {n} ciosów” in place of „bez ognia
  {n} min”, so the note reads the first that holds of: „marznie” below 35 °C, „przy ogniu” while
  something burns on the character's tile, „nie stygnie” on a map that does not cool the body, the
  note of Otulina while Otulina lasts, and „bez ognia {n} min”. Rejected: loop's order, with the
  wrap's note before „przy ogniu” — row 6's words, which Mariusz accepted, say „zamiast „bez ognia {n}
  min””; the cost if wrong is the place of one case in `needNotes` and a sentence of D-337.
- **The {n}.** In „otulina {n} min”, {n} is the whole game minutes of Otulina left after the game
  minute just ended, as D5 counts them, so the note reads „otulina 60 min” right after „Otul” lands
  and Otulina ends, and its note with it, once {n} would reach 0; in „otulina, {n} ciosów”, the blows
  Otulina with „Druga skóra” bears before it breaks; the words stand as row 6 gives
  them, with „ciosów” at every {n} (the task accepts the same lack of declension at „4 ciosów”).
  Rejected: {n} as the minutes left until the body is chilled, as for „bez ognia {n} min” — under
  Otulina the body does not cool towards chill, and loop counts the wrap's own minutes.
- **The screen after the end of a map run.** The notes and the frame show the state of the stopped
  game minute (D-337), so an Otulina that lasted at that minute stands there in the note and in the
  frame. „Otulina ginie z końcem przejścia” (row 5) means that no map run starts with an Otulina,
  not that the stopped minute's state loses it. Rejected: clearing Otulina at a death or a completion
  — the end screen would show a state other than the stopped minute's, unlike a campfire still
  burning there.
```

## The foundation entries your *Read* names — each whole, from its heading to the next heading, at the ranges as they stand now

Decisions (`foundations/decisions.md`):

- D-337 — `foundations/decisions.md:11478-11602`
- D-39 — `foundations/decisions.md:5050-5078`

Also named by your *Read* (entries the foundation step wrote, or notes):

- the plan's Foundation entries D-337 and D-39

## The guideline files — each whole

- `guidelines/coding.md`
- `guidelines/coding-browser-module.md`
- `guidelines/testing.md`
- `guidelines/styleguide-browser-view.md`
- `src/browser/AGENTS.md`

## Files and ranges of code or tests your *Read* names

- `src/browser/AGENTS.md`

## Every file you change — read it whole before you change it

- `src/browser/view/body-row.ts`
- `tests/view/body-row-otulina.test.mjs`

## From the orchestrator

- The worktree's root holds `node_modules`, a directory junction to the main checkout's `node_modules` (git ignores it); never remove it recursively (`rmdir node_modules` removes the junction alone).
- Slices 1 and 2 are made (data of the six spells, icons and credits); read the current files, not the plan's older picture of them. Where your slice's section names something an earlier slice already made, adapt to the code and report it in one line (`slice.md`).
- Slice 1 (commits `ca409430`..`32ea4a97`) put the bases of the spells in the data (D-18): fields `spell` on the actions of `src/browser/sim/data/actions.ts` and `lastingWrap.blows` on a branch effect in `src/browser/sim/data/skills.ts` — read them there, never write the number again in code. It also added the six kinds to the union `Action` in `types.ts` and one case of `worldRefusal` in `program.ts` (a reach the build forced; slice 7 adds what remains). Read these files as they stand.
- Slice 8 already added the two note texts to `src/browser/view/body-row.ts` („otulina {n} min” and „otulina, {n} ciosów”), because the build needed them, and its walk found that the frame of the temperature cell is bluish while Otulina lasts (D-337 as changed wants amber): the frame is your slice's work (`temperatureFrame`, spec D1; also at 37,0 °C, chilled, on a map that does not cool the body, and with „Druga skóra” while blows are left). Read `body-row.ts` as it stands, and the query of Otulina in `src/browser/sim/spells.ts` and the note in `needNotes` of `src/browser/sim/body.ts` (slice 8).
- The order of the notes under the temperature is the spec's D4 (the Otulina note replaces only „bez ognia {n} min”; „marznie”, „przy ogniu”, „nie stygnie” still come before it): do not move it.
- Your slice changes what a screen shows: read `.the-way/task-cycle/change/ui_check.md` and `walkthrough.md` before you finish, and check the screen in the running game (the walk's cases); a screenshot that is shown to the human goes where `ui_check.md` says.


## What you return

The report as `.the-way/task-cycle/change/SKILL.md` section 6 gives: status, files changed with line counts, each check as its command and exit code (the failing run of each test written first included, and for each test that fails the result on the slice's base), the own-work check (the requirement of your slice you judge weakest read against the passages above, the check you made, what it showed), the walk of `walkthrough.md` or the sentence that your slice alters no behaviour a user sees, each reach beyond this handoff, each working copy and its removal, **Unread material:** (each file, entry or passage this handoff names that you did not read whole or read in part, with what you read, or `none`), **Searches not found or unclear:** (each, or `none`), every choice with the way rejected and its cost if wrong, problems as observed.
