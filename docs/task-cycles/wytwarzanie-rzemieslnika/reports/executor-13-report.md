# Executor report — slice 13: the notice names the programs whose rules the mage now passes over

**Status:** done with concerns (the concerns are listed below: the D-96 decision text is not updated, the full gate was not run, and the mutation tool was not run)

**Worktree:** .runs/worktrees/wytwarzanie-rzemieslnika
**Slice base:** 763d68d0ebb9aa967c8391bd8706fbe4280cc3b1
**Commit:** 8ac0ef0a `feat: :sparkles: name the programs whose rules the mage passes over in the notice of a save from before version 27`

## Files changed

| File | Added | Removed |
|---|---|---|
| src/browser/sim/carried-programs.ts | 41 | 0 |
| src/browser/sim/carried-save.ts | 8 | 0 |
| src/browser/view/carried-notice.ts | 6 | 0 |
| tests/sim/carried-save.test.mjs | 17 | 0 |
| tests/sim/carried-versions.test.mjs | 7 | 0 |
| tests/view/carried-notice.test.mjs | 19 | 1 |

The removed line in the view test is the old test name "the program kept from the copy of a run is named last", renamed to "... is named in its own sentence", because the new sentence now comes last.

## What the slice does

- `carried-programs.ts`: a new export `namesPassedOver(programs)` returns the names of the programs of the list (in list order) that hold at least one rule whose action is `repair`, or `craft` of an item that only skills of the other archetypes grow. The mage's predispositions come from `ARCHETYPES.elementalMage`, the others from the remaining archetypes, and the grower of a craft pair comes from `skillsGrowing` in `skills.ts`. The trip plan is not read. Gone parts (`holdsActionOfToday`) are skipped.
- `carried-save.ts`: the report gains `programsPassedOver`. It is filled only when the document's version is below `MAGE_PASSES_OVER_FROM = 27`; otherwise it is `[]`. A version-27 save, a rescued one included, gets `[]`.
- `carried-notice.ts`: after the kept-program sentence, when the list is non-empty, the sentence "Broń, narzędzia i ubrania robi i naprawia teraz rzemieślnik. Mag pominie te reguły w programach: {nazwy}." is pushed last. Names are joined with ", ".

## Checks

Each run is `npm test -- <file>` from the worktree. The logs are in `.runs/executor-13/` (ignored by git).

| Check | Result |
|---|---|
| `npm test -- tests/sim/carried-save.test.mjs` | exit 0, 45 of 45 pass (`final-carried-save.log`) |
| `npm test -- tests/sim/carried-versions.test.mjs` | exit 0, 10 of 10 pass (`final-carried-versions.log`) |
| `npm test -- tests/view/carried-notice.test.mjs` | exit 0, 10 of 10 pass (`final-carried-notice.log`) |
| `npm test -- tests/view/page-carried-save.test.mjs` | exit 0, 6 of 6 pass (`green-page.log`); run before the last prettier rewrite of two test files, which changed no code |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | exit 0, "0 errors" (`foundation.log`) |
| `npx prettier --check` on the six changed files | pass (after `prettier --write` on the two test files it flagged, `carried-versions.test.mjs` and `carried-notice.test.mjs`; the diff stays on my lines) |
| `npx eslint` on the six changed files | exit 0 |

Failing run first (the red state of the test written first):
- `npm test -- tests/sim/carried-versions.test.mjs`, first attempt: build error TS2339 (`programsPassedOver` missing on `CarryingReport`), so no assertion ran. Fixed by adding the field with a stub `[]`.
- Second attempt, with the stub: exit 1. `AssertionError` at the test "the document of version 26 keeps its characters and its programs, and names the lost skill of Ala alone": actual `[]`, expected `['Tłuk i sznur', 'Naprawa']`. Log: `red-versions.log`.

## Own-work check (requirement against the check)

