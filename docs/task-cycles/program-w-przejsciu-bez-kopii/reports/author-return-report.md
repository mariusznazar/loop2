# Author report — the return step

**Status:** done

## Files and commits

No file changed and no commit made: the comparison found nothing that no longer matches. The branch
`task/program-w-przejsciu-bez-kopii` stands at `b20bcb65` (base `f50dd9e3`), the working tree clean. Not pushed, no request.

## Return step

What the step compared, with the code of head `b20bcb65`:

- **The entries the change wrote** (D-166, D-174, D-171, D-168, D-172, D-342, D-384, and the quotations in *Rejected* of D-96,
  D-173, D-212), each read whole in `foundations/decisions.md`, against `program-panel.tsx`
  (`programListOptions`, `asPlayed`, `nextShown`, `canSwitchTo`, `showProgram`, `RunHead`),
  `chronicle-entries.ts` (`actEntries`, `copyProgramName`), `end-question.tsx` (`copyLacksSentence`) and `hints.ts`
  (`copyChange`). Every sentence and every *Verification* holds. In particular, with the fix of `b20bcb65`:
  - D-166 says the program the copy belongs to stands once and is shown "as the copy alone, never as the saved
    program"; `showProgram` now goes through `asPlayed` in mode `run`, as `nextShown` does.
  - D-174 says the button stands "while the panel shows a saved program other than the program the copy belongs to"
    and is gone "beside the program the copy belongs to"; `canSwitchTo` no longer tests the program, since the panel
    never shows that program as a saved one. Both sentences are true as written, and the sentence of D-174's
    *Rationale* about a save as a new program (the button stands beside the program the copy was taken from) still holds.
  - D-384 ("the panel shows the copy, as D-166 gives") matches `nextShown` and the focus of „Usuń”.
- **The entries the task names** (*Decisions in play*: D-166, D-174, D-171, D-168, D-172, D-342, D-173, D-212, D-96,
  and D-482, D-164 unchanged): the last two are true as they stand — the hint of the first change now reads the
  new sentence, and a change made during a map run still goes into the copy.
- **Rows of *Settlements to record*:** row 1 is in the sentences of D-166 and D-174 (the program played once, at the
  top, marked while unsaved, no saved version of it on that list); row 2 is in the sentence of D-171 ("No text of the
  game calls the program a character plays in a map run „kopia”…", with the limit that „Kopiuj” on Programy stays).
  Neither is left unwritten.
- **The pair of examples of D-171** (the cycle's): its *Verification* holds by tests the heading, the line, the buttons
  and the panel's wording; the pair keeps only what no test holds — the role `warning` of the line, a new entry of
  the chronicle or sentence of a hint. Nothing in it is held by a test that cites D-171, so nothing is removed from it.
- **Search by the names and words the code adds** (`UNSAVED_MARK`, `asPlayed`, `copyProgramName`, `niezapisane zmiany`,
  `Zapisany program`, `w tym przejściu`, `COPY_TEXT`, `Kopia w przejściu`, `Kopia:`, `w kopii`, `w tej kopii`,
  `Zapisano kopię`, `Porzucono zmiany`, `Zmieniasz kopię`, `top position`), over the tracked files outside `.the-way`,
  across line breaks, and the glossary entry `copy`, the part map, `guidelines/`, `src/browser/AGENTS.md` and the skills of
  the repository. Found no place that states the old text as what holds today. What remains with the word
  „kopia” and is left by the task's *Context*: the Polish text of `guidelines/styleguide-browser-view.md` (it names the
  mechanism for agents, lines 1445, 1559, 1563, 1631–1639, 2298, 2334); the English „copy” of decisions, code and
  tests; the string „Wpisane w kopii” that `tests/view/program-panel.test.mjs:1354` types into a field (typed input, no
  text of the game); the backup of the database in `deploy/`, `tests/deploy/`, the skills of deploy; „Kopie” of
  „Kopnij” in `actions.ts`.
- **Quotations and neighbours that name the changed screen:** D-336 ("a saved program the panel shows in place of the
  copy… picked on its list or made with „Nowy program”"), D-93 (counts beside the copy and the copy's program) and
  D-165/D-167/D-169/D-170 state nothing that the change altered. D-167's „Zmień nazwę” and „Usuń” speak of the list
  of programs, which Programy holds; the consequence that the screen of a map run no longer reaches them for the
  program played stands in D-166's *Rationale* ("renames or deletes that program there alone").
- **The part map:** the touched files already stand in the part `browser-view` (and `simulation` for `hints.ts`);
  no file was added or moved.
- **Environment facts, glossary, invariants:** none to write. The change rests on no source outside the product; the
  words it adds ("program the character plays", „niezapisane zmiany”) are plain words, not terms WAY-95 gives an entry;
  the word „copy” keeps the meaning of its entry. No rule of the task, a decision or the human asks for an invariant.
- **Choices that bind after the merge:** the ones the first author named are all in entries — the played program on
  one position and shown as the copy alone (D-166), the panel after „Usuń” where the first program is the played one
  (D-384), and what the screen of a map run no longer reaches (D-166's *Rationale*). The choices that stay in the
  code — the export of `copyProgramName`, `canSwitchTo` without the program test, internal names `COPY_VALUE`,
  `copyLacksSentence`, `copy-*` — bind no later change and are no entry.

**Settlements, where each went:**

| Settlement | Place |
|---|---|
| Row 1 — the program played stands once, at the top, marked while unsaved; no saved version of it on that list | sentence of D-166 and sentence of D-174 (written by the first author, checked here against the code) |
| Row 2 — no text of the game calls the program played „kopia”; „Kopiuj” untouched | sentence of D-171 (written by the first author, checked here) |
| Choice: after „Usuń” where the first program is the one played, the panel shows the top position | D-384 (the cycle's, written by the first author) |
| No other settlement | none written at this step; none deferred |

## Checks

| Command | Exit |
|---|---|
| `git -C .the-way rev-parse HEAD` and `git ls-files --stage -- .the-way` | both `1c4e3df4f2b9d2e30ab8a93d5345ad27b0ef5178` |
| `python -B .the-way/elements/common/foundation_check.py` | 0 — 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 — 0 error, 0 warn, 122 info |
| `node --test tests/view/program-panel.test.mjs tests/view/end-question.test.mjs tests/view/chronicle.test.mjs tests/view/run-screen.test.mjs` | 0 — 140 of 140 |

Not run: the full `npm test` (handoff: it starts only on the signal of the human's advisor; the final gate is the CI
run on the request); ESLint and Prettier, since no file changed in this step. No command ran longer than 15 minutes.

## Findings that stay for the request

Not foundation entries, carried as the handoff gives: M3 (a program a player names „X — niezapisane zmiany” can read
like the mark of the played program „X” with unsaved changes; told apart by place only) and N1 (a test builds its
second program by hand where `copyProgram` exists).

## Reaches beyond the handoff

None beyond the entries and files named above: I read D-93 (the range of its counts), D-336 and the glossary entry `copy`
by search of the log for the words the code adds, to see whether they state what changed.

## Working copies

None made.

## Other places that state what changed

Searched as the return step gives (see *Return step*): none found that states the old behaviour as what holds today; nothing
changed.

## Unread material

none

## Searches not found or unclear

none
