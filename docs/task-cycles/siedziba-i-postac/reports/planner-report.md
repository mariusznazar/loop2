done with concerns

# Planner report — siedziba-i-postac

- Plan: `.runs/task-cycles/siedziba-i-postac/plan.md` (17 slices, 37 rows of *Foundation entries*)
- Size report: `.runs/task-cycles/siedziba-i-postac/plan-size.md` (last run, exit 0: every slice fits; 3, 4, 6, 12, 13 and 14 fit by ranges of one file)

## Checks

| Command | Exit | Result |
|---|---|---|
| `python -B .the-way/task-cycle/slice_size.py .runs/task-cycles/siedziba-i-postac/plan.md` | 0 | every slice fits; slices 6, 9, 10, 13, 14 and 15 stand within 1 % of the limit of 150 000 tokens |
| `node tests/quality/eslint-size-rules.mjs` on the base, from the worktree, resolving `node_modules` of the main checkout above it | 0 | „0 functions and files over a threshold in 504 files”: no slice adds to code over the threshold of D-425, so no move slice is needed |

No other check ran: the plan writes no code. The gate (`npm test`) did not run, as the handoff holds it back.

## Open design choice and reserved choice (method, section 2)

None found. The change needs no language, library, store or place to run that the task does not settle. The five *Questions carried to cycle* are choices of how to make what is settled; the plan takes each under *Choices*:

1. Modules: rewritten in place; new `chest-grid.tsx` and pure `chest-lines.ts`; tests rewritten case by case in their files.
2. Shared parts: the block over the screen (`over-screen.tsx` + `over-screen.css`) and the item's details (`item-details.tsx` + `item-details.css`) are shared parts, so the screen Wiedza of task 7 can take them; the styleguide rule „A stylesheet of its own for each screen and each shared part” forbids one screen reading another's stylesheet.
3. Focus: one wording, given word for word in *Choices*; the rule „Focus does not fall to the page” and the menu „Konto” (D-285) answer it.
4. Picture of a character: frame and field in the view's TypeScript (`character-portrait.tsx`); `scene.ts` is read, not changed. So the part `simulation` is not touched, and `guidelines/coding-content-data.md` and `coding-simulation-module.md` were not needed.
5. Place of the window: under the tile, and above it where only the room above holds it.

## Concerns

1. **The kind name of the plaque has to be settled before the foundation step.** The task leaves the name to the cycle. Settlements to record, row 6 goes into a sentence of D-44, and the foundation step writes it, so the name is needed before any slice runs. The plan proposes:
   - kind `explain`, „przycisk objaśnienia”, in English „the explanation button”;
   - kind `item-tile`, „kafel przedmiotu”, for the item tile.

   Rejected names:
   - `chip`: the mockup's class, but D-499 already uses the English „chip” for the chip beside a heading;
   - „pigułka”: already names the size variants `combiner-pill` and `filter-pill`;
   - any „plakietka”: the task forbids it.

   If the orchestrator wants another name, it should change it in the plan before the foundation step. Afterwards a rename runs through the code, the kitchen-sink page, D-44 and the styleguide.
2. **The *Read* ranges of the guidelines are at the base.** Slices 1 and 2 rewrite `guidelines/styleguide-browser-view.md`, and the foundation step rewrites `foundations/decisions.md`. After that, the line ranges of later slices are only the size at the base. Each range has its rule heading or decision identifier after it, so it can be found again. The orchestrator should shift the ranges at dispatch, as it did in the cycle of task 1.
3. **Some modules a slice reads do not exist yet.** Slices 8, 9, 10, 12 and 13 read modules made by earlier slices (`over-screen.tsx`, `character-portrait.tsx`, `resurrection-plaque.tsx`, `chest-lines.ts`, `item-details.tsx`). The plan names them without backticks, because the size script cannot measure a file that does not exist yet ("unchecked"). Their size is therefore not counted, and the slices near the limit (9, 10, 13) may read a few thousand tokens more than reported.
4. **The styleguide is read in ranges, not whole.** Code slices read their styleguide rules by ranges, and the quotation-only Slices 3-5 read none of it (*Choices*). This is the reading convention the cycle of task 1 used and the orchestrator accepted. Read whole, the styleguide (about 107 000 tokens) together with the testing guidelines (about 43 000) passes the limit on its own.
5. **The foundation check reports broken quotations for part of the run.** After the foundation step it reports broken `decision:` quotations until the slices that own each file re-point them:
   - Slices 3-5: the files whose cases do not change;
   - Slices 9, 10 and 12: `headquarters-screen`, `chest-pieces`, `team-lines` and `wearable-words`;
   - Slice 13: `character-screen`;
   - Slice 14: `character-gear*`;
   - Slice 17: any left over.

   Each slice's check names which files may still be reported, following the precedent of task 1.
