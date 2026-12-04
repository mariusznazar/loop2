# Findings of the review of the whole change

In the reviewer's words: the blocking finding first, then the Minor findings within the task.

## Blocking (from `review-whole-addendum.md`)

**I1. D-23's *Verification* still says that a program rule naming the berry it eats is taken in without the berry. The program check now keeps it, and the test case behind the clause no longer checks it.** Within the task. The slice is the foundation entries (commit `393d5387`, which rewrote D-23's binding sentence and left its *Verification*), together with slice 3 (commit `86203cd9`, which turned the case into a check of identity).
- Place:
  - `foundations/decisions.md`, D-23 *Verification* (about line 8543): „tests: a program holding a rule group inside a rule group refused; a program rule naming the berry it eats taken in without it; …”.
  - `tests/sim/campfire.test.mjs:555-574`, the case „the program check takes the six actions before sending and during a map run”, which carries the line `decision: D-23` for that clause.
- What is wrong:
  - At the base, „Zjedz — jagoda” named no item. The case gave the check `{ kind: "eat", item: berry }` and asserted that the stored program held `EAT = { kind: "eat" }`, so the field was dropped. That is the clause of D-23.
  - Since slice 1 the berry is the target of „Zjedz” and the check keeps it (D-443, D-363; `src/browser/sim/programs.ts:204-214`).
  - Slice 3 changed `EAT` to `{ kind: "eat", item: berry }` (`tests/sim/campfire.test.mjs:44`). The second half of the case now asserts that the input comes back as it went in. The first half of the same case already asserts that, since `EAT` is among `NEW_ACTIONS`.
  - So the *Verification* states a behaviour that the code no longer has, and that D-443 now contradicts. The clause still cites a test case for it, and that case passes whatever the check does with a field it does not read.
- Why it matters:
  - D-23 is an entry this change changes. By WAY-263 and WAY-364, a finding that an entry's content disagrees with the code is Important.
  - A reader of D-23 is told that the program does not name the food it eats, the opposite of D-443.
  - What the clause was there to hold — that the check drops a field an action does not read — is no longer held by this case for any action. The test diff shows it, as described above.
- What would fix it:
  - Rewrite the clause of D-23's *Verification* (for example, a program rule whose action names no item taken in without a field given to it), or drop it.
  - Make the second half of the case check that clause with an action that takes no item (for example `{ kind: "walkToCampfire", item: berry }` stored as `{ kind: "walkToCampfire" }`), or remove the redundant half.
- Contradiction: yes — D-23 (its *Verification*), against D-443 and the code of the program check.
- Evidence: `git show 81bfa931:tests/sim/campfire.test.mjs` lines 556-574 (the base `EAT` is `{ kind: "eat" }`) against the head's lines 44 and 556-574; the D-23 entry at the head.

## Minor within the task (from `review-whole-report.md`)

Each finding: place, what is wrong, why it matters, evidence, and whether it lies within the task.

**M1. The trust-boundary table of the testing guidelines still says version 15 is the current one.** Within the task (slice 2; carried from the review of slice 2).
- Place: `guidelines/testing.md:177`, the cell of `src/browser/sim/previous-programs.ts`: „(po dokumencie każdej wersji od 1 do 15, a 15 jest bieżącą)”.
- What is wrong: the change raised `SAVED_GAME_VERSION` to 16 (`src/browser/sim/saved-game.ts:123`), and the case named in that cell reads documents up to the current version (`tests/sim/previous-programs.test.mjs:136`, `:264-283`). The same cell was edited by this change (slice 2 added the sentence on the three translations), so the stale bound stands beside new text.
- Why it matters: a reader of the table of trust boundaries is told the wrong bound of the case that holds the reader's version range.
- Evidence: `guidelines/testing.md:177` at the head; `SAVED_GAME_VERSION = 16`.

