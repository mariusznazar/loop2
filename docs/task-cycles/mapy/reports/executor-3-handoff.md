# Handoff — slice 3 (executor, `make-change`), task `mapy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; any answer the orchestrator gives is the orchestrator's, never the human's approval.

## Where and how

- Worktree: `the worktree of the task`, branch `task/mapy`. Work from its root. The slice's base is `715f2b97`; no other agent writes in this worktree while you work.
- Method, read whole: `.the-way/task-cycle/change/SKILL.md`; your variant is „a slice, or the retry of a slice”; then `.the-way/task-cycle/change/slice.md` and the files the method names when the step that names them comes (`ui_check.md`, `walkthrough.md` where your slice changes what a user sees).
- Frozen task: `.runs/task-cycles/mapy/task.md`; the plan: `.runs/task-cycles/mapy/plan.md` (your slice, copied below, and the passages its *Read* names; the rest of the plan and of the task you read only where the slice names it). `cycle.md` and the other files of `.runs/task-cycles/mapy/` — handoffs, reports, findings — are not yours to read.
- Answers of step 4 of the cycle: trust boundary: **yes** (the part map names `assets/sprites/**`, `assets/icons/**`, `src/browser/view/screen-address.ts` and `src/browser/view/judging-cache.ts`); this slice's *Risk*: none; irreversible operation: no.
- Your directory for working copies: `.runs/executor-3/`. Report path: `.runs/task-cycles/mapy/reports/executor-3-report.md` (the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; name it exactly so). A red run you keep goes beside it as `reports/executor-3-red-run.txt`.
- Commits: your commits go to the branch `task/mapy` after `715f2b97`; `git add <path> …` by path, never `-A`, `.` or `commit -a`; messages in English in the style of the log (`git log --oneline -8`); tests first in their own commit where the method asks; commit before you return (a dirty tree returns to you).
- Tests that fail on the base and that no *Goal* names are not yours; you measure each failing test on the slice's base as `slice.md` gives; the handoff lists none.
- The outside sources: mockup M is `the file mapy.html in the author's private notes`, the notes of the agreed look `ustalenia_makiet_interfejsu_loop2.md` beside it, the sample pictures `a folder of the author's private notes`. Where your *Read* gives a range of mockup M, read exactly that range; where your slice changes a look, measure the game against the mockup's values and say what you measured.

## Limits on running checks

The product's full gate (`npm test` with no file argument, the CI run, `task-cycle/gate_times.py`) is held back until the day advisor's start signal; no agent of this cycle runs it, and your *Checks* name none. Focused checks, the invariant tests your *Checks* name and the walk through the running game are not held back.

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

## The foundation as it stands now (after the foundation step; ranges in the worktree at `715f2b97`)

Agents A–D wrote the entries of the plan's *Foundation entries* before slice 1. Note what differs from the plan's words: D-329's card held in the window is **D-504** and its dimmed tile and the words of its line are **D-505** (D-329 keeps rows 4, 5 and 18); D-40's binding sentences are unchanged (D-40 stood at its 600 words), so the colours of the padlock are quoted from D-149, and the frame and the dot of the picked tile from D-329 and D-499; where your *Goal* says a sentence of D-329 about the card held in the window, the dimmed tile or its words, quote D-504 or D-505 in a `decision:` line. Open whole each entry your slice changes or quotes:

- D-133: `foundations/decisions.md:6103-6142`
- D-330: `foundations/decisions.md:11603-11621`
- D-280: `foundations/decisions.md:4527-4624`
- D-217: `foundations/decisions.md:6793-6823`
- D-287: `foundations/decisions.md:11937-12018`
- D-244: `foundations/decisions.md:10146-10167`
- D-504: `foundations/decisions.md:11805-11819`
- D-505: `foundations/decisions.md:11820-11834`

## The lines the foundation check lists in your files (made by the orchestrator at head `715f2b97`)

