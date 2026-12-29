PASS 76fa8504bd5df7a168a75141d872f84e0919415c

Review of the return step, `918dd8463..76fa8504b` (b90254e73, 76fa8504b; 11 files, +62/-61), and of the fourth merge of main below it (13ec83867, 918dd8463). Both are sound. No blocking finding, 3 Minor within the task, 0 out of scope.

## Findings

### Critical

none

### Important

none

### Minor (all within the task)

1. **Two *Verification* lines call parts unchecked that tests hold.** `foundations/decisions.md`, commit b90254e73. The step is to leave as unchecked only what no test holds.
   - D-469: "or that they mark the breastplate neither for binding nor for sharpening". `tests/sim/furnace-things.test.mjs`, "the breastplate is armour of its own…", compares the whole row of the breastplate, so a mark of either would fail it; `tests/sim/mending.test.mjs` also writes out every item with the mark of sharpening. The clause can go.
   - D-456: "or any of this for the iron pickaxe". That it fits the main hand is held by `tests/sim/gear-state.test.mjs` and by the whole row in `furnace-things.test.mjs`, which has no weapon either. Left unchecked are „Kopnij” and „Odskocz” with it in the hand, and a weapon taking its place.

   The lines err towards caution, so no part goes unwatched.
2. **No decision gives the words of wear of the breastplate.** D-467 gives them for each kind of piece (weapon, hatchet, clothing, shield, flint, lantern) and sends to D-957 for the pickaxe, where the step added the iron pickaxe. „Napierśnik — {n}/{limit} ciosów, zdejmuje {r} obrażeń, −{p} % chłodu” stands in the code (`src/browser/view/gear-lines.ts`), in tests and now in the styleguide, whose reason cites D-467, which does not name it. The decision is silent and not false. One sentence in D-467 would complete it.
3. **"In that step" has lost what it points at.** D-71, "The breastplate (D-1021) wears by blows alone and bears no minute in that step." The paragraph before it is about the lantern and names no step; the step of the body is several paragraphs up. "In the step of the body" reads without searching. The quotation in `tests/sim/breastplate.test.mjs` would change with it.

## What was judged and holds

**Return step**

- Each new sentence agrees with the code and with the task: D-58 (one cap), D-71 (no minute), D-340, D-456, D-469, D-479 (both makings grow „Praca przy piecu” alone), D-540, D-561, D-711, D-957, and D-998. The last also carries the task's point 10, that who lit a furnace earlier gets both things at the next lighting.
- Sentences were added and not rewritten, so no quotation of a test changed. Each has its *Rejected* clause "what was weighed is unknown", as WAY-428 asks of a sentence the cycle writes on its own.
- The parts taken out of *Verification* are held by tests I opened: the distance of ore (D-24, `furnace-distance.test.mjs`), the work of the iron pickaxe (D-953, `iron-pickaxe.test.mjs`), the numbers of „Czas palenia pieca” (D-376, `data.test.mjs:932`), and every part of D-1021 (`breastplate.test.mjs`, `furnace-things.test.mjs`).
- D-450 now reads `none` in place of its old description of tests. I compared each of its binding sentences with the `decision:` lines of the tests: each is quoted by at least one.
- What is still called unchecked in D-340, D-481 and D-957 is so: no test names „Żelazny kilof pękł”, „Napierśnik pękł” or the words of wear of an iron pickaxe.
- The new `decision:` lines stand at tests that hold what they quote. The changes in `src/` are comments alone, and they are right. The example in the styleguide, „Napierśnik — 30/40 ciosów, zdejmuje 2 obrażenia, −10 % chłodu”, is what the code writes.

**Fourth merge**

- 13ec83867 changes nothing but the number, compared line by line. D-1021 was the first free one. Every D-1019 and D-1020 at the head is main's (the window that introduces an archetype, the rules a character will not carry out), and no number stands twice.
- 918dd8463 has no difference from the automatic merge, and origin/main (b36ae9aa2) is contained in it whole. Against main's list of decisions the branch adds D-1021 and rewords the question of D-956, as before.
- The saved game version stays 39. The tests of main's new files pass together with this task's items.

## Declined to judge

- D-340 does not say where the entry of a broken breastplate stands among those of a fight; D-380 and D-995 name the reforging of the sword only. The author's report names them; they are silent and not false.
- `tests/view/program-editor.test.mjs:1556`, "the four made items of the catalog": stale before this task.

## Checks run

| Check | Exit | Result |
|---|---|---|
| `git rev-parse HEAD`; `git status --short` | 0 | 76fa8504b; clean before and after |
| `npm run typecheck`; `npm run build` | 0; 0 | |
| `node --test --test-concurrency=2`, through heavy.py: the 7 changed test files, and those of the parts named above and of main's new rules and windows | - | 293 pass, 0 fail, 14 s (exit code hidden by the filter of the output) |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors, every quotation of a decision compared |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 errors, 0 warnings |
| `python -B scripts/test.py tests/quality/test_styleguide_length.py` | - | 2 pass (exit code hidden as above) |
| `npx prettier --check`, `npx eslint` on the changed code and test files | - ; 0 | clean |
| `git show --remerge-diff 918dd8463` | 0 | empty |

**Not run:** the full gate and everything else (focused checks only; CI on the request is the final gate). The author of merge 4 ran all of `tests/sim` and `tests/view`: 7961 pass. No browser walk: the step changes nothing a user sees.

No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/template.md`, for *Verification* and *Rejected*.
- D-467 and D-470 to D-473, D-475, D-461, D-120, D-144 and D-997, as neighbours that might state what the change altered.

## Working copies

none. No command of mine is left queued or running.

**Unread material:** `reports/return-handoff.md` read with long lines cut. Of the entries the step changes, *Rationale* and *Rejected* read in the diff only. Of `guidelines/styleguide-browser-view.md` only the changed lines.

**Searches not found or unclear:** none
