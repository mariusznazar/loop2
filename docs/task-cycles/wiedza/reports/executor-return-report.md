# Return step report — wiedza

**Status:** done
**Commits:** `bbe2bb7b` on top of `ff5ecc5d` (message: "docs: correct a test name and two comments that still described the old Wiedza and the old scroll of a later step"). Files: `src/browser/view/controls/react-tutorial-step.tsx` (+2/-1), `src/browser/view/item-details.tsx` (+1/-1), `tests/view/knowledge-trees.test.mjs` (+1/-1).

## Checks
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, "0 errors" (test citations included), before and after the commit.
- `python -B .the-way/instruction-files/check_instructions.py` — "0 error, 0 warn, 126 info".
- `node --test tests/view/knowledge-trees.test.mjs` — 9 pass, 0 fail (the renamed case is among them).
- `npx prettier --check` on the three changed files — clean.
- Four view guideline files (`styleguide-browser-view.md` 65 602, `testing.md` 41 561, `coding.md` 7 368, `coding-browser-module.md` 12 310 estimated tokens, characters / 2.5): 126 840 in all, within 127 000.
- Full gate (`npm test` with no file) not run, as the handoff says; the one command's own run of the two checks above stays the cycle's.
- No CI file was looked for; the handoff gave none to report on.

