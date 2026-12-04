# Report — return step of correction 1, task katalog-przedmiotow

**Status:** done

Nothing needed correcting. No file changed and no commit made; the branch `task/katalog-przedmiotow` stays at `e6c8ae641375466e85ddfdcdedea453b6b15802c`, the worktree is clean, nothing pushed. Range covered: `d1a226367e12fbae5ef695a9086269d427a1a1d0..e6c8ae641375466e85ddfdcdedea453b6b15802c`.

## Entries compared with the code

| Entry | What was compared | Verdict |
|---|---|---|
| D-199 (changed by the correction) | the sentence on the preview of „Szybki posiłek” against `rankValue` (`src/browser/view/character-skills.ts`, „do ” where `atMost` and value above 0) and the mark on `quickMeal` alone (`src/browser/sim/data/skills.ts:340`); the tests clause of *Verification* against the case of `tests/view/character-skills.test.mjs` (ranks 0 to 3); *Rationale* and *Rejected* (floor of one minute, a mushroom of 3 minutes) against `MINIMUM_ACTION_MINUTES` (`src/browser/sim/skills.ts:152`) and `src/browser/sim/data/items.ts:256`; its pair of examples | matches; the correction's tests hold no part of the pair, so the pair stays |
| D-416 (changed) | the sentence on the line of steps against `stepValues` (`src/browser/view/knowledge-lines.ts:161-164`, reads `rankValue`); the tests clause against the case of `tests/view/knowledge-lines.test.mjs`; the pair of examples | matches; the pair stays |
| D-467 (changed) | both forms „{n}/{limit}” against `wearWords` and `pieceWords` (`src/browser/view/gear-lines.ts`); the examples „14/20”, „16/22” against the view tests that hold them; *Rationale*, *Rejected* | matches |
| D-461, D-471 (dispatched) | state that the numbers of a piece stand and count at the piece, no form of the words | match, unaffected |
| D-379 | effect „Szybki posiłek” −1 minute of „Zjedz” with every food; its *Verification* | matches; the effect is unchanged by the range |
| D-374 | floor of one game minute, on which the „do” of D-199 rests | matches |
| D-380 | the repair refusal „za małe zużycie: {n} z 10 ciosów”, passage found by search | unchanged by the range and by choice Q-45 |
| D-475 | the chest list of Siedziba names each piece „with its numbers”, no form of the words | matches |

## Search of its own

Over all five foundation files, by the names and words the change's code adds: `atMost`, „skrócenia”, „Szybki posiłek”, `quickMeal`, `preview`, „po kupnie”, „lines of steps”, „ciosów”, `{limit}`, a count worded „{n} z/ze {m}” (line breaks included), wear and shield words („% chłodu”, „zdejmuje …”, „numbers of a piece”), and the forms of „wear”. No entry beyond those above states what the range altered. The remaining counts with „z” in the decision log are the refusal of D-380, the nature-energy refusal (D-177, D-310), the minutes of an action (D-334), judgings (D-329, D-439, D-440), D-217, D-327, D-368 and D-464; none is the wear of a worn piece.

## Part map

The entries of `browser-view` and of `simulation` (the range touches `src/browser/sim/data/skills.ts`) still match: no file added, removed or moved, no responsibility, dependency or trust boundary changed. No change.

## What the step writes, and where each settlement stands

The step writes no settlement.

- **Environment facts:** none. The range rests on no source outside the product that the foundation does not hold; what D-467 and D-199 say of Polish wording is the reason of a choice, from the human's remarks, and no source was read for it.
- **Glossary:** none. The range adds no word in a meaning a reader of the field would not give it (`atMost` is a field of the data).
- **Invariants:** none; no task, decision or remark sets a new rule of that kind.
- **Rows of *Settlements to record*:** the range makes none newly true and changes the meaning of none; rows 8 (wear seen on Postać, style guide) and 9 (D-379) read as before.
- **Projected entries:** none concerns the correction.
- **Choices that bind after the merge,** each already in its place:
  - Q-45 (which lines take `{n}/{limit}`): the weapon in the main hand in D-467; the words of every piece kept piece by piece, garment and shield included, in `guidelines/styleguide-browser-view.md` (lines 1280-1289, 1779-1781, 2052-2053); the refusal that keeps „z” in D-380.
  - Q-46 („do ” above 0, „0 min skrócenia” at no rank): D-199.
  - Q-47 (both readers): D-199 and D-416.
  - The mark `atMost` in the data, read by the view, is a way of making these; it stands in the doc comment of the field and takes no entry.

## Files changed and commits

none · none

## Checks

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, 0 errors.
- `npm test -- tests/view/character-skills.test.mjs` — exit 0, 12 pass.
- `npm test -- tests/view/knowledge-lines.test.mjs` — exit 0, 6 pass.
- `npm test -- tests/view/gear-lines.test.mjs` — exit 0, 12 pass.

Not run: the full `npm test` (the handoff forbids it); CI (nothing pushed); the other focused tests and the instruction-file check (this step changed nothing; the reports of the correction and its review give their runs).

## Own-work check

Requirement most likely missed: that no entry or part of the foundation still says the former wording of what the correction altered (WAY-11). Check: the search above for a count worded with „z” across the foundation, each hit read in its context. It showed only the counts listed above and the quotation of the former form in D-467's *Rejected*.

No walk: the step alters no behaviour.

## Reach beyond the dispatch

- `foundations/decisions.md`: D-379 whole, D-374 whole (with D-377 and D-378, which stood in the same read), D-475 whole — to compare the effect, the floor and the chest list with the code; passages of the other hits of the searches.
- `foundations/part_map.md`: the entry of `simulation` — the range touches a file of that part.
- `foundations/glossary.md` (headings, the line of „gear”), `invariants.md`, `environment_facts.md` (first entries) — the step's own search and the kind of fact the last holds.
- `.the-way/elements/glossary/template.md`, lines 1-60, and the passage on *Relations* of `.the-way/elements/decisions/template.md` — to judge whether a word takes an entry and whether D-199 or D-416 lacks a relation (none judged missing).
- Passages of `src/browser/sim/data/items.ts`, `src/browser/sim/skills.ts`, the view tests and the style guide found by search — the comparison with the code.
- `a private note of the author` and `scripts.md` — the user's rules for a search and a script.

## Working copies

`.runs/return-correction-1/` (logs of the checks and one text file of search contexts); removed. No worktree, clone or screenshot made.

## Other places that state what changed

none (the step altered nothing).

## Unread material

- The frozen task: read from the heading *Decisions in play* to its end (lines 179-263), which holds both dispatched sections; the rest not read.
- `guidelines/testing.md` and `guidelines/coding.md`: not read, since they were dispatched for a change of a test's `decision:` line and none was made.
- Of the task's *Decisions in play*, the entries the correction does not touch were not compared again; the return step of the task covers them.
- The `SKILL.md` of the elements: not read, since no entry was written.

## Searches not found or unclear

none

## Choices

- D-199 and D-416 got no new link in *Relations* to D-374 or D-379. Rejected: adding `derives from D-374` to D-199, whose *Rationale* rests on the floor of one minute. The preview sentence serves no higher decision by that floor as a relation is defined, and the text matches the code either way. Cost if wrong: one link in one entry.
