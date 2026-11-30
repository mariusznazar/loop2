FAIL cdf9ec550cace45a46501eccd63772db6b481aa2

# Review of the whole change — task kamien-i-tluk (stage `review-change`, the whole change)

- Range: `71cb1f1c..cdf9ec55` on `task/kamien-i-tluk`, 46 commits, 125 files. `git rev-parse HEAD` in the reviewed worktree is `cdf9ec550cace45a46501eccd63772db6b481aa2`, the head given; the worktree was left clean.
- Method: `.the-way/task-cycle/review/SKILL.md` and `whole_change.md`, read whole.
- Counts: blocking 3 (Important), Minor 18 (all within the task), out of scope 1.

## Important (blocking)

### I-1. The foundation check fails on two `decision:` lines of D-468, so the one command of the tests fails

- **Place:** `tests/balance/progression.test.mjs:600` and `:601`.
- **What is wrong:** both lines quote D-468 from the middle of its first sentence: `"both rows — the best reference program without the thing … each with its best program"` and `"while the check itself stays with the chain"`. The sentence begins "In the comparison of a wall by the balance instrument, both rows — …" (`foundations/decisions.md:12808`).
- **Why it matters:** `python -B .the-way/elements/common/foundation_check.py` exits 1 with `2 errors` on the head, and AGENTS.md says the one command of the tests (`npm test`) runs that check and that its error fails the tests. The change cannot be merged with a red gate. Slice 27's *Checks* did not list the foundation check and its executor did not run it.
- **Evidence:** run in the reviewed worktree: `tests/balance/progression.test.mjs:600: the quotation does not begin a sentence of D-468`, the same for `:601`, `2 errors`, exit 1. `git log -L600,601:tests/balance/progression.test.mjs` names `50a97414` alone.
- **Fix:** quote D-468 from the start of the sentence, or the whole first sentence; the second line can go, since the whole sentence holds "while the check itself stays with the chain".
- **Slice:** 27 (`50a97414`).
- Contradiction: no

### I-2. The comparison of Las — jar „z tłukiem i bez niego” never puts a club in the hand of the club program, and it never can while Zbocze's best program needs a stock to survive

- **Place:** `balance/progression.mjs:107-139` (`stockOnMap`, pre-existing: "Manual runs of one solved map by one program, one after another from an empty chest"), reached from `comparisonOf` (`balance/progression.mjs:157-192`, Slice 27); the measured result in `reports/executor-28-tables/comparison-jar-club.md`.
- **What is wrong:** To do 13 asks the request to show for the jar "tabelę z tłukiem i bez niego", and D-468 gives its purpose: "the comparison is to show what the thing the wall asks for gives". The row of P26 (the club program) plays without a club. Its stock is taken by `stockFor` from one candidate map, and each candidate's manual runs start from an empty chest. Zbocze, the only candidate with stone, is played by its best program, P25, which takes 8 sticks and 7 berries: with that stock it solves 4.2 %, from an empty chest 0 of 500 (executor 28, concern 1), and a run that dies brings nothing out. So no stone ever reaches P26, `stockFor` picks Las, and both rows of the table are stick programs: P10 6.4 % against P26 3.2 %. The request would show a table headed as the comparison with the club whose club row holds no club.
- **Why it is wrong rather than unlucky:** it does not depend on the seeds or on the numbers of the jar. Any widened candidate whose best program needs its own take list to survive gives nothing to the compared programs, because its manual runs start from an empty chest. D-468's rationale says later walls use the same rule (Martwa strefa, Las — matecznik), so the same empty row will come back there. Nothing in the change departs from D-468 or To do 13 as written: Slice 27 built what they say and Slice 28 measured it. The fault lies in the combination of the task's design for row 10 with the instrument's `stockOnMap`, which the plan did not check.
- **Why the cycle cannot fix it alone:** the joint question ("Ściana poprawia wynik") forbids tuning Zbocze or the jar to the comparison. Starting a candidate's manual runs from the stock its own check brought out would change the instrument beyond D-468 and the task's Q6. That is a decision for the human. Recommended question for the blocked request, in the pattern of To do 14: (a) a widened candidate's manual runs start from the stock its own measurement brought out, a change of `stockOnMap` and one sentence of D-468, with every comparison measured again; (b) the comparison stays as it is and the request says in plain words that its club row holds no club, so it shows nothing of the club; (c) the comparison of the jar waits for task 13, which uses the same parameter. I recommend (a): without it, the comparison that row 10 settled shows nothing on any wall whose thing comes from a map that is hard from nothing.
- **Honesty of the executor's report:** honest. Concern 1 of `reports/executor-28-report.md` states the empty row, its cause and the evidence (a sweep from an empty chest, and a run of `measureProgression` showing P26's stock from Las with 0 stones). Its own-work check found it. It sends the matter to the human and tunes nothing to it.
- **Slice:** none — a gap of the plan, since row 10's design meets `stockOnMap`'s empty chest. It is built by Slice 27 (`50a97414`) and shown by Slice 28 (`0c784aec`, `cb1b32d1`).
- Contradiction: no

