# Report — executor of slice 1 (the styleguide: the rule „The screen Mapy”), task `mapy`

**Status:** done with concerns

(Concerns: three readings of mine that the sources leave open, in "Choices" below, items 2-4, and
one place outside the rule that I changed, item 1; none stops the slice.)

## Commits

- `fa81c729` on `task/mapy`, after `d5615f71`: `docs: :memo: write the rule The screen Mapy …`

## Files changed

- `guidelines/styleguide-browser-view.md` — +74 / −196 lines in the rule „The screen Mapy” (the whole rule
  rewritten; it now stands at lines 1364-1441) and +6 / −1 outside it, in the rule „Contrast of every
  pair” (one bullet and `D-325` added to its *Decision*).

## Checks

| Check | Result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | exit 1, 232 errors, **identical** to the run on the base `d5615f71` (sorted outputs diffed: no difference); none of the 232 is about a file of `guidelines/`; they are the broken quotations of tests that later slices re-point, and the sentence of `design-token-contrast` (`foundations/invariants.md:498`) that names Slice 8's test |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 error, 1 warn (`postac.html does not exist` in `guidelines/styleguide-browser-view.md`, at line 503 on the base and 508 now: not from this change) |
| `git ls-files -z -- guidelines \| xargs -0 rg -U -n 'Wejdź\s+—\s+wybierz\s+postać'` | no match in `guidelines/` at all |
| `git ls-files -z -- guidelines \| xargs -0 rg -U -n 'Wybierz\s+mapę\s+z\s+listy'` | one match, `guidelines/styleguide-browser-view.md:2870`, in the rule „The chronicle of a map run” (Slice 2's); none in the rule „The screen Mapy” (lines 1364-1441) |

Both checks ran after `git add` of the file (it is not a new file, so the order changes nothing). The foundation check on the
base was run in this worktree at `d5615f71`, before my change, and its output kept under `.runs/executor-1/`
until removal; the base is the same tree, so no separate working copy was made. No test was written or
changed (prose only). No failing test belongs to this slice.

## Own-work check

- Requirement most likely unmet: the plan's *Goal* asks that fourteen choices stand word for word and that the
  rule carry the meanings of rows 1-7, 16, 17, 19, 20, 23, 35-41 and of Settlements rows 3 and 13 (and, through
  them, rows 2, 4-12, 14-18). Check: a search of the rule's text for twenty-one distinctive phrases of the choices (the heights,
  `1344 × 200 px`, the 140 / 96 px spacing, `80 px i 56 px`, `36 % … 62 %`, `80 %`, `lista po zasobach`,
  `{m} z {n} rozwiązanych`, „W lewo” i „W prawo”, `padlock`, the first creature, the one vertical place, the facts line
  of „Co daje”, the heading of the card taking the focus, `240 × 60 px`, `−10 px i −20 px`, the pick cell in the look of a
  tile, the twofold enlargement, the cut part): every phrase found once. A search of the rule for the old
  vocabulary (`Kto idzie`, `Dokąd`, `wybranego wiersza`, `zwijak`, `Program:`, `katalogu map`, `karta mapy`): no hit.
  Each row 2-18 of Settlements was then read against the text; each has its sentence in the rule (rows 2, 8 in
  the paragraphs on the strip and on the vertical place; 4-7, 14-16, 18 in the card; 9 in the dimmed circle; 10 in
  the page; 11-13 in the paragraph on dimming by roles and in the tile; 17 in „Co daje”).
- Not checked by a test: no test reads guidelines; the foundation check reads only their identifiers, which it
  accepted.

## Walk

The change alters no behaviour a user sees: it is the text of a guideline and no screen changes; the code that
carries it out is the later slices'.

## Choices (each with the way rejected and its cost if wrong)

1. **A bullet in „Contrast of every pair”** (outside the rule „The screen Mapy”, inside my *Change*): the pair of the
   dimmed circle (`accent` and `positive` mixed with `panel`, ≥ 4.5:1 against `panel`) and `D-325` in that rule's
   *Decision*. Reason: that rule lists every pair, the invariant `design-token-contrast` now holds this one, and no
   slice of the plan adds it to the rule (Slice 8 only reads it). Rejected: leaving it to Slice 2 (its list does not
   name this rule). Cost if wrong: one bullet to drop.
2. **The label of a padlock.** D-149 gives the condition `text-label`; D-272 gives every label on a picture light text
   with a dark shadow. I wrote both: `text-label` with a dark shadow on the darkened strip. Rejected: light text
   (`text-strong`/white), which D-149 does not give. Cost if wrong: the role of one label.
3. **The search does not touch a padlock.** D-325 says "each circle it does not find stands dimmed" and speaks of open
   maps; a padlock has no name. I wrote that the search is for open maps and leaves the padlock as it stands. Rejected:
   dimming the padlocks while text is typed. Cost if wrong: one sentence and one case of the later test.
4. **In „Postęp” a region with no row found does not stand while the text is typed**, by the analogy of „Co daje”
   (a group with no row goes). Rejected: keeping every heading. Cost: one sentence.
