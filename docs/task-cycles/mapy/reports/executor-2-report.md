# Report — executor of slice 2 (the styleguide: the sentences of other rules that name the old screen Mapy), task `mapy`

**Status:** done with concerns

(Concerns: three places I decided where the sources leave room — the place of hint 1 and its feasibility,
the removal of the solved-maps collapser sentences, and two sentences that stand in the task's list but
no longer exist in the file. Each is in "Choices" and "Searches not found or unclear".)

## Commits

- `715f2b97` on `task/mapy`, after `fa81c729`: `docs: :memo: write the sentences of the other rules that named the old screen Mapy …`

## Files changed

- `guidelines/styleguide-browser-view.md` — +128 / −83 lines, outside the rule „The screen Mapy”
  (that rule is Slice 1's and I did not touch it).

## Rules changed, one line each

- **Roles** (table): `highlight` (track of the bar of solved maps; tile of a character on its standing `highlight`),
  `control-border` (the tile and the ring of its mark), `divider` (frame of the strip and of a padlock circle, D-149),
  `accent` (main buttons „Wejdź jako {imię} →”, „Wejdź →”, actions „Oceń na 12 ziarnach”, „Puść w pętlę”, „{n} czeka”,
  circle that waits, frame of the card, dot of the pick, line of the bar of the phone; as text on a picture only „● czeka”),
  `selected` (frame of the picked tile), `positive` (the belt of the picked row gone; frame of a solved circle and the fill
  of the bar of solved maps in), `text-label` (padlock and its condition, D-149).
- **No value in place of a design token**: the geometry of the picture of a region (twice its pixels) and of the zigzag in the
  list of what is no value; a paragraph that places it in the view's TypeScript; the picture on the tile among the
  portraits that are tokens.
- **States of shared controls**: „Oceń na 12 ziarnach” as an action of a section in the card; the disabled main buttons
  „Wejdź jako {imię} →”, „Wejdź →” (card and bar); one sentence that the character tile is the pick cell in the look of a
  tile (D-505, D-40); `D-505` and `D-287` added to *Decision*; the collapser sentence about the solved-maps row removed.
- **A stylesheet of its own**: the columns of Mapy gone from the list of `src/browser/styles.css`; a paragraph naming
  `src/browser/maps-screen.css` for the two columns of the page of a map.
- **Nothing scrolls to the side in the phone layout…**: the strip of a region as the second exception beside the bar of
  tabs (D-331), in the text, the measure, *Good* and *Bad*.
- **A change is checked in both layouts**: the strip in the measure; one bullet for the page of a map and the held card
  (1280 × 720, several characters, expanded result, a map with a short left column).
- **Main button, secondary action and tab**: „Wejdź jako {imię} →” and „Wejdź →” among the main buttons (not form
  buttons, they send the player on); the actions of a section „Oceń na 12 ziarnach” and „Puść w pętlę”; the tabs „Krainy”,
  „Co daje”, „Postęp” in the list of the game's tabs; *Good* and *Bad*.
- **A line at a text takes the colour of that text**: the exception of the belt of the picked row gone; the frames of the
  circles and of the card named as no frame at a text.
- **The menu bar stays in sight…**: *Good* says „Wejdź jako {imię} →” and „Wejdź →”.
- **Menu bar, the menu „Konto” and the list of programs**: D-330 as row 14 wrote it (two ways to the first click, then the
  circle and „Wejdź jako {imię} →”); the list of programs cites D-40, D-279, D-499, not D-331.
- **Section headings, group headings and cards**: the headings of regions, the cards „Cel”, „Teren”, „Co tu jest”,
  „Odbiera”, the card „Wyślij na wyprawę” (frame in `accent`), the groups of „Co daje”; „Mapy” and the name of the map on
  the page among the titles; no card for a region (the strip has its own frame); „Program” no longer a section heading.
- **The screen Wiedza**: the comparison with the columns of Mapy now with the two columns of the page of a map; „Leży tu”
  of the card → „Co tu jest” of the page.
- **Hints of the tutorial**: see Choices 1.
- **The chronicle of a map run**, **The list of accounts**: the cited sentence is „Nic nie pasuje do „{zapytanie}”.”,
  D-325 (not D-331).

## Checks

| Check | Result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | exit 1, 232 errors, **identical** to the run on the base `fa81c729` (the file `guidelines/styleguide-browser-view.md` taken from `HEAD`, the check run, my file put back; the two sorted outputs diffed: no difference); none of the 232 is about a file of `guidelines/` (`grep 'guidelines/'` over the output: 0 lines) |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 error, 1 warn (`postac.html does not exist`, `guidelines/styleguide-browser-view.md:516`, on the base too, not from this change). A first run showed a second warn for `src/browser/view/strip-lines.ts` (a file Slice 9 makes); I removed the path from the sentence and ran again: one warn |
| `git ls-files -z -- guidelines \| xargs -0 rg -U -n 'Kto\s+idzie'` | **one match**: `guidelines/coding-browser-module.md:344` — Slice 24's file, not mine (its own slice rewrites that example); none in `guidelines/styleguide-browser-view.md` |
| `git ls-files -z -- guidelines \| xargs -0 rg -U -n 'wybranego\s+wiersza\s+katalogu'` | no match |

Both checks ran after `git add` of the file. No test was written or changed (prose only); no failing test belongs to this slice.

## Own-work check

- Requirement most likely unmet: that no sentence of the file outside „The screen Mapy” still describes the old screen
  (task To do 16, sub-items, read with the Goal). Check: a search of the file for the old words — `Kto idzie`, `Dokąd`,
  `wybranego wiersza`, `katalog` (all hits read), `karty mapy|karcie mapy|karta mapy`, `Leży tu`, `Czyha`, `Żąda`, `Program:`,
  `rozwiązane` (the row of solved maps), `Wejdź` (every hit read) — and a second search for the cited decision
  D-331 where it spoke of the picked row. Result: the only remaining hits are in *Bad* lists (`„Wejdź” przy każdej postaci
  karty`, on purpose) and in the code of later slices (outside this file).
- Second check: the rule „Hints of the tutorial” against D-482 and the card's order in D-329 (tiles, list „Program” with
  the mark, „Wejdzie: …”, warning, „Wejdź jako {imię} →”, line of practice, buttons, result): the frame from the top edge
  of the list down covers list, „Wejdzie: …” and the warning, leaves tiles and the button. See Choices 1 for what I could not verify.
