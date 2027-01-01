# Handoff — agent of the plan's Foundation entries

The person who requested this cycle delegated intermediate choices to the orchestrator.
- Your worktree: .runs/foundation (branch task/porzadek-po-pierwszej-podrozy--foundation, base 62b15e56e). Work from its root; edit nothing outside it but your report.
- Method: .the-way/task-cycle/change/SKILL.md (read it whole). Your stage: the plan's *Foundation entries* (no row of the variants table). Also read whole .the-way/task-cycle/skill/foundation_step.md and, for each entry, the element skill it names.
- Your report: .runs/task-cycles/porzadek-po-pierwszej-podrozy/reports/foundation-report.md — write it even if your tool warns about report files: it is the input of the cycle's scripts.
- Your directory for working copies: .runs/foundation/ (inside your worktree).
- Do not read cycle.md or other files of the record directory except those named here.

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

## Rules of this machine and of the human (they bind)
- Before any test or build, at least 5 GB of memory is free. Tests run in 2 processes (`--test-concurrency=2`). Wait for a result with a loop or a background notification, never a fixed sleep.
- `tests/quality`, `npm ci` and any larger batch of tests run always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- Never run the whole of tests/sim or tests/view, nor all tests, nor the gate; run only the test files your section names (GitHub runs the rest).
- Break code on purpose only together with the test that should catch it.
- A browser: one at a time, only with at least 6 GB free, headless.
- The repository is public: no path of a private note and no absolute path in any committed file or commit message.
- Commit on your branch, by path; do not push. The saved-game version stays 52. New decisions, if one were needed, are numbered D-1610 to D-1619.
- Dependencies: node_modules resolve from the parent directory of your worktree; do not install.
- Ask nothing of the human; send a question back to the orchestrator in your report.

## Foundation entries of the plan

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 1. D-310, one more sentence: in a journey an action or a condition that needs a resource reads „nie ma go w odkrytym świecie” where the player knows one and none lies on a revealed tile; who knows none reads „nie znasz jeszcze celu” | decision, changed | Settlements to record, row 1 | Slice 3 |
| 2. D-21: the relation „derives from D-130” goes; in *Rejected* the sentence on the time of a journey gives way to the ways of To do 7, fourth bullet | decision, changed | task, To do 7, third and fourth bullets | none |
| 3. D-164: in *Rejected* the sentence on a change of the program during a journey gives way to the way of To do 7, fourth bullet | decision, changed | task, To do 7, fourth bullet | none |

Note of the planner, to weigh as you write: D-289 says „with no target to point at, „nie znasz jeszcze celu”” without naming the map, and row 1 gives a journey another reason; the sentence of D-310 should say it holds in a journey in place of that reason, so that the two do not contradict. D-289 itself stays. D-21 cites „(D-130)” in its text; see what the foundation check says once the relation goes. Change no file but the foundation.

Check: `python -B .the-way/elements/common/foundation_check.py`.

## Passages of the task (.runs/task-cycles/porzadek-po-pierwszej-podrozy/task.md)

Lines 42-46:

7. **Sześć drobnych uwag po PR 335.**
   - W `tests/view/journey-body.test.mjs` komentarz „Catches a row of those fed that reads the data of a map a journey does not have.” wraca nad test „a journey has no row of those fed”.
   - Linia komentarza w `src/browser/view/scene-view.tsx` („journey is that of the land of the character's tile…”) i w `src/browser/styles.css` („map run or a journey, whose picture is 336 px wide…”) jest złamana jak sąsiednie.
   - Z D-21 znika powiązanie „derives from D-130”; D-130 dalej wynika z D-21.
   - W *Rejected* D-21 i D-164 zdania o tym, że nie wiadomo, co rozważano przy czasie podróży i przy zmianie jej programu, ustępują drogom odrzuconym w definicji projektu. Dla D-21: „the paces of a game map up to 16× — a journey would be skipped in place of watched; one pace with no doubling — each journey shows the same calm start in full”. Dla D-164: „no change during a journey — the player watches a known mistake for minutes and cannot use a discovery at once”.

Lines 136-151:

## Decisions in play

- D-289: „„Idź”, „Zbierz”, „Obchód”, „Tu leży” and „Zapas” with no target to point at, „nie znasz jeszcze celu”; a discovered target absent from the map of the map run, „nie ma go na tej mapie””. Na mapie bez zmiany; w podróży działa „To do” 6.
- D-310: „In a journey a text of the game that says „na tej mapie”, „wyprawa” or „przejście” on a map says „w tej krainie”, „w odkrytym świecie” or „podróż” in their place”. Dochodzi zdanie z wiersza 1 w „Settlements to record”.
- D-118: „The action „Idź — obóz” enters it too by the completion of „Las — głębiej”, which opens the journeys (D-1471), and whoever has that map solved holds the action after the load of an older saved game state and keeps it through a reset of „Odkrycia” alone.” Bez zmiany.
- D-1471: „A character can go on a journey once the map „Las — głębiej” is solved”. Bez zmiany.
- D-1040: „No files of loop2's simulation, the files of game data among them, depend on each other in a circle.” Bez zmiany.
- D-21, D-130, D-164: uwagi 3 i 4 z PR 335 zmieniają w nich powiązanie i zdania o odrzuconych drogach, a nie to, co obowiązuje.

## Settlements to record

Candidates: 1 shown, 1 accepted — 2027-01-01

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | W podróży czynność albo warunek, które potrzebują zasobu, mówią „nie ma go w odkrytym świecie”, gdy gracz zna choć jedną taką rzecz, a żadna nie leży na odkrytych kafelkach; kto nie zna żadnej, czyta „nie znasz jeszcze celu”. | sentence of D-310 | pytanie 9 | powód tylko przy „Zbierz” albo także wtedy, gdy gracz nie zna żadnej rzeczy |
