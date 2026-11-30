FAIL 4e53fb5ebdc35d33e89c5d8d9ffb8be6aef83761

# Review of the return step's commits — task `czary-maga`

Range `af247462eec29c0e5c8da8a12973b88c7d1559ca..4e53fb5ebdc35d33e89c5d8d9ffb8be6aef83761` (commits `ef761730`, `4e53fb5e`); `git rev-parse HEAD` = `4e53fb5ebdc35d33e89c5d8d9ffb8be6aef83761` (confirmed); `.the-way` at `45802dc28321ccc76a17e2e80d97bf14d3d5a0c1`.

Counts: blocking 2 (Important 2), Minor 2, out of scope 0.

## Findings

### Important

**I-1. D-451: the part „no club that lies in … the chest” of the binding sentence is left with neither a test nor a pair of examples** — `foundations/decisions.md:13121` (the *Verification* of D-451).

- What is wrong: D-451's binding sentence (`foundations/decisions.md:13116`) reads „„Odnów — {rzecz}” renews the piece the main hand holds, and no club that lies in the backpack or the chest.” The foundation step gave the chest part a pair („violates: „Odnów — Tłuk” renewing a club of the backpack or of the chest”). The return step removed that pair whole and the clause `tests:` now names only „a club of the backpack that has lost more blows stays as it was”. The one test that quotes the sentence, `tests/sim/sense-renew.test.mjs:304-321` („„Odnów — Tłuk” takes 4 blows off …”), asserts `plain.backpackPieces` and `plain.wear` unchanged; no map run in it holds a chest and no assertion reads `game.chest` or any piece of it. A search of `tests/` for a renewal against the chest finds none (the only hit of „chest” in `sense-renew.test.mjs` is the `decision:` comment line itself).
- The return step's reason (report, "Choices and judgments" 1): `renewed` in `src/browser/sim/spells.ts:151-170` reads only `character.gearPieces[WIELDING_SLOT]` and its caller `src/browser/sim/run.ts:428-431` passes only the map run's character, so no input reaches a chest piece today. That is true of the code (I read both), but it is a property of today's code, not a test: a later change that, for example, lets the spell be cast at Siedziba or hands `renewed` a state holding the chest would break the sentence with no test failing and no pair for a reviewer to compare with. The report itself names that cost.
- Why it blocks: WAY-419 (review method, section 3) — a change that leaves a part of a binding sentence with neither a test nor a pair, where the foundation step gave it one, is Important whatever the form of the entry. The task asks the cycle to settle and record at D-451 which piece „Odnów” renews (*To do* 18), so the part is within the task.
- Fix: keep a pair for the chest alone, e.g. `An agent compares a change with the part no test holds: complies: „Odnów — Tłuk” renewing only the club in the main hand while the chest holds a worn club; violates: „Odnów — Tłuk” renewing a club of the chest` — or add a test that holds it.
- Contradiction: no

**I-2. D-317: the part „it lasts as long as Otulina lasts”, in time, is left with neither a test nor a pair of examples** — `foundations/decisions.md:12517` (the *Verification* of D-317).

- What is wrong: the foundation step's pair held exactly this part („complies: the effect of Otulina still standing around the mage after 300 ms, while Otulina lasts”; „violates: the effect of Otulina dropped at 300 ms while Otulina lasts”). The return step removed both and wrote into `tests:` „the layer of Otulina standing while Otulina lasts whatever the reading … and gone at the reading that ends it”. The tests it rests on, `tests/view/scene-otulina.test.mjs:140-149` and `:165-193`, read only whether the element `.scene-otulina` stands in the DOM right after each `draw`; no case lets any time pass between a draw and its reading. The glow the player sees is drawn by the stylesheet on `.scene-mage:has(~ .scene-otulina)::before` (`src/browser/run-screen.css:1309-1458`), which jsdom does not read — the test file's own header says so (`tests/view/scene-otulina.test.mjs:5-7`). So a change that fades that `::before` out after 300 ms by a CSS animation, or removes the element by a timer after mounting, passes every test, and since the pair is gone nothing tells a reviewer that it breaks D-317.
- The return step's report (choice 4) says „a 300 ms drop would fail it”; that holds only for a drop made as an effect of an event (the element is drawn from the state, so an event-driven layer would be missing at the first draw). It does not hold for a drop by the clock, which the same sentence of the report concedes („A jsdom page keeps no timers, so a drop by the clock is shown only in the way the layer reads state”). It is also inconsistent with D-316 in the same commit, where the report keeps the pair „the effect of Otulina drawn around the mage” precisely because the glow of the stylesheet is no part of jsdom's reading.
- Why it blocks: WAY-419, as in I-1; D-317's sentence on Otulina is row 18 of the task's *Settlements to record*.
- Fix: keep the timing in a pair beside the new `tests:` clause, e.g. `complies: the glow of Otulina still around the mage after 300 ms while Otulina lasts; violates: the glow of Otulina faded or dropped after 300 ms while Otulina lasts`.
- Contradiction: no

