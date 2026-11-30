# Report of the executor of slice 21 — the styleguide follows the view

**Status:** done

## Commits and files

- `c1ef10e7` docs: :memo: the styleguide of the browser view follows Otulina ... (on base `59f1e1da`)
- `guidelines/styleguide-browser-view.md`: +37 / -9 lines. Only this file changed.

What changed in it:

1. Table Roles, row `warming-frame` (line 47): "dopóki na polu postaci coś się pali albo trwa Otulina". Meaning unchanged. The row `chill-zone` is untouched (as the slice says).
2. Rule „The body row of a map run”, bullet of the cell: the list of the note's words now holds „otulina {n} min” and, with „Drugą skórą”, „otulina, {n} ciosów”, and a sentence gives the order of D-337 as changed (marznie, przy ogniu, nie stygnie, Otulina's note, bez ognia {n} min; Otulina's note stands in place of „bez ognia {n} min”, not between „marznie” and „przy ogniu”).
3. Same rule, paragraph „Ramka komórki temperatury”: amber also under Otulina — at 37,0 °C, while chilled, on a map that does not cool, and with „Druga skóra” as long as blows are left; bluish only while nothing warms and no Otulina lasts; plain where none warms and the map does not cool; the frame changes when Otulina starts and when it ends or breaks, at no other moment of it.
4. Rule „The scene of a map run”: a new paragraph after the one on the campfire's flames gives the glow of Otulina as a state of the scene (D-316, D-317): no 300 ms, no motion, stands in the pause and at the three moments of still time, gone when Otulina ends or breaks, nothing kept from reading to reading; its look (two bands, core and rim, elliptical rings, drawn as `::before` of the mage's element, behind the figure); where it lies in the order of layers; its place in parts of the mage's 64 × 64 frame, so the same at both sizes (D-349), 52 × 56 round a standing mage and 68 × 40 round a lying one; the tokens `--scene-otulina-glow*` and their source (the agent's choice, task `czary-maga`, 2026-11-30, bounded by D-271 and D-415; colour = value of `--scene-tint-warm`, chosen by Mariusz 2026-11-11; opacities 0.6 and 0.3); no least contrast, the human judges at the request (D-415). D-415 added to the rule's *Decision* line.

## Checks

| Command | Result |
|---|---|
| `rg -n "Otulin" guidelines/styleguide-browser-view.md` | exit 0; lines in the table Roles (47), the scene rule (1568-1581) and the body-row rule (1773, 1835-1841) |
| `rg -U "otulina\s+\{n\}\s+min" guidelines/styleguide-browser-view.md` | exit 0; finds the note's words (line 1771-1772) |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, `0 errors` |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, `0 error, 4 warn, 344 info`; the 4 warnings are `nested-pointer` on `.stryker-tmp/sandbox-*/AGENTS.md` (untracked leftovers of a Stryker run in the worktree, not my file) |

No test was written or run: the slice is prose of a guideline; the slice's *Checks* hold no test file. The full gate was not run (handoff).

## Own-work check

Requirement judged weakest: the spec and the plan say the scene rule "gives Otulina's layer in its order of layers", while the code gives the glow no layer of its own. Check: read `src/browser/run-screen.css:986-994` and `:1274-1341`, `src/browser/view/scene.tsx:804` and `scene-otulina.tsx`. Result: the element `scene-otulina` is a bare mark (`display: none`), the glow is the mage's `::before`, so in the order of layers it stands inside the mage's layer, under the cloud of the scuffle, the flying icon and the badge, and under the tint. I wrote exactly that (the paragraph says it has no layer of its own in the order and names where it lies) and did not insert a new item into the list of layers. The sizes (52 × 56, 68 × 40) and the opacities were checked against the CSS comment and `tokens.css:111-113`.

## Walkthrough

The slice alters no behaviour a user sees in the running product: it changes the prose of a guideline file only.

## Reaches beyond the handoff

