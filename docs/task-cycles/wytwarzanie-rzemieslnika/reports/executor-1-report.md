# Executor report — slice 1 (each refusal condition of D-380 has a test)

**Status:** done

**Worktree:** .runs/worktrees/wytwarzanie-rzemieslnika
**Slice base:** f4565ab3b1d5318f5d971678f14ad53900d9a758

## Commits and files

- `4aa41316` — `test: :white_check_mark: hold the refusals of D-380 for a full backpack in Obchód and for nature energy in Zapal — ognisko`
- Files changed: `tests/sim/rule-signs.test.mjs` (+12, −0). No product code changed. Working tree is clean after the commit.

Two cases were added to the existing case list of the test "each refusal of an action gives the reason of its row in D-380":

- "patrol into a full backpack": `carrying(revealedHere(freshRun(), { berry: 3 }), { berry: 60 })`, `resourceAction("patrol", "berry")`, expected `plecak pełny`.
- "light a campfire short of nature energy": a campfire at 0 minutes with 2 sticks, `natureEnergy: 7`, `act("lightCampfire")`, expected `brak energii natury: 7 z 10`.

Both are the two cases that D-380's own *Verification* names and that no test held. Every other reason string and order of D-380 already had a test (see the table below), so these were the only tests written.

## Checks run

| # | Command | Exit | Result |
|---|---|---|---|
| 1 | `npm test -- tests/sim/rule-signs.test.mjs` (changed file, green) | 0 | 53 pass, 0 fail. Log: `.runs/executor-1/run-green-1.txt` |
| 2 | Trial A, patrol: in `src/browser/sim/program.ts` the line `if (action.kind === "patrol") return null;` added before the backpack check of the `gather`/`patrol` case; `npm test -- tests/sim/rule-signs.test.mjs` | 1 | Red at "patrol into a full backpack": `actual: 'gałąź niewykupiona'`, `expected: 'plecak pełny'`. Here the next check, the branch, takes over once the backpack refusal is gone, so the test is red for that reason. Log: `.runs/executor-1/run-red-patrol-isolated.txt` |
| 3 | Trial B, energy: in `program.ts` `return run.natureEnergy < cost` changed to `return run.natureEnergy < -1` (removes the energy refusal of every spell); `npm test -- tests/sim/rule-signs.test.mjs` | 1 | Red at "light a campfire short of nature energy": `actual: null`, `expected: 'brak energii natury: 7 z 10'`. The loop reached this case, since no earlier case gets as far as the energy check. Log: `.runs/executor-1/run-red-energy.txt` |
| 4 | `python -B .the-way/elements/common/foundation_check.py` | 0 | `0 errors`. Log: `.runs/executor-1/foundation-check.txt` |

After trials 2 and 3, `program.ts` was restored with `git checkout -- src/browser/sim/program.ts`; `git status` then showed only the test file, and the commit contains only the test file.