6. **A test fails between Slices 13 and 14.** Slice 13 leaves cases of `tests/view/character-gear.test.mjs` failing, where those cases look for the sentences of D-287 and D-462 or the heading „Wyposażenie” in their old place. Slice 14 makes them pass and holds that file in its checks. No slice between them does.
7. **Slice 6 changes the product on its own.** Its new background of the tile of a slot shows on Postać at once, so Slice 6 walks Postać. Its new kinds and size variants show nowhere in the game until Slices 10, 12 and 13 use them.
8. **A note for the foundation step.** Foundation entries, row 13 (D-201, the line of practice on the screen of a map run) is in the task's group "realizuje i zapisuje", but no code of this task touches it. The plan lists it with no dependent slice.

## Order of the slices against the styleguide's example

The example „Plan of a user-interface change” orders the work: environment, values, one screen, then its states. The plan follows it with two departures:

- There is no environment step: fonts and the build do not change.
- The styleguide's text comes first (Slices 1-2), so each code slice reads rules that describe the screen it builds.

After that the order is:

- the quotations (Slices 3-5);
- the shared controls and parts with their values (Slices 6-8);
- Siedziba (9-12), then Postać (13-15);
- the coding guidelines (16) and the final comparison with the mockups (17).

## Reaches beyond the handoff

| What | Where | Why |
|---|---|---|
| The plan and size report of the cycle of task 1 | `git show 9e58544d:docs/task-cycles/wyglad-wspolny/plan.md` and `plan-size.md`, read in part (header, *Foundation entries*, Slices 1, 7, 8, 16, 17) | To see how this product's previous cycle wrote *Read* for the styleguide (by ranges) and handled quotations, so this plan follows a convention the orchestrator already accepted |
| `.the-way/product-guidelines/reading.md` | the-way, whole | To check whether a slice's *Read* has to name every guideline whole; that decides the slice sizes |
| `.the-way/task-cycle/slice_size.py` and `.the-way/task-cycle/handoff_rows_check.py` | read in part | To know the limits, how ranges are counted, and how "row n" is parsed |
| `src/browser/view/screen-registry.ts`, `headquarters-entry.ts`, `team-lines.ts` (exports), `scene.ts` (exports) | product code, read in part | To confirm that the hooks `placed` and `leave` exist for "each entering opens Drużyna", without touching `screen-address.ts` |
| The definition, Verification lines of projected entries | `definicja_projektu_4_loop2.md`, lines 398-492 whole and single lines 517-522, 586, 626, 645, 666, 700, 1603 | To find the tests the entries assign to "the task that brings Siedziba / the screen Postać" |
| `the author's rules file` | the user's rules | Required before writing any script (I wrote one to compute decision ranges) |

## Unread material

- **`guidelines/styleguide-browser-view.md` (2904 lines), read in part:**
  - Read: lines 1-1268, 1550-1756, 2536-2557, 2558-2680, 2881-2904, and the grep hits of `bar-width` / `prefers-reduced-motion`.
  - Not read: 1269-1549 (The screen Mapy, The screen Wiedza), 1757-2535 (Program editor, The window of a rule, Hints, The scene, most of The body row), 2681-2880 (The chronicle, The end-of-run window, The list of accounts).
  - Reason: context. These rules concern screens this task does not rebuild, except Wiedza and the body row. For those two, Slice 2 has their ranges in its *Read* and rewords their comparisons.
