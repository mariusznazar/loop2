PASS 453c9cb8c79414c2aaa99eca6d9aecda43ae5e93

Review of the return step, range `f91b3e28a..453c9cb8c` (one commit, 8 files, 20 insertions, 19 deletions). HEAD is the head given; the tree is clean.

## Findings

Critical: none. Important: none. Blocking: 0.

### Minor

1. **Three comments the commit rewrites speak of all the craftsman's order maps, but leave out the three maps with a furnace.**
   - Places:
     - `tests/view/end-window-lines.test.mjs:494-495`: "each other order map of the craftsman its rung alone".
     - `src/browser/sim/data/map-rows-orders.ts:2-3`: "The rows of the order maps of the craftsman ...", with Zbocze — hala named as the one that stands elsewhere.
     - `src/browser/sim/data/maps.ts:657-658`: "The order maps of the craftsman; Zbocze ... opens each (D-542) but Las — młodnik".
   - What is wrong: by the glossary (`foundations/glossary.md:436`, "order map") a map that asks for pieces made on it is an order map. `slopeFurnace`, `slopeLong` and `slopeForge` ask for such pieces through `madeHere` and are measured by the craftsman (`src/browser/sim/data/map-rows-furnace.ts:34, 43, 70, 79, 105, 120`). They stand in another file, Zbocze does not open them, and `slopeFurnace` opens two maps, neither of them its rung.
   - Why it matters: the step applies the glossary's meaning to Zbocze — hala and stops short of the furnace maps, so a reader looking for every order map of the craftsman misses a file. The looseness stood before the commit ("the order maps", "each other order map"); naming hala as the one exception makes the head comment read as complete. No code, assertion or measurement rests on it.
   - Remedy: say "that Zbocze opens" in the test comment, as the commit does elsewhere, and name the furnace maps' file in the two data comments.
   - Evidence: the lines above, and `tests/sim/data.test.mjs`, `openedBy("slopeFurnace")` is `["slopeLong", "slopeForge"]`.

### Out of scope

None beyond the lines of the next section.

## What was judged

- **The commit's kind.** The changed lines of `src/` are comments only (filtered diff: no other line). In the tests only comments and two test names change; no assertion and no expected value. No invariant test is changed.
- **The skill `loop2-balance`.** The corrected sentence is true: the opener's character is of the archetype the map's data name, `slopeAlp` names none, so its opener is measured by the mage, and the craftsman's order maps that Zbocze opens are measured by the craftsman. Both copies are identical.
- **Entries the change writes.** D-466 agrees with the data: `slopeAlp` stands after `slopeGully2` and before `slopeFurnace`, and `slope` opens it last. Row 1 of *Settlements to record* stands there, and the *Rationale* says the answer is unconfirmed. The *Verification* of D-542, D-1290 and D-1291 names Zbocze — hala, and the tests named do run on it.
- **Parts and their checks (WAY-419).** I opened the tests the author's report gives. Each part of the two sentences of D-466 is held: the order by the whole list in `tests/sim/data.test.mjs` and by the slice in `tests/sim/ore-maps.test.mjs`, the openers and "the last map that Zbocze opened before it" by the ordered lists of `openedBy`.
- **Other places that state what changed.** My own search (order map, wall of the dishes, `forestSaplings` / młodnik, lantern, craftsman's maps, what Zbocze opens and counts of its maps) over the foundation, guidelines, skills, `src` and `tests` found no further stale place save finding 1.
- **New entries.** None is missing: no new source outside the product, no new word, no reserved choice.
- **Guidelines.** The comments comply with "Comments" of `guidelines/coding.md`; no rule of `guidelines/testing.md` on changing a test is reached, as no expectation changes.
- **The author's own-work check and walk.** The step alters nothing a user sees, so no walk is due for it.

## Declined to judge

- D-1291: tests hold only that the texts name no dish, not that they name the trouble, and *Verification* does not say so. The binding sentence is not this change's and the gap was there for Las — młodnik; the author's report names it for the request's list.
- The comment of `tests/view/scene-frost-contrast.test.mjs` that the author calls inaccurate for Las — młodnik as well: not touched by this range and left by the author for the request's list.
- The measurements of the acceptance criteria: the handoff sets them aside as passed on GitHub.

## Checks

| Check | Result |
|---|---|
| `node --test --test-concurrency=2` on `tests/sim/`: `data`, `furnace-map`, `ore-maps`, `order-data`, `kept-out-items`, `archetype-meeting`; `tests/view/`: `catalog-lines`, `map-lines`, `end-window-lines` (9.8 GB free) | 201 pass, 0 fail |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 error, 0 warn |
| `prettier --check` and `eslint` on the 6 changed code and test files | clean, exit 0 |
| `cmp` of the two copies of the skill `loop2-balance` | identical |
| `git -C .the-way rev-parse HEAD` against the gitlink | same commit, d1746f451 |

Not run: the full gate and `tests/quality`, left to CI by the handoff. No test was broken on purpose: the range changes no assertion. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- D-466, D-542, D-1290, D-1291, D-448, D-541, D-136 and D-1292 in `foundations/decisions.md`: the entries the change writes and those its comments cite.
- The glossary entry "order map": the author's correction rests on it.
- `guidelines/coding.md`, `guidelines/coding-content-data.md`, `guidelines/testing.md`: the rules for the changed files.
- The diff of the whole branch for `foundations`, `guidelines` and `src`: the entries were written before the range.
- `src/browser/sim/data/map-rows-ore.ts` and `map-rows-furnace.ts`, and the skills `loop2-balance` and `loop2-scene-art`, passages: to test the wording against the data.

## Working copies

None made; `.runs/review-return/` was not created.

## Unread material

- `guidelines/coding.md`: read its list of rules and the section "Comments", not whole.
- `guidelines/testing.md`: read about the first third, up to the table of trust boundaries, not whole.
- D-136 and D-541: long lines cut at 1500 characters, so the end of *Rejected* of D-136 was not read.

## Searches not found or unclear

none
