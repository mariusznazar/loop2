# Designer's report — specjalizacja-w-drzewach

Status: `done`. Spec: `.runs/task-cycles/specjalizacja-w-drzewach/spec.md`.

## Questions sent and their answers

None. The three choices of the handoff are design choices the spec settles; none needed an answer from outside the task, the foundation and the code. No reserved choice appears.

## Ways weighed

- Taken-back rank and judgings: one widened and renamed count (chosen); a second count (two numbers everywhere, no visible difference); the present name kept (cheapest, but the saved key lies and a later rename discards every save); the view removing judgings (a judging on another device stays); ranks held in the judging (buying back restores an erased judging).
- Load: refuse a rank above its tier and „Odskocz” damage without „Kontra”; do not check the shield or the amount. Rejected ways and their reasons stand in decision 2 of the spec.
- Word: „tier” (chosen); „rank row”, „row”/„level row”, „band”, „level” rejected.
- Tier held on each branch (chosen) against a list of tiers at each skill.

## The four checks

1. No placeholder, `TBD` or empty section.
2. Contradictions: one wording fixed (the spec had said that nothing reads a turn's damage, while the task's combat paragraph will read it at „Odskocz”). No decision contradicts the task. Decision D-440's purchase rule stands; the take-back is added beside it.
3. Scope: one accepted task with separable parts (deeper trees with tiers; take-back; four new effects; the new look; the rule written into the skill `loop2-balance`, task *To do* 13 and settlement 7, which depends on no other part). The spec does not split it.
4. Two readings: „reached tier” is fixed as the skill's level at or above the tier's level; the amount of „Odskocz” damage the load admits is fixed as any from 0 with „Kontra”; the version is fixed as the next after main's.

## Revision after the spec's review

Findings file: `reports/spec-findings.md`, one finding; `spec-reviewed.md` is left as it was.

- Finding 1 (the „Non-goals” excluded work the change has to do and contradicted the „Goals”): fixed. The non-goal on the numbers of „Kontra”, „Zwinny odskok” and the dodge thresholds is gone; the last non-goal now excludes only the task's *Out of scope* and the ways its *Questions to settle* give as not chosen; a first goal says the change does all of *To do* and *Acceptance criteria*, the computation of *To do* 14 included; „Left to the maker” names those numbers as the change's to choose.
- Four checks run again. One more fix under checks 2 and 4: after decision 3 names the word „tier”, decision 2 and one constraint still said „row” for a tier, which could be read as the row of a tree on the screen Postać; four places now say „tier”. No meaning changed. The other checks found nothing.
- No question sent. The revision reached for nothing beyond the findings file, the reviewed copy (compared only) and the spec.

## Notes for the orchestrator

- The task says both ways change the version of the stored judging (D-441). That holds for the chosen way only because the stored field is renamed; with the present name kept, the stored form would not change.
- `guidelines/coding-saved-game.md` changes with the load (spec, decision 2).

## Reaches beyond the dispatch

- Code, to see the ways open: `src/browser/sim/saved-game.ts` (version comment, strict readers, skills, team, combat record, map-run character), `sim/skills.ts` (whole), `sim/combat.ts` (whole), `sim/worn.ts` (whole), `sim/judging-record.ts` (head), `sim/data/skills.ts` (types and branch rows), passages of `sim/run.ts`, `sim/game.ts`, `sim/loop.ts`, `sim/gear.ts`, `sim/understanding.ts`, `sim/judging.ts`; `view/judging-cache.ts` (stored form, reading, opening), `view/combat-line.ts` (turn words), `view/character-entry.ts` (purchase call).
- `balance/character.mjs` (`skillsFor`), `balance/campaign.mjs` (grep of its purchases), `balance/players/edge-daily-best.json` — to see whether a tier refusal needs a change of the instrument.
- `git log` and the description of merged request #182 (`gh pr view 182`) — the reason of the count's present shape, which the method asks for; commits `5639c225`, `ad81cec4`, `8f896859`, `3225eaac`.
- `guidelines/styleguide-browser-view.md`: searched for the greyed and disabled states, matched lines only, not read whole. The spec rests on nothing from it and leaves the look to the maker.

## Unread material

none. Read whole: the frozen task (in three parts), the method and its `design.md`, decisions D-463, D-440, D-441, D-461, D-206, D-199, D-200, D-379, D-144, D-190, the glossary entries „judging”, „gear”, „character skill”, „practice”, the invariants `save-version` and `judging-cache-reading`, the part map entries simulation and browser-view, and the three guideline files.

## Searches not found or unclear

- The descriptions of the commits that brought the count (`5639c225`, `ad81cec4`, `8f896859`) give no reason for its shape; the reason stands in the description of merged request #182, quoted in the spec.
- The word „tier” was searched in `foundations/decisions.md`, `invariants.md`, `glossary.md`, `guidelines/` and the product code: one match, a quoted web page name („Free Tier”).
- The handoff calls the new thing a „rank row”; „rank” already means a bought step of a branch, which the spec counts against that wording.

## Working copies

None made.
