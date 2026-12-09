# Findings of the review of the whole change — Minor findings within the task, to fix

Source: `reports/review-whole-report.md` (reviewer's first line `PASS f34b0d7a24d930e2a95f276449a7ea535359ee7a`), range `214ed124e42e8e5c03ba7a1c0131da8728fe823d..f34b0d7a24d930e2a95f276449a7ea535359ee7a`.
Blocking findings: none. Contradiction: no (the review reports: "Contradiction with a settlement: none found.").
Finding 8 of the report (outside the task's scope, `src/browser/AGENTS.md:9`) is not fixed and is not in this file.

## Minor findings (reviewer's words)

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