- **`guidelines/testing.md`, read in part (lines 1-165):** the header, Levels, and the rules up to the start of „Trust boundaries”. Lines 166-511 not read (rest of Trust boundaries, recipes, exemplars). Every code slice names the file whole in its *Read*.
- **`foundations/decisions.md`:** no decision was opened whole, except D-425 (read whole). Ranges for about 60 decisions were computed by their headings. The binding text of the projected entries came from the task's *Decisions in play*, and the whole text of the two new entries, D-27 and D-217 from the definition.
- **Definition, "Projected foundation changes":** read whole only for the two new entries, D-27 and D-217. The other carried entries (D-282, D-475, D-446, D-447, D-199, D-184, D-246, D-445, D-461, D-201, D-389, D-474, and the partial ones) were read only through the task's quotation and their Verification lines. Their *Rationale* and *Rejected* were not read.
- **`foundations/invariants.md`:** headings and ranges only; no invariant read whole.
- **`.runs/orchestrator/index-browser-view.md`:** its first 1500 characters only. I used it to learn its form, and took the line ranges from the log itself.
- **Mockups `siedziba.html`, `postac.html` and `ustalenia_makiet_interfejsu_loop2.md`:** not read. The plan relies on the task's quotations of their lines; Slice 17 compares against them.
- **Product code, read in part:** `src/browser/view/character-screen.tsx` (lines 1-200). Not read: `team-cards.tsx`, `camp.tsx`, `camp-picture.ts`, `away-report.ts`, `credits-section.tsx`, `character-gear.tsx`, `character-trees.tsx`, `character-figure.tsx`, `character-skills.ts`, `character-status.ts`, `gear-lines.ts` and `knowledge-facts.ts` (exports and sizes only), the controls (sizes and the kinds of `react-button.tsx` only), the stylesheets (sizes only), and the kitchen-sink modules (heads and grep only).
- **`guidelines/coding-content-data.md` and `coding-simulation-module.md`:** not read. The plan's choice keeps the picture in the view's TypeScript, which is the condition the handoff gives for not reading them.

## Searches not found or unclear

- **No "Written by" field in the definition.** A search for the literal "Written by" in the definition found no such field; the grouping comes from the task's *Decisions in play* alone. Unclear: why D-201 is in the group this task writes.
- **Why task 1's plan-size kept "too large" slices.** It shows Slices 3, 5, 6, 7 and 10 as "too large". Unclear whether that was an earlier run kept by mistake or slices accepted as they stood. I did not take it as a precedent: every slice of this plan fits.
- **Whether a test asserts the order of `<link>` in `index.html`.** `tests/view/game-stylesheets.mjs` reads the stylesheets from `index.html`, so the new stylesheets reach the tests with no change to it. I did not find a test that asserts the order of the links; the slices that add one keep it after `/styles.css`, as the rule gives.
- **Whether `npm test -- <file>` runs a single Python invariant test.** I did not confirm it from `scripts/test.py`. I took it from the checks of task 1's plan.

## Guidelines missing or uncertain

- **The styleguide still describes Siedziba and Postać in their pre-task-1 shape in places**, for example „Skrzynka 22/60” in a section heading, and the frame of what the character does with „Wybierz mapę →” in it. That is the expected state before this task (To do 13); it is a matter for Slices 1-2, not a gap.
- **`guidelines/coding-browser-module.md` does not say where a shared part of the view that is no shared control should live.** The styleguide answers for its stylesheet (its own file and `<link>`), but no guideline says where its module stands, `src/browser/view/` or `controls/`. The plan puts these parts in `src/browser/view/`, beside the screens (*Choices*, „shared parts”). That is a possible extension of the coding guidelines; I did not add it to the plan.
- **The reading convention of `.the-way/product-guidelines/reading.md` cannot be followed as written in this product.** It asks for every guideline file whole, but the styleguide and the testing guidelines whole pass the limit of one slice's reading on their own. Plans in this product have read the styleguide by ranges. Recording that convention, or a decision on it, would remove the doubt.

## Working copies

