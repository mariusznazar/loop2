# Findings — Minor findings within the task of the review of the whole change (in the reviewer's words, from reports/review-whole-report.md); no blocking finding


**m-1 (within the task; review-2's finding, graded here).** `tests/invariants/test_icon_credits.py:66-68`
and the dictionary `AUTHORS` below it. The comment says „Authors of the current icon files”, and
the dictionary lists the author of every icon file of `assets/icons/` except the two this change
adds, `trash-can.svg` and `knapsack.svg`. For a file missing from `AUTHORS`, the test does not
check that the credit names the author, nor that the page stands under the author's folder
(`:334-337`). The credits in `src/browser/view/credits.ts:362-371` are right today. Review-2
compared both files byte for byte with the game-icons.net downloads, and the files have not changed
since `39f88cd3`. What is missing is the regression guard: a later change to either credit's author
or page would pass the invariant test, and the comment is now untrue. The fix is two rows,
`"trash-can.svg": "Delapouite"` and `"knapsack.svg": "Lorc"`. I grade it Minor, not Important
under WAY-419: the clause „names the author” keeps its test, and only these two files are outside
it.

**m-2 (within the task; review-6's M-2, graded here).** `src/browser/sim/saved-game.ts:1206`,
reached from `:1582`. The load checks the backpack of the last combat's result against the height
of the map run's character (`backpackCap(character)`), not against the gear the result itself
holds (`held`, read at `:1209`). A crafted document can therefore have the run wear „nosidło ze
skóry” while the combat result has an empty „Plecy” and 20 pieces, and the load accepts it.
The game never makes such a state, because no combat turn changes the back slot.
`guidelines/coding-saved-game.md` (the changed sentence at about line 127) states the bound as „the
height of the run's character” for the combat result too, so the code matches the guideline. The
document is admitted but harmless: the result is a record of the last fight.

**m-3 (within the task; review-7's m-1).** `tests/sim/saved-game.test.mjs:4309-4314`, applied at
`:4355-4358`. On the map run's gear, the crafted entries that put another item on „Plecy” are also
refused by the height (20 drops to 15 below the run's 18 pieces). So the refusal of the slot by
`gear()` (`src/browser/sim/saved-game.ts:717`) is never seen alone there. The team character's
gear does see it alone.

**m-4 (within the task; review-7's m-2).** `tests/sim/saved-game.test.mjs`, `CRAFTED`. Earlier
version rises added crafted entries for each new key. This one adds none for `hideCarrier` in a
backpack or the chest, nor for `drop` in `minutesByAction`. The keys are read from the data
(`ITEM_IDS`, `MINUTE_KINDS`), so the loss of coverage is small.

**m-5 (within the task; review-7's m-3).** No permanent test loads back a state that the game's
own functions made with the carrier worn and a backpack above 15. The refusal at
`src/browser/sim/saved-game.ts:1496` is a new condition of the load, and D-386 requires the load to
admit every state the game makes. Executor 6's probe (`reports/executor-6-probe-load.mjs`) and
executor 7's probe (`reports/executor-7-probe-play.mjs`) showed this once; no permanent test holds
it.

**m-6 (within the task).** `foundations/decisions.md`, D-188 *Verification* (the entry starts at
about line 9507; the sentence „For the role of the line and for the height that the item worn on
„Plecy” raises, which no test holds yet, an agent compares a change with the part no test holds”).
That is no longer true after Slice 21. The case „the height of the backpack, raised by the item worn
on „Plecy”, is what the header's clipped-plan warning reads” in `tests/view/run-header.test.mjs`
holds it, and so do its counterparts in `tests/view/end-window.test.mjs` and
`tests/view/maps-screen.test.mjs`. Executor 21's mutations showed both fail when the read goes back
to `carryingCapacity`. The entry understates its coverage, so a later reviewer does a hand
comparison the tests already make. No binding sentence departs from the code, so I grade it Minor.

I checked the Verification sentences that fix-6 left uncorrected against the tests of the head:
D-64, D-187, D-439, D-455, D-456 and D-121 (the latter after slice 7's second turn). Each now says
„no test holds” only of parts that no test holds: gathering with the carrier, gathering bounded by
the raised height, gear at a judging, „Wyrzuć — opatrunek” with a pocket, a strike beside a hatchet,
and „Wyrzuć” revealed by loot or by entering full. D-479 and D-481 were not checked.

**m-7 (within the task; the task mandates it).** `tests/sim/reference-programs.mjs:1472-1475`,
`forestLairClub` names `gear: ["club", "bandage", "bandage", "bandage"]`. The three pocket
bandages do nothing for the measured character. Only „Ucisk” uses a pocket piece, and the practice
of the maps before Las — matecznik cannot buy it: executor 16 measured 54.8 % both with the
bandages and without them. To do 5 asks for „program wzorcowy Matecznika z opatrunkami i tłukiem”,
and that wording is met. But the program lists a need that the measurement shows is no need, so a
reader takes the bandages as part of the answer to Matecznik. This is the human's item Q-26; I list
it so the cycle can cut it or carry it.

**m-8 (within the task; structure).** Some names stopped being true. The parameter `capacity` of
`sendTake` and `takeTrip` (`src/browser/sim/trip.ts`, about line 40, whose doc now says „the
height of the character's backpack (D-64), which `capacity` gives”), the parameter `capacity` of
`combatResult` and `lastCombat` (`src/browser/sim/saved-game.ts:1186`, `:1236`) and the local
`capacity` of `CharacterRow` (`src/browser/view/maps-screen.tsx:263`) now carry the height, not
the carrying capacity. The docs say so. The names mislead a reader of the call alone, at the very
place where D-64 now separates the two words. The function and file size rule
(`guidelines/coding.md` `### Size of a function and a file`) does not reach this, so it is Minor
(WAY-363).
