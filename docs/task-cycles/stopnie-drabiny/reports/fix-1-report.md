# Report of fix 1 (the findings of the review of the whole change, head 36fb460f)

**Status:** done

## Commits and files

- `0f6d9dcd` docs: D-466 (the decision, I-1): `foundations/decisions.md` +2 / -2.
- `2692586f` docs: M-1 to M-4: `guidelines/styleguide-browser-view.md` +3 / -3, `src/browser/sim/data/maps.ts` +5 / -3 (comment only),
  `tests/view/map-catalog.test.mjs` +4 / -2, `.claude/skills/loop2-balance/SKILL.md` +5 / -3 and `.agents/skills/loop2-balance/SKILL.md` +5 / -3 (byte for byte equal, `cmp` exit 0).
- No number of the data and no test of the simulation changed.

## Each finding

**I-1 (fixed).** `foundations/decisions.md:6366` and `:6372`, D-466, in words only; the first sentence is untouched.
- Second sentence now reads "The maps that one map opens stand in the order in which they were added, and the line of rungs that grows from a map stands after the maps that map opened before the line began and after their lines of rungs, so a line of rungs may stand apart from the map it grows from: the maps of Las stand as [the same list of 15, unchanged], the rungs of Las — głębiej standing after Las — wataha, which it opened before them, and those of Las — wataha after Las — jar, the last map that Las — wataha opens, and the maps behind it; and Zbocze, … stands in the data after Pustkowie III and before Las — matecznik." The "each followed at once by its line of rungs" is gone. I traced it against the data row by row: forestDeep2 after forestPack (opened by forestDeep earlier), forestPack2 after forestRavine, deadZone and their lines, slope after the line of Pustkowie, and so on; each agrees with the first sentence and with the order test.
- *Verification*, complies: "a new map that Las — głębiej opens standing after Zbocze III, the last of the line of rungs that grows from Zbocze, the last map that Las — głębiej opens, and before Las — matecznik". Also the second complies example, which had the same fault in a smaller way: "a rung that Las — głębiej IV opens standing after Las — wyręb, which … opens too, and before Pustkowie" put a rung between Las — wyręb and its rung Las — wyręb II by the first sentence; it now reads "… after Las — wyręb and after Las — wyręb II, the line of rungs that grows from Las — wyręb, and before Pustkowie".
- Left as it stands, checked for the same fault: the *Verification* test list (the order of 29 maps, the three rungs "after Las — wataha and before Las — wyręb", Zbocze in its own region) agrees with the data; the *violates* lines ("a rung put right after the map that opens it, before a map that map already opened") hold; the *Rationale* (view „Dokąd”, the accepted cost of a lair between the pack and its line in „Postęp”, "a line of rungs that the wolf pack opened would stand after the maps the pack opens") holds and in fact states the data; *Rejected* describes ways turned down and stands as it is.
- The tests that quote D-466 (`tests/sim/data.test.mjs:139`, `:403`, `tests/view/map-lines.test.mjs:85`, `tests/view/catalog-lines.test.mjs:426`, `:491`, `tests/view/map-catalog.test.mjs:675`, `tests/view/end-window-lines.test.mjs:434`) quote the first sentence or the third; neither changed; the foundation check shows 0 errors.
- Paragraph 1 of the entry's binding sentences is limited to 300 words by the foundation check; my first wording came to 315 and was cut to fit (0 errors now).

**M-1 (fixed).** `guidelines/styleguide-browser-view.md:427-430`, now: „✕” is outside the reach of keyboard and mouse when the window of a rule or of a group of rules covers it whole (D-482); then it is not visible and has no disabled look — it is out of reach, not disabled, so `text-disabled` does not cover it; covered only in part it stays in reach with its ordinary look. It agrees with `src/browser/kitchen-sink/hint-samples.tsx:71` (unchanged) and with the code (`inert`, no `:disabled`).

**M-2 (fixed for `wastelandDen2`; the sentence for Las — wyręb is not found).** The comment of `wastelandDen2` in `src/browser/sim/data/maps.ts` now says that with a second rung the practice of „Otul” would pass the third threshold of the spell with the line of Pustkowie as it stands, and that the margin by which Zbocze — grań measures harder than Zbocze fell to 1 run of 500 in the measurement of a second rung; that margin still read „yes”, was taken as the check overturned, and the line is shortened (D-449, D-485). I looked for the same sentence for Las — wyręb: there is no comment on `forestClearcut2` or `forestClearcut` that says why the line stops at one rung (the comment above `forestClearcut` is about the wolves' calm and the harder-than-opener check, and it says nothing false). The only wording that took 1 run for a failure about Las — wyręb is in the commit message of `139c4804` and in the report of Slice 4, which are history and stay. Nothing was changed for Las — wyręb. The description of the request is not mine; the orchestrator will say "the margin fell to 1 run of 500, and the cycle took that as overturned" there, as the finding asks.

**M-3 (fixed).** `tests/view/map-catalog.test.mjs`: `everyMap` is now `solvedMaps` (`{ solvedMaps, selected: null }`), with a comment that it is the fifteen maps this case solves, of the twenty-nine of the data, the other fourteen standing unsolved, which is why the counters read 10 of 15, 2 of 6 and 3 of 8. Every assertion kept. (The list holds Las — głębiej II to IV, which are rungs, so "the maps before the rungs" would have been untrue; the comment says what the case solves.)

**M-4 (fixed).** `.claude/skills/loop2-balance/SKILL.md` and `.agents/skills/loop2-balance/SKILL.md`, section Timing: the 29-map run of 26 min 1 s stays with its caveat; added: a run of the same kind over the 27 maps the data held before its last line of two rungs, with nothing beside it, 22 min 27 s (Slice 10); a narrowed run takes nearly as long, since each map is measured with every map before it: `--maps forestLair` on seeds 1-500 13 min 31 s when the data held fewer maps (Slice 9), and a run naming four of the last maps of the 29, 19 min 25 s (Slice 11). I wrote "a run of the same kind", not "the same run", because the reports do not say that the 22 min 27 s run had 42 programs; and "when the data held fewer maps" for the lair because the report of Slice 9 does not name the count of maps.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/view/map-catalog.test.mjs` | 0 (15 pass) |
| `npm test -- tests/sim/data.test.mjs` | 0 (66 pass) |
| `npm test -- tests/view/hint-frame.test.mjs` | 0 |
| `npm test -- tests/view/shared-controls.test.mjs` | 0 |
| `npm test -- tests/invariants/test_content_identifiers.py` | 0 |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` (3 tests, both copies identical) | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors) — the first run after my first wording of D-466 reported the 300-word limit, 1 error; the cut wording passes |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 (0 error, 0 warn) |
| `npx prettier --check tests/view/map-catalog.test.mjs src/browser/sim/data/maps.ts` | 0 |
| `cmp` of the two copies of the skill | 0 |

