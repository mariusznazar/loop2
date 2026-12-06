# Executor report — Slice 28 (task cycle `sciany-drabiny`)

**Status:** done with concerns (the concerns are the unread parts of two guideline files, listed under *Unread material*).

**One-line check result:** the two focused runs and `foundation_check.py` pass (exit 0); the full gate was not run, as the handoff says.

## Commits

- `2397e732` — test: the way-on buttons after a completion follow the data's opens, and the screen Mapy counts ten maps of Las (slice 28, D-466, D-188). Branch `task/sciany-drabiny`, base `e88242a0`. Not pushed.

## Files changed

| File | Added | Removed |
|---|---|---|
| `tests/view/end-window-lines.test.mjs` | 15 | 1 |
| `tests/view/maps-screen.test.mjs` | 4 | 2 |

Total: 2 files, 18 insertions, 3 deletions. Worktree is clean after the commit.

### What changed, by expectation and its source

`tests/view/end-window-lines.test.mjs` (test "the way-on buttons after a completion of Las …"):
- New expectation: a completion of Las — głębiej IV gives `[forestClearcut "Otwarte: Las — wyręb →"]`. Source: `src/browser/sim/data/maps.ts`, the rung `forestClearcut` (name "Las — wyręb") has `opensAfter: "forestDeep4"`; D-466 order.
- New expectation: a completion of Pustkowie gives `[wastelandDen "Otwarte: Pustkowie — legowisko →"]`. Source: `maps.ts`, `wastelandDen` has `opensAfter: "wasteland"`; D-466 order.
- New expectation: a completion of Zbocze gives `[slopeRidge "Otwarte: Zbocze — grań →"]`. Source: `maps.ts`, `slopeRidge` has `opensAfter: "slope"`; D-466 order.
- The "opens no map" loop lost `"slope"` and `"wasteland"` (both open a map now); it keeps `"forestLair"` and `"deadZone"`. Those two were not changed. Source: the same `opensAfter` fields.
- Each new block carries a comment naming its source.

`tests/view/maps-screen.test.mjs`:
- `"Las · 0 z 9"` → `"Las · 0 z 10"` in the catalog test "with no map named the catalog holds the open maps alone …". Source: the region field of the data (`maps.ts`): the ten maps with `region: "Las"` (Skraj lasu, Las, Las — głębiej, Las — wataha, Las — głębiej II, Las — głębiej III, Las — głębiej IV, Las — wyręb, Las — matecznik, Las — jar), the same ten as D-466's list. Comment added above the line.
- The D-188 quotation at line 1024 is brought to the current sentence of D-188: "…and the height of the character's backpack (D-64)" instead of "…and the character's carrying capacity".

