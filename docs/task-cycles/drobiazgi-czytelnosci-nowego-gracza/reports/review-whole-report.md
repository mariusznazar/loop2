PASS f34b0d7a24d930e2a95f276449a7ea535359ee7a

# Review of the whole change — task `drobiazgi-czytelnosci-nowego-gracza`

Range `214ed124e42e8e5c03ba7a1c0131da8728fe823d..f34b0d7a24d930e2a95f276449a7ea535359ee7a`, nine commits,
no plan, no spec, no slice and no earlier review. `git rev-parse HEAD` in the reviewed worktree is
`f34b0d7a24d930e2a95f276449a7ea535359ee7a`; `.the-way` stands on the pinned `1c4e3df4`. Method:
`.the-way/task-cycle/review/SKILL.md` and `whole_change.md`, read whole.

Blocking findings: none. Minor findings: 8 (7 within the task, 1 outside it). Out of scope: 1 finding
and 3 lines of *Declined to judge*.

## Findings

### Critical

none

### Important

none

### Minor

1. **Within the task.** `src/browser/sim/understanding.ts:418-422` (`usedByARecipe`). StrykerJS on lines
   417–505 leaves the mutant `def.recipe?.uses.some(...)` → `def.recipe?.uses.every(...)` alive at
   `understanding.ts:420:5`. With `every`, an item counts only where some recipe uses that item alone,
   so an item used only in a recipe of several kinds (today the rope: club, spear, hatchet, shield,
   carrier) would not bring „Wytwórz”. With today's data the mutant is equivalent for every piece that
   can enter a backpack by „Zbierz”, „Obchód” or loot (stick, berry, moss, fibre, herb, stone, skin,
   fang and fur each have a recipe of their own kind alone; the rope only enters by crafting, which
   needs „Wytwórz” known), so no player sees a difference now; but D-121 binds „any item that some
   recipe uses”, and the first gatherable or lootable item used only beside another one breaks it
   with every test green. Class (testing guidelines, *Mutation testing*): equivalent today, a real gap
   for the next recipe of several kinds. A case with a laid recipe row (as `tests/sim/discovery.test.mjs`
   already lays a loot row on the wolf) would close it. Evidence:
   `.runs/task-cycles/drobiazgi-czytelnosci-nowego-gracza/reports/review-whole-probe_stryker.out`
   (command below, 105 killed, 4 survived; the other three survivors are in unchanged lines and
   equivalent, see *Checks*).
2. **Within the task.** `src/browser/view/character-status.ts:8-13` and `:28-30`. The new `inCamp`
   repeats the condition `statusLine` already holds for „W obozie” (`state.loops[id] === undefined` and
   the run's character not this one) instead of `statusLine` calling `inCamp`. Today the two agree (and
   agree with the glossary entry „at the camp”), but a later change of one copy would put the link
   „Wybierz mapę →” under „Przejście: …” or drop it under „W obozie”, which D-447 forbids; the frame
   test would catch the first visible case, not the drift itself. Structure below any threshold of
   size, so Minor (WAY-363).
3. **Within the task.** `tests/view/character-screen.test.mjs:453-455`. The new test was inserted between
   the comment „// D-280. Catches „← Siedziba” missing, standing inside an area rather than at the top of
   the screen, and leading anywhere but Siedziba.” and the test it describes (now at line 476), so the
   comment reads as the description of the link test. A reader of the file is misled about what each
   test catches; no effect on the run.
4. **Within the task.** `foundations/decisions.md:5023` (D-447 *Rejected*) and `:4622` (D-280
   *Rationale*). D-447's *Rejected* still refuses „buttons as in loop, the way back to the map run, the
   pick of a map and the start of an earning loop — … makes a second way to what the menu bar and the
   screen Mapy already do”, and D-280's *Rationale* still says „so no button leading to the maps stands
   at a character”, beside binding sentences that now put a link to `#/mapy` at a character in the
   camp, which is a second way to what the menu item „Mapy” does. Neither is false word for word (the
   link is no button and picks no map), and D-447's *Rationale* gives the reason for the link, so the
   code does what the binding sentences say; but a later reader can read the *Rejected* as refusing
   the link. One clause in each (a button that picks a map in the frame, as against a link to the
   catalogue; "on Siedziba" in D-280's sentence, as D-330 has it) would remove the reading.
5. **Within the task.** `guidelines/styleguide-browser-view.md:1626`, rule „Hints of the tutorial”:
   „tekst w `text`, jaśniejszy niż `text-secondary`, którym podpowiedź była pisana, gdy stała na
   `panel`.” The clause after the comma tells the earlier state, not the rule as it stands; the same
   reason stands in D-40's *Rationale*, where a reason belongs. Polish of a guideline.
6. **Within the task.** `foundations/decisions.md:5142`, D-40's pair of examples, complies: „a hint of
   the tutorial lying over the screen on a deep fuchsia `hint` with its frame in `window-frame`.” The
   example names the value of the token, so the change of value the author itself offers (indigo, one
   value in `tokens.css`) needs an edit of D-40, while the styleguide's rule „A fault of one screen is
   fixed in its component” says a change of value that keeps the meaning is no decision. „on `hint`”
   alone keeps the example true for any value within the bound.
7. **Within the task (acceptance criterion).** Author's report, table „What "Wytwórz" now changes in
   the course of the game”, column *Before* of the rows fibre, herb, stone and wolf's loot („the trees
   at the first moss; none from the fibre”, „at the first moss”). Before the change the crafting trees
   came at the later of the first moss and the first piece of their item: where the moss came first,
   the first fibre already brought „Napraw”, the rope and the tree of simple tools — the author's own
   probe shows it, `author-probe_effect.out`, base Las: „7x [Napraw, rope]” for both crafting trees.
   The column *now* and the paragraph proposed for the request are right (checked against the data
   of `src/browser/sim/data/skills.ts`, the tests of `tests/sim/discovery.test.mjs` and the probe's
   medians and counts); the description the request quotes should not carry the *Before* column as it
   stands, or should say „at the later of the first moss and the first piece”.
