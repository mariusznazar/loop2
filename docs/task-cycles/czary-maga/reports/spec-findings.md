# Findings of the review of the spec (first review, FAIL) — in the reviewer's words

Source: reports/spec-review-report.md, lines 9-50 (Findings 1 and 2).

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
