# Slice 3 report

**Status:** done

**Commit:** `b1d7af23` (base `e0b3f980`), on `task/przewodnik-reguly-ogolne`.

**Files changed:** `foundations/decisions.md` only (+43 / -17 approx.; D-39, D-40, D-133, D-271, D-320, D-322, D-365 edited, D-512 added).

## What was moved (entries marked)

| Entry | Mark | English meaning | Meaning in the task's language (Polish) |
|---|---|---|---|
| D-320 (edited) | `row 2` | The badge over the mage's head keeps its icon in `text-strong` and the fill of its bar in `positive` (3:1 against what it stands on) on a track in `highlight`; it narrows D-39 and D-40. | Plakietka nad głową maga trzyma ikonę w `text-strong`, a wypełnienie paska w `positive` (3:1 wobec tła) na torze w `highlight`; zawęża D-39 i D-40. |
| D-365 (edited) | `row 2` | The icon flying to the mage stands in `text-strong` on its plaque in `panel`; it narrows D-40. | Ikona lecąca do maga stoi w `text-strong` na plakietce w `panel`; zawęża D-40. |
| D-133 (edited) | `row 2` | The bar of a requirement has its track in `highlight`, its fill in `positive` with 3:1 once met and in `text` while not met; narrows D-39 and D-40. | Pasek wymagania ma tor w `highlight`, wypełnienie w `positive` z progiem 3:1, gdy spełnione, i w `text`, gdy nie; zawęża D-39 i D-40. |
| D-322 (edited) | `row 2` | The frame of the plaque of a discovery stands in `discovery` with 3:1 against `panel`; narrows D-39. | Ramka plakietki odkrycia stoi w `discovery` z progiem 3:1 wobec `panel`; zawęża D-39. |
| D-512 (new) | `the cycle's` | The icons of the drawing of the game map, on `tile-revealed`, stand in `text-strong` though they are no text; narrows D-40. | Ikony rysunku mapy gry, na `tile-revealed`, stoją w `text-strong`, choć nie są tekstem; zawęża D-40. |

D-512 is the only decision marked `the cycle's`. Added pair for it (word for word): complies: "the icon of a resource on a revealed tile drawn as a mask in `text-strong`, as the icon in the badge over the mage's head is"; violates: "the icon of a resource on a revealed tile drawn in `text`". Its *Rejected* moved from D-40 (the icons in `text`, 3.27:1 against 4.39:1).

D-39 keeps "`warning` stands in no progress bar" (now the opening sentence of its second paragraph, before the „Odbierz” sentence which a later slice moves). D-40 keeps the tree-bar sentence word for word (its quotation at `tests/view/character-screen.test.mjs:1564` stays valid). D-271 reference "(D-39)" -> "(D-320)". D-39 *Rationale* "as the bar of a met requirement does" gained "(D-133)" and its *Rejected* "one sentence of D-40" for the requirement bar became "one sentence of D-133". No decision of D-42, D-43, D-46, D-274, D-499, D-500 changed.