8. **Outside the task.** `src/browser/AGENTS.md:9`: „without a human, name the missing or changed value
   in your report instead of choosing one.” Read alone, it forbids the value of `--hint` the author
   chose; read with the rule it points to (`guidelines/styleguide-browser-view.md:541-552`, a value „której
   wybór przyjęty tekst zadania … zostawia agentowi”, and `:569-571`, „także z wyboru, który przyjęty
   tekst zadania zostawia agentowi, w granicach progu”), it does not. The two texts should say the
   same thing in one place; the change is not the place to settle it.

## Judgments on the points of the handoff

1. **„Wytwórz” (point 4).** `happened` raises `ingredientCollected` where a gathering or a patrol puts a
   piece of an item some recipe uses into the backpack (backpack difference, `understanding.ts:473-483`)
   and where the `looted` event of a beaten creature lists such a piece in `taken`
   (`understanding.ts:459-461`); `lost` brings nothing, and the event of a death minute is cut before
   both (`:450`). `looted` reaches `discover` in either phase of the minute (`src/browser/sim/run.ts:858-861`,
   `src/browser/sim/game.ts:918-973`). Every other way into a backpack: the trip plan at the start of a
   map run (no event, see *Declined*), crafting (needs „Wytwórz” already), a gear swap (outside a map
   run). The first moss still brings the bandage (row of `tests/sim/data.test.mjs`, the moss row of
   `tree-entry.test.mjs`), and „Opatrz” still comes with the first crafted bandage
   (`craft-and-tend.test.mjs`). Saved games: the saved Understanding holds action kinds, not revealing
   events; `src/browser/sim/saved-game.ts` names no `Revelation`; the shape and version are unchanged
   and D-386 admits the new states; a character already past the first moss holds „Wytwórz”, one that
   is not gets it at its next piece. No irreversible operation.
2. **The value of `hint` (point 1).** The choice stands under the two texts read together (Minor 8 is
   about their wording). The `Source:` comment of `src/browser/tokens.css:17` gives what the rule asks
   for a value the task leaves to the agent: the agent's choice, the task, the date, the D-42 bound and
   the palette with its version and file. My own conversion and ratios agree with it:
   oklch(29.3% 0.136 325.661) → `#4b004f`; text 10.06:1, text-label 4.52:1, window-frame and
   control-border 3.08:1, focus 13.53:1; hue 297° against player-change 44.2°, danger 61.9°, the greys
   57°, rule-running 94° (`review-whole-probe_hue.out`). The role is complete in the roles table
   (`styleguide-browser-view.md:21`), D-39, D-40, D-42, the invariant and its test (`hint` in
   `BACKGROUNDS`, `PASSING`, `WHITE_BACKGROUNDS` and five `FLAGGED` cases), the kitchen-sink role list
   (`src/browser/kitchen-sink/role-samples.tsx`) and the styleguide rules „Hints of the tutorial”,
   „Every background with its text”, „Contrast of every pair” and „States of shared controls”. The
   margins are thin but tested; a lighter value breaks the frame's 3:1.