**M2. Several *Verification* fields the change writes say „which no test holds yet” of parts the change's own tests hold, and two carry words of the cycle's history.** Within the task (foundation entries, slices 2, 7, 17, 18, 25; Q-32 leaves them to the return step).
- Places and what each says against the tests:
  - `foundations/decisions.md`, D-401 *Verification*: „For the translations of „Zjedz — jagoda”, „Zasil — ognisko” and „Zapal — patyk”, which no test holds yet …” — `tests/sim/previous-programs.test.mjs` holds the three translations, the bound of version 15 and the skip of a version-16 program without a target (the cases named in `guidelines/testing.md:177`).
  - D-443 *Verification*: „For a program holding the former „Zjedz — jagoda”, „Zasil — ognisko” or „Zapal — patyk”, which no test holds yet …” — same tests.
  - D-290 *Verification*: „For „Zapal”, „Zasil” and „Zjedz” as one cell each and for the stone knife, the spear and the fang knife among the targets of „Uderz”, which no test holds yet …” — `tests/view/rule-editor.test.mjs:1737` lists the cells exactly, and `tests/view/repair-pick.test.mjs:127` („„Uderz” has no price at its cell, and its targets are the weapons of the data, „Patyk”, „Tłuk”, „Kamienny nóż”, „Włócznia” and „Nóż z kła”…”) holds the targets.
  - D-128 *Verification*: „Unheld: the loot entering the backpack, which a later slice gives, so a skin brought into a full backpack is not tested.” — the loot now enters the backpack (`tests/sim/loot.test.mjs:78-143`); the clause also names „a later slice”, a step of the cycle, in an entry that is to describe the present state; and its sentence „For the simulation reading what reveals a thing from the data, …, hold for the first beaten attack …” has lost its verb's subject („tests hold”), so it reads garbled.
  - D-480 *Verification*: only an agent's comparison, while `tests/sim/loot.test.mjs` and `tests/view/chronicle-loot.test.mjs` hold the loot, its order, the loss at a full backpack and the entry of the chronicle.
  - D-363 *Verification*: „Since slice 7 of katalog-przedmiotow, the tests of `tests/view/program-editor.test.mjs` hold …” — a step of this cycle named inside a product decision.
- Why it matters: the decisions understate their own tests, so a later reader treats held parts as held only by an agent's reading, and the words „a later slice” and „slice 7 of katalog-przedmiotow” mean nothing once the cycle is closed. The binding sentences agree with the code (I checked each against the code and its tests), so no entry forbids or requires what the code does otherwise; the fields are stale, not wrong about behaviour.
- Evidence: the entries at the head and the test cases named.

**M3. The commit that only reformats three test files is not entered in `.git-blame-ignore-revs`.** Within the task (slice 31).
- Place: commit `8cce3534` (the head; „style: :art: the three test files Prettier named keep its layout …”), `.git-blame-ignore-revs`.
- What is wrong: `guidelines/coding.md`, rule `### Reformatting commits`: „Przeformatowanie kodu … idzie osobnym commitem z samym wynikiem formatera, a jego hash trafia do `.git-blame-ignore-revs` w kolejnym commicie”; *Bad*: „commit przeformatowania bez wpisu w `.git-blame-ignore-revs`”. The hash cannot stand in the commit it names, so a later commit of this branch has to add it; none does yet. Slice 31's report says so under *Choices*.
- Why it matters: `git blame` on the 49 reformatted lines of `tests/sim/catalog-food-fire.test.mjs`, `tests/sim/catalog-maps.test.mjs` and `tests/view/chronicle.test.mjs` points at the formatting commit instead of their author.
- Evidence: `grep 8cce3534 .git-blame-ignore-revs` finds nothing; `git show --stat 8cce3534` lists the three files and nothing else.

**M4. The preview of „Szybki posiłek” still counts from the berry's 5 minutes, which is no longer the time of eating every food.** Within the task (slice 12, which gave each food its own minutes; same class as task point 5's correction of two other branches).
- Place: `src/browser/sim/data/skills.ts:327-334`, `quickMeal.preview: { base: 5, step: -1, unit: "min", minimum: 1 }`.
- What is wrong: since slice 12 eating takes `food.minutes` of its target (`src/browser/sim/run.ts:189-191`): the berry and the dried berry 5, the mushroom 3 (`src/browser/sim/data/items.ts`). The screen Postać shows the branch as „teraz 5 min → po kupnie 4 min”, which is untrue for the mushroom (3 → 2). Task point 5 asks the two branches whose previews named the stick's 20 and the bandage's 25 to „mówić prawdę przy szczapach i okładzie”; this change created the same kind of untruth for „Szybki posiłek” by giving foods different times, and Choice C20 did not reach it.
- Why it matters: the step (−1 minute a rank) is right, the absolute number shown is the berry's; a player who eats mushrooms reads a wrong time. The consequence is small, hence Minor: a preview from 0 in „min krócej”, as C20 did for the two other branches, would fix it.
- Evidence: the data and code lines above; `tests/sim/eating-time.test.mjs:65` holds the shortening of the berry only.

