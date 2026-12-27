# Report — the return step, task nieobecnosc-razem

**Status:** `done`

**Commits:** 456a258d and 996b4899, from 2ce4316c. One file, `foundations/decisions.md`: 8 lines added and 43 removed, then 1 and 1. No code, test or binding sentence changed.

## What the step compared and corrected

| Compared with the code | Result |
|---|---|
| D-240, D-242, D-246, D-247, D-190, `catch-up-state` (written by the change) | Agree |
| D-239, D-206, `catch-up-minutes`, `catch-up-death-moment`, `minute-span-split`, `loop-practice-payment`, `trip-transfer`, `instrument-game-agreement` (named by the task) | Still true. D-206: the saved shape and its version are untouched |
| D-212 (the manual map run waits paused) | Agrees, also with the corrected `catch-up-state` |
| Glossary `catch-up`; the part `simulation` of the part map | Agree; no file, dependency or trust boundary changed |
| D-140, D-239, D-241, D-386 | **Corrected**, below |

**The correction.** The decisions' template removes the clause `tests:` once a change alters what a test holding a sentence of the decision checks. My first report left these clauses, and that was wrong for four decisions:

- D-140, D-239 and D-241: their tests compare the open game with the catch-up through `assertRelation`, which now compares the events too.
- D-386: the test of the last use now loads back another state.

I set each clause against the tests that carry a line `decision:` of that decision. *Verification* now reads:

- D-239: `none`; every part has a test.
- D-241: its invariant alone; every part has a test.
- D-386: its invariants and the unchecked part it already named, with its pair unchanged.
- D-140: its invariant and the unchecked part it already named, with its pair unchanged. One part is new there: a slowing taking the fifth and the further odd turns. The old clause itself named only the first and the third of four, so no check was lost.

These four take no mark: only the clause and the naming of unchecked parts changed, no meaning. D-189, D-207 and D-248 keep their clauses, since in their tests only a line of another decision changed.

## Settlements and choices

| What | Where it went |
|---|---|
| Row 1, the limit of 5 s | a sentence of D-247 |
| Row 2, one shared computation | a sentence of D-242 |
| Projected D-240 and `catch-up-state`, the part true without the camp | those entries |
| Choice: each map run goes at once to its end and the ends are taken in order | no entry: it is how the code meets D-240 and D-242. It stays a row of the questions table, and the comment of `passTogether` says which later rule would break it |

No environment fact is due: the change rests on no source outside the product. No glossary entry is due: the change brings no new word into the foundation.

## Marks for the request

These replace the marks of `author-report.md`; the meanings in both languages stand there, and that of `catch-up-state` in `fix-report.md`.

| Entry | Mark | Why |
|---|---|---|
| D-240 | `projected` | the part the code makes true |
| `catch-up-state` | `the cycle's` | the projected sentence plus the condition "with no manual map run going on", which the definition does not hold |
| D-242 | `row 2` | |
| D-247 | `row 1` | |
| D-246, D-190 | `the cycle's` | a clause of the *Rationale* corrected as the task asks; no row and no projected entry carries them, and no rule changed |

**For the project's definition:** the project's definition still projects `catch-up-state` without the condition. Tasks 3 and 11 of the plan take the sentence from there, so the condition is to be added there, or they bring the error back. The file is not in the repository and I did not change it.

## Parts and their checks:

| Part | Held by |
|---|---|
| D-240, all characters together, minute by minute, in the order of the list | `catch-up-state`; `tests/sim/catch-up.test.mjs`: "characters that meet at the chest and at the resurrection…", "with room in the chest for one…" |
| D-240, takes place when the player returns | `tests/view/page-saved-game.test.mjs`: "a loaded game catches its earning loop up once…" |
| D-240, what each character finds in the chest | `tests/sim/catch-up.test.mjs`: "in the catch-up a character takes from the chest what another brought…", "with room in the chest for one…" |
| D-240, two deaths for the last use, by time and then by the list | `tests/sim/catch-up.test.mjs`: "with one use left for two deaths…" |
| D-242, one shared computation | unchecked, named in *Verification* |
| D-247, the 5 s | unchecked, named in *Verification* |
| D-247, work that does not fit returns with a question | unchecked, named in *Verification* by this step |
| `catch-up-state`, whole | its five citing tests in `catch-up`, `gear-transfer` and `weapon-wear-runs` |

## Checks

| Command | Exit |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py`: 0 errors | 0 |
| `python -B .the-way/instruction-files/check_instructions.py`: 0 error, 0 warn | 0 |

Not run: any test of the code, since neither code nor tests changed after the last passing run; the full `npm test` (CI's).

**Other places that state what changed:** searched "earlier on the list", "lock-step", "in turn to the end" and `passTogether` over `src`, `tests`, `guidelines`, `.claude`, `balance` and the other foundation files, beside the searches of the two earlier reports. Nothing states the old order. Left as *Rationale*: D-54 ("go through the characters one by one, such as adding up the time away") and D-56 ("when time away is computed character by character"). `author-report.md` gives the first of them to D-55, which is wrong; the reviewer's M2 has it right.

**Reaches beyond the dispatch:** the section "Verification" of `.the-way/elements/decisions/template.md`; D-140, D-239, D-241 and D-386 up to their *Rationale*, and the tests behind the doubtful parts of their clauses.

**Working copies:** scripts in `.runs/author/`, removed.

**Unread material:** `none`

**Searches not found or unclear:** `none`

**Problems as observed:** `none`