3. **D-40 at 599 words and the marks `the cycle's` (point 3).** The two clauses taken out of D-40 keep
   their meaning elsewhere: the zones and the marker in D-42's third paragraph and the invariant; the
   plaque's icon in D-43. The marks: D-42 and the invariant are required by To do 1 and *Decisions in
   play* though no row carries them; D-280 by Q3's answer („Zmienia D-447 i D-280”); D-39 by its own
   list of backgrounds; D-128 only gains a kind in its *Verification*, its binding sentences unchanged
   as *Decisions in play* says; D-306 loses a reference to the withdrawn number, which the template
   demands. Each changes meaning without an accepted row, so it is accepted by the merge (WAY-14) and
   marking it `the cycle's` is right. Contradiction with a settlement: none found.
4. **The stack after the name field (point 5).** `RunHead` (`src/browser/view/program-panel.tsx:636-649`)
   now draws the field, then the stack; a frame lies over what follows its zero-height place, so the
   field and „Zapisz” are never under a frame, in either layout (same DOM; the phone layout changes no
   order). D-482's „moves nothing” holds: the frames move with their place, nothing in the page moves
   for them. Where the field opens, the stack lies over „sprawdzane od góry” and the first rows, as it
   did with the field closed; nothing the player needs for the name is covered.
5. **The removal (point 3).** A search of every tracked file outside `.the-way` for „Dodaj regułę z
   tym”, `discoveryRule`, `discovery-rule`, `describedBy`, `addDiscoveredRule`, `ADD_RULE_REASON`,
   `D-313`, `canAdd`, the two reason classes, `onAddRule` and `addRule(` finds only D-122's *Rejected*,
   the row of D-313 in the withdrawn list and the unrelated `addRule` of `program-editor.ts`. D-313 is
   withdrawn as the template gives (row with *Why* and `none`, every reference rewritten;
   `foundation_check.py` 0 errors). The rewritten tests keep a requirement each: the band holds
   „Wznów” alone, „Wznów” calls its callback twice, the window's discovery part holds no button and
   adds no rule, the scrolling part holds no button with a discovery present
   (`tests/view/end-window.test.mjs:559-580`). No test passes vacuously that I found.
6. **„Wybierz mapę →” (point 2).** Last child of `.character-screen-status`, only where `inCamp`; under
   the stop line; absent in a map run going, paused or ended and in an earning loop (frame test,
   `character-screen.test.mjs:632-701`); none on a card of Siedziba
   (`headquarters-screen.test.mjs:431-435`); the phone block of `character-screen.css` gives it the
   touch target and drops the hover background on touch; keyboard order follows the frame, before the
   gear. Not judged in a browser by me; the author measured 106.1 × 48 at 360 px.
7. **The acceptance criterion (point 7).** See Minor 7: the *now* column and the paragraph for the
   request are right, the *Before* column is not for fibre, herb, stone and loot.
8. **What the author did not read (point 8).** Read by me: the index of my selection (below), D-480 and
   D-120 in the index, D-128 and D-330 whole, D-287 and D-331 in the index, the whole styleguide
   (`guidelines/styleguide-browser-view.md`), the glossary entries „at the camp”, „Understanding” and
   „beaten attack”. Nothing there goes against the change; D-330 refuses a button at a character on
   Siedziba only, which the change keeps.

## Declined to judge

