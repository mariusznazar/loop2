# Handoff — executor of slice 26

You are the executor of one slice of a planned change. The person who requested this cycle has delegated intermediate choices to the orchestrator; send questions to the orchestrator, never to the human.

- Worktree (work from its root): `the worktree of the task`, branch `task/zapisy-miedzy-wersjami`.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant is "a slice, or the retry of a slice".
- Frozen task: `.runs/task-cycles/zapisy-miedzy-wersjami/task.md` (the passages your slice needs are copied below; you do not open the plan).
- Report path: `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-26-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-26/`
- Commit by path on the branch, messages in English in the manner of `git log`. Do not push.
- Node tests run one run at a time: never start two test commands at once, and run your focused checks only, never the whole gate (`npm test` with no file) and no full `progression` measurement.
- Before you commit, run `npx prettier --check` and `npx eslint` on the files you changed; the whole gate fails on either.
- Trust boundary: yes for the load of a saved game state, the reader and `src/server/**`. No operation that cannot be undone.
- The other files of the record directory are not yours to read.
- Your walk through the change runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.
- Earlier slices changed these files, so the line ranges the copied section gives are stale: `tests/view/previous-save.test.mjs:1080-1270`, `tests/view/previous-save.test.mjs:1300-1400`. Find the passages by their headings and by search.

## Your slice, copied from the plan

### Slice 26 — the page's act of a reset, whole and partial

- **Goal:** The page carries out a reset of any scope. `src/browser/view/page-swap-acts.ts` holds it and the
  steps it will share with the restore of Slice 30, moved out of `page-game-acts.ts`: the present game
  is saved and held still by the game view (Slice 25), and anything but `saved` ends the act with one
  sentence and the game going on. For the whole scope, as `src/browser/sim/reset-scope.ts` (Slice 23)
  tells it, the page then sends `POST /api/saved-game-reset` and builds a new game at revision 0, as
  D-402 did. For a part it builds the game of the scope at the revision of the save, with the mark
  `afterRefusedLoad` waiting, and saves at once, so the server puts the former game in the slot; no
  other request is sent. One sentence above the game says that the former game waits as the previous
  save, and names the program kept from the copy where there is one. „Wyloguj” is not pressable
  meanwhile. After an error nothing handled no game is built. `src/browser/view/previous-save-access.ts`
  answers in one function of the account whether resets and the restore are offered, and `app.ts` gives
  the game the act only where it says so. The control of the screen still asks for the whole until
  Slice 29, so of this the user now sees „Zacznij od zera” saving first: the slice walks that. The
  partial resets are walked in Slice 29, which takes over `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:49-56`. The cases of the reset in
  `tests/view/previous-save.test.mjs` get the save before the request; those of the parts stand in
  `tests/view/page-reset-scope.test.mjs`. The first case: a reset of „Skrzynka” sends two saves, the
  second with the mark, and no reset request. The new test carries `decision:` lines of Foundation
  entries, rows 10, 18, 19 and 29.