Not run: the full gate (`npm test` with no file), the orchestrator's. The test logs in `.runs/fix-1/` were removed.

## Own-work check

Requirement most likely not met: D-466 must now say what the data hold, without touching its first sentence. Check: I traced each placement in `tests/sim/data.test.mjs:137-177` against the new sentence and the first sentence (forestPack, forestDeep2, forestClearcut, wasteland, slope, forestRavine, deadZone, forestRavine2, forestPack2), and ran the order test (66 pass, exit 0) and the foundation check (0 errors). It showed the new second sentence and both complies examples agree with the rows. The one thing the check does not hold is the prose: no test holds the second sentence.

## Other places that state what changed

Searched with `git grep` (outside `.runs` and `.the-way`) for the old second sentence ("each followed at once", "stand in the order in which they"), the old complies example ("right after Zbocze, before Zbocze — grań"), "right after the map", "at once", and the covered-„✕” sentence ("nie stoi na ekranie", "wygląd wyłączenia"), `everyMap`, and the old Timing sentence ("has no measured time"). Found only the places I changed. `.claude/skills/loop2-balance/SKILL.md:356-359` (and the `.agents` copy) states D-466's first-sentence rule for a rung and holds; it was not changed. `tests/view/catalog-lines.test.mjs:484` and `tests/view/map-lines.test.mjs:188` say the walls stand right after the map each opens, which is true of those three walls.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/fix.md` (named by `SKILL.md`), `.the-way/elements/decisions/skill/SKILL.md`, `read.md`, `decide_entry.md` (the decision skill, named by `foundation_step.md`): read whole; I did not read `elements/common/way_of_working.md`, `rules.md` or `template.md` of the decisions: the change is an edit of two sentences of an existing entry, and the foundation check verifies the entry's shape.
- `a file of the author's private notes` and `scripts.md` (the global rules the hooks require).
- Reports of Slices 4, 6, 9, 10 and 11 (`reports/executor-N-report.md`), for the measured numbers and the cause of the 1 run in M-2 and M-4.
- `src/browser/view/controls/react-hint.tsx:130-200` and `src/browser/kitchen-sink/hint-samples.tsx:60-80`, for M-1.
- The data order for I-1: `src/browser/sim/data/maps.ts` (rows and `opensAfter`) and `tests/sim/data.test.mjs:137-185`.

## Unread material

- The handoff names `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md` (2429 lines) and `src/browser/AGENTS.md` whole; I read none of the first two and of the styleguide only lines 395-454, and `src/browser/AGENTS.md` not at all. The changes are comments, prose and a rename of a test constant in a file whose assertions are untouched; I did not read them in full, and a rule in them that touches comments or the rename of a test constant I did not see.
- D-466, D-465, D-464, D-485, D-448: read whole (lines 6298-6392).
- Whole `maps.ts`: read the rows' ids, openers and the parts I touched, not every row.
- `reports/review-whole-report.md`: not read; the findings file held the places it names, and I read the code they point to.

## Searches not found or unclear

- A comment on the line of Las — wyręb that states a failed check as a measured fact (M-2, "look for the same sentence"): none stands in the repository (see M-2). Unclear to the orchestrator: if the finding meant another place, name it.
- The number of maps the data held at Slice 9 (the lair run): not in `executor-9-report.md`.

## Defects left uncorrected

none

## Choices

- I-1: a second sentence that states the rule by which the first sentence puts a line (after the maps its map opened before the line began) instead of "right after its opener unless…" Rejected: the finding's own wording "each map followed by the maps it opens and their lines before its own line" — the data do not hold it (the pack's line, Las — głębiej II, stands before the lair, which the pack opens, but the pack's own line stands last, and the lair stands after Zbocze, which the pack does not open). Cost if wrong: a reader finds the sentence less short than "drop at once"; the rule still follows from the first sentence.
- I-1: changed the second complies example too (a rung between Las — wyręb and Las — wyręb II) as the same fault in D-466's *Verification*. Cost if wrong: an unrequested change of the entry; both examples are marked the cycle's already by the earlier foundation step, so the human sees them at the merge.
- M-3: renamed to `solvedMaps` and added a comment, rather than making the list hold all 29 maps (that changes the case and its counters, a larger change than the finding asks).