### I-3. No test catches the counts of blows lost at the end of a map run in which only one kind of weapon wore and the gear did not change

- **Place:** `src/browser/sim/wear.ts:50-52` (`sameWear`), read by `teamAtRunEnd` (`src/browser/sim/gear.ts:313`: `let changed = before.changedSlots.length > 0 || !sameWear(before.wear, wear);`). The tests are in `tests/sim/weapon-wear-runs.test.mjs:180-218`.
- **What is wrong:** StrykerJS's mutant `wear.ts:51:10`, `.every(…)` → `.some(…)`, survives every test of the simulation. With it, `teamAtRunEnd` returns the very team where the gear did not change and any one kind's count stayed equal. So the character keeps its old counts after a map run that wore its stick but not its club. A program that fights with the stick alone and breaks nothing is the common case, and it would start every map run with a fresh stick. That is against To do 6 and D-145: "the count of blows … lasts between map runs". The case at `tests/sim/weapon-wear-runs.test.mjs:180` says it "Catches a completion that leaves the character's counts as they were where its gear did not change". It catches that only when both counts change, since `RUN_WORN` differs from `HELD` in every kind.
- **Why it matters:** the code is right today, but the rule that carries the counts between map runs, in its most frequent case, stands with no test. A later change of `sameWear` or of the shortcut in `teamAtRunEnd` would lose the wear silently, and no player sees the counts reset until a stick lasts longer than it should.
- **Evidence:** the Stryker run below, survivor `[Survived] MethodExpression src/browser/sim/wear.ts:51:10`.
- **Fix:** one case, in that file or beside it, where the map run changes one kind's count alone and leaves the gear as it was, holding the character's count of that kind after the end.
- **Slice:** 14 (`d532a9eb`). `sameWear` and the shortcut come from that slice, and Slice 12 brought `wear.ts`.
- Contradiction: no

## Minor

Each lies within the task unless it says otherwise.