## Foundation compared with code
Compared whole against the code at `ff5ecc5d`: D-416, D-531, D-532, D-534, D-535, D-04 (second and third paragraphs), D-519, D-421, D-276 (the task-4 additions), invariant `understanding-order`.
- D-416 and the code agree: title and sentence, four tabs and counters (plain space), a tab with nothing standing nowhere, tiles in order of discovery with the campfire among the items, first tile picked at each entering of a tab, card beside the grid and sheet on the phone, facts ("Czas": tura / "zależy od rzeczy" / none for movement; "Zużywa" from `actionPrice` with no target-priced actions), closing sentence only where a number stands, trees folded at each entering, steps as tiles, no change of game state but the counts.
- D-531 and `enterKnowledge`: returns the very state where no list grew; the entry reads the counts before the act and gives them to the screen; the view keeps them in component state for the visit.
- D-534: `entryTab` (first tab with something new, else "Czynności"); the plaque beside a new tree is the same element `plaque-new`.
- D-532 chronicle member: read as the task's *Context* gives; `chronicle.ts` keeps `phoneTab` (`pickPhoneTab`) with the tab and the filter, in memory of the page, and it decides whether the chronicle stands. Switch member: after task 5 the code (`descriptions-setting.ts`, the switch "Objaśnienia" in the program header, key `loop2-descriptions-1`) matches the member. Wiedza keeps nothing in the lasting storage, so the *violates* line holds.
- D-519 (second paragraph amended): reads true against `restoreHints` (takes `pausedForTutorial` off, pause stays) and the comments of `types.ts`, `tutorial.ts`, `state-store.ts`. D-482 and D-280 do not cite D-519 by number; their text says nothing the code now contradicts.
- D-421 already corrected (shared stylesheet holds only the columns of Programy).
- D-276: both task-4 additions (description in `text-secondary`, two *Rejected* ways) are present.
- D-396, D-407, D-280, D-282, D-486, D-503, D-500, D-44: read by search for Wiedza and for the old words; each still says what holds (D-44's *Rationale* "until another grid … takes it" stays as a *Rationale*).

## Decisions written or changed
None in this step. The foundation step (`00b5a86b`, `c86c5d04`, the fix rounds) wrote them all: D-416, D-531, D-532, D-533, D-534, D-535, D-04, D-276, D-499, D-184, D-327, D-331, D-519 amended, D-421 corrected, D-499 and D-535 *Verification*.

## Invariants
None written. `understanding-order` exists (row 6), its test `tests/sim/understanding-order.test.mjs` is registered with the mutation runner.

## Environment facts
None. The change rests on no new source outside the product; the icon `wolf-head` and its credit already stand (`game-icons-wolf-head-title`), and no asset was added.

## Glossary terms
None. "tile of a thing", "plaque", "dot of a tab" and "entering of the screen" are defined by their own decisions (D-535, D-534, the styleguide rule on entering) and a reader who knows the field reads them as they are used; no sentence of the English foundation reads wrongly under the field's meaning, so WAY-95 gives them no entry. "tile" already carries "tile of a map" and "item tile" in the foundation as before; this change adds no third meaning.

## Part-map changes
None. Every added file lies under a glob of `browser-view` (`src/browser/view/**`, `src/browser/kitchen-sink/**`, `tests/view/**`) or of `simulation` (`src/browser/sim/**`, `tests/sim/**`); the foundation check reports no unclaimed file; the descriptions of both parts stay true ("the kitchen-sink page that shows the shared controls, roles and tiles in every state"). `src/browser/sim/knowledge-seen.ts` is no trust boundary file (the load of the counts is in `saved-game.ts`, already listed).

## Projected entries written whole or in part
All written by the foundation step; this step changed none. The *Rejected* of D-531 and the second paragraph of D-04 name D-532 as finding F4 gives.

## Rows of *Settlements to record* written, with the place each went to
1. tree plaque and dot — D-534 (decision), code `knowledge-trees.tsx`, `knowledge-lines.ts`.
2. first tab at entering — D-534; code `entryTab` in `knowledge-lines.ts`.
3. sentence under the title — code, `knowledge-view.tsx`; no entry.
4. tile of a thing as a kind of button — D-535 (`derives from D-44`).
5. plaque fill and words — D-534 and D-535 (`narrows D-39 · narrows D-40`).
6. order of the five lists — invariant `understanding-order` (derives from D-531).
7. rejected, no entry.
8. closing sentence — code, `BASE_NUMBERS_SENTENCE` in `knowledge-facts.ts`; no entry.
9. "Zużywa" as the price of the data — code, `actionFacts` in `knowledge-card-facts.ts`; no entry.

## Other places that state what changed
Searched (whitespace-tolerant, over git-listed files outside `.the-way`) for: "poznanych rzeczy", `knowledge-areas`/`knowledge-group`/old class names, "Zrozumienie" as an area or heading, "left/right area", "group heading" with Wiedza, old file names (`knowledge-screen.tsx`/`.test`/`.css`), "later, the card", "not yet drawn/wired", "the task that rebuilds", "version 2x", the scroll of a step of a later moment ("wholly out of the window"), the mark of the tutorial's pause and bringing the hints back.
Changed:
- `tests/view/knowledge-trees.test.mjs:81` — the case name said "the right area lists the known trees"; now "the tab „Umiejętności” lists the known trees".
- `src/browser/view/item-details.tsx:3` — "the chest and, later, the card of Wiedza take" → "the chest and the card of Wiedza take".
- `src/browser/view/controls/react-tutorial-step.tsx:369` — the comment of `measuredStandingScroll` said "none while a part of its element stands in the window"; now "the better part", naming `laterScroll`.
Found and left (correct): `tests/view/knowledge-view.test.mjs:229` queries `.knowledge-areas` to assert its absence; the *Rationale*/*Rejected* of D-416 and D-44 quote the old areas and stay; the "right area" of `tests/view/character-screen.test.mjs:1419` is Postać's; `guidelines/coding-browser-module.md` lists only some files of the view, so the new modules need no row (many existing ones have none).
Repeated code taken over: none in this step.

## Unread material
- `.runs/task-cycles/wiedza/task.md` lines 60–136 (the answers and *Not chosen* of Q1–Q10 beyond Q1) were not read; the settlements and *Decisions in play* that carry them were.
- `plan.md` slices 1–24 (the slice goals) were not read; read the plan's *Foundation entries*, *Coverage* and *Choices*.
- The Wiedza section of `guidelines/styleguide-browser-view.md` (1660 on) and the old-structure decisions D-282, D-486 were searched for Wiedza words, not read whole.
- The test files were not read, apart from the passages quoted above; their `decision:` lines were checked by `foundation_check.py` (0 errors).

## Searches not found or unclear
- D-482 and D-280 do not cite D-519 by number (the orchestrator's handoff expected they might); no sentence of theirs states what the mark does, so nothing to correct.
- The handoff names D-282 among entries that "name the old screen Wiedza"; a case-insensitive search of D-282 finds no word of Wiedza, so nothing there.

## Defects left uncorrected
none

## Own-work check
Requirement most likely unmet at return: a place that still states the old Wiedza as what holds today. Check: the searches above, then `foundation_check.py` and `check_instructions.py` after the edits and the trees test. Showed: three stale statements, corrected; no further hit.

## Working copies
none made (nothing under `.runs/executor-return/`).
