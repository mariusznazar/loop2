FAIL a95bc638f16dd86d495ff79ff196192235b38200

# Review of the whole change — wprawa-za-mape-dla-postaci

Range `432adf8d..a95bc638f16dd86d495ff79ff196192235b38200` (10 commits, 65 files), one author with no
plan, spec or slices. `git rev-parse HEAD` in the reviewed worktree is the head given. The pinned
`.the-way` stands at `c81d2fa3`, the commit the gitlink records.

## Findings

### Critical

none

### Important

**I-1. No test tells the practice line of a run of a map another character completed from the line of a
run of a map its own character completed.**
Place: `src/browser/view/world-area.tsx:90` and `:116` (the reads of `run.characterSolvedMapRun` that
choose between „Wprawa w tym przejściu: …” in `text` and „Wprawa zebrana w tym przejściu, która nie
wejdzie do umiejętności: …” in `text-secondary`); tests `tests/view/world-area.test.mjs` (its
`solvedSent` gives every character the map, so `solvedMapRun` and `characterSolvedMapRun` are both
true) and `tests/view/trip.test.mjs` (its new `solvedByAnotherSent` case checks only the D-215
sentence, not the practice line).
What is wrong: *To do* 4 requires that „przejście mapy rozwiązanej przez inną postać, a nie przez tę,
nie ma tego zdania i pokazuje zwykłą linię „Wprawa w tym przejściu: …”", and D-201 as the change
writes it binds the unpaid line to „a manual run of a map its character has already completed”. The
code does this today (the author's walk saw it in the browser), but no test holds it: every view test
that draws the practice line draws it on a run where the account's mark and the character's mark
agree. A change that reads the account's mark there again — exactly the behaviour before this task —
passes the whole view suite.
Why it matters: that regression shows a player whose second character is being paid on a map the first
one solved the words „która nie wejdzie do umiejętności”, in grey, over practice the run does pay —
the player reads that the run earns nothing and may stop it. It is the one visible half of D-489 on
the screen of a run, and no later review or gate run would see it break.
Evidence: probe `reports/review-whole-probe-practice-line.diff` (both reads in `world-area.tsx`
switched to `run.solvedMapRun`) built on a worktree of the head, then `node --test
"tests/view/*.test.mjs"`: exit 0, 2241 of 2241 pass
(`reports/review-whole-probe-practice-line-result.txt`).
Fix that would close it: a case in `tests/view/world-area.test.mjs` (or the run-screen test that
already checks roles through the real stylesheet) for a run sent on a map the account solved and its
character has not completed — the line „Wprawa w tym przejściu: …” in `text`, no `unpaid` class —
beside the existing case of a map the character completed.
Contradiction: no

### Minor

**M-1 (within the task). The character's list and the run's mark are named `solvedMaps` and
`characterSolvedMapRun`, the word the glossary gives to the account's maps.**
Place: `src/browser/sim/types.ts:628` (`Character.solvedMaps`), `src/browser/sim/types.ts:503`
(`characterSolvedMapRun`), and the keys of the same names in the saved document
(`src/browser/sim/saved-game.ts:629`, `:1455`).
What is wrong: the glossary's „solved map” is a map any character of the player completed
(`foundations/glossary.md:148`), and `GameState.solvedMaps` keeps that meaning, while
`Character.solvedMaps` holds the maps one character completed itself — the foundation and the
type's own comment call them „completed”. The same key now means two things one level apart in the
same document (`game.solvedMaps` and `game.team.characters[i].solvedMaps`), and `characterSolvedMapRun`
reads as „the character's run of a solved map”, the meaning the old `solvedMapRun` had.
Why it matters, and when: a reader of the save, of the play skill or of the loader can take one list
for the other. A rename now costs little: no saved game of version 20 exists anywhere yet, so the
rule of `guidelines/coding-saved-game.md` ("Wersja podnoszona razem z kształtem") lets the test document be
rewritten without another raise. After the merge deploys, the same rename needs version 21 and
discards every save again. Left as is, nothing breaks; the names stay.

**M-2 (within the task). D-189's *Rationale* keeps a sentence whose point moved to D-214.**
Place: `foundations/decisions.md`, D-189 *Rationale*, the sentence „What decides that a map run is a
manual map run of a solved map is the state of the map when the map run starts, so a „Restart” after
the completion that solved the map is already one: a restart is a map run the player starts, and the
map is then solved.”
What is wrong: in the base the sentence justified why a restart after the solving completion pays no
practice; D-189 no longer speaks of practice for a manual run (that went to D-489), and D-214 now carries
the rule for a restart by the character's completion with a rationale of its own. The sentence is not
false — the account's mark still binds at the start — but it no longer supports anything D-189 says,
and the definition's rule for this task moves *Rationale* with the sentence it backs.
Why it matters: low; a reader of D-189 looks for a binding sentence this rationale explains and finds
none.

**M-3 (within the task). The no-throw sweep's precondition list does not name the new places.**
Place: `tests/sim/saved-game.test.mjs:5988` and the precondition loop below it, „no value a document can
hold, at any place of it, throws out of the load”.
What is wrong: the sweep walks every key of `DOCUMENT`, so today it does reach
`game.team.characters.N.solvedMaps`, their items and `game.run.characterSolvedMapRun`, and the case
passes. Earlier version raises each added their new places to the list of places the sweep must reach
(`game.hints…`, `…gear.back`, `game.run.minutesByAction.drop`); this one does not. A later rewrite of
`DOCUMENT` that gives every character an empty list, or drops the manual map run, would quietly stop the
sweep from reaching the new character-list items or the run's mark, and no assertion would say so.
Why it matters: low; the refusals themselves stay covered by the `CRAFTED` entries. Two lines
(`"game.team.characters.0.solvedMaps.0"`, `"game.run.characterSolvedMapRun"`) would keep the
sweep's reach checked.

### Slice reviews

None: the cycle had no slices.

## Declined to judge

- The end-of-run line of D-216, „… a jedno od razu przy pierwszym rozwiązaniu nowej mapy”, meaning a
  map new to the account (the author's observation): D-190 and D-216 stay unchanged by the definition,
  so their wording is outside this task.
- The `TODO` in D-347 *Based on*: it is the definition's projected text word for word; whether it may
  stand in a recorded entry is the request's question to the human, which the author already raises.
- `src/browser/sim/game.ts` standing at 796 of the 800 lines of code D-425 allows (the author's count;
  the size run below reports nothing over a threshold): below the threshold, so no finding; the next
  change of that file will need a move first.

## The change against the task

- *To do* 1 (practice at the character's own first completion, none on its repeat, restart included):
  met — `src/browser/sim/game.ts:349-350`, `:1046-1059`; tests `tests/sim/character-maps.test.mjs`
  cases 1–2, `tests/sim/trip.test.mjs`.
- *To do* 2 (loop only on a map the character completed; „Puść w pętlę” only there): met —
  `src/browser/sim/loop.ts:126-137`, `src/browser/view/maps-screen.tsx:264`, `:374`; tests in
  `character-maps.test.mjs` and `tests/view/maps-screen.test.mjs`.
- *To do* 3 (the line at each character, both forms, `text-secondary`, above „Wejdź”, below the
  clipped-plan warning): met — `maps-screen.tsx:344`, `trip-lines.ts` `mapPracticeLine`,
  `maps-screen.css`; tests check the words, the order with and without the warning and the role
  through the stylesheet.
- *To do* 4: the sentence is met and tested (including the other-character case); the practice line
  is met in code but untested for the other-character case — I-1.
- *To do* 5 (load): met — `saved-game.ts` reads and cross-checks both lists and both marks; tests in
  `character-maps.test.mjs` case 5 and the `CRAFTED` table.
- *To do* 6 (death keeps the list): met — `teamAfterDeath` spreads the character
  (`game.ts:719-726`); test in `character-maps.test.mjs` case 4 for both kinds of death.
- *To do* 7 (instrument): met — `balance/engine.mjs` `makeState` gives the one character the state's
  solved maps; `stockState`, `loop.mjs` and `trace.mjs` go through it, and the campaign plays through
  game functions. New test in `tests/balance/engine.test.mjs`.
- *To do* 8 and 9 (play skill): met in both copies, which are byte-identical; the saved console and
  chronicle of the author's check stand under `.runs/checks/`, and the saved chronicle reaches minute 0
  past the list's window of 60 entries.
- Acceptance criterion (the account still opens maps; a second character's first completion returns no
  use and changes nothing of the account): met and tested (`character-maps.test.mjs` case 1:
  `settleCompletion` returns the very state, `solvedMaps` unchanged).
- *Settlements to record* rows 1 and 2: D-329 and D-215 carry them in the task's words.
- Projected entries: D-489 and D-490 carry the definition's binding sentences, *Rationale* and
  *Rejected* word for word, D-489 with the moved D-189 rationale and rejected way appended, as the
  definition's rule for this task requires. D-347's binding sentences, *Rationale* and *Rejected* are
  the definition's word for word (compared with line wraps ignored). The invariant
  `solved-map-manual-run` has the projected sentence, `Method: test` as the task settles, and
  *Derives from* `D-214 · D-489`.
- The decisions the definition names beside the new entries (D-189, D-194, D-201, D-214, D-215, D-239,
  D-243, D-329) lose the sentences that answered the new questions and point to D-489/D-490; D-134,
  D-149, D-190 and D-382 are unchanged, as the definition says. One leftover sentence in D-189 is M-2.
- Trust boundary (`saved-game.ts`): a character list missing, as text, `null`, with a duplicate, an
  unknown map, a hole or a map the account has not solved; a loop on a map its character has not
  completed; the character's mark missing, non-boolean, set without the account's mark, disagreeing
  with the character's list, or a completion on a map the character's list lacks — each is refused as
  `shape` and each has a `CRAFTED` case. `previous-programs.ts` reads programs alone and needs no change.
  Against the rule „Trust boundaries” of `guidelines/testing.md` (lines 157–268, read after the first
  report at the orchestrator's request): the `saved-game.ts` row's cases all stand. They include
  „the document of version 19 is refused as version, whatever its game holds”, and the new `CRAFTED`
  entries sit in „a crafted document of the current version is refused whole as shape”, which is marked
  `invariant: save-version`. The row itself, as the change rewrites it, names exactly the
  crafted entries the test holds: seven for the character's list, one for the loop and five for the mark.
  „No value a document can hold … throws out of the load” sweeps every key of the current document, so
  it reaches the new keys too; it passed in my run of `tests/sim/*.test.mjs`. The rule asks for each
  refusal to have been seen failing. The test commit `2b96252a` ran against a loader of version 19, so
  there the new entries failed on the version, not on the refusal. The refusals themselves were seen
  failing in my mutation run: every mutant of the new checks at `saved-game.ts:1657-1682`, `:1728-1733`
  and `:1894-1900` was killed. The one line the mutation run did not reach, the strict read of the
  character's list (`saved-game.ts:651`, `uniqueOf`), is held by the entries for text, `null`, a
  duplicate, an unknown map and a hole. A lax read there would either throw — which the no-throw case
  catches — or admit the duplicate. `previous-programs.ts`'s row names documents of versions 1 to 20, as
  the change rewrites it. The rest of these lines, the server's table of who may do what, does not
  reach this change. Result: no blocking finding; one Minor, M-3.
- Operation that cannot be undone: the version goes 19 → 20 (`saved-game.ts:213`); the change only
  prepares the discard that D-206 makes once the merge deploys, as the definition accepts.
- No reserved choice is taken. No screenshot file is among the commits.
- Invariant tests changed: `solved-map-manual-run` (`tests/sim/trip.test.mjs`,
  `tests/sim/saved-game.test.mjs`, new cases in `tests/sim/character-maps.test.mjs` and
  `tests/balance/engine.test.mjs`); `save-version` (`tests/sim/saved-game*.test.mjs`,
  `tests/sim/previous-programs.test.mjs`, `tests/sim/loop-record.test.mjs`); `character-team`
  (`tests/invariants/test_character_team.py`); `program-closed-lists`
  (`tests/invariants/test_program_closed_lists.py`); and fixture-only changes in the other files the
  author lists. Each change follows from *To do* 1–6 or the version raise.
- The author's own-work check (*To do* 7, the instrument measuring differently with no error) fits a
  weak spot, and the engine test holds the stock runs paying nothing. The walk's cases follow from the
  requirements; the death case is left to tests with a reason.

## Checks run

| Check | Result |
|---|---|
| `python -B .the-way/instruction-files/check_instructions.py` in the reviewed worktree | exit 0; 0 errors, 0 warnings, 122 info |
| `python -B .the-way/elements/common/foundation_check.py` in the reviewed worktree | exit 0; 0 errors |
| `python -B .the-way/task-cycle/change_file_sizes.py 432adf8d a95bc638` | exit 0; largest growth `saved-game.ts` +26 (an exception of D-425), `game.ts` +7, `types.ts` +13, `trip-lines.ts` +13 |
| `node tests/quality/eslint-size-rules.mjs` in worktrees of the base and the head | exit 0 both; „0 functions and files over a threshold” (480 and 481 files) |
| `node scripts/build.mjs` then `node --test` on `character-maps`, `world-area`, view `trip`, `maps-screen`, sim `loop`, balance `engine` tests, head worktree | exit 0; 147 of 147 pass |
| Probe I-1: `world-area.tsx` reads the account's mark (`reports/review-whole-probe-practice-line.diff`), rebuild, `node --test "tests/view/*.test.mjs"` | exit 0; 2241 of 2241 pass — the finding |
| Probe of silent loop refusals: the built `startLoop` logs each refusal where the account solved the map and the character has not (`reports/review-whole-probe-loop-refusals.diff`), then `node --test "tests/sim/*.test.mjs" "tests/view/*.test.mjs" "tests/balance/*.test.mjs"` | exit 0; 4122 of 4122 pass; two refusals logged, both intended (`character-maps.test.mjs:133`, `loop.test.mjs:376`) — no test starts a loop that is silently refused (`reports/review-whole-probe-loop-refusals-result.txt`) |
| StrykerJS, `--mutate` on `game.ts:345-351,1042-1060`, `loop.ts:126-137`, `saved-game.ts:1657-1682,1728-1733,1894-1900`, head worktree | exit 0; 92 mutants, 89 killed, 3 timed out, 0 survived (`reports/review-whole-stryker-result.txt`); 8 min 12 s, concurrency 4 from `stryker.config.json` |
| D-347 against the definition (lines 376–393): binding sentences, *Rationale*, *Rejected* | identical, line wraps aside |
| Twin skill files `.claude/skills/loop2-play/SKILL.md` and `.agents/skills/loop2-play/SKILL.md` | byte-identical |
| The author's `.runs/checks/` files: console at level `debug` holds a `DEBUG` line; the chronicle saved under the skill's script reaches minute 0 past the window of 60 | read |

Not run: `npm test` whole and a full `progression` measurement (the handoff leaves both to the cycle);
the Playwright route of the new skill section in a browser (a browser session is the author's walk,
whose saved files I read instead); the tests of `tests/invariants/`, `tests/agent_workflow/` and
`tests/quality/` other than the size run (the cycle's gate runs them). Nothing ran longer than 15
minutes.

## Reach beyond the dispatch

- `balance/campaign.mjs:180-330` and `:440-560`: to see whether a campaign starts loops on maps its
  character did not complete itself (it plays through game functions, so no).
- `src/browser/view/tabs-area.tsx:90-170`: the chronicle's window and filters, to judge the skill's
  script for saving the chronicle.
- `src/browser/sim/hints.ts`, `src/browser/view/hint-moments.ts`, `src/browser/view/end-window-lines.ts`:
  whether a hint or the end window reads the account's solved maps for practice (none does).
- `foundations/glossary.md` entries „solved map” and „earning loop”: for M-1.

## Working copies

- `.runs\review-whole\head` (worktree of
  `a95bc638`) and `...\.runs\review-whole\base` (worktree of `432adf8d`), each with a junction to the
  reviewed worktree's `node_modules`: junctions removed first, then `git worktree remove --force` and
  `git worktree prune`; removed.
- `.runs\review-whole\` (diffs, the
  decision index, outputs, the probe copies): removed. The probe inputs and results the report needs are
  kept in `reports/` as `review-whole-probe-practice-line.diff`,
  `review-whole-probe-practice-line-result.txt`, `review-whole-probe-loop-refusals.diff`,
  `review-whole-probe-loop-refusals-result.txt` and `review-whole-stryker-result.txt`.
- No remainder.

## Unread material

Decisions read whole: 6 of the 152 listed in full in my index (D-214, D-215, D-347, D-425, D-489,
D-490). The index's binding sentences stood in for the rest, and I ran through the 297 headings listed
by heading alone, opening D-425 and searching D-482. Decisions that bear on the change and that I read
only as their binding sentences in the index plus the changed lines of the diff, not whole: D-189,
D-194, D-201, D-239, D-243, D-329, D-439; D-190 as its binding sentences alone.

Guideline files not read whole:

- `guidelines/styleguide-browser-view.md` (2489 lines): read only its changed lines (the rule „The
  screen Mapy”, section „Kto idzie”) through the diff; the file is beyond what my context held.
- `guidelines/testing.md`: read lines 1–370 (levels, the rules of choice, expected values, changing a
  test, behaviour, the whole rule „Trust boundaries” with its table and the server's table, AI in tests,
  mutation testing, flaky tests, document imitation, test files in the gate) and its changed lines;
  lines 371–510 (recipes, exclusions, examples) unread.

Read whole: `guidelines/coding.md`, `guidelines/coding-saved-game.md`,
`guidelines/coding-simulation-module.md`, `guidelines/coding-browser-module.md`,
`guidelines/coding-balance-instrument.md`, `src/browser/AGENTS.md`, `foundations/part_map.md`, the
task, the author's report and the definition's lines the handoff names.

## Searches not found or unclear

none
