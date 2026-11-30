FAIL

# Spec review — task `czary-maga`

- Reviewed: `.runs/task-cycles/czary-maga/spec.md` (first review, not a revision).
- Method: `.the-way/task-cycle/spec/SKILL.md` and `.the-way/task-cycle/spec/review.md`, both read whole; pinned the-way `45802dc2`; worktree `the task's worktree`, base `6ee55e7e`.
- Read against: the frozen task (whole), the planner's report §1.1–1.3 (and §2 for orientation), the designer's report (whole), the foundation entries and guideline passages the handoff names, the code it names, and loop at `cdc7c0d`.

## Findings

### 1. D-71 restates what D2 and D3 change, and the spec neither changes it nor lists it as left unchanged

D-71 („In what order does a game minute of a map run take effect?”, `foundations/decisions.md:5797`) narrows D-141 (its *Relations*: „narrows D-141”). It repeats the sentence that D2 changes, and it repeats the reason D2 removes:

- Decision (`:5799`): „In each game minute of combat the body and the nature energy stand still, the streak grows, burning loses a minute and tiles renew, then in the last combat minute all combat turns resolve, their result and cooldown are recorded …”
- *Verification* (`:5804`): „in combat, the body and the nature energy standing while the streak, the burning and the renewal go on, the turns resolving in the last combat minute with their result, cooldown and beaten attack recorded …”
- *Rationale* (`:5807`): „In the minutes of combat the nature energy stands still with the body, so a minute of combat is one where the body stands still without exception, and the energy serves nothing in combat, the game having no combat spell today.”

It also gives the order of a minute outside combat, and that order leaves Otulina out: „the character's body cools by the map's ambient temperature and warms by what burns on its tile”. Its *Verification* adds „a campfire and a stick lit in a minute warming from the next”.

The spec's own argument for D2 applies to D-71 word for word: „D-141's sentence, its *Verification* … and its rationale would stay at odds with the code, and by D-82 a test written from D-141 would expect energy that does not move”. Yet *Foundation entries* does not name D-71, either among the entries that change or among those „the change leaves as they are”. A foundation step that follows the list changes D-141 and leaves D-71 saying three false things:

- the energy stands still in the last combat minute;
- the game has no combat spell;
- only what burns on the tile warms the body.

A test written from D-71 then expects what the code no longer does.

The same gap leaves the builder to guess two things that change tests and the {n} of D4:

- whether Otulina warms already in the minute „Otul” lands, or from the next minute as a campfire does;
- in which step of the minute one of Otulina's minutes passes.

**What the spec should add:** D-71 among the decisions that change. The change covers:

- the turns of the last combat minute take the nature energy of the combat spells they carry out (D2), and the creature's blows there count against Otulina with „Druga skóra” (D3);
- Otulina stands still with the body in the minutes of combat (D3);
- outside combat, Otulina warms in the body's step, wherever the character stands;
- the minute from which an „Otul” that lands warms, with the minute in which one of Otulina's minutes passes. The settled reading is needed here. The one that follows the campfire is „from the next minute”;
- the rationale's „the game having no combat spell today” goes.

### 2. D4 departs from loop's order of the notes, and D-337's rationale, which says the order is loop's, is not listed for change

D-337's rationale (`foundations/decisions.md:11442-11444`) reads: „the words and their order are those of loop, less the note of a wrap that loop put between „marznie” and „przy ogniu” and that this game has no field for.” This was checked in loop at `cdc7c0d`, `src/components/probe/RunWorld.tsx:416-426`: the wrap's note stands right after „marznie” and before „przy ogniu” and „nie stygnie”.

After this change the game has that field. D4 puts the Otulina note after „nie stygnie”, not where loop put it. Both halves of the rationale's sentence then become false: the order is no longer loop's, and the game now has a field for the wrap. The spec's D-337 entry names only the decision: the note, its order and {n}, and the frame (D1 adds „third paragraph and *Verification*”). It says nothing of the rationale. The reason the rationale needs is D4's: row 6 says „zamiast „bez ognia {n} min””.

**What the spec should add:** D-337's rationale among what changes, saying that the Otulina note follows row 6 and not loop's place for the wrap. That is one clause; the D4 choice itself can stand.

I checked D4 against row 6 and D-337's decision text. It reads row 6 literally and contradicts neither, so it is a reading, not a finding. The designer already flagged it for the orchestrator (designer's report §2.4). If row 6 was meant as loop's order, the note would stand before „przy ogniu” and „nie stygnie”. Under the spec's order, a mage with Otulina at a campfire sees „przy ogniu” and not how many minutes or blows Otulina has left.

## Checked and found sound

