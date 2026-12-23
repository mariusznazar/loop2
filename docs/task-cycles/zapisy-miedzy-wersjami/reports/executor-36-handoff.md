# Handoff — executor of slice 36

You are the executor of one slice of a planned change. The person who requested this cycle has delegated intermediate choices to the orchestrator; send questions to the orchestrator, never to the human.

- Worktree (work from its root): `the worktree of the task`, branch `task/zapisy-miedzy-wersjami`.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant is "a slice, or the retry of a slice".
- Frozen task: `.runs/task-cycles/zapisy-miedzy-wersjami/task.md` (the passages your slice needs are copied below; you do not open the plan).
- Report path: `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-36-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-36/`
- Commit by path on the branch, messages in English in the manner of `git log`. Do not push.
- Node tests run one run at a time: never start two test commands at once, and run your focused checks only, never the whole gate (`npm test` with no file) and no full `progression` measurement.
- Before you commit, run `npx prettier --check` and `npx eslint` on the files you changed; the whole gate fails on either.
- Trust boundary: yes for the load of a saved game state, the reader and `src/server/**`. No operation that cannot be undone.
- The other files of the record directory are not yours to read.

## Your slice, copied from the plan

### Slice 36 — the deploy skill, and the last checks of the repository

- **Goal:** The deploy skill, `SKILL.md` in `.claude` and in `.agents` alike (about lines 380-400, 571-640 and 690-705), describes the previous-save privilege as restoring the previous save and starting the game anew, and no longer says „pull the programs” or „start the game from zero” as the old controls did. Then nothing the repository keeps for its readers speaks of the pull or of „Zacznij od zera”, and the foundation check reports nothing at all: a report that remains is corrected here, in whatever file it names.
- **Change:** `.claude/skills/loop2-deploy/SKILL.md` · `.agents/skills/loop2-deploy/SKILL.md`
- **Read:** `guidelines/coding.md` · `.claude/skills/loop2-deploy/SKILL.md:380-400` · `.claude/skills/loop2-deploy/SKILL.md:560-710` · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:344-345` · Foundation entries, rows 2, 18, 19, 26, 27, 29 and 32
- **Model:** cheaper
- **Risk:** none
- **Checks:** `git ls-files -z -- ':!.the-way' ':!foundations' | xargs -0 rg -U 'Wciągnij\s+programy|Zacznij\s+od\s+zera|pull\s+the\s+programs|previous-programs'` prints nothing · `npm test -- tests/agent_workflow/test_loop2_deploy_skill.py` · `python -B .the-way/elements/common/foundation_check.py` with no report · `python -B .the-way/instruction-files/check_instructions.py`
- **Depends on:** Slices 27, 31, 32, 33, 34 and 35 · Foundation entries, rows 2, 18, 19, 26, 27, 29 and 32

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 5 — Element programu, którego gra już nie ma, zostaje na swoim miejscu ze starą nazwą i powodem „nie działa w tej wersji: {nazwa}”, a jego reguła jest pomijana. — entry: D-547
- Settlements to record, row 7 — „Przywróć poprzedni zapis” zamienia obecną grę z poprzednią miejscami, a każdy reset odkłada najpierw obecną grę. — entry: D-544
- Settlements to record, row 8 — „Zacznij od nowa” kasuje wybrany zakres: Postacie, Skrzynka, Mapy, Odkrycia, Programy albo wszystko; „Odkrycia” wymuszają „Postacie”, a okno to pokazuje. — entry: D-402
- Settlements to record, row 9 — Przenoszenie działa dla każdego gracza, a „Zacznij od nowa” i przywracanie dla kont z uprawnieniem. — entry: D-400

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — D-44 — the names of the two controls and their waiting, and a shared checkbox in its list of the shared controls, for the fields of the window „Zacznij od nowa” — D-44
- Foundation entries, row 18 — D-400 — the privilege covers the restore and „Zacznij od nowa”; one place decides on each side — D-400
- Foundation entries, row 19 — D-402 — „Zacznij od nowa” with its scope, the save before every reset, the marked save of a partial one — D-402
- Foundation entries, row 26 — D-507 — the names of the destructive buttons — D-507
- Foundation entries, row 27 — D-514 — the waiting of the two controls — D-514
- Foundation entries, row 29 — „Przywróć poprzedni zapis” swaps the present game and the previous save, and every reset first puts the present game away; D-401 withdrawn — entry: D-544
- Foundation entries, row 32 — Gone elements — an element the game lacks stays in its place under its old name, is passed over, cannot be added, is not revived — entry: D-547

## Current ranges of the foundation entries

These hold where they differ from the ranges in the copied section. Read each whole.

- `foundations/decisions.md:5366-5386` D-44
- `foundations/decisions.md:4394-4412` D-400
- `foundations/decisions.md:4413-4435` D-402
- `foundations/decisions.md:5920-5936` D-507
- `foundations/decisions.md:5952-5966` D-514
- `foundations/decisions.md:4436-4454` D-544
- `foundations/decisions.md:9632-9650` D-547

## Passages the slice's Read names

### From `spec.md`, lines 344-345

- `styleguide-browser-view.md` — the two-button sentences and the window with fields.
- `.claude/skills/loop2-deploy/SKILL.md` — the description of the privilege.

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

## From the orchestrator

The foundation check now reports these. Correct each quotation in the test comment so it quotes a sentence of the decision as it stands, from its beginning (`foundations/decisions.md`); if the case no longer holds any sentence of that decision, remove the `decision:` line. Do not change `foundations/`. The two `listed:` lines about invariants are for the request and stay.

```
tests/sim/carried-trees.test.mjs:69: the quotation does not begin a sentence of `D-545`
tests/view/gone-part-editing.test.mjs:115: the quotation does not begin a sentence of `D-547`
tests/view/gone-part-trip.test.mjs:68: the quotation does not begin a sentence of `D-547`
tests/view/gone-part-trip.test.mjs:97: the quotation does not begin a sentence of `D-181`
tests/view/gone-part-trip.test.mjs:98: the quotation does not begin a sentence of `D-547`
tests/view/gone-part-trip.test.mjs:132: the quotation does not begin a sentence of `D-181`
tests/view/gone-part-trip.test.mjs:154: the quotation does not begin a sentence of `D-547`
tests/view/gone-part-trip.test.mjs:198: the quotation stands in no binding sentence of `D-181`
tests/view/restore-control.test.mjs:102: the quotation does not begin a sentence of `D-544`
tests/view/restore-control.test.mjs:174: the quotation does not begin a sentence of `D-544`
tests/view/restore-control.test.mjs:194: the quotation does not begin a sentence of `D-514`
tests/view/restore-control.test.mjs:231: the quotation does not begin a sentence of `D-544`
```