- **Change:** `src/browser/view/page-swap-acts.ts` · `src/browser/view/page-game-acts.ts` · `src/browser/view/previous-save-access.ts` · `src/browser/view/app.ts` · `src/browser/view/previous-save-lines.ts` · `tests/view/page-reset-scope.test.mjs` · `tests/view/previous-save.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `tests/view/previous-save.test.mjs:1080-1270` the page and the reset · `tests/view/previous-save.test.mjs:1300-1400` the outcomes held, the failures · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:244-263` 4. How restore and the partial reset reach the server, to standing still · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:280-280` Who may do it · `foundations/decisions.md:4460-4475` D-402 · Foundation entries, rows 10, 12, 17, 18, 19, 29, 36, 39 and 40
- **Model:** same — an act of several requests in which every failure must leave the game and the server as they were
- **Risk:** trust boundary — which account is offered the acts, and the marked save that moves the slot on `src/server/**`
- **Checks:** `npm test -- tests/view/page-reset-scope.test.mjs` · `npm test -- tests/view/previous-save.test.mjs` · `npm test -- tests/view/uncaught-failure.test.mjs` · `npm test -- tests/view/page-session-and-forms.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand · the walk of „Zacznij od zera”
- **Depends on:** Slices 2, 22, 23 and 25 · Foundation entries, rows 10, 12, 17, 18, 19, 29, 36, 39 and 40

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 7 — „Przywróć poprzedni zapis” zamienia obecną grę z poprzednią miejscami, a każdy reset odkłada najpierw obecną grę. — entry: D-544
- Settlements to record, row 8 — „Zacznij od nowa” kasuje wybrany zakres: Postacie, Skrzynka, Mapy, Odkrycia, Programy albo wszystko; „Odkrycia” wymuszają „Postacie”, a okno to pokazuje. — entry: D-402
- Settlements to record, row 9 — Przenoszenie działa dla każdego gracza, a „Zacznij od nowa” i przywracanie dla kont z uprawnieniem. — entry: D-400

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 10 — D-204 — the saves that carry `afterRefusedLoad` — D-204
- Foundation entries, row 12 — D-207 — the save at once after a carrying, a restore and a partial reset; no moment of saving while the game stands still — D-207
- Foundation entries, row 17 — D-399 — the wider meaning of the mark at the move of the slot — D-399
- Foundation entries, row 18 — D-400 — the privilege covers the restore and „Zacznij od nowa”; one place decides on each side — D-400
- Foundation entries, row 19 — D-402 — „Zacznij od nowa” with its scope, the save before every reset, the marked save of a partial one — D-402
- Foundation entries, row 29 — „Przywróć poprzedni zapis” swaps the present game and the previous save, and every reset first puts the present game away; D-401 withdrawn — entry: D-544
- Foundation entries, row 36 — previous-save-slot — the marked save named by its wider meaning, the moves the same three; check: `tests/account-storage.test.mjs`, `tests/http.test.mjs`, `tests/transport.test.mjs`
- Foundation entries, row 39 — previous save — the replacement by a restore and a partial reset
- Foundation entries, row 40 — previous-save privilege — restoring and starting anew

## Current ranges of the foundation entries

These hold where they differ from the ranges in the copied section. Read each whole.

- `foundations/decisions.md:4413-4435` D-402
- `foundations/decisions.md:3920-3961` D-204
- `foundations/decisions.md:4053-4138` D-207
- `foundations/decisions.md:4377-4393` D-399
- `foundations/decisions.md:4394-4412` D-400
- `foundations/decisions.md:4436-4454` D-544
- `foundations/invariants.md:1377-1386` previous-save-slot
- `foundations/glossary.md:274-279` previous save
- `foundations/glossary.md:280-285` previous-save privilege

## Passages the slice's Read names

### From `spec.md`, lines 244-263

### 4. How restore and the partial reset reach the server

**Chosen: both are an ordinary save with the mark `afterRefusedLoad`; „Wszystko” keeps the route `POST /api/saved-game-reset`.** The server gets no new route and does nothing new.

What the mark says becomes wider: "this save replaces the stored game by another game, so keep the stored one". Its name in the body stays, since an open older tab sends it.

**The steps**, the same for each, after the confirmation:

1. The control is disabled and the game takes no command. The saver sends the present game and waits for the answer, as before a logout, a request already on its way first. From the moment that last request is sent the game *stands still* (below). Anything but `saved` ends here: nothing changed, the game goes on, one sentence says so, and a conflict, an outdated page or an ended session goes its usual way (D-209, D-210, D-211).
2. The next game is made:
   - *Partial reset:* the reset by scope, on the state just saved.
   - *„Wszystko”:* `POST /api/saved-game-reset`, then a new game at revision 0, as D-402 does today.
   - *Restore:* `GET /api/previous-saved-game`, then the opening of a save. No previous save, a failed fetch, or a document of a version older than 24, above the current one or not readable: nothing changes and one sentence says which; for the version, that this version of the game cannot read it.
3. Partial reset and restore: the page builds the game on the revision step 1 answered, with the mark waiting, and saves at once. The server moves the stored game to the previous save and writes the new one in one transaction.

**Standing still.** From the last request of step 1 until the act ends, the clock makes no reading, the store takes no result, and the saver sends nothing: no moment of saving, no 30-second check, no save on hiding the page, no retry. So the state held is the state saved, and the revision of step 1 is the one step 3 needs; no save of the old game can make a false conflict. On a success the old game leaves the page with its clock and saver. On any failure they start again, and the first reading passes the time that went by, as after a slow reading today. „Wyloguj” is not pressable meanwhile, as in D-402. The wait is bounded by the time limit of the account client's requests. An error that no code handled during it is D-323's: the page then builds no game.

**When the code fails on a restore.** If the reader or the strict load throws on the previous save, the present game stays on the screen and goes on, nothing is sent, one sentence says that the previous save could not be loaded, and the page writes the console line of a load failure, as for any load. The opening of a save therefore gives its caller the error as an outcome; it does not take the game off the page itself. The load at the start keeps today's sentence and screen.

Why this is a swap: step 1 makes the stored game the present one, so step 3 puts exactly it in the slot. The slot changes only in a transaction that also changes the current save, so a change made by another device between the fetch and step 3 makes step 3 a conflict and nothing is lost. If the page closes before step 3 is answered, the server still holds both games as they were. If step 3 fails, the saver retries with the mark, as after a refused load, and the player sees the sentence of D-208.

### From `spec.md`, lines 280-280

**Who may do it.** In the browser one function of the account answers whether resets and the restore are offered, and both controls ask it. On the server one function answers it from the account's flag, asked by the route of the previous save and by the reset inside its transaction. The business event `saved-game-reset` covers the whole reset alone. A partial reset and a restore write none, as a save after a refused load writes none: the server sees only a marked save and cannot tell them apart, and a further value in the body would be the browser's word, not a fact the server knows. The list in `guidelines/coding.md`, *Logging scope*, says so after the change. Opening them to everyone is then one line on each side. A partial reset cannot be refused by the server, since any account may send a marked save of its own game and the server does not judge games (D-07); it touches only that account's own two saves, as today.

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
