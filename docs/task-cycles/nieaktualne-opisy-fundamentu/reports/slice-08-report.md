# Slice 8 report — the picture of the character and the roots of the view

**Status:** done with concerns

## Commits and files changed

- Commit `fd12fad3d` on `task/nieaktualne-opisy-fundamentu`, base `b845fe96d`.
- `foundations/decisions.md`: 4 added, 4 removed (D-446 binding words and Rationale; D-407 binding words and Verification).
- `tests/view/character-parts.test.mjs`: 4 added, 4 removed (D-446 quotation, four lines).
- `tests/view/character-screen.test.mjs`: 6 added, 6 removed (three D-446 quotations; D-276 quotation shortened and its comment reworded).
- `tests/view/headquarters-screen.test.mjs`: 1 added, 1 removed (D-446 quotation). **Outside the slice's Change list, see Reaches.**
- `tests/view/tutorial-program-advice.test.mjs`: 1 added (D-407 `decision:` line for the tracker part).

## What changed

- D-446, binding words: „in both places” → „in both of these places”. Taken word for word from the plan's Ready wordings.
- D-446, Rationale: struck „while the game has one archetype, the picture and the sign tell no character from another;” and „once each has frames of its own”. The sentence now reads „…and the picture tells one archetype from another.” (see Concerns).
- D-407, binding words: „the waiting screen and the rows of sentences” → „the waiting screen, the rows of sentences, the account card, the layer of the tutorial and the notice of a long catch-up (D-240)”. Wording taken from the task row at task.md line 187.
- D-407, Verification: the `tests:` clause is removed. Its four named parts are matched as follows:
  1. question and end-of-run window held outside the screen Przejście: `decision:` D-407 lines already in `tests/view/end-question.test.mjs:668` and `tests/view/end-window-game.test.mjs:1174`.
  2. folding of rule groups as a memory of the page: `tests/view/program-panel.test.mjs:532` and `:584`.
  3. tracker of the hints drawn by the panel's editing: no line existed; the handoff's check was run in `tests/view/tutorial-program-advice.test.mjs`. I judged that the test holds the part, since it runs the real store, tracker, layer and panel and a closed editing changes the tracker, which the layer draws with no call from the page. It gets a line quoting the same sentence as `program-panel.test.mjs:584`. The test does not touch the screen Mapy or the screen of a map run; that part of the sentence is only partly held.
  4. error in the drawing of the waiting screen's or the sentences' root: `decision:` D-407 line already in `tests/view/uncaught-failure.test.mjs:1081`.
  The new Verification reads: no invariant and no test checks that the account card, the layer of the tutorial and the notice of a long catch-up each keep a root of their own, with the existing complies/violates pair. Nothing in the new binding words is held by a test, so Verification is not `none`.
- D-276 quotation in `character-screen.test.mjs` now ends at „in the phone layout alike”. The tabs „Wyposażenie” and „Umiejętności” of Postać are cited to D-446 in the comment above the test. D-276's own wording is unchanged here, as the plan says.

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| Character parts | `npm test -- tests/view/character-parts.test.mjs` | 0 | 11 pass, 0 fail |
| Character screen | `npm test -- tests/view/character-screen.test.mjs` | 0 | 49 pass, 0 fail |
| Headquarters screen | `npm test -- tests/view/headquarters-screen.test.mjs` | 0 | 71 pass, 0 fail |
| Tutorial program advice | `npm test -- tests/view/tutorial-program-advice.test.mjs` | 0 | 9 pass, 0 fail |
| Quality invariants | `LOOP2_INVARIANT_PROCESSES=2 python the shared heavy-run queue script -- npm test -- tests/quality/test_quality_invariants.py` | 0 | 8 tests OK, about 87 s in the queue run |

No test was seen failing: these changes alter only quotation text and prose, so no red run was produced. The full gate was not run, as the handoff forbids it. No test was run on the base, since nothing failed.

## Reaches beyond the dispatch

- `tests/view/headquarters-screen.test.mjs:751` quotes the D-446 sentence whose binding words changed, so it had to change or the foundation check would fail. It is outside the Change list; the handoff's goal ("every line that quotes the sentence on the picture quotes the new one") covers it, and its Checks list already names that file.
- Read for the decision skill: `.claude/skills/the-way-record-decision/SKILL.md`, `.the-way/elements/decisions/skill/SKILL.md`, `read.md`, `decide_entry.md`, `projected.md` was not read. `elements/common/way_of_working.md` (16 KB) was not read; its step 4 (ask, show, write) was not applied, since the plan's Ready wordings and the human's acceptance of the task document stand in for it (WAY-114).
- Read in full: `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `.the-way/elements/decisions/template.md`, `guidelines/coding.md`, `guidelines/testing.md`.
- Read in ranges only: `foundations/decisions.md` D-446, D-407, D-276 and the neighbouring heading lines; `tests/view/character-screen.test.mjs` lines 350-375, 1782-1798, 2256-2300; `tests/view/character-parts.test.mjs` 55-80; `tests/view/headquarters-screen.test.mjs` 746-756; `tests/view/tutorial-program-advice.test.mjs` 1-160 and 205-207.

## Other places that state what changed

Search: `git ls-files` (excluding `.the-way`) through `rg -U` for „in both places”, „once each has frames”, „one archetype, the picture”, „the waiting screen and the rows of sentences”, and „tests: the question”. Hits outside this slice (`decisions.md` other entries, `src/browser/view/body-row.ts:61`, `tests/sim/function-copy.test.mjs:405`) use the words in other senses. The D-446 sentence is quoted only in the five test lines listed above, all changed. No other place states the changed text. `none` beyond these.

## Unread material

- `elements/common/way_of_working.md`, `elements/common/reaching_another_skill.md`, and the decision skill's `read.md`/`decide_entry.md` as described in Reaches.
- Large test files read only in the ranges above.

## Searches not found or unclear

- D-446's Ready wording says to strike „the „once” of … *Verification*”. D-446's Verification has no „once”, so nothing was struck there. Searched: the Verification paragraph of D-446 (decisions.md:5284-5286).
- The plan's Ready wording for D-446 Rationale says to strike „the „once” of „once each has frames of its own””. Read literally, that would leave the ungrammatical „from another each has frames of its own”. I struck the whole clause „once each has frames of its own” (the handoff's reading), leaving „…tells one archetype from another.”

## Concerns

- D-446's Rationale now says unconditionally that „the picture tells one archetype from another”. While the game has one archetype, that claim is not true; the struck passage was what made it conditional. The plan asked for this removal, so I applied it, but the sentence is now a claim the current game does not meet. Options: (a) keep it as written, as the plan says; (b) change the claim to a conditional or drop it, which is a new wording the plan does not carry and needs the orchestrator's or the human's decision.
- D-407's new unchecked part (account card, tutorial layer, notice of a long catch-up each keep a root) is my wording for Verification, since no test holds those roots. The orchestrator should check that it matches what it expects.

## Working copies

None made. `.runs/slice-08/` was not needed and was not created.