5. The ring of the round mark of the pick is in `control-border`, the dot of the picked tile in `accent` (D-499 names the
   dot only; the ring is the mockup's border).
6. On the page, the name and the numbers of a requirement of „Cel” stand in `text` (the header of a map run draws an unmet
   requirement so, D-133, D-40); D-327 gives no role.
7. The colour and thickness of the dashed path are values of appearance named by use, with no role of the table
   `Roles` (D-331 gives it no role).
8. The tile of a character holds no link to the screen Postać (D-329 gives the tile a picture, name, line and mark
   and no link, and a link inside a button cell is no valid control); the old section had it.
9. The strip lies in a thin frame in `divider`, without a card (the mockup's frame; no decision names it). The strip
   opens scrolled so that the circle of the first map that waits stands in its window with the circles before it on its
   left (the mockup puts it 1.5 spacings from the left edge; I wrote no number).
10. The title and the search stand in one row that wraps under the title when narrow (the mockup's row).
11. The screen reader reads the state of a circle, not its sign (D-134); I named no words for the strip's circles.
12. I kept from the old rule, without a new source, that the bar of the phone lies over the screen and its layers,
    the frames of hints included, and that the place of the bar is as high as the bar.
13. `D-500` (the collapser) is no longer in the *Decision* line of the rule: no collapser stands on the new screen. `D-279`
    stays (the frame of an action of a section); added: D-504, D-505, D-272, D-276, D-42, D-54, D-55, D-170, D-180,
    D-282, D-389, D-396, D-447, D-482, D-489, D-490.
14. The label of the list is „Program” (as D-329 and D-440 write it), no longer „Program:”.

## Reaches beyond the dispatch

- `guidelines/styleguide-browser-view.md:198-290` Contrast of every pair — to see whether it lists the new pair (it does not; item 1).
- `guidelines/styleguide-browser-view.md:801-990` Two layouts…; Nothing scrolls…; Everything is done by touch…; A change is
  checked in both layouts — to name the rules the new text refers to, and what each says (no change to them).
- `guidelines/styleguide-browser-view.md:2173-2254` Hints of the tutorial; `:2682-2706` The picture band of Siedziba — for hint 1
  and for the form of a picture at twice its pixels.
- `foundations/decisions.md`: D-332, D-333 (whole), D-44, D-440 (lines 14028-14057 of the entry), D-326 (whole), D-279, D-277,
  D-275 (read), and the rest of D-272 only to line 5500 — each to quote a role or a format the rule restates.
- `foundations/invariants.md:494-505` `design-token-contrast` — for the exact words of the pair.
- `.the-way/product-guidelines/template.md` — for the form and the rules of writing of a guideline.
- `…/ustalenia_makiet_interfejsu_loop2.md` — only a search for the words „kłódk” and „Mapy” (lines 60-146).
- `a folder of the author's private notes.ai\rules\scripts.md` and `git.md` — read for the splice script and the commit.

## Other places that state what changed

Searched: `Wejdź — wybierz postać`, `Kto idzie`, `Dokąd`, `wybranego wiersza katalogu`, over `git ls-files` outside `.the-way`, by line-breaking-safe `rg -U`.

- Changed: the rule „The screen Mapy”; „Contrast of every pair” (item 1).
- Named, not changed (outside my *Change*, or Slice 2's / a later slice's):
  - `guidelines/styleguide-browser-view.md:32` (table Roles, `positive`), `:339`, `:1019`, `:1167`, `:1326`, `:1357`, `:2084`, `:2092`
    (rules Roles, States of shared controls, Main button…, A line at a text…, Section headings…, Hints of the tutorial) and
    `:2870` (The chronicle of a map run) — Slice 2.
  - `guidelines/coding-browser-module.md:344` „Wejdź” w „Kto idzie” — Slice 24.
  - `foundations/decisions.md:5555` (D-274, *Verification*: „Wejdź” at a character in „Kto idzie” of the card of a map) — a quotation
    of a test, the foundation step's / the return step's; **no slice of the plan names it** — to be seen by the orchestrator.
  - `src/browser/view/maps-choose-bar.tsx`, `maps-screen.css`, `maps-screen.tsx`, `map-card.tsx`, `map-catalog.tsx`,
    `catalog-lines.ts`, `judging-lines.ts`, `judging-result.tsx`, `game-view.ts`, `sim/*.ts` (code and its comments that name
    the old screen) — the code slices.

## Unread material

- Opened by identifier only, not whole: D-54, D-55, D-170, D-180, D-188, D-447, D-482, D-489, D-490, D-466, D-389, D-271, D-281,
  D-439, D-441 (the rule cites them for what the task and the other entries say of them). D-440 read to line 14057 of its text;
  D-272 read to line 5500.
- Not read: the mockup's lines 340 and after (outside the range) and the sample pictures; the rows 35-41 entries D-42 and D-40
  were read whole.
- `.runs/task-cycles/mapy/task.md` outside the ranges named: only the passage at 606-629 and the ranges of the *Read*.

## Searches not found or unclear

- The handoff says the rule keeps „the place of hint 1”; the sentence of the rule says only „przy liście „Program” karty” and
  sends to the rule „Hints of the tutorial” (Slice 2), because the exact place and what the frame covers (a frame „above the
  list” would lie over the tiles of the card, which the pick needs) are not settled by the task or D-482 — for Slice 2 / the slice
  of hint 1 to decide.
- No source gives the words a reader of the screen reads for the circle of a map on the strip (item 11), the role of the ring of the
  round mark (item 5), or the behaviour of a padlock under the search (item 3).
- D-272's *Verification* reaches line 5500 only in my reading; the end of its *Rationale* is unread.

## Working copies

None made outside `.runs/executor-1/`, which held only my scratch (the text of the rule before the splice, the outputs of the
two checks on the base and after, the commit message). Removed before return.
