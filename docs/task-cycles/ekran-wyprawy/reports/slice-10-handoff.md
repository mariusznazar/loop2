# Handoff — executor of Slice 10, task `ekran-wyprawy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; nothing the orchestrator answers is that person's approval. You never ask the human; questions go back to the orchestrator in your answer.

- Worktree (work only here): `the task's worktree`, branch `task/ekran-wyprawy`; the base of your slice is the commit `git rev-parse HEAD` prints when you start (the orchestrator wrote it in the record). `.the-way` is at `389d57f1`.
- You make: a slice. Method: read whole `.the-way/task-cycle/change/SKILL.md` and then `.the-way/task-cycle/change/slice.md` (variant "a slice, or the retry of a slice"); read the other files that method names only when the step that names them comes. You have no skill tool.
- Your slice's section of the plan, the passages of the task its *Read* names, and the foundation entries, are below. You open neither the whole plan nor the whole task. The task binds where your section says less. Guideline files named in *Read* are read whole; code and tests by the ranges named, each file you change whole (a file the plan counts by ranges you read by those ranges and the part you change).
- Report path: `.runs/task-cycles/ekran-wyprawy/reports/slice-10-report.md` (first line is your status). It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); the note on files named `report...` leaves that case open. If the harness refuses the write, return the report whole.
- Your directory for working copies: `.runs/slice-10/`.
- `cycle.md` and other files of the record directory (other agents' handoffs, reports) are not yours to read unless this handoff names them.
- Commits: on the task branch, by path (`git add <paths>`, never `-A`, `.` or `-a`), messages in English in the repository's style (see `git log`), no push. Commit your work; leave a clean tree.
- Do not run the product's full gate (`npm test` with no file, or `python -B .the-way/gate/...`) — it is the orchestrator's or CI's (WAY-160); run the focused checks your slice's *Checks* name, and report each with its command and exit code. The mock-up the plan cites lies outside the repository, read-only, at `the folder of the mock-ups in the author's notes` (`przejscie.html`), its line numbers as the plan gives them.
- Your report holds your own-work check (WAY-164), **Other places that state what changed**, **Unread material**, **Searches not found or unclear**, the commands and exit codes of every check, for each failing test its result on your slice's base, and the working copies line.

## Working copies (word for word)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository.

Remove your copies by full path before returning and say in the report where each stood and that it was removed.

## The walk

This slice alters what a user sees in the running product and its Goal names a walk: run the product as `.the-way/task-cycle/change/walkthrough.md` gives (read that file whole at the walk; read only the sections of `.claude/skills/loop2-play/SKILL.md` you need to run the game on this computer and to operate it in a browser, after you have read the code). The full gate (`npm test` without a file, the whole `npm test`) is held back and is not run by you; the walk is not held back. Where the Playwright MCP is unavailable, use the Playwright CLI as `loop2-play` gives. Screenshots go where `.the-way/task-cycle/change/ui_check.md` says; none stays in `reports/`.

## The foundation entries your slice reads, by identifier with the range as it stands now

- Foundation entries, row 7 = D-320 (written by the foundation step, commit 33778b83)
- D-320: `foundations/decisions.md:13781-13825` as it stands now
- D-349: `foundations/decisions.md:12648-12716` as it stands now
- D-425: `foundations/decisions.md:865-883` as it stands now

(Entries marked "tied" were not edited because the current entry already states the part; read the current one.)

## The passages of the task your *Read* names (copied word for word, each with its file as its address)

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:58-61` (To do, point 7); this slice walks, as `.the-way/task-cycle/change/walkthrough.md` gives, in the game at 1280 × 720 px, the words per action.

7. Plakietka nad głową maga ma obok ikony czynności jej słowa z celem, „Zbierz · patyk”, albo samą czynność, gdy celu nie ma, „Eksploruj”, obie w `text-strong`, a obok nich pasek postępu; przy czekaniu nie ma niczego, w walce ani ikony, ani słów (rzutowana D-320; makieta, linie 72–74 i 199). Ikona w tej plakietce ma już tekst obok, więc rzutowana D-43 nie wymienia jej wśród ikon bez tekstu, a rzutowana D-320 traci relację `narrows D-40`, którą obecna D-320 ma dla ikony bez tekstu obok. Test, który *Verification* rzutowanej D-320 zostawia temu zadaniu („beside it the words of the action and its target (TODO — this test, which the task that rebuilds the screen of a map run writes)”), pisze cykl tego zadania.
   - Słowa w plakietce to nazwa czynności, „ · ” i jej cel małą literą, z tych samych części, z których wiersz reguły składa „Zbierz — Patyk” (`src/browser/view/rule-sentence.ts`, `actionSentence`); trzy czynności, których nazwa w danych już niesie cel — „Idź — ognisko”, „Wytwórz — ognisko” i „Zapal — ognisko” (`src/browser/sim/data/actions.ts`) — stoją swoją nazwą, jak jest.
   - Plakietka ma jeden rozmiar przy obu rozmiarach sceny, na komputerze i na telefonie (D-349: „drawn at a size of their own, independent of the scale of the scene”). Różnica od makiety: makieta rysuje ją na telefonie mniejszą, 10 px (linia 164).
   - Szersza o słowa plakietka stoi cała w kadrze sceny także wtedy, gdy mag stoi przy jej krawędzi: przesuwa się do środka zamiast dać się przyciąć, bo jej słowa mają być przeczytane tam, gdzie gracz patrzy (rzutowana D-320, uzasadnienie: „so that a new player reads what the character does where the player looks”).

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:58-61` To do, point 7

7. Plakietka nad głową maga ma obok ikony czynności jej słowa z celem, „Zbierz · patyk”, albo samą czynność, gdy celu nie ma, „Eksploruj”, obie w `text-strong`, a obok nich pasek postępu; przy czekaniu nie ma niczego, w walce ani ikony, ani słów (rzutowana D-320; makieta, linie 72–74 i 199). Ikona w tej plakietce ma już tekst obok, więc rzutowana D-43 nie wymienia jej wśród ikon bez tekstu, a rzutowana D-320 traci relację `narrows D-40`, którą obecna D-320 ma dla ikony bez tekstu obok. Test, który *Verification* rzutowanej D-320 zostawia temu zadaniu („beside it the words of the action and its target (TODO — this test, which the task that rebuilds the screen of a map run writes)”), pisze cykl tego zadania.
   - Słowa w plakietce to nazwa czynności, „ · ” i jej cel małą literą, z tych samych części, z których wiersz reguły składa „Zbierz — Patyk” (`src/browser/view/rule-sentence.ts`, `actionSentence`); trzy czynności, których nazwa w danych już niesie cel — „Idź — ognisko”, „Wytwórz — ognisko” i „Zapal — ognisko” (`src/browser/sim/data/actions.ts`) — stoją swoją nazwą, jak jest.
   - Plakietka ma jeden rozmiar przy obu rozmiarach sceny, na komputerze i na telefonie (D-349: „drawn at a size of their own, independent of the scale of the scene”). Różnica od makiety: makieta rysuje ją na telefonie mniejszą, 10 px (linia 164).
   - Szersza o słowa plakietka stoi cała w kadrze sceny także wtedy, gdy mag stoi przy jej krawędzi: przesuwa się do środka zamiast dać się przyciąć, bo jej słowa mają być przeczytane tam, gdzie gracz patrzy (rzutowana D-320, uzasadnienie: „so that a new player reads what the character does where the player looks”).


## Your section of the plan (copied word for word)

### Slice 10 — the badge over the mage's head: the words of the action and its place in the frame

- **Goal:** `badgeOf` of `src/browser/view/scene-picture.ts` gives beside the icon the words of the action: its name, „ · ” and its target in small letters, „Zbierz · patyk”, from the parts from which `actionSentence` of `src/browser/view/rule-sentence.ts` composes „Zbierz — Patyk”, the action alone where it has no target, „Eksploruj”, and the three actions whose name in the data carries the target, „Idź — ognisko”, „Wytwórz — ognisko” and „Zapal — ognisko”, by their name as it stands (To do 7; Foundation entries, row 7); `src/browser/view/scene.tsx` draws icon, words and bar side by side, and keeps the badge whole inside the frame of the scene where the mage stands near its edge, moved inward, not cut — in the badge's own component or a hook of its own, not in the function `Scene`, which stands at 185 of the 200 lines of D-425. The test of D-320 that the task leaves to this cycle (the words of the action and its target) stands in the new `tests/view/scene-badge-words.test.mjs`, written first. The look — the words in `text-strong` at their own size, the bar of 6 px — is Slice 20's, which takes over the walk of `.runs/task-cycles/ekran-wyprawy/frozen-task.md:58-61` (To do, point 7); this slice walks, as `.the-way/task-cycle/change/walkthrough.md` gives, in the game at 1280 × 720 px, the words per action.
- **Change:** `src/browser/view/scene-picture.ts` · `src/browser/view/scene.tsx` · `tests/view/scene-badge-words.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md`
  · `src/browser/view/scene-picture.ts:120-135` · `src/browser/view/scene-picture.ts:300-320` · `src/browser/view/scene-picture.ts:395-430` · `src/browser/view/scene-picture.ts:555-580`
  · `src/browser/view/rule-sentence.ts:1-60` · `src/browser/view/rule-sentence.ts:160-190` · `.claude/skills/loop2-scene-art/SKILL.md`
  · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:58-61` To do, point 7 · Foundation entries, row 7 · `foundations/decisions.md:12644-12711` D-349
- **Model:** same — orchestrator raised it from `cheaper` at the plan review: a slice of the look or the behaviour of the screen reads about 120 000 tokens of guidelines and ranges of large stylesheets, and a failed retry would cost more than the class (WAY-229)
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-badge-words.test.mjs` (written first) · `npm test -- tests/view/scene.test.mjs` · `npm test -- tests/view/scene-picture.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `npx eslint src/browser/view/scene-picture.ts src/browser/view/scene.tsx tests/view/scene-badge-words.test.mjs` · `npx prettier --check src/browser/view/scene-picture.ts src/browser/view/scene.tsx tests/view/scene-badge-words.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 9 · Foundation entries, row 7