### Minor

**M-1. D-150: the predispositions part is named as held by a test that carries no `decision:` line** — `foundations/decisions.md:7334-7337`. The new clause `tests:` names „the trees of the five spells among the elemental mage's predispositions” (the sentence: „both trees standing among the elemental mage’s predispositions”) as held, and removed the pair that held it. The test that holds it, `tests/sim/spells-data.test.mjs:173-181` („the five trees are among the elemental mage's predispositions, after the others”), asserts it but has no `decision: D-150` line; the lines `decision: D-150` (`tests/sim/combat-spells.test.mjs:95`, `:166`) quote only the „grows” part. The template (`.the-way/elements/decisions/template.md:273-283`) wants the test that holds a sentence to carry the line, and the clause `tests:` relies on the lines to find the tests („the lines `decision:` find the tests”). The return step was allowed to add comment lines. Consequence: a later change that removes or weakens that test is not traced back to D-150. Fix: add `// decision: D-150 "„Iskra” grows „Rzucanie czaru Iskra”, „Podmuch” grows „Rzucanie czaru Podmuch”, and „Zawierucha”, which a branch of that tree opens, grows „Rzucanie czaru Podmuch” as well, both trees standing among the elemental mage’s predispositions."` (or a shorter quotation from the start of that sentence) at that test.

**M-2. D-145: the clause `tests:` claims landing cases that no test makes** — `foundations/decisions.md:7239-7241`: „„Odnów — Tłuk” read „nic do naprawy” and carried out with no energy taken and no practice given with an empty hand, another item in it or a club that has lost no blow”. The refusal („nic do naprawy”) is held for all three (`tests/sim/spells-actions.test.mjs:236-257`), but a landing with no energy and no practice is tested only for a club with no wear (`tests/sim/sense-renew.test.mjs:345-351`) and for „Odnów — Patyk” with a stick (`:334-342`, another target); no test lands „Odnów — Tłuk” with an empty hand or with another item in it. The binding sentence's part („It is not carried out with no such piece in the main hand or with a piece that has lost no blow”) is held by the refusal tests, so no part is left unheld; the clause only overstates what the tests show, and „read … and carried out with no energy taken” reads as if the spell were carried out. Fix: „„Odnów — Tłuk” reading „nic do naprawy” with an empty hand, another item in it or a club that has lost no blow, and one landing on a club that has lost no blow taking no energy and giving no practice”.

## What I checked and found right