- Not checked by a test: no test reads guidelines.

## Walk

The change alters no behaviour a user sees: it is the text of a guideline and no screen changes; the code is the later slices'.

## Choices (each with the way rejected and its cost if wrong)

1. **The place of hint 1.** The frame stands at the list „Program” in the column of the card: its top edge on the top
   edge of the list, so it covers the list with the mark beside it, „Wejdzie: …” and the warning of a clipped plan; the tiles
   (above it) and „Wejdź jako {imię} →” (below it, the frame's lower edge above its upper edge) stay uncovered, in both
   layouts. The width is the card's column. Rejected: (a) under the list, from its lower edge (the room between the list and
   the button is one line of „Wejdzie: nic”, about 20 px, against a frame of about three lines of text, so it would cover the
   button); (b) over the tiles, as the old frame lay over the name and rows of the first character (D-482 and your note: the pick
   needs the tiles). Cost if wrong: **I did not measure it**; the frame's height depends on the hint's 110 characters in a
   column about a third of the width and, in the phone layout, in the whole width of the card; if Slice 20 measures that the
   frame is taller than list + „Wejdzie: …” + warning, the sentence "dolna krawędź ramki leży nad górną krawędzią „Wejdź
   jako {imię} →”" cannot hold and the rule must change (the next place would be under „Wejdź jako {imię} →”, over the line
   of practice and the two buttons; then „Puść w pętlę” would be covered). The cost of the list standing under the frame: the
   player closes it with „✕” before choosing another program, as before for the rows of the program in „Kto idzie”.
