# Handoff — executor of slice 24

You are the executor of one slice of a planned change. The person who requested this cycle has delegated intermediate choices to the orchestrator; send questions to the orchestrator, never to the human.

- Worktree (work from its root): `the worktree of the task`, branch `task/zapisy-miedzy-wersjami`.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant is "a slice, or the retry of a slice".
- Frozen task: `.runs/task-cycles/zapisy-miedzy-wersjami/task.md` (the passages your slice needs are copied below; you do not open the plan).
- Report path: `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-24-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-24/`
- Commit by path on the branch, messages in English in the manner of `git log`. Do not push.
- Node tests run one run at a time: never start two test commands at once, and run your focused checks only, never the whole gate (`npm test` with no file) and no full `progression` measurement.
- Before you commit, run `npx prettier --check` and `npx eslint` on the files you changed; the whole gate fails on either.
- Trust boundary: yes for the load of a saved game state, the reader and `src/server/**`. No operation that cannot be undone.
- The other files of the record directory are not yours to read.

## Your slice, copied from the plan

### Slice 24 — one place on the server that says who may restore and start anew

- **Goal:** On the server one function, in the new `src/server/previous-save-access.ts`, answers from the
  account's flag whether it may take the previous save back and start the game anew. The route
  `GET /api/previous-saved-game` and the reset inside its transaction ask it, and nothing else on the
  server reads the flag for that purpose, so opening both to everyone is later one line. Answers,
  codes and transactions do not change. The comment at the mark `afterRefusedLoad` says its wider
  meaning, a save that replaces the stored game by another game, so that the stored one is kept: the
  first save after a refused load, a carrying, a rescue, a restore or a partial reset. The two
  sentences the operator's command prints say that the account can restore its previous save and start
  the game anew. `src/server/database.ts` stands at 799 counted lines of 800, so the slice may add no
  more than the one line of an import to it. The existing tests of the 403 and of the reset stay as
  they are and pass; the test of the operator's command gets the new sentence first and fails. Slice 1 took the pull off the screen Programy, so the comment in `database.ts` that names the pull and the operator message of `account-previous-save.ts`, which says the account can pull the programs of its previous save and start from zero, are rewritten to say restore and start anew. src/server/database.ts stands close to its size limit (tests/quality): if this slice grows it beyond the limit, split the file first.
- **Change:** `src/server/previous-save-access.ts` · `src/server/account-routes.ts` · `src/server/database.ts` · `src/server/account-previous-save.ts` · `tests/account-owner.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-http-application.md` · `guidelines/coding-database-access.md` · `guidelines/testing.md` · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:248-248` What the mark says · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:280-280` Who may do it · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:58-58` To do, item 11 · `foundations/decisions.md:4407-4422` D-399 · `foundations/decisions.md:4424-4439` D-400 · `foundations/decisions.md:3102-3123` D-435 · `foundations/invariants.md:1377-1385` previous-save-slot · `foundations/invariants.md:1007-1015` player-save-isolation · Foundation entries, rows 17, 18, 21, 36 and 40
- **Model:** cheaper
- **Risk:** trust boundary — `src/server/**`, who may read the previous save and reset
- **Checks:** `npm run typecheck` · `npm test -- tests/account-owner.test.mjs` · `npm test -- tests/account-storage.test.mjs` · `npm test -- tests/http.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Foundation entries, rows 17, 18, 21, 36 and 40

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 9 — Przenoszenie działa dla każdego gracza, a „Zacznij od nowa” i przywracanie dla kont z uprawnieniem. — entry: D-400

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 17 — D-399 — the wider meaning of the mark at the move of the slot — D-399
- Foundation entries, row 18 — D-400 — the privilege covers the restore and „Zacznij od nowa”; one place decides on each side — D-400
- Foundation entries, row 21 — D-435 — the wider meaning of the mark — D-435
- Foundation entries, row 36 — previous-save-slot — the marked save named by its wider meaning, the moves the same three; check: `tests/account-storage.test.mjs`, `tests/http.test.mjs`, `tests/transport.test.mjs`
- Foundation entries, row 40 — previous-save privilege — restoring and starting anew

## Current ranges of the foundation entries

These hold where they differ from the ranges in the copied section. Read each whole.

- `foundations/decisions.md:4377-4393` D-399
- `foundations/decisions.md:4394-4412` D-400
- `foundations/decisions.md:3094-3116` D-435
- `foundations/invariants.md:1377-1386` previous-save-slot
- `foundations/invariants.md:1007-1016` player-save-isolation
- `foundations/glossary.md:280-285` previous-save privilege

## Passages the slice's Read names

### From `spec.md`, lines 248-248

What the mark says becomes wider: "this save replaces the stored game by another game, so keep the stored one". Its name in the body stays, since an open older tab sends it.

### From `spec.md`, lines 280-280

**Who may do it.** In the browser one function of the account answers whether resets and the restore are offered, and both controls ask it. On the server one function answers it from the account's flag, asked by the route of the previous save and by the reset inside its transaction. The business event `saved-game-reset` covers the whole reset alone. A partial reset and a restore write none, as a save after a refused load writes none: the server sees only a marked save and cannot tell them apart, and a further value in the body would be the browser's word, not a fact the server knows. The list in `guidelines/coding.md`, *Logging scope*, says so after the change. Opening them to everyone is then one line on each side. A partial reset cannot be refused by the server, since any account may send a marked save of its own game and the server does not judge games (D-07); it touches only that account's own two saves, as today.

### From `task.md`, lines 58-58

11. Przenoszenie działa dla każdego gracza. Resety i przywracanie widzi konto z uprawnieniem do poprzedniego zapisu, jak dziś. O tym, komu są dostępne, decyduje w kodzie przeglądarki jedno miejsce i w kodzie serwera jedno miejsce, tak żeby otwarcie ich dla wszystkich było później jedną zmianą (Q9).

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
