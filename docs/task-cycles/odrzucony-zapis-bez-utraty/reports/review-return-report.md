PASS 22c5089bcf01b4c1d6396802b32c48c319f019a1

# Review of the return step (review-change)

Worktree `the ignored working directory of the main checkout worktrees/odrzucony-zapis-bez-utraty`, branch
`task/odrzucony-zapis-bez-utraty`. Range `c064d74a2c3532ee20b5673bacea69d20d43b9b5..22c5089b`, one
commit `22c5089b` (docs: name in D-213, D-386, D-399, D-204 and D-206 the tests that now hold the
cycle's sentences …). `git rev-parse HEAD` = `22c5089bcf01b4c1d6396802b32c48c319f019a1`, the head given.
`.the-way` at `fad4c659650a3cfa7fe161de0a5dcd2e400fcc6f`, equal to the gitlink.

Changed: `foundations/decisions.md` (the *Verification* of D-213, D-204, D-206, D-386, D-399; one
clause of D-399's *Rationale*; one sentence added to D-206's *Rationale*) and `guidelines/testing.md`
(rule "Trust boundaries", lines 181-183). No product code, no test, no binding sentence changed.

## Findings

### Critical

none

### Important

none

### Minor

none

## Judgments the dispatch asked for

### Row 8 / D-425 — the executor's recommendation to write a standing sentence

Judged: **D-425 stays unchanged; the recommendation is not taken.** Not writing row 8 is no finding.

- The task's own answer under question 5 (`task.md:66`) is conditional and addressed to this cycle:
  "gdy plik zejdzie poniżej 800 linii kodu, cykl zdejmuje wyjątek z D-425; gdy nie zejdzie, wyjątek
  zostaje." *Decisions in play* for D-425 (`task.md:109`) says it outright: "zmiana warunkowa
  (pytanie 5): gdy po punkcie 2 plik ma mniej niż 800 linii kodu, wyjątek dla niego znika z D-425;
  inaczej bez zmiany." The plan's Foundation entries row 11 (`plan.md:28`) reads the same:
  "otherwise no change". Row 8 names question 5 as its *Source*, and its last column ("zostawiłby
  wyjątek dla pliku, który go już nie potrzebuje") is about what this cycle would do. So the
  meaning of row 8 is that this cycle removes the exception if the condition holds. The condition
  does not hold, so there is nothing to write.
- Measured: `src/browser/sim/saved-game.ts` holds 1829 lines in all and about 1434 that are neither
  blank nor comment (a rough count in the shell). That agrees with the ESLint count of 1434 in
  `reports/executor-5-fix3-report.md`, from the orchestrator in `cycle.md:55` and in the return
  report. It is far above 800.
- The sentence the executor proposes ("The exception … stands only while that file holds 800 lines
  of code or more") would change the meaning of D-425 (`foundations/decisions.md:897`: "Two
  exceptions stand whole over a threshold …"). It would turn the exception into one that ends by
  itself, and the task did not carry that as standing text for D-425. By
  `.the-way/task-cycle/skill/foundation_step.md` (WAY-30), a change beyond what the accepted task
  document carries is a question for the human. The writer does not make it on its own.
- No check would enforce that sentence either. The exception is written into the size checks by
  path (`tests/quality/eslint-size-rules.mjs:24` `FILE_EXCEPTION = "src/browser/sim/saved-game.ts"`,
  `tests/quality/test_function_and_file_size.py:103`). The sentence would therefore be a rule that
  no test or review step looks at.
- If D-425 stays as it is, the file keeps its exception. The human's "Not chosen b" already
  weighed that, and the task accepts it for a file of 800 lines or more. It costs nothing today.

### D-206 — the retry rule in *Verification* and *Rationale*, not in a binding sentence

Judged: **acceptable; no finding.**

- In D-206 the binding paragraph uses "the first save after the refusal" to mean the save the
  server accepts. Its first sentence ends "once it accepts the first save after the refusal (D-399);
  where it refuses that save … nothing moves" (`foundations/decisions.md:3961-3965`). Read in that
  paragraph, "The browser marks the first save after every refused load" (`:3966`) covers every
  request up to the one that is stored. The retries, the save after an answer of no session, the
  save after a "too large" refusal and the save before a logout are all such requests. So the
  *Verification* clause `tests:` (`:3989-3992`) names a part of the binding sentence as it stands.
  It is not a wider restatement of it (WAY-263).
- The tests that hold it carry `decision: D-206` lines quoting that sentence:
  `tests/view/game-saver.test.mjs:704,731,754,771,792`, `tests/view/refused-load-mark.test.mjs:187`
  ("the retry after a failed save carries the mark too") and `tests/view/state-store.test.mjs:351`.
  A later author who read "first save" as "first request" and dropped the mark on retries would be
  stopped by these tests. The new *Rationale* sentence says why: "a first request that fails and goes
  again unmarked would replace the refused saved game state with no copy". That fits the template's
  measure (`.the-way/elements/decisions/template.md:223-224`): "An entry stands only where someone
  who does not know the decision would do otherwise and a test that stops them would not tell them
  why."
- No binding sentence was moved into *Verification* or *Rationale*. Plan Choice 2 was never a
  binding sentence. By question 5 of "Where it goes", an entry already answers this choice (D-206),
  and its existing sentence covers it.
- Adding a sentence such as "Every save request carries the mark until one is stored" would make
  the meaning literal. But it needs `decision:` lines in the tests, or a pair of examples, so it
  costs a test edit for no change of meaning. Leaving it out costs nothing.
- Code agrees: `src/browser/view/game-saver.ts:60-63,125,178` sends the mark on every request while
  `marked` holds, and only an answer `saved` clears it.

## Checks of the moved pairs (each part moved into `tests:` held by a test carrying that decision's line)

- D-213: `tests/sim/saved-game-admitted.test.mjs`, tests at lines 146, 160, 207, 241, 269, 284, 310,
  352 and 368. They cover the chest, the backpacks, the ranks, the stick's blows, the Otulina, the
  turns of a fight, the suppressed skill, the backpack's order and the condition numbers. Each test
  carries `decision: D-213 "The load refuses a document only where it is badly formed…`. The
  helper `assertAdmitted` (line 109) asserts deep equality with the document, so "nothing cut down"
  holds. `tests/sim/saved-game-pieces.test.mjs:424,1222` cover the same ground. The pair that stays
  — the agreement of fields of one document and a further refusal gained without a change of D-213
  — is the part no `decision: D-213` line holds. Confirmed.
- D-386: `tests/sim/over-limit.test.mjs:491,499,506,549` (lines 493, 501, 508, 551 carry D-386).
  `tests/sim/saved-game-admitted.test.mjs:188,257`. `tests/sim/team.test.mjs:770` with the case
  "two uses spent above a count of 1 leave none to spend". `tests/view/over-limit-lines.test.mjs:32,
  42, 54, 70, 86, 103, 135`; line 70 is "the uses of the resurrection spent above the data's number
  leave 0 of 3 in the end's cost line". Confirmed.
- D-399: `tests/account-storage.test.mjs:1642` (whatever the versions; a first marked save moves
  nothing), `:1687` (in place of a previous save of a higher version; an unmarked save after it
  moves nothing) and `:1749` (refused as blocked, outdated or conflicting).
  `tests/http.test.mjs:4735` (marked moves; unmarked and `false` move nothing; a stale basis moves
  nothing). Confirmed.
- D-204: `tests/http.test.mjs:4830-4876` rejects the strings "true" and "false", 1, `null`, `{}` and
  `[true]` with 400 `invalid-request`, stores and moves nothing, and accepts the three fields alone.
  `tests/account-api.test.mjs:965-993` checks the keys of each body and
  `afterRefusedLoad === true` in the marked one. The header-only mark of the old violating example
  would fail this test. Confirmed.
- D-206: `tests/view/refused-load-mark.test.mjs:163-240` (each reason; after a conflict; the kept
  state after a 401; none after a load that succeeded) and the game-saver cases above. Confirmed.
  The pair kept for "reading nothing of the game" is held by no `decision: D-206` line. Confirmed.

## Other places the change touches

- D-399 *Rationale* now reads "every saved game state the load refused that the new game replaces".
  That agrees with D-206's qualification and with D-210: a refused newer state is not replaced,
  because the server refuses the save of the new game, which has a lower version. D-399 and D-206
  are entries this cycle changes, so editing their *Rationale* to describe the decision as it now
  stands follows the template (`template.md:246-247`). WAY-420's exclusion applies to the
  *Rationale* of other decisions, not to these.
- `guidelines/testing.md:181-183` now says the same as D-206's binding paragraph.
- I repeated the search for other places that still state the old rules, because the executor's
  search is a claim (`git grep -i -E` outside `.the-way`, by the old wording). Patterns: "only (at|by)
  … save of a higher version", "tylko przy … wyższej wersji", "previous save only", "load refuses …
  chest/capacity/resurrection uses", "lowering the number of uses", "three fields", "trzy pola",
  "version, the basis and the game". Hits: only current text in D-204, D-386 and the invariant
  `previous-save-slot` (`foundations/invariants.md:1380`, which already names the marked save), the
  quotes in tests of D-386's new sentence, and `guidelines/testing.md:234,261`. Line 234 is the
  authorization row of `PUT`, "zapis zastępuje poprzedni", which is still true. Line 261 is the
  browser-failure route, unrelated. No stale place found.

## Trust boundary

The range changes no code, so there is no new input path at the save route, the load or the account
client. I checked the parts that concern crafted input only as the tests named in *Verification*
hold them: values of a mark that is not a boolean, foreign keys, and states above the limits. No
probe was due.

## Declined to judge

- `guidelines/testing.md:234`: in the authorization table, "zapis zastępuje poprzedni" uses
  "poprzedni" in the sense of "the earlier current save", while "poprzedni zapis" is also the term
  for the previous save. The wording is older than this change, the task's *To do* 9 keeps that
  table unchanged (WAY-235), and the return step did not touch it. Outside this range.
- How broad the match of "an untouched condition" by kind and value is (D-376, D-459, M-4 of an
  earlier review). The return report leaves it for the human at the request, and this step
  changed neither entry.

## Checks run

| Command | Exit | What it showed |
|---|---|---|
| `git rev-parse HEAD`; `git -C .the-way rev-parse HEAD`; `git ls-files --stage -- .the-way` | 0 | head `22c5089b…`; the-way pinned and checked out at `fad4c659…` |
| `git diff --word-diff=plain c064d74a..22c5089b`; `git log --oneline c064d74a..22c5089b` | 0 | one commit, two files, as above |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | `0 errors` |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | `0 error, 0 warn, 136 info` |
| Rough line count of `src/browser/sim/saved-game.ts` in PowerShell (non-blank lines that do not start with `//`, `/*` or `*`) | 0 | `raw=1829 approxCode=1434` |
| `git grep` of the `decision:` lines of D-213, D-386, D-399 and D-204 under `tests/`, and of `decision: D-206`, with the titles of the tests at the lines found | 0 | as listed under "Checks of the moved pairs" |
| Read of `tests/http.test.mjs:4830-4876` and `tests/account-api.test.mjs:962-993` | — | as listed above |

Not run: the full gate (`npm test`), held back by the handoff. No focused test was run, because the
range changes no test and no code: the tests that matter stand as the earlier reviews ran them.
No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.the-way/task-cycle/skill/foundation_step.md` (whole), to judge row 8 against "each row …
  whole … one no code makes true included" and against WAY-30.
- `.the-way/elements/decisions/template.md:140-339` ("Binding sentences", "Decision or invariant",
  "Changing a decision", "Verification"), to judge the placement of the D-206 retry rule and the
  `tests:` clauses.
- `plan.md:10-30` (Foundation entries) and `plan.md:590-710` (Slices 17-19, Coverage, Choices), to
  read Choice 2 and row 11.
- `foundations/decisions.md:3948-4017` (D-206 whole at the head) and `:897` (D-425's binding
  sentence).
- `guidelines/testing.md:170-241`, around the changed lines.
- `src/browser/view/game-saver.ts` by search (`afterRefusedLoad`, `marked`, `pending`), to check
  the new *Rationale* sentence against the code.
- `tests/quality/eslint-size-rules.mjs:24` and `tests/quality/test_function_and_file_size.py:103`,
  to see how the D-425 exception is enforced.
- `.runs/task-cycles/odrzucony-zapis-bez-utraty/cycle.md:55`, the orchestrator's measurement of
  Slice 9.

## Working copies

`.runs/review-return/` (inside the worktree) held `rows.txt`, which a shell command made by mistake:
a copy of `guidelines/testing.md` lines 231-241, meant for reading only. I removed the directory and
the file before returning. `Test-Path .runs/review-return` is False, and `git status --short` is
empty.

## Unread material

- `foundations/decisions.md`: read whole only D-206. Read in the passages of the diff: D-213, D-204,
  D-386 and D-399. Read as a binding sentence only: D-425. The other decisions the return report
  lists were not read.
- `plan.md`: read lines 10-30 and 590-710 only.
- `task.md`: read whole.
- `src/browser/sim/saved-game.ts`: not read, only counted.
- The test files: read at the lines named, not whole.

## Searches not found or unclear

- Not found: any place outside the foundation that still states the old move ("only" at a higher
  version or a reset) or a refusal of the load for a number above a limit of the data (the patterns
  are listed above).
- Unclear: the column of row 8 reads as a standing rule ("znika, gdy plik ma mniej niż 800 linii
  kodu"), while its source (question 5) and *Decisions in play* read as an instruction to this
  cycle. I resolved it by the explicit "inaczej bez zmiany" of *Decisions in play*, as given above.