2. **Focus after „Puść w pętlę” and the frame.** The task's wording asks to name the control that takes the focus (the tile of
   the character that the pick passed to, or the heading „Wyślij na wyprawę” when no tile can be picked, as Slice 1 wrote it).
   With my place neither control lies under the frame, so I wrote that the frame takes the focus of neither and that its „✕”
   gets none; the old example „Zatrzymaj” is removed from the list of controls that give the focus to „✕”. If the place of the
   frame changes (Choices 1), this sentence changes with it.
3. **The collapser of the solved maps.** I removed from the rule „States of shared controls” the words „zwiniętej listy
   rozwiązanych map” and the sentence about the row „{n} rozwiązane” (and the same clause in „Section headings…”), and wrote
   that the screen Mapy has no collapser (as Slice 1 left D-500 out of the *Decision* of the rule). The task's list does not
   name them. Rejected: leaving them, since they describe the old catalog and contradict the rule „The screen Mapy”. Cost if wrong:
   one sentence to bring back. **D-500's *Verification* in `foundations/decisions.md` still names "the row of the solved maps of
   the catalog"** as a test; that is the foundation's, not this file's, and no slice names it (see Other places).
4. **The regions have no card.** The rule „Section headings…” said a section lying in a block on `panel` — the regions of the
   catalog — gets only a heading. The new regions do not lie in a block (the mockup draws them on the page: `mapy.html` lines
   76-79, 181-208), and the strip has its own frame in `divider` (Slice 1's choice 9), so I wrote "no card"; the page's parts and
   the card „Wyślij na wyprawę” are cards, the last with its frame in `accent`. Rejected: giving the region a card (a frame in a frame).
   Cost if wrong: one sentence. The headings of the regions in „Postęp” and the headings of the groups of „Co daje” I counted as
   section headings and group headings; Slice 1's rule says only "nagłówek", so the kind is my reading.
5. **The pick cell.** I added to „States of shared controls” one sentence that the tile of a character is the pick cell in the
   look of a tile and does not take `highlight` under the pointer (D-40, D-505). Not in the task's list for this rule; added so
   the rule does not say, for the same control, `hover — tło highlight`. Cost if wrong: one sentence.
6. **The geometry of the picture on the tile** I wrote as tokens like `--portrait-card-*` ("i tokeny kafelka"), after the plan's
   Choices ("`character-portrait.tsx` gains a size"); I named no new token. If Slice 18 keeps the geometry in TypeScript, this
   sentence changes.
7. **The decision lines.** I added to the *Decision* of the rules I changed the identifiers I now cite (D-331, D-504, D-505, D-287,
   D-329, D-325, D-149, D-282, D-396 by rule) and replaced D-331 by D-329 in the rule of the menu bar.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-149, D-325, D-327, D-329, D-331 (the rest of the entries I read whole as the handoff gave them,
  D-42, D-272, D-274, D-276, D-396, D-499, D-40 whole; D-504, D-505 only by their citations in the rule) — to quote the roles and
  the empty sentence of the search.
- `guidelines/styleguide-browser-view.md:1364-1441` (the new rule), the whole range of the rule „The screen Mapy”, to keep my sentences equal to it.
- `src/browser/styles.css:228-302` — to say what of the layout of Mapy stands in the shared sheet; `src/browser/sim/data/hints.ts` (the text of hint 1, to estimate the frame's height).
- `.runs/task-cycles/mapy/plan.md` — the Choices „strip geometry” and „picture on the tile” (rows quoted in the plan) and the slices 9 and 18 sections' *Goal*, to see where the geometry is computed; `task.md:243-252` (Questions carried to cycle) and 258-282.
- The mockup `mapy.html` lines 38, 76-79, 113-120, 181-208 for the regions and the tile (no measurement: this slice changes no look).
- `a folder of the author's private notes.ai\rules\git.md` for the commit form.

## Other places that state what changed

Searched: `Kto idzie`, `Dokąd`, `wybranego wiersza katalogu`, `karta/karty/karcie mapy`, `Leży tu|Czyha|Żąda`, `Program:`, `rozwiązane`, `Wejdź` — all by `rg -U` over `git ls-files` outside `.the-way`.

- Changed (in my file): the rules listed above.
- Named, not changed (outside my *Change*):
  - `guidelines/coding-browser-module.md:344` — „Wejdź” w „Kto idzie” (Slice 24).
  - `foundations/decisions.md` D-274 *Verification* ("„Wejdź” at a character in „Kto idzie” of the card of a map"), D-500 *Verification* ("the row of the solved maps of the catalog") — foundation quotations of tests, no slice names them; the first Slice 1 named too.
  - `.claude/skills/loop2-play/SKILL.md` (and its `.agents` twin) — the section of the phone measure that names the strip: Slice 25.
  - `src/browser/view/map-card.tsx`, `map-catalog.tsx`, `map-lines.ts`, `catalog-lines.ts`, `maps-screen.css`, `knowledge-screen.css:89` (a comment „Leży tu”), `sim/data/maps.ts:70` — code and comments of the old screen, the code slices'.
  - `src/browser/styles.css:251-269` — the columns `.screen.maps-screen` that the rule I wrote now says do not stand there; a code slice removes it.

## Unread material

- `.runs/task-cycles/mapy/task.md` outside 1-105, 243-282 (and the range 64-84 of the To do read through the first page) — the rest was not mine.
- `foundations/decisions.md`: D-504, D-505 not read whole (cited through the new rule and D-329); D-442/other relations not read.
- `guidelines/styleguide-browser-view.md`: I read in full the rules I changed; „The screen Postać”, „The section „Drużyna” of Siedziba” and „The section „Skrzynka” of Siedziba” I searched by their old words (below) and did not read whole.
- The mockup outside the ranges above; the notes of the agreed look.

## Searches not found or unclear

- The task's To do 16 lists, and the handoff repeats, the sentence of the title of the card of a map in „Every value with its source”
  (`--font-size-map-card-title`, D-327); that sentence no longer stands in the rule (at `a2d43a64` it was the clause „a dla
  rozmiaru tytułu karty mapy …, D-327 2026-11-26”; task 1 or 2 rewrote the rule to a list of mockup sources). Nothing of it
  about the old screen remains, so I changed nothing there.
- The comparison in „The screen Postać” with „kolumny ekranów Mapy i Wiedza, jedna czwarta i trzy czwarte” (To do 16) is not in the file now; the
  rule has no sentence on the proportion of columns. The comparison „jak puste listy ekranu Mapy” in „Postać” and „Skrzynka” stays true and is unchanged.
- The comparison „jak „rozwiązana” na liście map” in „The section „Drużyna” of Siedziba” (To do 16) is not in the file now (a search for `rozwiązana` finds only the rule „The screen Mapy”). Nothing to change.
- The words of the sentence of D-330 about "the three clicks" in the rule of the menu bar were written from the decision as it stands in the log (row 14 wrote it), not from `task.md`.

## Open concerns for the orchestrator

1. **Hint 1 and its frame** (Choices 1): the sentence "the lower edge of the frame lies above the upper edge of „Wejdź jako {imię} →" is a requirement that Slice 20 can meet only if it measures it at 1280 × 720 and at 360 px with a warning of a clipped plan present; if it cannot, the rule needs a second decision from the orchestrator (the alternative place is under the button). I recommend Slice 20 measures first and reports.
2. **`foundations/decisions.md`** quotes two old sentences in *Verification* (D-274 "Kto idzie", D-500 "the row of the solved maps of the catalog"); no slice of the plan names them. The foundation check does not report them now (the same 232 errors as on the base); the return step should take them.
3. I did not touch `positive`'s other uses; and I left D-500 in the *Decision* line of „States of shared controls” (it stays for trees, groups, plan, credits).

## Working copies

`.runs/executor-2/` held my scratch only (the outputs of the foundation check on the base and after, sorted copies, my file copy during the base run). Removed before return. No worktree or clone made.