- **(a) *To do* items and rows.** *To do* 2, 3, 4, 5 and 8 hold where they touch these choices: the energy leaves when the spell takes place; Otulina stands still in combat; every blow of the creature counts against „Druga skóra”, one a dodge brought to zero included. Rows 1–19 each map to the entry the row names, with the same content. Row 20 is data. D-451 (*To do* 18) and D-199/D-416 (*To do* 8, 15) are listed. Nothing in *Foundation entries* contradicts a row.
- **(b) Amber frame under Otulina.** At base, `temperatureFrame` (`src/browser/view/body-row.ts:169-173`) returns warming for any `warmthAt > 0`. It does so before any check of chill or of a map that does not cool. So under D-337, a fire already gives amber at 37,0 °C, while chilled and on a map that does not cool. D1's Otulina list matches the fire's exactly. D-39's `chill-zone` clause, „while nothing warms the character and its map is colder than its body” (`:5066`), and the Roles row `chill-zone` (`guidelines/styleguide-browser-view.md:44`) stay true unchanged. The frame stays amber in combat minutes, when Otulina does not warm. That matches a fire, which keeps burning in combat while the body stands still. The spec's quote of loop's tone (`RunWorld.tsx:414`) is exact.
- **(d) D-141.** D2's reading matches row 4, D-23 („immediately before its action in each combat turn … can be carried out then”), D-63 and `resolveCombat`: each turn chooses by `chooseCombatRule` on a view of the run, so the energy must enter that view, and the spec's unit says so. D3's span, M+1 through M+5, matches the code: `minuteBeforePick` skips the body while `activeCombat` is set, M+5 included, and the attack minute M passes the body normally. D-60 is unaffected. The gap is D-71 (finding 1), not D-141.
- **(e) Counts.** At base the data hold 10 trees and 21 branches (`src/browser/sim/data/skills.ts`; D-379 „ten character skills”), and the rationales say „nine trees and eighteen branches”. Adding 5 trees and 9 branches (Otulina 3, Iskra 2, Podmuch 1, Wyczucie 2, Odnowa 1) gives 15 and 30, as the spec says.

## Remarks (not findings; for the foundation step)

- The glossary term „combat turn” (`foundations/glossary.md:174-176`) reads „ending early when either side dies before the other side's response”. With „Rozbłysk” the character acts first, so a „Podmuch” then ends the turn before the creature answers, with no death. The definition's „at most one action” stays true, so I do not count this as a contradiction. Its list of early ends no longer covers every case, though, and the spec says the glossary stays unchanged.
- D-140's *Rejected* (`foundations/decisions.md:7039-7041`) holds „the mage's Rozbłysk of loop … made a stronger first Iskra instead”. D-140 is on the spec's list because row 8 brings Rozbłysk in, so the foundation step will have to reconcile that rejection too.
- D-199 and D-416 also hold „about 27 rows at nine trees and eighteen branches” in their *Rejected* (`:7608`, `:4887`). That figure comes from the counts the spec changes, so it becomes 45 rows.

## Reaches beyond the handoff

- `foundations/decisions.md`, **D-71**, read whole (`:5797-5808`): I searched for other entries that repeat D-141's standstill of nature energy and its „no combat spell” reason. The search was `grep` for „nature energy stand”, „energy standing” and „combat spell”.
- `foundations/decisions.md`, **D-140**, **D-146**, **D-147** read whole, and **D-58** read whole: to check the rows they carry and what the spec says stays.
- `foundations/decisions.md`, `grep` for „bez ognia” and „przy ogniu”: to find every entry that orders the temperature notes. Only D-337 does. The other hits, at `:10614-10807`, name „bez ognia 33 min” on a map's card, not in the body row.
- `foundations/decisions.md`, `grep` for „nine trees”, „eighteen branches”, „ten character skills”, and `src/browser/sim/data/skills.ts`, `grep` for `name: "`: to check the counts.
- `a path on the author's disk`, commit `cdc7c0d`, `src/components/probe/RunWorld.tsx` lines 340–430, through `git show` only (no checkout): the tone of the bar and the order of the note.
- `src/browser/sim/run.ts` lines 415–440 (`finishUse`): where a spell's energy is paid today.

## Working copies

None made. `.runs/spec-review/` was not created. The old repository was read through `git show` with no worktree, clone or checkout.

**Unread material:**
- `src/browser/sim/run.ts`: read in part, lines 415–440 and 630–910 (`finishUse`, `minuteBeforePick`, `pickActivity`, `stepMinute`, `finishMinute` and the attack draw), found by `grep` for `natureEnergy`, `resolveCombat`, `attackCooldownStart` and `combat`. The rest is not read; the handoff names only these places.
- Planner's report: §1.1–1.3 read whole, §2–3 read; §4–8 not read (not named by the handoff).
- `guidelines/styleguide-browser-view.md`: read in part, the rows `chill-zone` and `warming-frame` (`:44`, `:47`), the rule „Each role in its meaning” (`:54-65`), the contrast list (`:210-221`) and the rule „The body row of a map run” (`:1706-1840`). The spec's choice depends on nothing beyond these.
- Loop's combat and wrap data at `cdc7c0d`: not read beyond `RunWorld.tsx`. The spec makes no claim about them that the choices under review depend on.
- Every foundation entry the handoff names was read whole: D-337, D-39, D-40, D-141, D-23, D-59, D-60, D-63, D-175, D-177, D-380, D-310, D-451, D-199, D-416, D-379, D-290, the invariants `nature-energy-range` and `icon-credits`, and the glossary. The code it names was read whole: `body-row.ts`, `body.ts`, `combat.ts`.

**Searches not found or unclear:**
- An entry other than D-141 and D-71 that states the standstill of nature energy in combat: none found, by `grep` on „nature energy stand”, „energy standing” and „combat spell”.
- The minute from which an Otulina cast in minute t warms, and when its minutes count down: neither the task nor the spec says (finding 1).
- Whether row 6 („zamiast „bez ognia {n} min””) meant loop's order: unclear from the task, which quotes only the replaced words. D4 settles it by the literal reading (finding 2 and the designer's flag).
