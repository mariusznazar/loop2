FAIL 26da8612f65597c955ed6f4b6b86461119e8f030

# Review of the range that closes N-1 (review-change, review of a fix)

Range `8762a7c8..26da8612`: `bfd0667b` (two tests committed failing, N-2 guideline), `757aaa0f`
(Slice 5a, the program check moved into `src/browser/sim/program-check.ts`), `26da8612` (the code of
N-1). Worktree `the ignored working directory of the main checkout worktrees/odrzucony-zapis-bez-utraty`; `git rev-parse
HEAD` = `26da8612f65597c955ed6f4b6b86461119e8f030`, the head given. Bounded by N-1 (Important) and
N-2 (Minor) of `reports/review-slice-5-fix-report.md`, and by the human's decision as the
orchestrator relays it: the editor reads a condition the edit left untouched with the load's
reading, by type and name; a number the player types is still refused by range (D-376 unchanged);
the same for the copy of a map run.

Counts: blocking 1 (Important, new in the fix range), Minor 2, out of scope 0. N-1 fixed, N-2 fixed.

## The findings under review

**N-1 — fixed.** `editProgram` (`src/browser/sim/programs.ts:355`) and `setProgram`
(`src/browser/sim/game.ts:462-472`, the copy of a map run against `run.copy.program`, the team's
program against `edited.program`) pass the program before the edit as `previous` to `checkProgram`
(`src/browser/sim/program-check.ts:450-456`). `editorReading` (`:100-118`) reads a number or place
that `previous` already holds in a condition of the same kind with `storedReading` (`:60-75`), the one
reading the load also uses through `checkStoredProgram` (`:462-464`); any other number or place goes
through `checkNumber`/`checkPlace` as before. No editing path that checks a program is left with the
editor's reading alone: `git grep "checkProgram("` over `src` finds only these two plus
`previous-programs.ts:182` (a previous save, `previous = null`, unchanged); `checkJoinedCondition`
has no caller in `src`. Evidence: the two new tests of `tests/sim/saved-game-admitted.test.mjs`
(edit on the list, as the team's program and in the copy; the edited value 90 refused) pass, 13 pass in
all; my probe (below) on a program holding `itemBelow 80` both as a rule and inside an `all` list:
changing another rule's action, deleting the first rule, `setProgram` with the program unchanged —
all accepted; a typed 81 of the same kind, 80 under another kind, and `"80"` as text — refused with
`ProgramCheckError`; `checkProgram(program, null)` still refuses 80.

**N-2 — fixed.** `guidelines/coding-saved-game.md:161-167` now says a data change refuses a
document when it changes "to, co według akapitu wyżej wczytanie czyta z danych", with an identifier
as an example — no second list to drift.

## The move (Slice 5a, `757aaa0f`)

No behaviour changed. The lines removed from `programs.ts` and the new `program-check.ts` differ only
by the import of the types (`Program` among them) and a copy of the three-line `isObject` (identical to
the one `programs.ts` keeps, `programs.ts:14-16`) — compared line by line (`diff` of the removed lines
against the new file: 4 hunks, all imports or that copy). The other files of the commit change only
import paths, and one comment in `tests/sim/saved-game.test.mjs` names the new file; no assertion
and no expected value changed. No importer was left on `programs.js` for a moved name: `git grep`
of the moved names against `programs.js` finds none, and the three Python invariant tests that import
`programs.js` use `createProgram`, `editProgram`, `saveCopyAsNewProgram`, `saveCopyIntoProgram` and
`switchProgram`, which stayed. The tests of every importer pass (below).

## The questions asked

**Can a typed value slip a range check, and does it matter?** Yes, through the check alone: a
condition the edit writes whose kind and number equal those of any condition the program already
holds is read as stored, whatever its item, resource or position. Probe: with `itemBelow berry 80`
held, a new `itemBelow stick 80` in another rule is accepted. It is not reachable from the game's
editor: the number field clamps what the player types to the kind's range and step
(`readNumberField`, `src/browser/view/program-editor.ts:164-176`), and a change of kind starts the
condition at the data's default (`newCondition`, `src/browser/view/condition-edits.ts:78-110`); a
change of item keeps the number, which the human's decision admits (the number was neither typed nor
changed). Even through a direct call, the number it admits already stands in the game state and the
simulation bears any finite number, so no new kind of state enters. See M-1.