Not run, on purpose: the full `npm test` with no argument (forbidden by the binding words of the human). Not run: `python -B .the-way/instruction-files/check_instructions.py` (not in this slice's *Checks*).

**Mismatch to note:** my first trial A broke the shared `gather`/`patrol` case, so the loop stopped at the earlier "gather into a full backpack" case and never reached the patrol case (log `.runs/executor-1/run-red-patrol.txt`, failing message "gather into a full backpack"). It was redone as the isolated trial 2 above, which is the evidence to use.

## Own-work check (section 3)

Requirement: every condition and every order of D-380 has a test that goes red when its refusal is taken out of `program.ts`.

Check: for the two new cases, trials 2 and 3 above, both red on the new case. For the other conditions, the table below names the existing test; I did not re-run them as trials. The table comes from grepping the reason strings across `tests/` and reading the test names and case lists, not from a full line-by-line read of every file it names.

## Condition → test (the list the slice asks for)

Paths in tests are under `tests/sim/` unless the name says otherwise. `rule-signs` is `tests/sim/rule-signs.test.mjs`.

| D-380 condition or order | Reason | Test (file:line) |
|---|---|---|
| Eksploruj on a revealed tile | kafelek już odkryty | rule-signs.test.mjs:114 |
| Wędruj with no neighbour | nie ma dokąd iść | rule-signs.test.mjs:115 |
| Idź — {rzecz}, no known place | nie znasz miejsca, gdzie leży {rzecz} | rule-signs.test.mjs:120 |
| Idź — {rzecz}, thing on own tile | {rzecz} leży już tutaj | rule-signs.test.mjs:126 |
| Idź — ognisko, none | nie ma ogniska | rule-signs.test.mjs:132 |
| Idź — ognisko, at one | już przy ognisku | rule-signs.test.mjs:138 |
| Zbierz — {rzecz}, not on tile | tu nie leży {rzecz} | rule-signs.test.mjs:144-151 (gather moss, patrol berry) |
| Zbierz with full backpack | plecak pełny | rule-signs.test.mjs:152-157 |
| Obchód with full backpack | plecak pełny | **new**, rule-signs.test.mjs (case "patrol into a full backpack") |
| Wytwórz — ognisko / Zapal — {rzecz} on unrevealed tile | kafelek nieodkryty | rule-signs.test.mjs:162, :198, :285 |
| Wytwórz — ognisko where a campfire stands | tu już stoi ognisko | rule-signs.test.mjs:168 |
| Zapal — ognisko, none stands | tu nie stoi ognisko | rule-signs.test.mjs:180, :347 |
| Zapal — ognisko, burning | ognisko już płonie | rule-signs.test.mjs:186 |
| Zasil — {rzecz}, no campfire burns (also burnt out) | tu nie płonie ognisko | rule-signs.test.mjs:210, :274, :279 |
| Wytwórz — ognisko short of thing | brakuje 4 × patyk | rule-signs.test.mjs:170-175 |
| Zapal — ognisko short of sticks | brakuje 1 × patyk | rule-signs.test.mjs:188-193 |
| Zapal — ognisko short of nature energy | brak energii natury: 7 z 10 | **new**, rule-signs.test.mjs (case "light a campfire short of nature energy") |
| Zapal — {rzecz} short of nature energy | brak energii natury: {ma} z {trzeba} | rule-signs.test.mjs:297, :337, :352; spells-actions.test.mjs:266-311, :361, :385 |
| Zjedz — {rzecz} short of target | brakuje 1 × {rzecz} | rule-signs.test.mjs:218, :271-272 |
| Zasil — {rzecz} short of target | brakuje 1 × {rzecz} | rule-signs.test.mjs:216, :279 |
| Zapal — {rzecz} short of target | brakuje 1 × {rzecz} | rule-signs.test.mjs:192, :288-291 |
| Wytwórz — {rzecz} / Opatrz — {rzecz} short of backpack piece | brakuje {ile} × {rzecz} | craft-and-tend.test.mjs:444-489 (sznur), :673-695 (mech), :705-710 (opatrunek) |
| Opatrz — {rzecz} at full health | zdrowie pełne, before brakuje | craft-and-tend.test.mjs:704-709 |
| Ucisk — {rzecz} in combat, full health | zdrowie pełne | pressure.test.mjs:262-338 (lines 274, 330, 338) |
| Ucisk — pockets full, bandage in backpack | kieszenie pełne | pressure.test.mjs:262-319 |
| Ucisk — bandage nowhere | brakuje 1 × opatrunek | pressure.test.mjs:262 (text), craft-and-tend.test.mjs:710 |
| Wyrzuć — {rzecz} with none in backpack | brakuje 1 × {rzecz} | drop.test.mjs:158-170 |
| Uderz — {rzecz}, weapon neither in hand nor backpack | brakuje 1 × {rzecz} | combat.test.mjs:448-455; rule-signs.test.mjs:469-501 (stick) |
| Uderz — {rzecz}, another weapon in the hand | w ręku: {rzecz} | combat.test.mjs:409-414, :455; actions.test.mjs:713-736 |
| Załóż — {rzecz}, slot holds it / pocket holds it | już założone: {rzecz} | gear-wear.test.mjs:290-310, :356-370, :411-452; gear-combat-wear.test.mjs:213-299 |
| Załóż — {rzecz}, pockets full | kieszenie pełne | gear-wear.test.mjs:328-384; gear-combat-wear.test.mjs:261-299 |
| Załóż — {rzecz}, short in backpack | brakuje 1 × {rzecz} | gear-wear.test.mjs:290-335; gear-combat-wear.test.mjs:213 |
| Załóż — second hatchet refused | już założone: toporek | gear-wear.test.mjs:356-384, :430-452 |
| Napraw — hand / wear / rope (order) | w ręku: {rzecz}, w ręku: nic, za małe zużycie, brakuje 1 × sznur | actions.test.mjs:713-770, :826-854; piece-wear.test.mjs:270-276 |
| Otul while Otulina lasts | otulina trwa, before lack of energy | otulina.test.mjs:260-269; spells-actions.test.mjs:266-272 |
| Wyczuj with no unrevealed tile in radius | wokół wszystko odkryte | spells-actions.test.mjs:185-238, :370 |
| Odnów with no worn piece in main hand | nic do naprawy | spells-actions.test.mjs:242-253, :375-380; otulina.test.mjs:261 |
| Combat only, outside combat | tylko w walce | rule-signs.test.mjs:219, :224, :448-467; spells-actions.test.mjs:390-416; pressure.test.mjs:246-254 |
| Combat turn, action of the rule starts a fight | trwa walka | rule-signs.test.mjs:469-501; craft-and-tend.test.mjs:614-628; actions.test.mjs:842-854 |
| Order: world before nature energy | reason of the world wins | rule-signs.test.mjs:341-354 |
| Order: campfire state before lack of sticks | ognisko reason first | rule-signs.test.mjs:257-313 (light, feed, with and without campfire) |
| Order: lack of target before nature energy | brakuje before energia | rule-signs.test.mjs:288-297 |
| Order: Napraw hand, wear, rope | as above | actions.test.mjs:713-770 |
| Order: Ucisk zdrowie pełne, kieszenie pełne, brakuje | as above | pressure.test.mjs:262-338 |
| Order: Opatrz zdrowie pełne before brakuje | as above | craft-and-tend.test.mjs:704-709 |

Counts: 2 gaps found and closed; 0 conditions without a test after this commit, as far as the grep and the case lists show.

## Choices made

- Placed the two new cases inside the existing case list of "each refusal of an action gives the reason of its row in D-380", as the plan asks ("beside the case list"), not in a new test. Rejected: a separate test per case; cost is a little more reading of one long test, cheap to undo.
- The trial for the patrol case breaks only the patrol backpack check (an `if` line), not the shared case; the shared break hid the patrol case behind the earlier gather case (see the mismatch note above).

## Other places that state what changed

none — the change is test-only; no file states the list of refusals outside `tests/sim/rule-signs.test.mjs`, and no decision text was touched (the plan's *Verification* edit belongs to a later slice).

## Working copies

No worktree or clone was made. The trial logs are kept in `.runs/executor-1/` (git-ignored); they are evidence, not copies: run-green-1.txt, run-red-patrol.txt, run-red-patrol-isolated.txt, run-red-energy.txt, foundation-check.txt.

## Reach beyond the dispatch

- Read `guidelines/coding-simulation-module.md` and `src/browser/AGENTS.md`, which the plan's *Read* names; neither changes this slice (test-only; no `src/browser/` file changed).
- Read the commit rules `a note of the author's private notes` before the commit (the hook asked for it).
- Read the method files `.the-way/task-cycle/change/SKILL.md` and `slice.md` (named by the handoff).

## Unread material

- `task.md` passages and plan section: used as copied in the handoff; the files themselves were not opened (as the handoff asks).
- Test files named in the table, other than `tests/sim/rule-signs.test.mjs`: read by grep hit and case name only, not whole.
- `foundations/decisions.md` D-380, D-309 and D-310: read whole.
- `src/browser/sim/program.ts`: read in the ranges around the refusals (about lines 440-825), not whole.

## Searches not found or unclear

none.

## Defects left uncorrected

none noticed in the slice's scope.
