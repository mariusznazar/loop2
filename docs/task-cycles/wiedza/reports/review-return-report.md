FAIL bbe2bb7b6277f29795ebaba340ed49c6010bc946

# Review of the return step — wiedza

Range `ff5ecc5d..bbe2bb7b` (one commit, `bbe2bb7b`), `git rev-parse HEAD` = `bbe2bb7b6277f29795ebaba340ed49c6010bc946`, as given. The three edits of the range (a test name in `tests/view/knowledge-trees.test.mjs:81`, the module comment of `src/browser/view/item-details.tsx:3`, the comment of `measuredStandingScroll` in `src/browser/view/controls/react-tutorial-step.tsx:369-371`) are correct and now say what the code does. The review judged the step's claim that every entry matched the code at `ff5ecc5d`, using its own search over the whole change (`4ab88401..bbe2bb7b`). The claim is false for D-499.

## Findings

### Important

1. **D-499 *Verification* still names a test of the accent belt at a section heading "on the screens Wiedza and Mapy". The change removed every section heading of Wiedza and the test that held it.** `foundations/decisions.md:5738`.
   - What is wrong: the clause `tests:` of D-499 reads "the bar in `accent` at the left of the heading of each section, with its size and its colour in `text-strong`, on the screens Wiedza and Mapy, …". At the base `4ab88401` Wiedza had two section cards, „Zrozumienie” and „Umiejętności”, each with `h3` and a belt. The test `tests/view/knowledge-screen.test.mjs:93` at `4ab88401` ("the heading Wiedza stands in the size of a title, and each area is a card whose heading stands in text-strong with a belt of accent at its left …", citing D-499 "at the left of a section heading") held them. The change deleted that test file and the areas. The new screen has only the title `h2.knowledge-heading` (`src/browser/view/knowledge-view.tsx:93`; `src/browser/knowledge-screen.css:13-18`, no belt) and no `.section-heading` anywhere in `src/browser/view/knowledge*` or `src/browser/knowledge-screen.css`; no test of the range cites D-499 for a belt on Wiedza (`git grep "decision: D-499" -- tests`). The styleguide agrees with the code: a section that stands in a tab has no section heading (`guidelines/styleguide-browser-view.md:1439-1441`), and the Wiedza rules give no heading belt.
   - Why it matters: D-499 is an entry this change writes whole (task *To do* 12). Its clause `tests:` now tells every later reviewer and agent that a test holds a belt on the screen Wiedza. No such test exists and no such heading exists. A later change that adds a section heading to Wiedza, or drops the belt from one, would be compared against a test that is not there. The return step owes exactly this correction (WAY-11, WAY-420). Its report lists D-499 only under "Decisions written or changed" and not among the entries "compared whole against the code", so the comparison was never made. This is graded Important by WAY-263 / WAY-364: the entry's content does not agree with the code.
   - The task mandates it, but it is still a defect: *To do* 12 asks for "cała D-499 w brzmieniu rzutowanym", the whole of D-499 in its projected wording. The sentence most likely comes from that wording, which was written before the screen dropped its areas. I did not read the definition, which lies outside the repository.
   - Fix: drop "Wiedza and" from that clause ("… on the screen Mapy, …") with `the-way-record-decision`, and check the rest of the clause for the same.
   - Evidence: `git show 4ab88401:tests/view/knowledge-screen.test.mjs` lines 88-110; `git grep -n "section-heading" -- src/browser/view/knowledge* src/browser/knowledge-screen.css tests/view/knowledge*` (no hit); `git show 4ab88401:foundations/decisions.md` line 5765 (the same sentence before the change).
   - Slice: none (return step).
   - Contradiction: yes — D-499 (its *Verification* names a test of a Wiedza section-heading belt that the change's code and tests no longer have), with the task's *To do* 12 as the mandate that carried the wording.

### Minor

1. `src/browser/view/knowledge-screen.tsx:15`: the comment of `KnowledgeScreenProps.state` still says "only its Understanding is read". The screen now also reads `solvedMaps` for the card of a creature („Skąd”; `knowledge-view.tsx:113`, `knowledge-card-facts.ts:104-106`). `knowledge-view.tsx` says so correctly ("its Understanding and its solved maps are read"). The comment stood like this at `4ab88401`, when the old screen did not read `solvedMaps`, so the change made it stale and the return step's search missed it.
2. `src/browser/view/controls/react-tab-bar.tsx:15-17`: the comment of the new field `fresh` cites D-276 for the dot of a tab. D-276 does not mention the dot: its sentence on what stands under a tab's name gives only a counter and a description (`foundations/decisions.md:5656` onward). The dot is given by D-416 and D-499, and its words „Coś nowego” by the styleguide. The cited number sends a reader to the wrong decision.
3. D-291 (`foundations/decisions.md`, its binding text and its *Verification*): "beside the action on the screen Wiedza" and "the icon of an action beside its name on the screen Wiedza". On a tile the icon now stands over the name (D-535), and only the card puts the icon square next to the name. The behaviour is held by tests (`tests/view/knowledge-kind-tab.test.mjs:80-97`, `tests/view/knowledge-card.test.mjs:54-60`, both citing D-416). The one test that cited D-291 for Wiedza (`tests/view/knowledge-screen.test.mjs:192` at `4ab88401`) is gone. The wording reads loosely true, so Minor, but the return step could have brought "beside" in line with the tile.

## Declined to judge

- The behaviour of the screen beyond what the return step's claims cover (layout states, hover of the tile, the sheet). The earlier reviews of the cycle judged these; the step changed none of them. I read the relevant code only to test the entries against it.
- The 127 000-token measurement of the view's guideline files (executor's report). It binds slices only, not the return step's commits.

