# Executor report — slice 24, task `mapy`

**Status:** done

## Commits

- `4490bcb0` docs: the example „Kontrolki i ich aktualizacja” names the main button of the card „Wyślij na wyprawę” in place of „Wejdź” in „Kto idzie”

## Files changed

- `guidelines/coding-browser-module.md`: 1 line changed (+1 / −1), line 344 — the `main` kind of the shared button in the example „Kontrolki i ich aktualizacja” now reads „Wejdź jako {imię} →” w karcie „Wyślij na wyprawę” in place of „Wejdź” w „Kto idzie”. The rest of the sentence („Wybierz mapę →” na Postaci) is unchanged.

## Checks run

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, "0 errors". No report about a file of `guidelines/`.
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, "0 error, 1 warn, 128 info". The one warning is `WARN dead-path guidelines/styleguide-browser-view.md:516 postac.html does not exist`; it is in a file this slice does not touch, so it is not caused by this change.
- `git ls-files -z -- guidelines | xargs -0 rg -U -n 'Wejdź”\s+w\s+„Kto\s+idzie'` — no printed match (xargs exit 123 is rg's no-match code, read from the empty output).
- Repo-wide, same pattern over `git ls-files -z -- ':!.the-way'` — no printed match (exit 123, no output).
- Test runs: none. The slice has no tests (documentation change); the full gate was not run, as the handoff holds it back.

No check failed. Nothing was left unchecked among the slice's *Checks*.

## Own-work check (section 3)

- Requirement: the example names the `main` button of the card „Wyślij na wyprawę” as „Wejdź jako {imię} →” and no sentence of the file names „Kto idzie”, the card of a map or the bar „Wejdź — wybierz postać”.
- Check: the grep of the guidelines folder and of the whole tracked tree for the old phrase, plus a grep of the guideline file for `Kto\s+idzie` and `Wejdź`. Result: the old phrase is gone from the guidelines; the only remaining `Kto idzie` in the guidelines file was the one in line 344, now replaced. The bar „Wejdź — wybierz postać” is not in the file.
- Result: met.

## Working copies

- No working copy was made. Two output files of the checks were written to `.runs/` directly and removed (`.runs/executor-24-fc.txt`, `.runs/executor-24-ci.txt`). The directory `.runs/executor-24/` was never created and does not exist.

## Unread material

- `.the-way/product-guidelines/coding/SKILL.md`, `orchestrated_mode.md`, `template.md` — read whole.
- `.runs/task-cycles/mapy/task.md` lines 78–83 — read (covers To do 17 at line 81). Not the rest of the task.
- `.runs/task-cycles/mapy/plan.md` — read only the foundation-entries rows 38 and 51 (lines 67 and 80) by grep and view; the rest not read.
- `foundations/decisions.md` lines 5544–5574 (D-274) — read whole.
- `guidelines/coding-browser-module.md` — read whole before the edit.
- Not read, and not required: `task-cycle/change/walkthrough.md` and `ui_check.md` (the slice changes no screen, per its *Goal*); `slice.md` was read whole for the method's slice rules.
- Not read: `recognize.md`, `settle.md`, `hand_back.md`, `task_document.md`, `starting_set.md`, `research.md`, `trial_run.md`, `kinds.md` of the coding skill. These belong to the refinement path of `maintain-coding-guidelines`, which a slice that only edits one example does not take.

## Searches not found or unclear

- The slice's *Read* asks for the method of `maintain-coding-guidelines` for the edit. The method's own steps (refinement, settling with the human, hand-back) describe the refinement of a task, not a one-line correction of an example. I took the method's rule that an example binds nothing (`template.md`, the section "Examples") and made the single edit the slice's *Goal* gives. Flagged as an adaptation below.
- The *Goal* says "no sentence of the file names ... the card of a map", and also asks that the sentence name the card „Wyślij na wyprawę”. I read the first clause as forbidding a sentence that places „Kto idzie” or the bar in the card of a map; the new sentence names the card by its title and does not say „Kto idzie” at all. If the orchestrator meant the words „the card of a map” literally, the sentence would have to avoid the card entirely, which contradicts the *Goal*'s own first clause.

## Other places that state what changed

- Search: the phrase `Wejdź”\s+w\s+„Kto\s+idzie` over all tracked files except `.the-way` — no match after the edit.
- Search: `Kto\s+idzie` over all tracked files except `.the-way` — the matches are the section's name in code comments (`src/browser/sim/programs.ts:499`, `:772`, `src/browser/sim/game.ts:534`, `src/browser/sim/types.ts:690`, `src/browser/view/judging-lines.ts:2`, `src/browser/view/game-view.ts:187`, `src/browser/view/judging-result.tsx:2`) and in `foundations/decisions.md` (`:5555` D-274 Verification, `:11601` a rejected alternative). They name the section „Kto idzie” as what it is, not the example of the guideline, so they state nothing the change altered. Left as they are.
- D-274 (`foundations/decisions.md:5548`) states the same main button as „Wejdź jako {imię} →” of the card „Wyślij na wyprawę”; the guideline's example now agrees with it. Not changed.
- Outside my *Change*: none changed.

## Defects left uncorrected

- None observed in the change's scope.

## Adaptations and choices

- The edit follows the slice's wording (the name `{imię}` as the placeholder, as D-274 writes it) and touches no other sentence of the file.
- No new decision is quoted in the example; the example binds nothing, so no `decision:` line is needed.

## Questions

- Confirm the reading of the *Goal*'s clause about „the card of a map” (see Searches above). Recommended answer: keep the change as made, since the sentence names the card by its title and no longer names „Kto idzie”.