1. **The paragraph of an encounter no longer names the weapon** (`src/browser/sim/data/actions.ts:214`, `status: "Uderza"`, read by `src/browser/view/combat-line.ts:117`). It reads „Mag uderza: wilk 18/24” where it read „Mag uderza patykiem: wilk 18/24”. With two weapons, the player reading the paragraph can tell the weapon only by the damage and by a refill line or a „Załóż” turn. „Załóż” names its item in the same paragraph (`combat-line.ts:114`). D-147 asks for each action and its outcome and gives no words, so this is polish. Naming the weapon needs the instrumental form of each item's name, which the data lack. Slice 4 (`ad04985d`), kept by Slice 23; executors 6 and 9 raised it as a question.
2. **The line of the gear on the screen of a map run names the item twice:** „Wyposażenie: tłuk w ręku (Tłuk — 14 z 20 ciosów)” (`src/browser/view/gear-lines.ts:524-529`). It follows the form D-467 fixes. The cycle chose to join that form to „tłuk w ręku” in brackets, and the human reads the result in the request. Slice 25 (`8c14b56f`).
3. **A rung's row may change the item of the pieces in the backpack, not only their count** (`src/browser/sim/data/maps.ts:161-172`, `solvingOf`). `{ ...opener, ...defined(row) }` replaces the whole `backpackItem`, so a rung of Zbocze could ask for 10 ropes. D-464 says a rung "differs from the map that opens it by its numbers alone". No rung of Zbocze exists today, so nothing is wrong now. A guard that refuses a rung's `backpackItem` with another item would hold D-464 when one comes. Slice 17 (`8747c3a7`).
4. **The helper that capitalizes a name now stands in five view files:** it was in `combat-line.ts:21` and `chronicle-entries.ts:73`, and the change adds `catalog-lines.ts:190`, `gear-lines.ts:10` and `status-row.ts:32` (`capitalizedName`). This is below the threshold of the size rule, a finding of structure. Slices 17, 22 and 25.
5. **Four `decision: D-145` lines cite the wear sentence in tests that hold no wear:** `tests/sim/gear-combat.test.mjs:63`, `:80`, `:220` and `tests/sim/encounters.test.mjs:373`. These tests show a stick staying in the hand over fewer strikes than its limit and assert no count, so a simulation that never counted wear passes them. The citation says more than the tests hold. The wear itself is held by `tests/sim/weapon-wear.test.mjs`. Slice 6 (`8353fe4c`). Its executor named the weaker link and left the choice open; dropping the four lines, which the handoff allowed, would be truer.
6. **The previews of the two numeric branches read oddly at rank 0:** „teraz 0 ciosów więcej → po kupnie 5 ciosów więcej” and „teraz 0 min szybciej → po kupnie 2 min szybciej” (`src/browser/sim/data/skills.ts:290`, `:298`). The words are the executor's. Polish. Slice 11 (`dd6ebbdf`).
7. **The description of the branch „Naprawa” writes its numbers out:** „Sznur cofa 10 ciosów zużycia tłuka.” (`src/browser/sim/data/skills.ts:303`) states the 10 and the club beside `repair: { …, blows: 10 }` of the club's row (`src/browser/sim/data/items.ts:257`). A later change of the blows, which Q2 calls a proposal and not a source, leaves the sentence stale with no test to catch it. „Obchód” does the same today. Slice 15 (`8ee67cb0`).
8. **The request must not say that the shares of the maps already in the game "did not move".** They did not move against Slice 28's base, but four of them moved against the measurement before this task (task's *Context*, PR #184): Las — głębiej 91.8 → 91.6 %, Las — wataha 46.4 → 45.4 %, Las — głębiej II 88.4 → 87.8 %, Las — głębiej III 78.8 → 78.2 %. The cause is the stick's wear: Slice 28's base already held it. Order and solvability hold, so To do 15 is met. The table in `reports/executor-28-tables/progression-all-maps.md` against the task's *Context* shows it. Slice 28; a point for the request's text.
9. (Slice 4's review, M1, kept) **`src/browser/sim/program.ts:674`:** `held === undefined || held === null` in `otherInHand` checks a `null` that the `.find` before it has already dropped. Dead half of a condition; polish.
10. (Slice 12's review, Minor 2, kept) **`guidelines/coding-saved-game.md`:** the list of what the load checks against the data does not name the limit of blows of a weapon. An author who lowers a weapon's `blows` finds no warning that saved games of the current version with a count at the new limit are then refused. This is a gap in the guideline, which no slice of this change was given.
11. (Slice 12's review, Minor 3, kept) **No crafted case puts `__proto__` or `constructor` among the counts of blows.** The load refuses them, as the reviewer's probe shows. Broader coverage.
12. (Slice 12's review, Minor 1) **Fixed by Slice 13:** `blowLimit` takes a `WeaponId` (`src/browser/sim/wear.ts:58`). Listed only so the cycle can close it.
13. (Slice 16's review, Minor 1, kept) **`tests/sim/saved-game.test.mjs`, test "the counts of blows load at their edges: …":** the cases "a turn whose strike with the club broke it" and "a combat whose every strike broke its stick" pin a leniency of the load, combat records the game cannot make.
14. (Slice 16's review, Minor 2, kept) **`tests/sim/saved-game.test.mjs`, the crafted case "a fourth rank of „Mocne wiązanie”, above its prices":** a document with that rank is refused for spending beyond the tree's points, so the case cannot isolate the reason its name gives.
15. (Slice 18's review, Minor 1, kept) **`src/browser/sim/data/scene.ts:136`** says a creature's sheets fill its frame "from its nose to its tail". The fox's frames do not (its figure spans x 8-63), so the fox stands about 10 scene pixels from the mage rather than `gap` 2.
16. (Slice 18's review, Minor 2, kept) **`guidelines/styleguide-browser-view.md:1605` and `src/browser/sim/data/scene.ts:96`** call the fox's 16 empty rows „kilka rzędów” / "a few rows".
17. (Slice 18's review, Minor 3) **Fixed by Slice 19:** the credit line of the pack is now „Niedźwiedź i lis” with the changes of the fox's frames (`src/browser/view/credits.ts:78-86`).
18. (Slice 10's executor, concern 1; no review) **`tests/view/scene-picture.test.mjs`:** no assertion pins the rename of the strike's kind in `COMBAT_KINDS`. With `strikeWithStick` back in the list, every case passes (executor 10, mutation 2). The goals of the strike, the kick and the dodge are pinned. Polish. Slice 10.

## Out of scope

- **The third rank of „Mocne wiązanie” cannot be bought.** The tree gives 3 points (thresholds 5 · 15 · 35), while the ranks of that branch cost 1 + 1 + 2 = 4, and „Naprawa” alone costs 3 (`src/browser/sim/data/skills.ts:283-310`). These are the task's numbers (Q3, settlement row 3, taken from the old game), so it is outside what this change may alter. It goes to the human with the request, since a player sees a rank that never comes. Raised by executor 11, concern 3, and by Slice 16's review, Minor 2.

## Against the whole task

| Item | Met by | Verdict |
|---|---|---|
| To do 1 — pieces of an item in the backpack in the solving condition, the gear not counting | `SolvingDef.backpackItem`, `solvingRequirements` (`run.ts:523-554`), `tests/sim/held-items.test.mjs` | met |
| To do 2 — Zbocze | `maps.ts` row `slope`: 5 × 5, entrance drawn, 7 °C, step 8, streak 480 with 10 stones, stone 0.3 · 15 not renewed, sticks 0.5 · 8 · 40, berries 0.4 · 6 · 50, wolf 0.004 after 240, region „Zbocze”, after Las — głębiej IV | met, every number as the task gives it |
| To do 3 — bar, card, catalog row, the three sentences | `status-row.ts`, `map-lines.ts` / `map-card.tsx`, `catalog-lines.ts`; sentences of `slope` word for word | met |
| To do 4 — stone, rope, club, recipes, reveals, icons, slots | `resources.ts`, `items.ts`, five icons with credits | met |
| To do 5 — „Uderz — {rzecz}” | `actions.ts` `strike`, `program.ts`, `combat.ts`, reference programs | met; Minor 1 on the paragraph's words |
| To do 6 — wear, break, counts across runs, death, Restart/Zakończ, chronicle and paragraph | `wear.ts`, `combat.ts`, `gear.ts` `teamAtRunEnd`, `game.ts`, `loop.ts`, `chronicle-entries.ts`, `combat-line.ts` | met |
| To do 7 — the wear at the main hand | `gear-lines.ts`, `character-gear.tsx`, D-467 | met; Minor 2 |
| To do 8 — „Napraw — {rzecz}” | `actions.ts` `repair`, `program.ts` `repairRefusal`/`repaired`, `run.ts`, reasons and their order, price at the target, group after „Wytwórz”, revealed with the tree | met |
| To do 9 — the tenth tree | `skills.ts` `toolmaking` last, branches, prices, targets from the data; `archetypes.ts` | met; out-of-scope note on the third rank |
| To do 10 — Las — jar | `maps.ts` row `forestRavine` after Las — matecznik; numbers of the task except the beaten attacks, 5 → 2 by To do 14, with both sentences following | met; the change of the number is To do 14's, stated with its reason in executor 28's report |
| To do 11 — the fox | `creatures.ts`, `scene.ts`, four sprites from the pack D-271 names, the fact extended | met |
| To do 12 — one `progression` check, new programs at the end of the list | P25, P26 at the end of `tests/sim/reference-programs.mjs`; tables in `reports/executor-28-tables/` | met: Zbocze 4.2 %, jar 6.4 %, both harder than their openers |
| To do 13 — tables, comparison with and without the club, widened candidates | `--thing-program`, `comparisonOf`, D-468 | **I-2**: the club row holds no club |
| To do 14 — the smallest change of free numbers | jar's beaten attacks 5 → 2 (4 and 3 tried: 0 %; chance and cooldown at 5: 0 %) | met, as stated by the executor; I did not re-run the sweeps |
| To do 15 — every map measured, order and solvability kept | tables of executor 28 | met; Minor 8 for the request's words |
| To do 16 — first discovery by minute 20 on the new maps | `tests/sim/discovery.test.mjs:343-` iterates `MAPS` | met (passes on the head) |
| To do 17 — version 13, the reader's table, its tests, D-401, D-443 | `SAVED_GAME_VERSION = 13`, `FORMER_ACTIONS` with one row, `FORMER_ACTION_ITEMS` in the data, `tests/sim/previous-programs.test.mjs` | met; the raise stands on the change of shape, and the code's comment claims nothing of the tree |
| To do 18 — the foundation's entries | `3b95cc34`, `14b879ea`, `dea58c3d` and the entries below | met |
| Question carried to the cycle — place and words of the count | D-467 and Slice 25 | met; the cycle put the count under the tiles and in the tile's accessible name, not on the tile, as the style guide keeps a number off a tile with an icon; the request should show it, since row 9 reads „Kafelek ręki … mówią” |

Settlements to record: rows 1 and 2 (D-145), 3, 4 and 8 (D-379), 6 (D-144), 7 (D-150), 9 (D-467), 10 (D-468), 11 (D-133), 12 (D-327), 13 (D-121), 14 (D-290), 15 (D-456), 16 (D-340), 22 (D-401) and 23 (D-380) each stand in their entry clause by clause, and the code does what each says. Rows 5 and 17 are in the data (`skills.ts` with the tree last, `archetypes.ts` with it last among the mage's predispositions; `maps.ts` `REGIONS` and the row `slope`). That tests hold them I take from the slices' reports and from the region map in `tests/sim/data.test.mjs:100-131`, both passing on the head. The projected D-136 stands with the text, *Rationale* and *Rejected* the task quotes from the definition, and the code meets it. D-187 lost only the clause that pointed at D-136's removed *Rejected*.

Source fidelity: the numbers of To do 2, 4, 5, 6, 8, 9, 10 and 11 and Q8 are in the data as given, save the jar's beaten attacks, which To do 14 allows. The sentences and words are as the task gives them: Zbocze's three sentences, the jar's completion text, „Kamień w plecaku {n}/{wymagane}”, „10 × kamień w plecaku” and the sentence of the same minute, „10 × Kamień”, „Uderz — Patyk”, „w ręku: patyk”, „w ręku: nic”, „za małe zużycie: {n} z 10 ciosów”, „brakuje 1 × sznur”, „Patyk pękł”, „Tłuk pękł”, „Bierze tłuk z plecaka do ręki”, „Tłuk — 14 z 20 ciosów”, the names of the tree and of its branches, „lis”/„lisem”, and the icons `rock`, `rope-coil`, `wood-club`, `fox-head`, `auto-repair`. The jar's two sentences follow the changed number: „… oraz dwie pokonane napaści lisa” and „Dziewięć godzin bez zmiany programu i dwa pokonane lisy.”.

## The foundation entries the cycle wrote (judged here; no review of their own)

- No entry is contradicted by the code, as far as I read them. I read in the diff of the range every changed passage of D-136, D-133, D-143, D-144, D-145, D-150, D-121, D-379, D-380, D-290, D-363, D-327, D-340, D-466, D-401, D-443 and D-456, the whole of D-467 and D-468, the five icon facts, `icon-credits` and `lpc-bears-deer-lions-licence`. I also read D-425, D-190, D-318 and D-293 whole in the log.
- The entries marked the cycle's go beyond no source. D-363, D-466 and D-443 carry what the task's *Decisions in play* gives each. D-467 carries row 9 with the place the question carried to the cycle left to it. D-468 carries row 10 and the two exclusions of To do 13. D-143, D-310, D-187 and D-121 are consequential edits. The facts cite the pages' headings and archived copies. That those were checked I take from the foundation report; I fetched no page.
- The pairs of examples left until later slices and the *Verification* clauses that say no test holds a rule were not judged, as the handoff asks. They are stale where later slices' tests now hold the rule, for example D-327, D-290 and D-363, as executor 26 noted.

## Slices with no review of their own

These slices, judged as section 2 judges a slice, with their executors' own-work checks: the foundation step, 1, 3, Slice 5's repair (`5dbd86b5..14e53521`), 6-11, 13-15, 17, 19-29.

- **Slice 1:** behaviour unchanged. Every case removed from `goalOf` gave `STAYS`, as `default` does (`scene-picture.ts`). Slice 10 pins the strike, the kick and the dodge.
- **Slice 3:** the data match the task. The tests outside its *Change* (`trip`, `gear-state`, `gear-wear`, the content-identifiers tripwire) listed the items of the data, so the new items made them fail. Each fix keeps what its test checks. No finding.
- **Slice 5's repair** (`14e53521`): `FORMER_ACTION_ITEMS` stands in `src/browser/sim/data/items.ts`, and `previous-programs.ts` names only the former action kind, which is no item, so `content-identifiers` holds. The translation reads own data of plain objects only. It spreads only what JSON gives, so a hostile value throws nothing. `tests/sim/previous-programs.test.mjs` passes.
- **Slices 6-10:** renames of the strike in tests, nothing else they check changed. Minors 5 and 18.
- **Slice 11:** its reaches into `run.ts` and `item-target-pick.ts` are needed: without them a bought rank of „Sprawne ręce” acts nowhere and the pick shows another time than the simulation. Minor 6; the out-of-scope note.
- **Slices 13-15:** the order in a turn is refill, blow, break (`combat.ts` `withPiece`, then `afterBlow`), and Q1's continuation follows from the kind's count. A death that takes the gear sets every count to 0, a character with no practice included (`teamAfterDeath` calls `teamAtRunEnd` before `hasNoPractice`). The repair's refusals come in the order of row 23. No finding beyond Minor 7.
- **Slice 17:** Minor 3. A guard is not needed today, since no rung of Zbocze exists, but it would keep D-464 true for the first one.
- **Slices 19 and 20:** credits and data as above. Their reaches outside the *Change* were caused by the new maps (`test_map_run_tiles.py`, `test_content_identifiers.py`).
- **Slices 21-26:** the browser-view changes follow the rules they reach, as far as I read the style guide (see Unread material). The roles are those of neighbouring elements: the hold row in `text` with its icon as a mask, its sentence in `text-secondary` at detail size, the catalog fact in `text-secondary`, and the wear line in `text`. No token value was written in place of a token: the new CSS rule uses `var(--space-s)` and `var(--text)`. Slice 24's reach into `chronicle.ts` was needed, since `eventEntries` gives a turn more than one entry. Slice 25's reaches (`world-area.tsx`, `character-screen.css`, `character-gear-pick.test.mjs`) were needed by the new signature of `gearLine` and by the line under the tiles. Slice 25's choice that the screen Postać reads the character's own counts agrees with the tiles, which show the gear kept at the character (D-452), and with the style guide's new sentence. Minors 2 and 4.
- **Slice 27:** I-1. The flag's refusals are tested in `tests/balance/cli.test.mjs`. `startOf` passes the counts, and the agreement case with counts above 0 holds them.
- **Slice 28:** I-2 and Minor 8. The data change of the jar is the smallest that solves a seed, by the executor's sweeps, which I did not repeat.
- **Slice 29:** tests of the view follow the new maps and „Napraw” from the data; the expected values come from the data or the decisions.

**The style guide** (`guidelines/styleguide-browser-view.md`), changed by Slices 18, 21, 22 and 25, against `.the-way/product-guidelines/styleguide/SKILL.md`:

- Each changed rule keeps its fields. Its *Decision* list gains D-467 where the rule now carries it, and the new *Good*/*Bad* sentences name what a player sees.
- The rules carry no meaning the task did not settle, save the place and words that the question carried to the cycle gave the cycle "według styleguide'u". That meaning stands in D-467 and is shown to the human with the request, so WAY-172's way through the request is kept.
- No new role, token or meaning of a role is added. Minor 16 only.

## Declined to judge

- The fox's scale and look in the scene, its derived bite and death frames: D-415 gives them to the human, and Slice 18's review checked the pixels.
- The judging (D-439) starting from the character's counts and keeping a remembered judging when the counts change: a choice of the plan whose cost the plan names. Whether D-439 needs a sentence is the human's call.
- Zbocze entering at 4.2 % for the built character: D-438 and D-449 accept it.
- Whether the jar, now asking for two foxes, still reads as a wall: D-448 asks a wall to be solvable without its thing, and the glossary's `wall` says what it asks for, not how hard.

## Checks run

| Check | Where | Command or method | Result |
|---|---|---|---|
| Foundation check | reviewed worktree | `python -B .the-way/elements/common/foundation_check.py` | exit 1, 2 errors (I-1) |
| Instruction files | reviewed worktree | `python -B .the-way/instruction-files/check_instructions.py` | exit 0: 0 error, 0 warn, 120 info |
| Sizes of the changed files | reviewed worktree | `python -B .the-way/task-cycle/change_file_sizes.py 71cb1f1c cdf9ec55` | exit 0 |
| Size rule, base | worktree of `71cb1f1c` | `node tests/quality/eslint-size-rules.mjs` | exit 0, "0 functions and files over a threshold in 387 files" |
| Size rule, head | worktree of `cdf9ec55` | `node tests/quality/eslint-size-rules.mjs`; `npm test -- tests/quality/test_function_and_file_size.py` | exit 0 ("0 … in 394 files"); exit 0. The invariant is not marked violated, so no mark was taken off |
| Lines of code without comments and blank lines (my count) | both commits | a read-only Node count over `git show` | `run.ts` 709 → 739, `program.ts` 516 → 580, `game.ts` 760 → 757, `progression.mjs` 399 → 500, `cli.mjs` 505 → 532, all under 800 |
| Build | head worktree | `node scripts/build.mjs` | exit 0 |
| Every changed Node test file of `tests/sim`, `tests/view` and `tests/balance` (the files the range changes, not the whole gate) | head worktree | `node --test --test-reporter=dot <files>` | exit 0 |
| Changed Python tests | head worktree | `npm test -- tests/invariants/test_content_identifiers.py`, `test_icon_credits.py`, `test_map_run_tiles.py`, `test_program_closed_lists.py`, `test_icon_file_content.py`, `tests/quality/test_mutation_test_selection.py`, `tests/agent_workflow/test_loop2_balance_skill.py`, `test_loop2_play_skill.py` | each exit 0 |
| Type check | head worktree | `npm run typecheck` | exit 0 |
| ESLint, Prettier | head worktree | `npx eslint` and `npx prettier --check` on every changed `.ts`, `.tsx`, `.mjs` (and `.json`, `.css` for Prettier) | exit 0, exit 0 |
| StrykerJS on the changed lines of the simulation | head worktree | `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/wear.ts,src/browser/sim/program.ts:376-411,src/browser/sim/program.ts:565-590,src/browser/sim/program.ts:640-678,src/browser/sim/combat.ts:75-85,src/browser/sim/combat.ts:205-230,src/browser/sim/skills.ts:80-155,src/browser/sim/previous-programs.ts:111-165" --incrementalFile ""` | exit 0, 5 min. 268 mutants: 238 killed, 26 survived, 4 with no coverage. By file: `skills.ts` 100 %, `previous-programs.ts` 97.96 %, `program.ts` 87.23 %, `wear.ts` 83.67 %, `combat.ts` 73.53 %. Classification below |
| Comparison of the opener tables before and after Slice 28 | `reports/executor-28-tables/` | read both tables row by row against the task's *Context* | maps in the game keep order and solvability; four shares moved against PR #184 (Minor 8) |

How I classed the survivors of StrykerJS, as `guidelines/testing.md`, "Mutation testing", asks:

- **Real gap:** `wear.ts:51:10`, `.every` → `.some` (I-3).
- **Equivalent in every state the game reaches:**
  - `combat.ts:81` (three mutants of `item === null || piece === null || !isWeapon(item)`): a null item comes with a null piece, and a strike past its refusal holds its piece;
  - `combat.ts:211` (`damage > 0` → `true` / `>= 0`): no strike or kick deals 0;
  - `combat.ts:215` (`?? undefined` → `&& undefined`): „Walka bronią jednoręczną” is grown by the strike with any target;
  - `combat.ts:221` (`"reducesNextDamageBy" in effect` → `true`): the `else` that throws is reached by no program the check accepts;
  - `previous-programs.ts:114` (the string test of the kind): the table holds string keys alone;
  - `program.ts:568`, `:580`, `:582`, `:584` (two mutants): `combatItem` and `combatDamage` are called with combat actions alone, and a strike's target is always a weapon;
  - `program.ts:669` (two mutants), `:673` (four mutants), `:674`: a pocket holds bandages alone, and an empty hand gives `null` either way; `:674` is Minor 9.
- **Behaviour not worth pinning, guards of a caller's fault:**
  - `wear.ts:45` (three mutants): `repairedWear` is called for a target with the mark of repair alone;
  - `wear.ts:61`: `blowLimit` takes a `WeaponId`;
  - `wear.ts:77`: `struck` gets the slot `combatPiece` gave;
  - with no coverage: the messages of the throws at `combat.ts:225-226`, `wear.ts:61` and `wear.ts:78`.

Not run: the product's gate (`npm test` whole), as the handoff says. Nothing but the cycle's own run or CI runs it before the merge. Also not run: the balance measurements themselves (about 9 and 8 minutes each), and the executor's sweeps of the jar's numbers; their tables were read instead. No walk through the running product: the findings do not need one, and the slices' walks are in their reports.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-425, D-190, D-318, D-293, opened whole from the index's headings, for the size rule, the death, the scene's goals and the time of an action. D-448's first paragraph was read to check the sentence of the balance skill on walls.
- `balance/progression.mjs:90-270` (`stockOnMap`, `stockFor`, `measureProgram`, `candidatesOf`), to judge I-2.
- `src/browser/sim/data/maps.ts:85-245` (rungs), for the handoff's point on Slice 17.
- `src/browser/view/now-lines.ts:55-100`, `map-card.tsx:88-118`, `combat-line.ts:88-142`, `run.ts:548-561`, `end-window-lines.ts:55-104`, for the words of the paragraph and the reach of the new requirement.
- The Minor findings of `reports/review-4-report.md`, `review-12-report.md`, `review-16-report.md` and `review-18-report.md`, to grade them as findings of this review, as `whole_change.md` asks.
- The executors' reports were read for their concerns, choices and problems: 1, 3, 6-11, 13-15, 17, 19-29 in those parts, and 28 whole.

## Working copies

- `.runs/review-whole/head`, a worktree of `cdf9ec55`, and `.runs/review-whole/base`, a worktree of `71cb1f1c`. Each had junctions to the reviewed worktree's `node_modules` and `.the-way` (at the pinned commit `6ed3cb36`). Both removed with `git worktree remove --force`, then `git worktree prune`.
- `.runs/review-whole/` held the diffs of the range, the index of my selection of decisions, the outputs of the runs above and Stryker's output. Removed whole. Nothing of it is kept in `reports/`; this report quotes what it needs.

## Unread material

- Decisions read whole: 6 of the 156 that my index (`decision_index.py` over 12 sections, the parts simulation, browser-view and balance-tools, and ten decisions by number) lists in full.
  - Read whole: D-425, D-190, D-318 and D-293 in the log, and the new D-467 and D-468, which the diff shows whole.
  - Read through the diff of the range, which shows each changed passage with three lines of context and so not every entry whole: D-136, D-133, D-143, D-144, D-145, D-150, D-121, D-379, D-380, D-290, D-363, D-327, D-340, D-466, D-401, D-443 and D-456. Of D-448, only its first paragraph.
  - The index itself was not read beyond its header and its list by heading. The run through the 229 headings outside the sections was made, and four were opened from it (D-425, D-190, D-318, D-293). The binding sentences of the other decisions in full were read only where the task quotes them.
- Decisions that bear on the change and stayed unread whole: D-71, D-131, D-147, D-183, D-195, D-196, D-271, D-309, D-325, D-438, D-439, D-449, D-452, D-457, D-460, D-461 and D-464. Each was read only by the sentences the task or the diff quotes.
- `guidelines/styleguide-browser-view.md` was not read whole: I read only its diff with git's three lines of context. Slice 18's reviewer read it whole for that slice, as did the reviewers of 2, 21, 22, 24, 25 and 26, per the handoff. No reviewer read the guide whole for Slices 9, 11 and 23, and I did not either. My judgment of the browser-view changes against "the rules they reach" is limited to the rules the diff shows.
- `guidelines/testing.md`: only the rules "Where the expected value comes from", "Test inputs and expected values", "Changing an existing test", "Behaviour, not implementation" and "Mutation testing" (lines 84-157 and 268-303), and its list of headings.
- `guidelines/coding.md`: read whole.
- Not read: `guidelines/coding-content-data.md`, `coding-simulation-module.md`, `coding-saved-game.md`, `coding-browser-module.md`, `coding-balance-instrument.md`.
- `foundations/part_map.md`, the invariants and the glossary were not read whole. The invariants were read by their tests and the diff, and `function-and-file-size` by its *Violated* line.
- `.the-way/product-guidelines/styleguide/template.md` and `.the-way/product-guidelines/template.md` were not read; the style guide's changes were judged against `styleguide/SKILL.md` alone.
- The plan was read whole and the frozen task whole. Of the executors' reports, only the parts named under Reaches; of `foundation-report.md`, the whole.

## Searches not found or unclear

- A decision or a rule that gives the words of the strike in the paragraph of an encounter (for Minor 1): not found in `foundations/` or `guidelines/`.
- The glossary entry `wall` under the heading `### wall` in `foundations/glossary.md`: not found by that heading; its sentence was taken from the task's quotation.
- Whether `stockOnMap`'s empty chest is set by a decision of the instrument: not found; it stands in the code's comment alone (`balance/progression.mjs:107-112`).