## Checks run

- `git diff ff5ecc5d..bbe2bb7b`, `git log ff5ecc5d..bbe2bb7b`, `git diff --stat 4ab88401..bbe2bb7b`: read.
- `python -B .the-way/elements/common/foundation_check.py`: "0 errors".
- `python -B .the-way/instruction-files/check_instructions.py`: "0 error, 0 warn, 126 info".
- `node --test tests/view/knowledge-trees.test.mjs tests/view/tutorial-step-place.test.mjs`: exit 0, 14 pass, 0 fail. It ran against the `dist/` already in the worktree, which I did not rebuild. The range changes only comments and a test name, so the compiled code is the same for `ff5ecc5d` and `bbe2bb7b`.
- `npx prettier --check` on the three changed files: clean.
- Manual comparison of entries with code at `bbe2bb7b`:
  - D-416, D-531, D-534, D-535, D-04 (third paragraph and *Verification*), D-532, D-519 with `knowledge-view.tsx`, `knowledge-entry.ts`, `knowledge-kind-tab.tsx`, `knowledge-lines.ts` (`knownTabs`, `entryTab`), `knowledge-card-facts.ts`, `item-target-pick.ts` (`priceText`), `styles.css` (`.thing-tile`, `.plaque-new`), `sim/knowledge-seen.ts`, `sim/hints.ts` (`restoreHints`), `sim/types.ts`: these agree.
  - D-499: it does not agree (Important 1).
