PASS 54d1999f7c0d25818427138e6edcb4e5236a5cb4

# Review of slice 8 — range `8c9b6514..54d1999f`

The slice does what To do 12 and the set of combat in To do 11 ask. The nine entries of the set carry `attackedByAny`; the wolf, the fox, the bear, „Żar” and „Szron” keep a named attack; `happened` reports both kinds at every attack; carrying takes any held creature as the proof. What beating a creature gives, the maps and the earning loop are unchanged.

## Critical

None.

## Important

None.

## Minor

1. **`tests/sim/completed-understanding.test.mjs`, the cases „a carried game that knows the bear and no wolf…” and „a carried game that knows no creature…”: the assertions are narrower than their names.**
   - The first checks by inclusion only, and leaves out the trees `emberSpell` and `frostSpell`. An entry carried by mistake beside the set would pass.
   - The second is named „gets nothing of the set of combat” and checks two of its entries, `strike` and `healthBelow`. `equip`, `emptyPlace`, `spark` and the rest are not looked at, so one of them wrongly revealed without a creature would pass.
   - The behaviour itself is right today: the probe below shows none of the set with no creature and the whole set with one. The rule in the code is one branch, and changing it to always true, never true or „more than one creature” fails two cases each. Hence broader coverage, not a gap that lets the rule break.
2. **`src/browser/sim/completed-understanding.ts:120-122`, the comment of `completedUnderstanding` is slightly out of date.** It says that only an entry „whose event is the discovery of a held entry” enters and „no other event adds anything”. An attack of any creature is the discovery of no particular entry, and D-548 names it separately as a further such event. The comment beside the new branch is right, so a reader is little misled.

No screenshot file is among the commits. No reserved choice is taken. No invariant test changed. No code made for a test's input was found.

## Points examined that gave no finding

- **Trust boundary.** `carried-save.ts` filters the held creatures through today's catalogue before `completedUnderstanding` sees them, so an unknown name in the document proves nothing. The probe gave the document `dragon`, `__proto__`, `constructor`, `null`, a number, an object, and a text in place of the list: none brought the set, none threw, and each result loads. A creature given twice brings nothing twice.
- **Saved version.** The set reaches a player only through the carrying; the saved version is 28 here and 26 on `main`, so every older game goes through it.
- **Two kinds in one minute.** `sameRevelation` compares the kind first, so the unnamed attack never matches a named one.
- **Changed expectations.** `fox.test.mjs` expects the set with the fox, with its cause in To do 12 and D-143; no assertion was weakened. In `encounters.test.mjs` and `spells-discovery.test.mjs` only citations and one comment changed.
- **The earning loop case** starts from the Understanding of a new game, so it would see a discovery; it does not pass by an already full Understanding.
- **Own-work check and walk.** The named requirement is where the change is weakest, and its cases catch it unmet. The walk's cases follow from the task. I looked at both screenshots: the band names the set, „Zawierucha”, the bear, „Żar”, „Szron”, seven trees and three conditions on both layouts, at „Minuta 54 (pauza)” with one rule. On the computer layout the tutorial hint dims the band, which stays readable.
- **Search for other places**, repeated by the words of the rule and by `attacked` with a creature. Left out of date: `tests/sim/data.test.mjs` and `tests/sim/spells-data.test.mjs` (slice 11) and the *Verification* lines of D-121, D-143 and D-548 (return step). I found no further place.

## Declined to judge

- „Żar” and „Szron” sharing the icon of „Zawierucha”, so the scene shows 8 plaques: icons are slice 13.
- Red cases of `data.test.mjs`, `spells-data.test.mjs` and `former-names.test.mjs`: assigned to slices 11 and 12.
- „no test holds yet” in *Verification* of D-121, D-143 and D-548: assigned to the return step.
- Citations of D-290 in `tests/view/`: this slice touches neither those files nor D-290.

## Checks run

In a worktree of the head commit, after `npm ci` and with `.the-way` at the pinned `49639a42`.

| Check | Result |
|---|---|
| `npm test -- tests/sim/combat-discovery.test.mjs` | exit 0, 6 pass |
| `npm test -- tests/sim/fox.test.mjs` | exit 0, 4 pass |
| `npm test -- tests/sim/encounters.test.mjs` | exit 0, 30 pass |
| `npm test -- tests/sim/spells-discovery.test.mjs` | exit 0, 4 pass |
| `npm test -- tests/sim/completed-understanding.test.mjs` | exit 0, 16 pass |
| `npm test -- tests/sim/understanding-order.test.mjs` | exit 0, 6 pass |
| `npm run typecheck` | exit 0 |
| `node --test` on `carried-save`, `carried-versions`, `carried-fields`, `discovery`, `loop`, `catch-up` | no failing case named; pass counts and exit codes not captured |
| `node --test` on `data`, `spells-data`, `former-names` | 7, 4 and 1 failing cases, the counts of the executor's report |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | 10 errors: 5 citations of D-143 (slice 11), 5 of D-290; none in a file of the slice. Exit code not captured |
| `reports/review-slice-8-probe.mjs`, run from the worktree's root after a build | as under the trust boundary; the bear or the fox alone brings all 7 actions and 3 conditions, „Żar” and „Szron” only with the bear, no band, the new spell at practice 0 for both mages |
| `reports/review-slice-8-mutate.sh`, five hand-made faults | each fails at least two cases: no unnamed event 6, no named event 11, carrying always, never and only with two creatures 2 each |

Unverified:

- `node --test tests/sim/saved-game.test.mjs` ran, but I did not read its result.
- The executor's count of failing cases on the base: I did not run the base, so which of the red cases this slice added rests on that report and on the names of the cases, which are about the revealing events.
- The game in the browser: I did not repeat the walk; its two screenshots were inspected.
- Not run by the method: the full suite, StrykerJS and `progression`.

No check command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/sim/carried-save.ts`, the functions that read the lists and call the completion: what reaches the trust boundary.
- `src/browser/sim/saved-game.ts` here and on `main`, the version constant alone: whether older games go through the carrying.
- `tests/sim/understanding-fixture.mjs`, `tests/sim/carried-documents.mjs`, `tests/sim/carried-versions.test.mjs`: the fixtures of the tests and the document of the probe.
- The executor's two screenshots, from the public screenshots repository.

## Working copies

All stood under `.runs/worktrees/skutki-w-walce-i-czary-fundament/.runs/review-slice-8/`: the worktree `head`, test outputs, the two downloaded screenshots and the two scripts. The worktree was removed with `git worktree remove --force` and `git worktree prune`, then the directory was removed. The two scripts are kept in `reports/` as named above. The reviewed worktree is clean at 54d1999f.

## Unread material

- `.claude/skills/loop2-play/SKILL.md`: read in part, to the phone layout, with long lines cut; I ran no browser.
- `guidelines/coding.md`: read with lines cut at 900 characters, which can only have shortened long table rows and lines.
- Task, *Foundation entries*, rows 16 to 19: my search by row number returned nothing, so I read the decisions they wrote (D-121, D-128, D-143, D-548) in the foundation instead.

## Searches not found or unclear

- The plan's line ranges in `foundations/decisions.md` no longer point at D-121, D-128, D-143, D-195 and D-249 at this head; I read each whole by its identifier.
- The rows 16 to 19 of *Foundation entries*, as above.