**M5. No view test holds that „Zjedz” shows no time at its cell and the time of each food at its target.** Within the task (slice 12).
- Place: `src/browser/view/program-editor.ts:881-882` (`actionTime` gives no time for an action whose `minutes` is an object) and `src/browser/view/item-target-pick.ts:63-75` (`itemTargetTime`); tests: `tests/view/program-editor.test.mjs:1560-1599` hold the time of „Wytwórz” and „Opatrz” only.
- What is wrong: since slice 12 the cell „Zjedz” of the pick of actions, which read „5 min” at the base, shows no time, and each food in the pick of its target shows its own minutes („Grzyb … 3 min”). D-293's general clause covers it („an action whose time its target gives shows that time at each target”), but its binding sentence names „Wytwórz” and „Opatrz” alone and its *Verification* holds them alone; slice 12's own check of the pick (its check 11) was a one-off run, not a test.
- Why it matters: a later change of `actionTime` that drops the time of a food target, or gives „Zjedz” a time at its cell again, passes every test.
- Evidence: `grep -rn "itemTargetTime\|actionTime(" tests/view` finds no case with `eat`.

**M6. No case of the saved-game tests reads the three verbs with a target of another property, or with none, at each place a document holds an action.** Within the task (slice 2; carried from the review of slice 2).
- Place: `tests/sim/saved-game.test.mjs:4629`, `const VERBS = ["craft", "tend", "equip", "pressure", "strike", "repair"]`, the verbs of the crafted-place cases.
- What is wrong: the load refuses such an action, through the program check it uses for rules and for the action of an activity (`src/browser/sim/saved-game.ts:300-328`), and the check's refusal is held in `tests/sim/action-targets.test.mjs`; but no case at the trust boundary of the load puts `{ kind: "eat", item: "stick" }` or `{ kind: "eat" }` at each place. The review of slice 2 showed the refusal by a probe only (`reports/review-2-probes/`).
- Why it matters: coverage at a trust boundary; a later reader of actions apart from the program check would go unseen.
- Evidence: the list above.

**M7. The sweep of hostile values of the load covers the pieces of the club alone.** Within the task (slice 19; carried from its review).
- Place: `tests/sim/saved-game-pieces.test.mjs:730` („no value a document can hold, at any place of its pieces, throws out of the load”) runs over `documentWithPieces` (`:90`), which holds clubs only.
- What is wrong / why it matters: the load reads a piece of clothing and of the shield by the same function, and the crafted cases of `:472` onward refuse their numbers, so nothing is broken; but a later check that reads a number of one kind apart would go unswept.
- Evidence: the file at the lines named.