- Requirement: the sentence names every program with a craft of a craftsman's thing or a repair, and nothing else; no sentence for a save of version 27 or later.
- Check 1: DOCUMENT_OF_26 gives exactly `["Tłuk i sznur", "Naprawa"]`; DOCUMENT_OF_24 and _25 give `[]` (their only craft rule is `bandage`, which the mage's trees grow).
- Check 2 (added after the first green run): the current-version fixture with its `bandage` craft rules replaced by `club` gives `[]`, and the same document read as version 26 gives a non-empty list. This is a positive control for the version gate.
- Mental mutation: removing the `repair` clause drops "Naprawa" (caught by carried-versions). Removing the version gate is caught by check 2. Removing the "other archetypes grow it" clause changes nothing with the present data, since a grower the mage does not teach is always taught by another archetype here; this is equivalent for today's data, not a gap.

## Unchecked

- The full gate `npm test` with no argument was not run: the human's binding words forbid it, and CI is the final gate.
- The StrykerJS mutation run was not run. The slice's *Checks* do not name it, and the human's words say the deliberately-broken test chooses its set by hand. Mutation was done in the head only, as above.
- No browser, no local game, no view walk (per the human's words). The sentence was verified by the notice unit test and the jsdom page test only.
- `npm test` also runs the quality, invariant and instruction checks; those were not run by me. `check_instructions.py` was not run.

## Concerns for the orchestrator

1. Foundation entry row 32 (D-96) is not in this slice's *Change*, so I did not change it. The text of D-96 in `foundations/decisions.md` (around line 3190, and its *Verification* around line 3196) does not yet hold the new sentence, nor the rule that it stands last and only for versions below 27. The decision must get it from the foundation step. Until then the test comments cite no decision line for this sentence, so the citation check (skipped here by `--skip-test-citations`) has nothing to compare.
2. The constant `MAGE_PASSES_OVER_FROM = 27` in `carried-save.ts` is a literal, not `SAVED_GAME_VERSION`, so a later version bump does not change which saves get the sentence. Intended, but worth a look at review.
3. The rule "repair always counts" is a literal reading of the task ("or one rule Napraw"), not a data reading. Today both repair items (club, spear) are grown by a craftsman's tree, so the two readings agree.

## Other places that state what changed

Search: Grep for "Programy z elementami", "Niezapisane zmiany z wyprawy" and "Mag pominie" across the worktree, excluding `.runs/`. Hits:
- `src/browser/view/carried-notice.ts` and `tests/view/carried-notice.test.mjs`: changed (in *Change*).
- `src/browser/view/start-anew-lines.ts` and `tests/view/start-anew-window.test.mjs`: the same phrase "Niezapisane zmiany z wyprawy" is in the reset notice (lines 88 and 92), a different sentence. Not changed, not affected.
- `foundations/decisions.md`, D-96 (around lines 3190 and 3196): names the sentences of the notice. Not in my *Change*; named here for the foundation step (concern 1).

Other repo searches for the report field name or the notice wording in tests: none beyond the files above. `tests/view/page-carried-save.test.mjs` reads the notice's sentences and passed unchanged.

## Reaches beyond the dispatch

- `guidelines/coding.md` (whole), `guidelines/coding-saved-game.md` (whole), `guidelines/testing.md` (whole), `src/browser/AGENTS.md`, `.the-way/task-cycle/change/SKILL.md` and `slice.md`: read because the method and the handoff name them.
- For the data reading I read `src/browser/sim/data/archetypes.ts` (archetype predispositions), `src/browser/sim/data/skills.ts` lines 85-125 (craft trees), `src/browser/sim/skills.ts` (`skillsGrowing`), `src/browser/sim/understanding.ts` lines 60-110 (`pairOpen`, a model for the same reading), `src/browser/sim/gone-parts.ts` (`holdsActionOfToday`), `src/browser/sim/types.ts` (Action, Program, RuleGroup), and `src/browser/sim/carried-save.ts` by ranges (lines 60-210, 360-490, 640-840).
- `foundations/decisions.md` D-96 (3184-3201), D-170 (9882-9898), `foundations/invariants.md` (1387-1395, `saved-game-reader`), `tests/sim/carried-documents.mjs` (program names and craft rules of DOCUMENT_OF_24/25/26, by grep), `tests/sim/saved-game-fixture.mjs` (structure of DOCUMENT, by grep and ranges).
- Global rules: `a note of the author's private notes` and `.ai/rules/git.md`, read because the hook demanded it before a script and a commit.

## Unread material

- `guidelines/coding-simulation-module.md`, `guidelines/coding-browser-module.md`, and `guidelines/styleguide-browser-view.md:1-104` named by the handoff: NOT read. The changed files are a simulation reader and a view file; the styleguide's rules on design tokens concern styles, and no style is touched. The coding rules for the simulation module were partly covered by `coding-saved-game.md` and `coding.md`.
- `tests/view/page-carried-save.test.mjs`: named by the handoff as a check, run, not read whole.
- `.the-way/task-cycle/change/SKILL.md` and `slice.md`: read whole.
- The task passages and plan section: taken from the handoff as given (not opened).
- `src/browser/sim/carried-save.ts` and `carried-programs.ts`: read in ranges, not whole.

## Searches not found or unclear

- Did not find a cited decision line for the new sentence in D-96; the decision does not contain it yet (concern 1).
- Did not find a test in the current suite that gives a version-27 save a craft rule, before my own check 2 added one.

## Working copies

- No worktree or clone was made by me. The `.runs/executor-13/` directory holds only the run logs listed above, kept for the report; nothing to remove as a working copy.