```
tests/sim/data.test.mjs:57: the quotation stands in no binding sentence of `D-133`
tests/sim/data.test.mjs:85: the quotation stands in no binding sentence of `D-133`
tests/sim/data.test.mjs:557: the quotation stands in no binding sentence of `D-133`
tests/view/headquarters-screen.test.mjs:1585: the quotation stands in no binding sentence of `D-244`
tests/view/headquarters-screen.test.mjs:2704: the quotation stands in no binding sentence of `D-330`
tests/view/headquarters-screen.test.mjs:2705: the quotation stands in no binding sentence of `D-53`
tests/view/knowledge-facts.test.mjs:103: the quotation stands in no binding sentence of `D-487`
```

These are the quotations that no longer find a sentence. Where a file of your *Change* has no line here, the check reports nothing in it and you leave it unchanged. A line may name D-504 or D-505 only if you re-point to them.

## The slice, word for word (`.runs/task-cycles/mapy/plan.md`)

### Slice 3 — the quotations in the tests of Siedziba, of the parts of a character and of the data

- **Goal:** Every line `decision:` of `tests/view/headquarters-screen.test.mjs`,
  `tests/view/character-parts.test.mjs`, `tests/sim/data.test.mjs` and
  `tests/view/knowledge-facts.test.mjs` that the foundation check reports quotes the wording the
  foundation step wrote (Foundation entries, rows 6, 14-16, 19, 21 and 28): each quotation it reports
  is replaced by the passage of the written entry that holds the same requirement the case checks,
  and nothing else of these files changes — no assertion, no case (testing guidelines, „Changing an
  existing test”). Where no passage of the written entry holds what a case checks, the executor
  reports it and changes nothing there. A file in which the foundation check reports nothing stays
  as it is, and where none of the four holds one the orchestrator drops the slice. No walk: nothing a
  user sees changes.
- **Change:** `tests/view/headquarters-screen.test.mjs` · `tests/view/character-parts.test.mjs` ·
  `tests/sim/data.test.mjs` · `tests/view/knowledge-facts.test.mjs`
- **Read:** `.runs/task-cycles/mapy/task.md:82-84` To do ·
  Foundation entries, rows 6, 14-16, 19, 21 and 28 · `guidelines/coding.md` · `guidelines/testing.md` ·
  `tests/view/headquarters-screen.test.mjs:236-252` · `tests/view/headquarters-screen.test.mjs:721-737` ·
  `tests/view/headquarters-screen.test.mjs:832-848` · `tests/view/headquarters-screen.test.mjs:1464-1480` ·
  `tests/view/headquarters-screen.test.mjs:1545-1597` · `tests/view/headquarters-screen.test.mjs:1667-1684` ·
  `tests/view/headquarters-screen.test.mjs:1828-1844` · `tests/view/headquarters-screen.test.mjs:2148-2164` ·
  `tests/view/headquarters-screen.test.mjs:2700-2717` the cases that quote the changed entries
- **Model:** cheaper
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` (no report about these four
  files) · `npm test -- tests/view/headquarters-screen.test.mjs` · `npm test -- tests/view/character-parts.test.mjs` ·
  `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/view/knowledge-facts.test.mjs` ·
  `node node_modules/prettier/bin/prettier.cjs --check` on the four files
- **Depends on:** Foundation entries, rows 6, 14-16, 19, 21 and 28

Rows of the task's *Settlements to record* that the section above names:
- row 6 — „{imię}” w „Wejdź jako {imię} →” to imię postaci wybranej w karcie; gdy w karcie nie ma wybranej postaci, a ręczne przejście czeka albo się skończyło, zdanie „Przejście na mapie {mapa} jest niezakończone. Wróć do niego i je zakończ, żeby wysłać postać.” stoi pod nieaktywnym „Wejdź →” karty. [entry: D-287]
- row 15 — Na kafelku postaci w karcie „Wyślij na wyprawę”, którego nie da się wybrać (D-329), cała linia, gdzie postać jest, także „wskrzeszenia {u} z {c}”, stoi w `text-disabled`, jak każdy napis tego kafelka, także przy zerze użyć; `text-secondary` i `danger` tej decyzji mówią o kafelku, który da się wybrać, i tak samo test jej *Verification* „„wskrzeszenia {u} z {c}” after the state of each character in the card „Wyślij na wyprawę”, in `danger` at zero uses alone” sprawdza kafelek, który da się wybrać, a kafelek, którego nie da się wybrać, ma test linii w `text-disabled`, także przy zerze użyć. [entry: D-217]