**M8. The type of the numbers of a piece names all five numbers, though a piece holds two.** Within the task (slice 19; carried from its review).
- Place: `src/browser/sim/pieces.ts:19-24` (`PieceNumbers = Record<PieceNumberName, number>`) and `src/browser/sim/data/items.ts:21-22`.
- What is wrong: reading `damage` of a piece of clothing compiles and gives `undefined` at run time. The comment of the type says so. Slice 24 removed the one reader that did it (`pieceWords` now reads by the kind's row, `src/browser/view/gear-lines.ts:44-52`), so no player sees it today.
- Why it matters: the type checker does not stop the next such reader.

**M9. A row of a kind kept piece by piece whose `drawn` lacks one of its numbers fails with a bare TypeError; an extra draw is ignored.** Within the task (slice 19; carried from its review).
- Place: `src/browser/sim/pieces.ts:66-82` (`rowOfKind` checks that one of `weapon`, `clothing`, `shield` is given and that `drawn` exists, not that `drawn` names exactly the kind's numbers) and `:151` (`drawn[name]!`).
- What is wrong / why it matters: a data mistake surfaces as „Cannot destructure property 'width' of undefined” at the first making instead of the named fault. `tests/sim/data.test.mjs` holds the draws of today's rows, so no current data trips it.

**M10. A case asserts a value with no decision named as its source.** Within the task (slice 19; carried from its review).
- Place: `tests/sim/pieces.test.mjs:513-519`, „a strike aimed at a kind of piece that is no weapon deals no damage, with a piece of it or without”.
- What is wrong: it asserts `null` with no line `decision:`, against `guidelines/testing.md`, *Where the expected value comes from* („skąd ta wartość?”); the source is D-144's sentence on the targets of the strike.

**M11. `bindingBlowsOf` still gives the blows of „Mocne wiązanie” to any marked item, while the making now gives them to weapons alone.** Within the task (fix of slice 19; *Defects left uncorrected* of `fix-19-report.md`).
- Place: `src/browser/sim/skills.ts:133-135`; its case in `tests/sim/skills.test.mjs` (the laid twig) and D-379's *Verification* clause „an item laid in the data getting „Mocne wiązanie” by its mark”.
- What is wrong / why it matters: its one caller, `drawPiece` (`src/browser/sim/pieces.ts:157-158`), asks only for a weapon, so nothing in the product is wrong; a later caller (a repair, a preview) would read the wider rule.

**M12. The words of wear write „z” before every limit, while the styleguide's own rule for the bear's record writes „ze” before numbers spoken from „sze” or „st”.** Within the task (slice 24; Q-36).
- Place: `src/browser/view/gear-lines.ts:44-52` (`pieceWords`: „{Przedmiot} — {n} z {limit} …”) and the new examples of `guidelines/styleguide-browser-view.md:1314` („Tułów: Kaftan z włókna — 610 z 610 min, −17 % chłodu”); against `guidelines/styleguide-browser-view.md:1042-1044` („z „ze” zamiast „z” przed liczbą, której pierwsze wypowiedziane słowo zaczyna się od „sze” albo „st” albo jest zerem („ze 120”, „ze 16”…)”) and `withPreposition` of `src/browser/view/counted-name.ts`.
- What is wrong: the fibre tunic and leggings draw 540-780 minutes (executor-21 report), so „600 z 610 min”, „z 6xx” and „z 16 ciosów” (the spear draws 13-19 blows) are common; the styleguide now holds two rules for the same preposition. The weapon's line had the same form before this change.
- Why it matters: Polish that reads slightly off on the screen Postać and in Siedziba; no meaning is lost.

**M13. The price function prices any target it is given, also one the verb does not take.** Within the task (slice 1; Q-15).
- Place: `src/browser/sim/program.ts:154-160` (`case "lightItem": case "feedCampfire": case "eat": … if (item !== undefined) pieces.push({ item, count: 1 })`).
- What is wrong / why it matters: `actionPriceText(state, "eat", "bandage")` gives „1 opatrunek” (executor-7 report, `reports/executor-7-base-program-editor.log`). The rule panel never passes such a target and the program check refuses the pair, so no player sees it; a later caller would get a price for an action the game refuses.

**M14. A mutant of the count of lost loot survives.** Within the task (slice 18).
- Place: `src/browser/sim/loot.ts:42`, `lost.push({ item, count: count - kept })`; StrykerJS mutant `count + kept` survives.
- What is wrong / why it matters: every row of today's data leaves 1 piece of each item, so `kept` is 0 wherever a piece is lost and the mutant gives the same result; no case lays a row with a count above 1 and room for part of it. The entry of the chronicle writes „{n} × ” before such a count (`src/browser/view/chronicle-entries.ts:427-433`), so a wrong count would reach the player once a row gives 2.
- Evidence: `.runs/review-whole/head/stryker-worn-loot.log` (removed with the working copy; result quoted under *Checks*).

**M15. A case picks an item of the data by its place in the list.** Within the task (slice 33).
- Place: `tests/view/program-editor.test.mjs:1778`, `assert.equal(craft[16].label, "Szyna (3 patyki)")`.
- What is wrong: `guidelines/testing.md`, *Test inputs and expected values*: „Dane gry, których dotyczy test … wybieraj po identyfikatorze, nigdy po miejscu w danych gry”. Each later item with a recipe moves the index (slice 33 moved it from 7 to 16). The full list asserted just above it fails first, so nothing slips through; the cost is churn.

**M16. One comment line of the saved-game test is far longer than its neighbours.** Within the task (fix of slice 2; carried from its review).
- Place: `tests/sim/saved-game.test.mjs` around the comment over `DOCUMENT` (`:1840-1845` at the head; the long lines of the file by `awk` are at `:783`, `:796`, `:952`, `:1163`, `:1287`, of 128-143 characters, not all of this change). Prettier does not wrap comments; polish only.

**M17. The message of commit `6043804a` claims credits that the next commit adds.** Within the task (slice 13; carried from its review).
- Place: commit `6043804a` („… credited with their titles, authors and pages, and listed in the tests of credits”), which holds only the six SVG files; the credits came in `a5de8861`.
- Why it matters: a bisect lands on a commit whose message promises what it lacks; nothing at the head is affected, and a squash would remove it.

## Minor within the task, new in the addendum (from `review-whole-addendum.md`)

**M18. Changed decisions keep the former names of the rewritten actions in their *Rationale* and *Rejected*.** Within the task (foundation entries). The foundation report shows this was a deliberate choice („Renaming prose that records the old state”).
- Places:
  - D-121 *Rationale* („in one discovery line with „Zasil — ognisko””, „the first lit stick reveals „Zasil — ognisko” as a lit campfire does”);
  - D-290 *Rationale* and *Rejected* („„Opatrz” stands beside „Zjedz — jagoda””, „„Zapal — ognisko” and „Zapal — patyk” would leave „Ogień””);
  - D-318 *Rationale* („„Zapal — patyk” departs from loop”).
- Why it matters: those passages read as present facts („stands beside „Zjedz — jagoda””), while the pick holds „Zjedz” and no cell „Zjedz — jagoda”. A reader of the *Rationale* meets names the game no longer has. The binding sentences are right, so this is a matter of form (WAY-364).

**M19. D-128's *Verification* gives a reason that a test of this change disproves.** Within the task (slices 17 and 18). This extends M2 of the first report.
- Place: D-128 *Verification*: „the first beaten bear is read through the function that reads the minute, since no encounter of five minutes beats a bear, so a bear beaten in a run is not held”.
- What is wrong: `tests/sim/loot.test.mjs:143` („a beaten bear puts its fur into the backpack”) beats a bear in a run with a character of 300 health (the second report of slice 21). Slice 21 dropped the same reason from D-121 but not from D-128.
- Why it matters: the entry tells a reader that a bear cannot be beaten in a run, so a test of the bear's reveal in a run looks impossible when it is not.

**M20. Tests of the catalog write out free numbers of the data as their expectation.** Within the task (slice 14, and slices 17 and 21 in the same way). In my first report this point stood under *Declined to judge*; reading D-387 whole changes that.
- Place: `tests/sim/catalog-food-fire.test.mjs:85-118` (`assert.equal(ITEMS.mushroom.food.minutes, 3)`, `ITEMS.firewood.fuel.burnMinutes, 40`, `ITEMS.torch.lightable.burnMinutes, 6`, `warmth, 0.2`, `ITEMS.driedBerry.food.satiety, 75`).
- What is wrong:
  - D-478 says „Beyond these comparisons the numbers of these items are no requirement of the game”. D-387's *Rationale* gives the rule that „no test presents the data's current values as its own expectation (D-82)”.
  - `guidelines/testing.md`, *Where the expected value comes from*, says the same: „Dzisiejszy wynik programu nie jest dowodem poprawności”. The 75 of the dried berry is grounded (three berries, task point 1); the others are not.
- Why it matters:
  - Task point 11 lets the cycle change exactly these numbers when a map fails. Each such change then breaks a test that holds no requirement.
  - The comparisons that D-478 names are already asserted beside them, so the pinned values add nothing.

**M21. A sentence of `guidelines/coding-saved-game.md` states the load's rule for the main hand alone, while the load holds it for every slot.** Within the task (slice 29, which rewrote the sentences around it).
- Place: `guidelines/coding-saved-game.md:127`: „a broń w ręce ma egzemplarz wtedy i tylko wtedy, gdy jest to rodzaj trzymany egzemplarzami”.
- What is wrong: `agreeGearWithPieces` (`src/browser/sim/saved-game.ts:810-818`) holds this for every slot, clothing and the shield included (report of slice 29, *Other places*).
- Why it matters: the sentence is true but narrower than the load, so a reader of the guideline does not learn that a garment or a shield in a slot must have its piece.