- **Only D-25's binding sentences changed.** A script compared every decision of the base and the head with its *Verification* bullet left out (469 decisions each): only D-25 differs. The 24 changed *Verification* fields are exactly those the commit message lists. No *Rationale* or *Rejected* changed; no decision's meaning changed.
- **D-25's tie sentence** („Of tiles equally near it reveals the one earlier in the list of the map's tiles.”) matches `sensed` (`src/browser/sim/spells.ts:117-129`: sort by steps, then by the place in the list) and the test (`tests/sim/sense-renew.test.mjs:109-123`: places 2 and 5 both at 1 step with moss, place 2 revealed). It is the meaning of *To do* 6 („Spośród pól równie bliskich czar odsłania to, które stoi wcześniej na liście pól mapy … bez losowania”), which row 11 does not carry; marking it the cycle's is right. Placing it as its own sentence keeps the existing quotations whole (foundation check passes).
- **The parts removed from pairs and now named under `tests:`**, each read against its test's assertions:
  - D-140: `tests/sim/rozblysk.test.mjs` (every turn first, kick and flight ending the turn with no wolf action, no branch or „Mocniejsza iskra” alone: wolf first, `characterFirst`), `tests/sim/combat-spells.test.mjs:163-229` (two lost turns, encounter going on, a second cast setting them back to two: 4 lost from three casts, not 6), `tests/view/combat-line-spells.test.mjs` (order and the getting up), `tests/sim/saved-game-spells*.test.mjs` (load and refusals). Held.
  - D-141, D-71: `tests/sim/otulina.test.mjs:103-130, 216-258, 346-375`, `tests/sim/combat-spells.test.mjs:71-90, 231-299`. Held.
  - D-142: `tests/sim/combat-spells.test.mjs:112-161` (E+90 none, E+91 attack, `defeatedAttacks` 0). Held.
  - D-143, D-121: `tests/sim/spells-discovery.test.mjs:88-160`. Held.
  - D-144: `combat-spells.test.mjs:54-69, 92-110, 163-190`, `spells-data.test.mjs:86-104`. Held; the pair kept for 12 at three ranks and for a target is conservative (a test with three ranks bounds the damage from below only).
  - D-145: `tests/sim/sense-renew.test.mjs:304-351`, `tests/sim/spells-actions.test.mjs:146-177, 236-257`. Held (see M-2 for the wording).
  - D-146: `combat-spells.test.mjs:92-110, 192-229`, `rozblysk.test.mjs:118-143, 178-194`, `tests/view/combat-line-spells.test.mjs:104-136`. Held.
  - D-177, D-380: `tests/sim/spells-actions.test.mjs:259-289, 359-381, 397-414`, `tests/sim/otulina.test.mjs:261-334`. Held.
  - D-58: `tests/sim/otulina.test.mjs:103-213, 378-392` (warming with no campfire on the tile, so not „only on the tile of a campfire”; restart holds no Otulina), `combat-spells.test.mjs:231-299`, `tests/sim/saved-game-spells-cast.test.mjs:123-195`. Held.
  - D-39, D-337: `tests/view/body-row-otulina.test.mjs` (frame `warming` under Otulina at 37 on Las, on a map that does not cool, chilled; `cooling` once ended), `tests/sim/otulina.test.mjs:395-445` (note order and {n}). Held.
  - D-199: `tests/view/spell-trees.test.mjs:31-226`. D-289, D-290: `tests/view/spells-pick.test.mjs`, `tests/sim/spells-data.test.mjs:106-140`, `tests/sim/spells-actions.test.mjs:126-177`. D-379: `tests/sim/spells-data.test.mjs:142-330` and the rank effects in `otulina`, `spells-actions`, `combat-spells`, `sense-renew`. D-316, D-318: `tests/view/scene-otulina.test.mjs:117-161, 195-216`. Held (D-318's icon and bar stand only in its *Rationale*, as the report says).
- **The word rule**: D-379 and D-337 binding sentences unchanged (599 and 600 words per the foundation report); the foundation check, which counts them, passes.
- **The two guideline edits against `src/browser/sim/saved-game.ts`**: `guidelines/coding-saved-game.md:127` says the load reads Otulina against the skills of the map run's character — minutes up to those of „Otul” and its bought ranks of „Dłuższa otulina”, blows only with „Druga skóra”, up to its 3 — as `wrap` (`saved-game.ts:844-850`, through `wrapMost`, called with the map run's skills at `:1122` and `:1433`) does; a lost turn only in an encounter in which the character cast „Zawierucha”, as `exchanges` (`:1058-1066`, `takesTurns`) does; damage 0 in a turn of „Podmuch” or „Zawierucha”, as `characterAction` (`:985-991`, `spellWithoutDamage`) does. `guidelines/testing.md:176` names the three cases of `tests/sim/saved-game-spells-cast.test.mjs` by their exact titles (`:123`, `:205`, `:257`) and the bracketed lists match what each case refuses (minutes one over in the map run and the result; blows without „Druga skóra”; 4 blows with it; blows with another tree's branch; a lost turn in an encounter of kicks; damage 6 and 0.5). Form follows the neighbouring cases of the same row. The trust boundary: the refusals the guideline names are those the code makes; I found no refusal of the code the text misstates.
- **The three candidates judged to need no entry**: sound. (1) The record's shape with `characterFirst` and the creature-less last turn is a rule for writing the load (guideline, with its test), what the player reads of the order is in D-140/D-146/D-147; (2) the spells' base numbers standing in the data is D-18's „content … and their numbers — stands in data files” and D-379's last sentence; (3) the load's checks against the skills are a trust-boundary rule of the load under D-386, now written in the guideline.
- **`renewed` and D-451's main-hand sentence**: the code reads only the main-hand piece, as the report says; the defect is only the missing hold of the chest part (I-1).

## Declined to judge

- D-380's base pair (`Obchód` with a full backpack, `Zapal — ognisko` short of energy) and D-199's base pair: the return step left them as the base had them without checking whether a test now holds them; they are not parts this task's change touched.
- Whether the pairs kept in D-144 (12 with three ranks; „Iskra” asking for a target) could go: keeping a pair for a part a test holds only partly is no defect.

## Checks run

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, `0 errors`.
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, `0 error, 0 warn, 118 info`.
- `npm run build` — exit 0.
- `node scripts/test-node-file.mjs tests/sim/sense-renew.test.mjs` — exit 0, 10 pass, 0 fail.
- Script comparing every decision of the base and the head without its *Verification* (`git show af247462:foundations/decisions.md` against `git show 4e53fb5e:foundations/decisions.md`, split on `### D-`): exit 0, 469 and 469 decisions, 1 differing, D-25.
- Manual: each changed *Verification* clause read against the assertions of the tests named above; `src/browser/sim/spells.ts` (whole), `src/browser/sim/run.ts:426-431, 767-775`, `src/browser/sim/saved-game.ts:810-1080`, `src/browser/view/scene-otulina.tsx`, `src/browser/run-screen.css:1279-1313` read.
- Not run, by the handoff: `npm test` and `python -B scripts/test.py` with no file argument (the product's full gate). No other test file was run; the claims about other tests rest on reading them.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/template.md:265-310` (the rules of *Verification* and pairs), to judge the removed pairs.
- `foundations/decisions.md`: D-318, D-317, D-451, D-144, D-39 read whole (binding sentences, fields, *Rationale*, *Rejected* where shown); D-150's binding sentence; D-200's heading (named by the guideline).
- `src/browser/sim/spells.ts`, `src/browser/sim/run.ts`, `src/browser/sim/saved-game.ts`, `src/browser/view/scene-otulina.tsx`, `src/browser/run-screen.css` (parts named above), to judge the claims of D-451, D-25 and the guideline.
- Tests read whole: `tests/sim/combat-spells.test.mjs`, `rozblysk.test.mjs`, `otulina.test.mjs`, `spells-actions.test.mjs`, `spells-data.test.mjs`, `sense-renew.test.mjs`, `tests/view/body-row-otulina.test.mjs`, `scene-otulina.test.mjs`; in part: `tests/sim/spells-discovery.test.mjs:1-160`, `saved-game-spells-cast.test.mjs:100-287`, `tests/view/spells-pick.test.mjs:140-210`, `spell-trees.test.mjs:205-234`; titles and `decision:` lines of `tests/view/combat-line-spells.test.mjs` and `spell-trees.test.mjs`.

## Working copies

- `.runs/review-return/` (the saved diff, the base and head copies of `foundations/decisions.md`, the comparison script and its output, check outputs, extracts): removed before returning, by its full path. Nothing of it is needed by the findings, which rest on tracked lines cited above. No worktree, clone or checkout was made. The `dist/` that `npm run build` rewrote is the product's own build output.

## Unread material

- `.runs/task-cycles/czary-maga/spec.md`: read lines 245-374 (*Foundation entries*, *Left to the maker*) and its headings; not D1-D5 (lines 94-244) whole.
- `.runs/task-cycles/czary-maga/task.md`: read whole.
- `foundations/decisions.md`: of the 24 decisions changed, read whole D-318, D-317, D-451, D-144, D-39; of the others only the changed *Verification* (in the diff) and, for D-150, its binding sentence; their *Rationale* and *Rejected* were compared by script only (unchanged).
- `tests/sim/saved-game-spells.test.mjs`: titles only, through the guideline row; `tests/view/combat-line-spells.test.mjs`: titles and `decision:` lines only.
- `.the-way/product-guidelines/template.md`: not read; the guideline edits extend one existing sentence and one existing table cell in the form of their neighbours.

## Searches not found or unclear

- Not found: any test that reads `game.chest` (or a chest piece) after „Odnów” — search of `tests/` for `chest` with `renew` found only the `decision:` comment line in `tests/sim/sense-renew.test.mjs:306`.
- Not found: any test that reads `.scene-otulina` or the glow of Otulina after time passes, or the stylesheet's `scene-otulina` rules — search of `tests/` for `scene-otulina|otulina-glow` found only `tests/view/scene-otulina.test.mjs`.
- Not found: a `decision: D-150` line at `tests/sim/spells-data.test.mjs:173` (M-1); the lines `decision: D-150` in `tests/` are the eight listed by a search, none on the predispositions.
