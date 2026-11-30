# Findings of the review of the return step (range 2a125608..9fa4002b) — the blocking finding, in the reviewer's words

Review: `reports/review-return-report.md`, first line `FAIL 9fa4002bdaa4fd9e73ceaa9a20004a6ac1a77d43`. The Minor findings of this review are not yours to fix.

### Important

1. **D-467 now says one thing in its binding sentences and another in its *Verification*, and the code and the
   styleguide follow the *Verification*: on the screen Postać the words of the club carry its damage, which the
   binding sentences give only for the line of the gear of a map run.**
   - Place: `foundations/decisions.md:13171` (binding sentences) against `foundations/decisions.md:13176`
     (*Verification*, rewritten by `9fa4002b`).
   - What the binding sentences say: „The player reads how many blows the weapon in the main hand of a character
     has left out of the limit its data give, in the form „{Przedmiot} — {n} z {limit} ciosów”, such as „Tłuk —
     14 z 20 ciosów”. … on the screen Postać it stands in a line right under the tiles of the gear and in the
     header of the pick of the main hand, and the tile of the main hand … carries it in the name a screen reader
     reads for the tile. Where the weapon is kept piece by piece, … the line of the gear of a map run gives that
     piece's damage beside its wear, as one number, and fits a page area 360 px wide.” The damage is an addition
     named for the map run's line alone; for the screen Postać the entry gives the form without it, and its
     example for a club is the bare „Tłuk — 14 z 20 ciosów”.
   - What the *Verification* now says and the tests hold: „the club in the main hand giving „Tłuk — 14 z 20
     ciosów, 12 obrażeń” on the screen Postać in a line right under the tiles, in the header of its pick and in
     the name of its tile” — `tests/view/character-gear.test.mjs:261-308` asserts exactly that text for the line,
     the pick's header and the tile's `aria-label`. The styleguide this change wrote says the same
     (`guidelines/styleguide-browser-view.md:1247-1249` and `:1262-1266`, „Ręka główna: Tłuk — 16 z 22 ciosów,
     14 obrażeń” … (D-467)”). So a clause of `tests:` names a behaviour no binding sentence of the entry holds —
     the template's clause is „the parts of the sentences they hold” (`.the-way/elements/decisions/template.md:284-287`).
   - Why it matters: a later agent that changes the screen Postać reads D-467 and finds the damage there
     unrequired, or a reviewer reads the code as departing from D-467; which of the two is the rule is left to
     whoever meets it. The handoff of the return step named D-467's club wording („a club worn by 6 blows
     reading „Tłuk — 14 z 20 ciosów””) as false for the club; the step corrected it in *Verification* and left
     the same wording as the binding example. Its report saw the gap („Observations”, D-467 and the screen
     Postać) and changed nothing, reasoning that the binding sentence belongs to a decision the human accepts at
     the merge — which is the path of every binding sentence this request writes, not a reason to leave it;
     `return_step.md` asks the step to correct „whatever no longer matches” (WAY-11). Graded by WAY-263: the
     change's files restate the entry it writes differently.
   - What would fix it (the orchestrator's choice): one clause in D-467's third sentence that the words of a
     piece kept piece by piece give its damage beside its wear wherever they stand — on the screen Postać too, in
     the line under the tiles, the pick's header and the tile's name — with an example for a club that carries the
     damage; or, the other way, the screen Postać drops the damage and the test and the styleguide follow. The
     styleguide and D-461's second paragraph („Above the pick of a slot that holds a piece stand the numbers of
     that piece”) already go the first way.
   - Evidence: the lines quoted above; `npm test -- tests/view/character-gear.test.mjs` was not needed to read the
     assertion, which is a literal.
   - Contradiction: yes — D-467 (its binding sentences give the words on the screen Postać without the damage;
     the code, its test and the styleguide give them with it).