**Crafted input to `checkStoredProgram`.** Safe. The number is taken only when
`typeof value === "number"` and finite; the place only when `typeof value === "string"` and
`Object.hasOwn(GEAR_PLACES, value)`, so neither an inherited key (`__proto__`, `toString`) nor a value
of another type passes; the messages use `shown`, which writes `"an object"` for an object and calls
`String` otherwise (no template conversion, so a symbol does not throw). The `ProgramCheckError` it
throws is turned into a refusal by `program()` (`saved-game.ts:278-287`). In the editor, `kept`
(`program-check.ts:108-110`) builds its key only from a number or a string, so an object from a
document is never converted to text (the fixer's own regression in `previous-programs.test.mjs`
stays fixed: 39 pass). Probe, through `loadSavedGame`, a condition whose number is an object with
throwing `toString`/`valueOf`, `"80"`, `[80]`, `Infinity`, `80n`, an inherited `value`; whose place is
`__proto__`, `toString`, a throwing object, a symbol — each refused as `shape`, none throwing; `-5`
loads (finite, and the simulation only compares it).

## Findings

### Important

**F-1. D-376 still says the program check refuses every number outside the range or off the step;
the check now admits such a number in an edit that leaves it as it was.**
Place: `src/browser/sim/program-check.ts:100-118`, `:450-456` against `foundations/decisions.md`
D-376, binding paragraph 1 (`:9397` area): "The program check refuses a number that is no finite
number, lies outside the range or off the step, and keeps a number on the step as the decimal with as
many places as the step has, 36.6 and not 36."
What is wrong: `checkProgram(value, run, previous)` — the program check — accepts 80 for
„Zapas poniżej” (0-50) when `previous` holds it, and keeps 37.5 for „Sytość poniżej” as it stands,
not as the step's decimal. That is the human's decision, and it is right for the task, but no
foundation entry carries it: D-376's sentence reads as unconditional, D-213 speaks of the load alone,
and the new tests quote only D-213 "The load refuses a document only where it is badly formed", which
says nothing about the editor. Only the guideline (`coding-saved-game.md:158-160`) says it.
Why it matters: the next change guided by D-376 removes the exception as a departure and brings N-1
back — and the guideline is no foundation entry, so the review of that change has nothing binding to
hold against it. A decision of the human with a real cost is the foundation's to carry.
Fix: record the decision through `the-way-record-decision` as a sentence of its own. The human said
"D-376 bez zmiany" about the range for a number the player types, so a sentence beside D-376's range
(or in D-213, beside the load's reading) that a condition an edit leaves as it was is read as the load
reads it, the editor still refusing by range a number it writes. Let the new tests quote that
sentence. The orchestrator chooses the entry; if adding a sentence to D-376 reads against the human's
words, D-213 is the place.
Contradiction: yes — D-376 (binding paragraph 1).

### Minor

**M-1. The match of an untouched condition by kind and value is wider than "untouched", and no test
holds its edge.** `program-check.ts:78-118` (`heldConditions`, `kept`). A condition the edit writes,
in another rule or with another item or resource, passes without the range check when the same kind
and number stand anywhere in the previous program (probe: `itemBelow stick 80` accepted beside a held
`itemBelow berry 80`). Not reachable from the editor (see "The questions asked"), and it admits no
value the state does not already hold, so it has no effect a player meets; it is a gap between the
human's wording ("warunek, którego edycja nie ruszyła") and the code, reachable only by a direct call.
A match by the rule's identifier and the condition's path would close it; otherwise the sentence of
F-1 can say "a number the program already holds under that kind".

**M-2. `program-check.ts` reads untrusted documents but is not named as a trust boundary.**
`checkStoredProgram` serves only the load, and the program check also reads the previous save for
`previous-programs.ts`; the simulation part names `saved-game.ts`, `previous-programs.ts` and
`document-checks.ts` as its trust boundary (`foundations/part_map.md:65-67`), the last for the same
reason (task *To do* 5). `programs.ts` was not named before the move either, so this is no regression;
naming `program-check.ts` through `the-way-update-part-map` would put its next change under the
review a boundary gets.

## Declined to judge

- What the rule panel's number field shows for a loaded 80 above its maximum of 50, and whether a
  focus and blur of the field without typing commits 50: view behaviour outside this range's diff, not
  run in a browser.
- The failing files of Slices 6-8 and `tests/sim/pressure.test.mjs:672`: known.

## Checks run

| Check | Result |
|---|---|
| `git rev-parse HEAD`; `git log 8762a7c8..26da8612`; diffs of each commit | head as given; three commits; read whole |
| Line comparison of the code removed from `programs.ts` with `program-check.ts` at `757aaa0f` | only imports and the `isObject` copy differ |
| `git diff 757aaa0f~1 757aaa0f` outside the two files, `+`/`-` lines | import paths and one comment only |
| `npm test -- tests/sim/saved-game-admitted.test.mjs` | exit 0, 13 pass |
| `node --test` `previous-programs`, `document-checks`, `action-targets`, `actions`, `combat`, `condition-tree`, `drop`, `gear-condition`, `gear-wear`, `joined-program`, `spells-actions`, `trip` (tests/sim), `tests/balance/agreement` | exit 0 each (39, 15, 21, 35, 20, 13, 8, 5, 18, 12, 13, 27, 21 pass) |
| `node --test tests/sim/pressure.test.mjs`, `tests/sim/saved-game.test.mjs` | exit 1: 1 and 2 failing, the known ones |
| `node --test` `tests/view/` `condition-edits`, `program-editor`, `program-panel`, `rule-editing-place`, `rule-editing`, `rule-editor`, `rule-picks` | exit 0 each (22, 61, 62, 11, 19, 51, 9 pass) |
| `npm test --` `tests/invariants/test_saved_program_edit.py`, `test_copy_save.py`, `test_streak_program_change.py`, `test_cross_part_imports.py` | exit 0 each |
| `npm test --` `tests/quality/test_function_and_file_size.py`, `test_mutation_test_selection.py` | exit 0 each |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1, the same 7 expected errors (D-399 ×4, D-386 ×2 in `team.test.mjs`, `over-limit-game-state` uncited, listed `previous-save-slot`) |
| Probe `node .runs/review-slice-5-fix3/probe.mjs` (dist built from the head) | crafted loads refused as `shape`, none throwing; edits as described under N-1 and M-1 |

Not run: StrykerJS on `program-check.ts`, `programs.ts`, `game.ts`, `saved-game.ts` — its first test
run takes the files of Slices 6-8, which fail by design; unverified until Slice 8. The remaining
`tests/view` and `tests/balance` files the fixer ran (32 in all): I ran the seven of the program
editor and `agreement`. The full gate: not mine. Checks ran 07:22:01-07:27:07; none over 15 minutes.

## Reaches beyond the dispatch

- `src/browser/view/program-editor.ts:150-195` (`readNumberField`), `src/browser/view/rule-pick.tsx:265-300`
  (`NumberRow`), `src/browser/view/condition-edits.ts:70-130` (`newCondition`) — to judge whether a
  typed value can reach the check beyond the range.
- `foundations/part_map.md:60-67` (the simulation part's trust boundary), for M-2.
- `foundations/decisions.md` D-376 (read in the previous review; its sentence quoted for F-1).

## Working copies

`.runs/review-slice-5-fix3/` held
the diffs, the line comparison of the move, the logs and `probe.mjs`; removed before returning.
The `npm test` runs rebuilt the ignored `dist/`; `git status` stayed clean.

## Unread material

- `src/browser/sim/program-check.ts`: read in the diff of `26da8612` and the parts above (`:24-40`,
  `:60-160`, `:330-340`, `:440-470`); the rest is the moved text, compared line by line with its
  origin rather than read again.
- `executor-5-fix2-report.md` (the report of `bfd0667b`): not named by the dispatch and not read; the
  commit's diff was read whole.
- Everything else the dispatch names read whole: the two executor reports, the three diffs.

## Searches not found or unclear

- Not found: a foundation entry that says the editor reads an untouched condition by the load's
  reading (F-1); searched D-376, D-213, D-401 and the guideline.
- Not found: a caller of `checkJoinedCondition` in `src`.
- Unclear: whether the human's "D-376 bez zmiany" forbids a sentence added to D-376 or only a change
  of its range; F-1 leaves the entry to the orchestrator.