Moved with the sentences: reasons (D-39 on the mage's bar, requirement bar and plaque; D-40 on the badge, requirement track, icons of the map), the rejected ways (D-39: fill in `text-strong`, requirement bar always green - D-320 and D-133 already held the same ways, so not duplicated; D-40: icon in `text`, icons of the map in `text`), the `complies`/`violates` examples. D-40's rejected "icon and bar straight on the picture" and "icon in the badge in `text`" were already in D-320's *Rejected* and were dropped from D-40, not copied.

## Search of the foundation for the icons of the drawing of the map (WAY-33)

Searched `foundations/decisions.md` by "drawing of the map", "terrain drawing", "tile-revealed", `text-strong`, and headings with map/tile/icon/draw. Candidates read: D-41 (roles of the terrain grid - says what `tile-revealed` means, a role-meaning decision, not a decision of the look of the drawing), D-19 (interaction of the drawing, a click/hover), D-125 (what the drawing shows of the undiscovered), D-27 (source of icons), D-43 (values; keeps its sentence on the mask and `text-strong` where no text stands, out of scope). None answers which role the icons take, so a new decision D-512 was written (in "Screen of a map run and the end-of-run window", after D-509, beside D-19), deriving from D-41 and narrowing D-40.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` before the change (base): 32 errors, all lines `decision:` of tests; after: 37 errors, the same 32 plus exactly `tests/view/run-header.test.mjs:626`, `:627`, `:679`, `tests/view/scene.test.mjs:987`, `tests/view/world-area.test.mjs:750`. No word-limit or other error. Exit code was non-zero (errors reported); the output was read, not the code.
- The 32 older lines belong to the earlier lists (the base's errors the earlier slices left: lines citing D-39, D-40, D-44 and D-311 of the body row, the destructive buttons and the rest; I did not open `foundation-entries-report.md`, `slice-1-report.md` and `slice-2-report.md`, so I did not match them one by one - they were present before my change and none of them concerns the sentences I moved). The 5 new ones are this slice's *Goal*: run-header 626/627/679 repaired by Slice 24, scene 987 and world-area 750 by Slice 23.
- `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n 'progress\s+bar\s+over\s+the\s+mage'`: no match. `requirement\s+of\s+the\s+solving\s+condition\s+in\s+the\s+header`: a comment `src/browser/view/status-row.ts:40` and the three test lines above; none in a binding sentence of D-39 or D-40. `plaque\s+of\s+a\s+discovery\s+in\s+the\s+scene`: D-42 and D-43 (out of scope, stay), `tests/view/headquarters-screen.test.mjs:1748` (line of D-42); none in D-39 or D-40.

## Own-work check

Requirement most likely unmet: "no meaning of the binding sentences is lost" and the ≤300/≤600-word limits. Check: re-read each moved sentence against the receiving decision (badge on `panel`, icon `text-strong`, bar fill `positive`, track `highlight`, 3:1 threshold -> D-320; flying plaque `panel` and icon `text-strong` -> D-365; track `highlight`, fill `positive` with 3:1 / `text` -> D-133; frame `discovery` with 3:1 against `panel` -> D-322; icons of the map on `tile-revealed` -> D-512); and the foundation check, which counts words and sentences of every altered decision: no excess reported.

## Walk through the running product

This slice alters no behaviour a user sees: only entries of the decision log change.

## Other places that state what changed

Searched the three phrases above and `D-39`/`D-40` near badge, mage, plaque and "icons of the drawing" in all tracked files but `.the-way`, `foundations/decisions.md` and tests. Changed (inside my Change): D-271's reference, D-39's *Rationale* and *Rejected* references. Named, not changed (outside my Change or out of scope): the lines `decision:` listed above; `foundations/invariants.md` `design-token-contrast` *Derives from* (D-39 · D-40 · ... · D-509) - the thresholds of D-320, D-133, D-322 are pairs of `positive` against `highlight` and `discovery` against `panel` that the invariant already holds through D-39, D-40, D-42, so no condition moved and the plan gives To do 11 to Slices 1 and 4; I left it and did not name the invariant in the new *Verification* fields. `foundations/decisions.md` near line 12332: a *Rejected* of the decision of the header row says "(D-39, D-40)" for the colours; it stays as a record of a rejected way. Test comments and `guidelines/` hold no reference to the moved sentences found by the searches. No code was taken over.

## Choices

- D-512 as a new decision rather than a paragraph in D-41: D-41 is a decision of the meaning of roles (it would have to narrow D-40 itself and carry tests of its own); cost if wrong: one decision more, easy to merge into D-41.
- The *Verification* of the receiving decisions carries pairs of examples and no new `tests:` items for the moved parts, as D-509 does, since the lines `decision:` of those tests stand only after Slices 23 and 24; those slices (To do 7) name the tests then.
- D-39's remaining violates example "the progress bar over the mage's head filled in `warning`" became "a progress bar filled in `warning`" so that it names no place.
- Slice 3 of the plan pointed at ranges that moved; found every decision by heading.

## Reaches beyond the dispatch

None beyond one search of `foundations/invariants.md:498-507` (the plan names it in its Read for the slice's neighbours; the handoff listed no range), and the plan's table of To do 11 (one `grep` line in `plan.md` on `design-token-contrast`) to confirm which slices own it.

## Working copies

None remain. `.runs/executor-3/` held only two text files of the check output; removed.

## Unread material

`.the-way/elements/common/way_of_working.md`, `.the-way/elements/common/rules.md`, the decisions template and the SKILL files were read whole. D-19, D-271 read in the parts needed (D-19 whole, D-271 only the paragraph holding the reference and its start); D-43, D-365, D-322, D-133, D-320 whole; D-39 and D-40 whole. D-508 and the diffs `ef4be9f1`/`e0b3f980` read in part (D-508 whole, D-509 to D-511 whole, the diff only at its start). The earlier stages' reports (`foundation-entries-report.md`, `slice-1-report.md`, `slice-2-report.md`) were not read, so the 32 older error lines are not matched to them one by one.

## Searches not found or unclear

- No decision answering the look (the colour) of the icons of the drawing of the map was found; D-512 written (see above).
- The handoff says the 32 older foundation-check lines belong to the earlier stages' lists; that could not be checked here since those reports were not named for reading - they were all present on the base before my change.