- `src/browser/view/scene.tsx:770-820`, `src/browser/view/scene-otulina.tsx`, `src/browser/view/body-row.ts:55-205`, `src/browser/run-screen.css:975-1000` and `:1268-1341`, `src/browser/tokens.css:106-114`: to write what the code does (the handoff told me to read the made slices' code as it stands, but did not list the files by range).
- `.runs/task-cycles/czary-maga/spec.md:183-253` (D4, D5, units): the order of the note and the units of the frame, to word the note's order.
- `foundations/decisions.md:12880-12893` (D-415): to confirm what it says before citing it in the *Decision* line.
- `foundations/decisions.md` heading search for D-271 and D-415 (existence).

## Working copies

None made. One slip: a stray `git stash -q` in the worktree stashed my staged change; I ran `git stash pop` at once (the stash list held only that entry), the change came back unharmed and was committed. No stash remains.

## Unread material

- `guidelines/styleguide-browser-view.md` (the file I changed): read whole lines 1-518 and 1497-1876 (Roles, the rules up to the start of „Every value with its source”, the scene rule and the body-row rule); the rest (lines 519-1496 and 1877-end, about 1100 lines: the rules from „Every value with its source” on, the screens Mapy, Wiedza, Postać, the program editor, Siedziba, the chronicle, the end-of-run window, the list of accounts, Examples, Where in code) I did not read, only the list of headings and a search for „Otulin” (no match before my edit). The handoff says whole; the slice's change touches only the three places above.
- The plan's Foundation entries D-39, D-337, D-316, D-317 (the handoff names them by decision only): I read the decisions themselves whole, at `foundations/decisions.md:5050-5078`, `:11478-11602`, `:12333-12472`, `:12473-12566`; the plan's wording of those entries I did not open (the handoff directs me to open neither the plan nor the task).
- The *Read* range `foundations/decisions.md:11372-11491` for D-337 in the plan differs from the handoff's current range `11478-11602`; I used the handoff's.
- `.the-way/product-guidelines/styleguide/SKILL.md`: read whole; the files it names (`recognize.md`, `starting_rules.md`, `research.md`, `audit.md`, `settle.md`, `task_document.md`, `hand_back.md`, `template.md`) I did not read: see the next section.

## Which step of the skill needed the human, and how I went on

The skill `the-way-maintain-styleguide` leads the refinement of a styleguide task with the human (steps 1-5: recognize, starting rules, audit, settle, hand back) and writes no styleguide file itself ("Never writes: the styleguide's file"); the file is written by the cycle's author. Every step that asks the human (settle, hand back) did not run. I made the smallest change the spec names, by the form of the file as it stands (each rule: *Decision*, *Invariant*, *Good*, *Bad*, then prose; the table of Roles with the meaning unchanged and the *Decision* column unchanged) and checked it with `check_instructions.py` as the handoff said. The look of the glow stays marked as the agent's choice for the human to judge at the request (D-415), as the handoff asked.

## Searches not found or unclear

none (the search for „Otulin” in the styleguide found nothing before my edit, as expected).

## Choices (with the way rejected and its cost if wrong)

1. **The glow is described inside the paragraphs of the scene rule as one new paragraph, with no new list item in the order of layers.** Rejected: a new item „poświata Otuliny” in the list of layers, which the plan's wording ("in its order of layers") could suggest. It would say a layer exists where the code has none (the CSS comment says so itself). Cost if wrong: one sentence moves into the list.
2. **The source of the look is stated in the scene rule's paragraph, not in the table Roles.** The glow has no role (D1 rejects a new role), so no Roles row names it; the rule "Every value with its source" gives the sources to `tokens.css`, which already holds them in comments. Cost if wrong: the same sentence moves.
3. **D-415 added to the scene rule's *Decision* line**, because the paragraph cites it. Cost if wrong: remove one identifier.
4. **The note's order is stated as a full list in the bullet of the cell**, not only the two new words, so the reader of the guideline need not open D-337 to know that Otulina's note replaces „bez ognia {n} min”. Cost if wrong: one sentence.
5. I did not add Otulina to the *Good*/*Bad* lines of the two rules (the spec names only the Roles row and the two rules' paragraphs). Cost if wrong: one more example.

## Problems as observed

- `check_instructions.py` reports 4 warnings, all on `.stryker-tmp/sandbox-*/…AGENTS.md` (untracked Stryker leftovers in the worktree); they are warnings, exit 0. Not a failure of this slice; not removed (not mine, outside my *Change*).
- The Prettier alignment of the Roles table: the file's table is already unevenly padded in places (row `highlight`), so I changed the text of the row without re-padding the table.
