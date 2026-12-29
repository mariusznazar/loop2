FAIL fcf4051441bc082a4a904c1d72d9d27384f6fd50

# Review of the fix: koliste-zaleznosci, 0aa61ca9f..fcf405144

Blocking: 1, new in the fix. Minor: 0. Out of scope: 0.

## Findings of the findings file

1. Integration test missing from the lists of `guidelines/testing.md`: **fixed**. `tests/sim/import-cycles.test.mjs` stands among the exceptions of `unit test` and in the list of `integration test`, each with a true reason.
2. One rule with an invariant that holds only part of it: **fixed**. `### Gdzie dochodzi nowa mechanika` reads *Decision* `none` and *Invariant* `none` with its reason in one sentence, and `### Importy bez kółek` carries D-1040 and `simulation-import-cycles`. The five points of the task's rule are all still there. The fix itself brought the finding below.

## Important

1. `guidelines/coding-simulation-module.md`, new rule `### Importy bez kółek`, its text, *Good* and *Bad*. Within the task; new in the fix diff.
   - What: the rule says "Plik symulacji nie importuje pliku, który pośrednio importuje jego", with no word on imports of types. D-1040 counts only an import that stays in the running code, "so an import of types alone does not, also where `type` is written at a single name". The rule names D-1040 and restates it more broadly, without its qualification. No other sentence of `guidelines/` gives the exception.
   - Why it matters: before the fix the sentence spoke of a new mechanic's file alone; now it binds every file of the simulation. Read as written, it forbids what the code does and the task put out of scope: `game.ts`, the exemplar of the kind, and `gear.ts` import each other, one side by type alone. An author or a reviewer who follows it would move types about for nothing, the costly rebuild D-1040 rejects.
   - Evidence: the binding sentences of D-1040; a count of imports in the source with types included puts 70 of 156 files on a circle, while the test of the invariant, which leaves them out, finds none. Direct pairs: `game.ts` and `gear.ts`, `game.ts` and `programs.ts`, `run.ts` and `spells.ts`, `character.ts` and `pieces.ts`, `pieces.ts` and `types.ts`. Graded by the review method's paragraph on a change that restates an entry it writes "more broadly or without a qualification" (WAY-263).
   - Fix: one sentence in the rule, for example "Liczy się tylko import, który zostaje w działającym kodzie; import samych typów, także zapisany jako `type` przy pojedynczej nazwie, kółka nie zamyka."
   - Note: the sentence on a mechanic's file lacked the exception already on 0aa61ca9f, and my review of the whole change did not name it.

## Declined to judge

- `content-identifiers.test.mjs`, `simulation-randomness.test.mjs` and `rules.test.mjs` missing from the integration list: older than the change and outside the findings file.

## Checks run

| Check | Result |
|---|---|
| `git diff 0aa61ca9f..fcf405144`, read whole | two guideline files, prose only |
| Search of `guidelines/` for an exception for imports of types | none found |
| Imports of `src/browser/sim/` read from the source with `ts.preProcessFile`, types included | 70 of 156 files on a circle |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |
| `python -B .the-way/elements/common/foundation_check.py` | the same 22 errors, all of D-1023 |

Not run: tests and builds, since no code changed after 0aa61ca9f.

## Reaches beyond the dispatch

- `src/browser/sim/`, its imports: whether the new rule agrees with the code.

## Working copies

None made.

## Unread material

none

**Searches not found or unclear:**

none