The other lists of open maps in `maps-screen.test.mjs` (`["Skraj lasu"]`, `["Las"]`, `["Las — głębiej", "Pustkowie"]`, the row hrefs) already matched the data and were not changed.

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| End-window, base (before my edits) | `npm test -- tests/view/end-window-lines.test.mjs` | not captured (output piped to `tail`) | 11 pass, 1 fail: "slope opens no map" got a Zbocze — grań button (the data's `slopeRidge`). Base-failing run of the changed expectation. |
| Maps-screen, base-after-D-188-edit (before the count edit) | `npm test -- tests/view/maps-screen.test.mjs` (output in `.runs/executor-28/maps-run1.txt`) | 1 | 53 pass, 1 fail: expected `["Las · 0 z 9"]`, got `["Las · 0 z 10"]`. |
| Foundation check, before the D-188 fix | `python -B .the-way/elements/common/foundation_check.py` | 1 | `tests/view/maps-screen.test.mjs:1024: the quotation stands in no binding sentence of D-188`, 1 error. |
| End-window, after edits | `npm test -- tests/view/end-window-lines.test.mjs` (`.runs/executor-28/end-window-run2.txt`) | 0 | 12 pass, 0 fail |
| Maps-screen, after edits | `npm test -- tests/view/maps-screen.test.mjs` (`.runs/executor-28/maps-run2.txt`) | 0 | 54 pass, 0 fail |
| Foundation check, after edits | `python -B .the-way/elements/common/foundation_check.py` (`.runs/executor-28/foundation-run2.txt`) | 0 | "0 errors" |
| Prettier | `npx prettier --check` on the two files | 0 | all matched files conform |
| ESLint | `npx eslint` on the two files | 0 | no output |

The quotations left to other slices (D-456, D-64, D-187, D-439, D-468, D-438, and the `trip-transfer` line) were not touched and did not show as errors.

No check was left unrun among those the *Checks* name. The full gate (`npm test` with no file) was not run, per the handoff.

## Own-work check (section 3 of `change/SKILL.md`)

- **Requirement:** the way-on buttons after a completion show the maps the data opens, in the data's order (D-466), and the catalog's region count for Las matches the data; the D-188 quotation matches the decision.
- **Check 1 (the new button expectations can fail):** I changed one new expected text in `end-window-lines.test.mjs` to a wrong value ("Otwarte: Pustkowie — MUTANT →"), ran `npm test -- tests/view/end-window-lines.test.mjs` (`.runs/executor-28/end-window-mutant.txt`): exit 1, 11 pass, 1 fail. I restored the text, and the rerun passed (exit 0, 12 pass; `end-window-run2.txt`). Both runs are recorded above.
- **Check 2 (the count expectation is data-driven):** the base failure "got Las · 0 z 10" (exit 1) is the data's ten Las maps, and the expectation now matches it.
- **Check 3 (the quotation):** the foundation check went from exit 1 to exit 0 on the same line.
- **Not checked:** the order of the three buttons inside the same map (the data gives one opened map each for the three new cases, so no order is tested by them); that is the existing D-466 order case in the forest openers and was already covered.

## Other places that state what changed

- Searched for the count `Las · 0 z 9` and the region-count pattern across `tests/`: `tests/view/catalog-lines.test.mjs`, `tests/view/map-catalog.test.mjs` also carry region counts (`· N z M`). I did not inspect them; they are not in my *Change*, and the handoff does not name them. They were the other slices' work (26b / map catalog). Not changed. Their counts were not run by me, so I do not know whether they pass on this base.
- Searched for "Otwarte: " expectations in `tests/`: the only other place naming opened-map buttons is the `end-window-lines` test I changed; nothing else was edited.
- The D-466 and D-368 texts in `foundations/decisions.md` were read, not changed. No foundation entry was written.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1–509 of 2427. Lines 510–2427 are not read. Reason: the slice changes no screen, style or token; the handoff's rule "read whole" could not be met within my context, and I stopped. This is a gap against the handoff's *Read*.
- `guidelines/testing.md`: read lines 1–173 of 510. Lines 174–510 are not read (the part of the trust-boundary table and the rest of the rules). Reason: context. The rules I relied on (expectations, changing an existing test, expected value sources, behaviour not implementation) are in lines 1–173 and were followed.
- `guidelines/coding.md` and `src/browser/AGENTS.md`: read whole.
- `foundations/decisions.md` D-466 (6362–6376), D-368 (12059–12104 range; read to the end of the D-368 entry), D-188 (9507–9516): read. The plan's Foundation entries row 5 (D-466) and row 29 (D-188) — row 29 was NOT in my handoff, and I did not open `plan.md` (the handoff forbids the record directory's other files). For D-188 I took the words of the current decision in `foundations/decisions.md` line 9509 (the words after "and the height of the character's backpack (D-64)"); `foundation_check.py` accepts them with exit 0. If row 29 words differ from the decision's current text, the orchestrator should check that quotation.
- `foundations/part_map.md:3-33`: read.
- `tests/view/maps-screen.test.mjs:1-60`, `225-305`: read.
- `tests/view/maps-screen.test.mjs:971-1040`: read (the D-188 block).
- `task-cycle/change/SKILL.md` and `slice.md`: read whole.
- `task-cycle/change/ui_check.md` and `walkthrough.md`: not read. Reason: the change alters no screen or user-visible behaviour (test expectations only); section 3 gives them for changes that alter what a screen shows or a behaviour a user sees. I did not check that their trigger is absent in a file; I judged it from the change's content.

## Searches not found or unclear

- Row 29 of the plan's Foundation entries: not in my handoff; not read (see above). The D-188 words were taken from the decision.
- Whether `tests/view/catalog-lines.test.mjs` and `tests/view/map-catalog.test.mjs` region counts pass on this base: not run (outside my *Change*).

## Searches not found or unclear — items for the cycle's process remarks

- The handoff's *Read* rule ("a guideline file your Read names is read whole") was not met for `styleguide-browser-view.md` (lines 510–2427) and `testing.md` (lines 174–510); see *Unread material*.

## Reaches beyond the dispatch

- `foundations/decisions.md` lines 9507–9516 (D-188), to read the current words of the decision: a search for the quoted identifier, then the passage. This is the reach the quotation needed.
- `src/browser/sim/data/maps.ts` (the map ids, `opensAfter` and `region` fields): read by grep to check the data the expectations name. Not a reach into the foundation.

## Working copies

- No worktree or clone was made. `.runs/executor-28/` holds only check outputs (`maps-run1.txt`, `end-window-run2.txt`, `maps-run2.txt`, `foundation-run2.txt`, `end-window-mutant.txt`, `prettier.txt`, `eslint.txt`), in the ignored `.runs/` of the worktree, as the handoff's directory. These are logs, not copies; they stay in place for the orchestrator to read. No file was written to the session scratch directory or the system's temporary directory.

## Choices and adaptations

- **Choice:** the "opens no map" loop only lost the two maps that now open one (`slope`, `wasteland`); I did not add `slopeRidge`, `wastelandDen` or `forestClearcut` to the loop, since they are not in the plan's goal. Cost if wrong: none for correctness; the three new cases already check their openers' buttons. Rejected: adding the three leaves to the loop — it widens the change beyond the plan's wording.
- **Choice:** the three new button expectations are one case each (not one test per map), added in the same test as the existing D-466 cases, which is how the file already groups them. Rejected: new test names — the plan's *Goal* says "the buttons … in the order of the data", which this test already states.
- **Choice:** the comment on the count names the source (the data's region field and D-466), not the decision number only.
- No plan/code mismatch was found (no adaptation of section 4 was needed). No invariant test was changed.