The only working directory was `.runs\planner\`. It held a script that computed the line ranges of decisions and invariants, its output, the output of the size rule on the base, five intermediate size reports, the extracted Verification lines of the definition, and the lists of test titles of the two screen test files. All were removed by their full paths, and the directory itself was removed. No other copy was made. No worktree was made: the size rule ran from the task's worktree, which stood at the base, resolving `node_modules` of the main checkout above it.

## Questions

1. Confirm or replace the two kind names before the foundation step: `explain` „przycisk objaśnienia” / „the explanation button”, and `item-tile` „kafel przedmiotu” / „the item tile” (Concern 1). Proposed answer: keep them. Evidence: D-499 already uses „chip”, the pill variants already use „pigułka”, and the task forbids „plakietka”.

## Split of slice 13

### Where the slice is split

The old Slice 13 is split into the header card and the tabs.

- **Slice 13 — the header card.** It holds:
  - the picture and the name;
  - the line with „●”, and the line of a stop;
  - the plaque;
  - „Wybierz mapę →” or „Zatrzymaj”, and the focus after „Zatrzymaj”;
  - `resurrectionLine` leaving `team-lines.ts` and its test file.

  The sections „Wyposażenie” and „Umiejętności” keep their cards and headings until Slice 19.
- **Slice 19 — the tabs, right after Slice 13 in the file.** It holds:
  - „Wyposażenie” and „Umiejętności” with their counters;
  - each entering opening „Wyposażenie”;
  - a change of tab keeping an open pick and open trees;
  - no section heading inside a tab;
  - the sentences of D-287 and D-462 at the top of the tabs.

The seam follows the screen's own parts. Slice 13 touches only `character-screen.tsx`, the screen's stylesheet and `team-lines`. Slice 19 is the one that has to touch `character-gear.tsx` and `character-trees.tsx`, because it moves their headings and sentences. Each slice can be walked alone.

Your additions stay where they belong:
- The "Added at the foundation step" bullet (lines 258, 868 and 534 of `character-screen.test.mjs`, and the comment in the stylesheet) and the "Announced failing tests" bullet for `account-screen` both stay with Slice 13, since the plaque in the header card causes them.
- The new "Announced failing tests" bullet for `tests/view/character-gear.test.mjs` goes to Slice 19, and Slice 14 makes those cases pass.

### Dependencies, foundation table and Coverage

- Slice 18 now depends on Slice 13 and Slice 19. The plaque comes from Slice 13. The tabs do not matter to Slice 18's cases, but the dependency fixes the order 13, 19, 18.
- Slice 14 now depends on Slice 18 and Slice 19. Its text about the failing `character-gear` cases now names Slice 19.
- In the foundation entries table and in Coverage, entries 8, 11, 22, 27 and Settlements to record row 7 now point to Slice 19, as do To do 9, To do 10 (the sentences at the top), To do 11 (the counter and the sentence), To do 14 and To do 17. Entry 6 now names Slices 13 and 19.
- Both slices are `same`.

### Sizes

| Slice | Estimated tokens | Verdict |
|---|---|---|
| 13 | 140 744 | fits by ranges of `tests/view/character-screen.test.mjs` |
| 19 | 135 409 | fits by ranges of `tests/view/character-screen.test.mjs` |

Every slice not yet made fits:

| Slice | Estimated tokens |
|---|---|
| 11 | 112 412 |
| 12 | 147 188 |
| 18 | 65 942 |
| 14 | 145 432 |
| 15 | 138 516 |
| 16 | 37 713 |
| 17 | 54 712 |

The script exits 1 only because Slice 6, already made, now reads as too large (215 457). The output is copied over `plan-size.md`.

### What I found wrong, and what I fixed

- **The styleguide ranges of the unmade slices were still at the base.** Slices 1–2 grew the styleguide by about 260 lines, so ranges such as 1550-1756 for „The screen Postać” pointed into the middle of „The screen Wiedza”. I moved them to the current file at head a712985e, with each rule heading unchanged:
  - Slices 11, 12, 14, 15 and 17;
  - „No value” 100-167, „A stylesheet of its own”/„Every value” 625-749, the two layouts to the check in both layouts 793-982, „Focus” 1175-1192, „The screen Postać” 1619-1857, „Skrzynka” 2810-2936, Examples 3137-3155.
- **Slice 12's ranges into `tests/view/headquarters-screen.test.mjs` were stale.** Slices 9–10 grew that file to 2187 lines. The new ranges are the head 1-201, the order and the tab counters 202-364, the tab „Skrzynka” 661-739, and the closers of the tabs 840-891.
- **Two ranges will go stale again.** Slice 15's ranges into `tests/view/character-screen.test.mjs` are still those of the base. That file is unchanged so far, but Slices 13 and 19 will change it, so the orchestrator needs to shift those ranges when it dispatches Slice 15. The same holds for Slice 14's ranges after Slice 19.
- **Nothing else in the plan looks wrong to me now.**

### Unread material (this turn)

- Read in full: the sections of Slices 13–15 and 18.
- Read only in its first 20 lines: the rest of `plan.md`.
- Not read: the orchestrator's other edits in Slices 1–12, 16 and 17, beyond the lines my changes touched.
- Read only as an outline: the styleguide (the headings, and the first line of each paragraph of „The screen Postać”), and the test files (their test titles).
- No product code was read.

### Searches not found or unclear (this turn)

- I did not confirm that `character-entry.ts` needs no change for "each entering opens „Wyposażenie”". The plan assumes the screen is built anew at each entering (`while-shown`) and names the file in Slice 19's reading list only.

### Working copy

`.runs\planner-2\` held four editing scripts, a size output and two lists of test titles. All were removed by their full paths, and the directory was removed too.