- Trust boundary `src/browser/sim/saved-game.ts`: `knowledgeSeen` is read through `fields` (exact own keys, plain object, so an own `__proto__` or an extra or missing key is refused) and `count` (safe integer from 0). A count above the length of its list in the same document is refused. The version went to 24, and other versions are refused as version. The crafted cases are in `tests/sim/saved-game.test.mjs:5300-5331` and the row is in `guidelines/testing.md:174`. No defect found.
- Does the Understanding ever shrink, which would make a saved count exceed its list and the next load refuse the game? I searched every assignment of `understanding` in `src/browser/sim/` outside the load. Only `newUnderstanding()` and `discover` (appending) assign it. No shrink found.
- Part map: every file the whole change added lies under `src/browser/view/**`, `src/browser/kitchen-sink/**`, `tests/view/**` (browser-view) or `src/browser/sim/**`, `tests/sim/**` (simulation). The browser-view description of lasting storage stays true, since Wiedza keeps nothing there. `knowledge-seen.ts` takes no outside input. The part map needs no change.
- Invariant `understanding-order` (`foundations/invariants.md`), read whole. Its test `tests/sim/understanding-order.test.mjs` is registered in `stryker.config.json:120`. No invariant test was changed in the range.
- Search for other places that still state the old Wiedza, over git-tracked files outside `.the-way`: "task that rebuilds", "poznanych rzeczy", `knowledge-areas`, `knowledge-group`, "later, the card/screen Wiedza", "until another grid", „Zrozumienie”, `section-heading` on Wiedza, „Nagłówkami grup”, every decision that names Wiedza (44 lines read in context).
  - Found and left: `tests/view/knowledge-view.test.mjs:229`, which asserts that `.knowledge-areas` is absent; *Rationale*/*Rejected* lines of D-416 and D-44.
  - Found and reported: D-499 (Important 1), D-291 (Minor 3), the comment in `knowledge-screen.tsx` (Minor 1).
- Gap in the executor's reading (task lines 60-136, Q2-Q10): I read them whole and compared each answer with the code:
  - Q2: the sentence in `knowledge-view.tsx:95-96` matches.
  - Q3: `entryTab` matches.
  - Q4 and Q5: D-535, D-534 and `.plaque-new` match.
  - Q7: `newGame` takes the counts from the start, and the visit keeps the counts from before the entering in `useState`. Matches.
  - Q8: `isNew` of a tree in `knownTabs` matches.
  - Q9: `closingSentence` is false for an item and the campfire, and for "Uderz" (`minutes: null`) with no price. Matches.
  - Q10: `priceText` adds the nature energy. Matches.
  - The gap hides no mismatch.
- Full gate (`npm test` with no file): not run, as the handoff instructs. No CI file was looked for.

## Reaches beyond the dispatch

- `.the-way/task-cycle/skill/return_step.md`, read whole, as the handoff names it, to learn what the step owes.
- D-291, D-282, D-486 (head), D-421 (binding text), D-276 (the sentence on a tab's counter): to test whether entries that name Wiedza still hold.
- `guidelines/styleguide-browser-view.md`: the sections "Section headings" (1436-1460), "The screen Wiedza" (1660-1685) and the tutorial rules (1525-1545). I read these passages, not the file whole, to check the D-499 finding and the scroll comment.
- `guidelines/coding-browser-module.md`: lines 20-80 (the table of modules).
- `guidelines/testing.md:174`: the trust-boundary row.
- `tests/sim/saved-game.test.mjs:5300-5345` and `tests/view/icons.test.mjs:595-625`: to check the boundary and D-291 coverage.

## Working copies

None made. `.runs/review-return/` was never created. The reviewed worktree, its index and its branch are unchanged.

## Unread material

- Task: none unread (read whole).
- Plan (`.runs/task-cycles/wiedza/plan.md`): not read. The handoff quotes no slice section for a return review, and the entries the plan's *Foundation entries* names were read from `foundations/` directly.
- Guideline files: none read whole. This dispatch names none, and I read only the passages listed under the reaches.
- Foundation entries read whole: D-416, D-531, D-532, D-534, D-535, D-499, D-519, D-291 and invariant `understanding-order`.
- Read in part: D-04 (second and third paragraphs and *Verification*), D-276 (the sentence on a tab's counter and its *Verification* lines on Wiedza), D-421 (binding text), D-282 (binding text), D-486 (head).
- Not opened: D-184, D-327, D-331, D-533. Their changes (relations, the bar of the phone) do not touch what the return step altered.

## Searches not found or unclear

- No test holds a section-heading belt on Wiedza after the change, and no section heading exists on Wiedza (the basis of Important 1).
- The projected wording of D-499 in the definition was not reachable, since it lies outside the repository. So it is unconfirmed whether "on the screens Wiedza and Mapy" comes from that wording or was added by the cycle.
- `dist/` was built at an unknown commit. The focused tests ran against it as found.