- Pieces of an ingredient that enter the backpack from the chest by the trip plan at the start of a map run bring no „Wytwórz”: the task names „Zbierz”, the patrol and loot, and the chest holds only what a collection already revealed.
- An earning loop's map run discovers nothing (D-249), so ingredients it brings reveal nothing; untouched by the change.
- `Enter` in the field „Nazwa programu” does not save (the author's side observation); code the change does not touch.

## Checks

| Check | Command or method | Result |
|---|---|---|
| Head and pin | `git rev-parse HEAD`; `git -C .the-way rev-parse HEAD` against `git ls-files --stage -- .the-way` | `f34b0d7a…`; `1c4e3df4…` equal |
| Build | `npm run build` | exit 0 |
| Node tests of the touched parts | `node --test` on every `tests/view/*.test.mjs` and `tests/sim/*.test.mjs` | exit 0, 3882 pass, 0 fail, 80 s |
| ESLint | `npx eslint` on every added or changed `.ts`, `.tsx`, `.mjs` of the range | exit 0 |
| Prettier | `npx prettier --check` on the same and the changed `.css` | exit 0 |
| Size of functions and files | `node tests/quality/eslint-size-rules.mjs` on the head | exit 0, „0 functions and files over a threshold in 472 files” |
| Sizes of changed files | `python -B .the-way/task-cycle/change_file_sizes.py <base> <head>` | 47 files, −978 lines; largest growth `tests/sim/discovery.test.mjs` +162, `src/browser/sim/understanding.ts` +17 (704 lines) |
| Invariant tests of the tokens | `python -B -m unittest test_design_token_contrast test_design_token_sources test_browser_view_token_values test_application_build_kitchen_sink` in `tests/invariants` | exit 0, 12 tests |
| Further invariant tests | `python -B -m unittest test_content_identifiers test_simulation_isolation test_simulation_inputs test_browser_view_framework test_browser_view_focus_outline` in `tests/invariants` | exit 0, 24 tests |
| Mutation check | `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/understanding.ts:417-505"` | exit 0, 109 mutants, 105 killed, 4 survived, 6 min 7 s |
| Foundation | `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| Instruction files | `python -B .the-way/instruction-files/check_instructions.py` in the reviewed worktree | exit 0, 0 error, 0 warn, 124 info |
| Value of `hint` | `python -B -I review-whole-probe_hue.py src/browser/tokens.css` (copy in `reports/`) | conversion, hues and ratios as in point 2 |
| Screenshot files in the range | `git diff --stat` of the range | none |

The four survivors of the mutation check: line 420 (Minor 1); line 447 (`found` starting with a stray
element, equivalent: it matches no revealing event of the data), line 450 (`if (after.death)` taken
away, a line the change did not write; equivalent in practice, a death minute carries no finished
action nor loot — not judged further, outside the change) and line 501 (`default: break` taken away,
equivalent).

Not run: the full `npm test` (the handoff gives the gate to CI on the request); the Python tests of
the account server, deployment and agent workflow, `tests/balance/*` and `tests/http.test.mjs` (the
change touches none of their files); no walk in a browser (the author's walk and screenshots are its
evidence; the phone layout of the hint stack and the keyboard order of the link stay unverified by
me). No command ran longer than 15 minutes. CI runs the one command on the request; until it does,
the full gate of this head is unchecked.

## Reaches beyond the dispatch

- `src/browser/sim/game.ts:890-1000`, `src/browser/sim/run.ts:850-862`, `src/browser/sim/loot.ts`,
  `pieces.ts:290-340`, `trip.ts:56-95`, `judging.ts:70-100`: every way a piece enters a backpack and
  whether `looted` reaches `discover` (point 1).
- `src/browser/sim/data/items.ts`, `skills.ts`, `campfire.ts`: which items recipes use and which pairs
  grow which tree, to check the table of the acceptance criterion.
- `src/browser/AGENTS.md`: the rule on a value of a token (point 2).
- `.the-way/elements/decisions/template.md:205-247`: how a decision is withdrawn (point 3 of the task).
- `.the-way/task-cycle/remarks_check.py` (docstring): the form of this report's last section.

## Working copies

All stood in `.runs/review-whole/`
(diffs, indexes of decisions, extracts of entries, the outputs of the node run and of StrykerJS, the
script of the value check); removed before returning. Kept in `reports/` beside this report:
`review-whole-probe_stryker.out` (Minor 1), `review-whole-probe_hue.py` and
`review-whole-probe_hue.out` (point 2). `dist/` and the StrykerJS report under `.runs/stryker/` are
written by the product's own build and tool. No worktree was made: every check ran in the reviewed
worktree and changed no tracked file (`git status --short` empty after the runs).

## Unread material

Decisions read whole: 17 of the 394 of the index of my selection (82 in full, 312 by heading):
D-39, D-40, D-42, D-121, D-122, D-128, D-249, D-280, D-306, D-313 (its deleted text), D-330, D-345,
D-386, D-403, D-447, D-476, D-482, and through the index's full listing the binding sentences of the
82; D-43, D-44, D-195 and D-480 as their binding sentences in the index only. The index was written
with `decision_index.py` for the sections „Discovery and the Understanding”, „Tutorial”, „Look of the
browser view: styleguide, controls, pictures and fonts”, „Browser view: screens, navigation and their
code” and „Screen of a map run and the end-of-run window”, `--part browser-view`, `--part simulation`
and the decisions of *Decisions in play* and of the `decision:` lines of altered tests; I ran through
all 312 headings and opened D-249, D-345, D-386, D-403 and D-476 from them. Decisions bearing on the
change left unread whole: D-195 and D-480 (binding sentences only), D-479 (heading only; its pairs read
in `skills.ts`).

Guideline files: `guidelines/coding.md`, `coding-browser-module.md`, `coding-simulation-module.md`,
`coding-content-data.md` and `styleguide-browser-view.md` read whole; `guidelines/testing.md` read whole
but for lines 176-184, nine rows of the table of trust boundaries (the change touches no boundary).
Invariants: `design-token-contrast` whole; the others only through the tests I ran. Part map: the
entries `browser-view` and `simulation`. Glossary: „at the camp”, „Understanding”, „beaten attack”;
the-way's glossary not read.

## Searches not found or unclear

- `src/browser/AGENTS.md:9` and the styleguide's rule „Every value with its source” say differently whether an agent with no human present may choose a value the task leaves to it (Minor 8).
- The task's list of signal colours names `selected`; D-39's five name `player-change` and not `selected` (the value keeps clear of both).
