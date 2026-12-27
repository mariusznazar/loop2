# Executor report, slice 8: the actions „Odłup” and „Rozłup” are declared

## Status

`done with concerns` (was `questions`; answered, see „After the orchestrator's answer” at the end). The concern:
`tests/sim/discovery.test.mjs` already fails without this slice and has no owner named to me.

## Question

1. „Rozłup” must enter with the tree „Wydobycie”, but the skill `extraction` is created only by slice 9, so
   `revealedBy: { kind: "treeDiscovered", skill: "extraction" }` does not compile in slice 8, and no later
   slice holds `src/browser/sim/data/actions.ts` in its *Change*. I gave `split` the interim
   `revealedBy: { kind: "tileHolds", item: "ore" }`, the same as `chip`.
   May slice 9 add `src/browser/sim/data/actions.ts` to its *Change* and replace that line with
   `{ kind: "treeDiscovered", skill: "extraction" }`?
   **Recommended: yes.** If nothing changes it, „Rozłup” is learnt at the revealed ore instead of with the
   tree, also by a mage.
   Rejected: no `revealedBy` (a new game would know „Rozłup”); a type cast (hides the missing skill); adding
   the skill here (slice 9's work). Cost if the choice is wrong: one line.

## Commits and files

- `b1b81346` feat: declare the actions of chipping and splitting a material
  - `src/browser/sim/types.ts` +4 -0
  - `src/browser/sim/data/actions.ts` +42 -6
  - `src/browser/sim/action-targets.ts` +7 -3
  - `src/browser/sim/program-check.ts` +19 -11
  - `src/browser/sim/run.ts` +7 -0
  - `src/browser/sim/program.ts` +4 -0
  - `src/browser/view/rule-fault-words.ts` +2 -0
- `a10275d0` test: list chipping and splitting where the tests write out every action
  - `tests/sim/saved-game-fixture.mjs` +4 -0
  - `tests/sim/item-sources.test.mjs` +2 -0
  - `tests/sim/rule-pick-data.test.mjs` +3 -1

## Reach beyond the dispatch

- The three test files of `a10275d0` are outside my *Change*, and the *Goal* announced none of them.
  `saved-game.test.mjs` (31 of 89), `item-sources.test.mjs` and `rule-pick-data.test.mjs` passed without the
  slice and failed with it, since each writes out every action (or its minute keys). I added the two entries
  to each. Slice 9 holds `saved-game-fixture.mjs` in its *Change*: the two keys are already there.
- I ran `npm ci` in my own base copy (through the heavy queue), and removing that copy removed the
  `node_modules` it had installed. The worktree's `node_modules` was not touched.
- The wide run below used `node --test --test-concurrency=2` on many files at once, not `npm test`.

## Adaptations

- A comment above `wrap` in `actions.ts` said „Wyczuj” takes a resource as „Zbierz” does; rewritten, since it
  no longer holds.
- Both new actions show the icon of the gatherings (`grab`) until slices 21/22 give them their own.
- The targets of `chip` and `split` stay limited, as for every action, to resources lying on a map. Ore lies
  on no map until slice 20, so today `resourceTargets("chip")` is empty and the check refuses „Odłup — ruda”.
- No new saved-game version: slice 2 raised it on this unreleased branch. The saved state does gain the keys
  `chip` and `split` in `minutesByAction`.

## Checks

| Command | Exit | Note |
|---|---|---|
| `npm run build` | 0 | |
| `npm test -- tests/sim/actions.test.mjs` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors; one "listed" note, `invariants.md:1027` `trip-plan-progress`, from an earlier commit's `tests/sim/trip.test.mjs`, for the request |
| `npm test -- tests/sim/item-sources.test.mjs` | 0 | |
| `npm test -- tests/sim/rule-pick-data.test.mjs` | 0 | |
| `npm test -- tests/sim/saved-game.test.mjs` | 0 | |
| `npm test -- tests/sim/data.test.mjs` | 1 | 5 failures, announced |
| `npm test -- tests/sim/former-names.test.mjs` | 1 | 1 failure, announced |
| `npm test -- tests/sim/program-closed-lists.test.mjs` | 1 | 1 failure, announced |
| `action-targets`, `program`, `summon`, `content-identifiers`, `rule-faults`, `gone-part-check` (`npm test -- tests/sim/<name>.test.mjs`) | 0 | |
| `npx prettier --check` on `src/browser` and `tests/sim`; `npx eslint` on the changed sim files, `rule-fault-words.ts` and the three tests | 0 | |
| `node --test --test-concurrency=2` on `tests/sim/*.test.mjs`, `tests/view/*.test.mjs`, `tests/balance/map-watch.test.mjs` | 1 | 7074 tests, 31 fail; run with the fixture fix, before the two other test updates, which fix 2 of the 31 |

Not run: the full gate (forbidden locally), the rest of `tests/balance`, `tests/invariants`, `tests/quality`,
the server tests, `check_instructions.py`. No command took longer than 15 minutes.

## Tests left failing (29 of the wide run, less the two fixed)

Base = the commit before this slice.

| File | Count | Base | Announced | Who fixes it |
|---|---|---|---|---|
| `sim/data` | 5 | pass | until slice 9 | slice 9; one case is „drop right after patrol”, broken by the place of the new actions, so slice 9 must rewrite that assertion too |
| `sim/former-names` | 1 | pass | until slice 9 | slice 9 |
| `sim/program-closed-lists` | 1 | pass | until slice 9 | slice 9 |
| `view/icons` | 13 | not run | until slice 21 | slice 21 |
| `view/doing-movements` | 1 | not run | until slice 17 | slice 17 |
| `view/rule-picks` | 1 | not run | until slice 19 | slice 19 |
| `view/rule-pick-view` | 2 | not run | until slice 19 | slice 19 |
| `view/action-coverage` | 1 | pass | **no** | data-driven; should pass once slice 17 adds the movements (not verified) |
| `view/program-editor` | 3 | pass | **no** | slice 19's *Change* does not hold this file; add it |
| `sim/discovery` („first gathered stone”) | 1 | **fails too** | no | not this slice; the revealed list holds `pickaxe` beyond the expected row, likely from an earlier slice |

In `view/program-editor`, two cases list every action or the pick's groups. The third, „a known resource the
map of the map run lacks stands greyed”, expects „Ruda” among the cells of „Zbierz”; its absence is what this
slice's *Goal* asks.

`action-coverage` and `program-editor` are failing checks of this slice that I did not fix: they need
movements (slice 17) and the pick's lists (slice 19).

## Own-work check

Requirement most likely unmet: the program check accepts and refuses by the new targets and nothing starts
the two actions. A probe laid ore on the first map in memory and called `checkAction`, `resourceTargets` and
`actionRefusal` from `dist/`: „Zbierz”/„Obchód” refused `ore` and accepted `stick`; „Odłup”/„Rozłup”
accepted `ore` and refused `stick`; „Idź” and „Wyczuj” accepted both; `actionRefusal` gave „w ręku: nic” for
both kinds. It passed on its first run. The probe was removed. Unchecked: the time of 15 minutes in
`run.ts`, which no program reaches until slice 11 (read in code only). The condition „Tu leży mniej niż” was
not probed; its code is unchanged.

## Walk

The slice alters one thing a user sees: the credits of the shared icon now name the new actions. Local start,
headless Chromium (playwright-cli), Windows 11.

| Case | By what | Verdict |
|---|---|---|
| the credits name both actions on the line of the shared icon | list in the markup of the login card | passed: „Zbierz, Obchód, Odłup, Rozłup: „Grab icon”, Lorc, game-icons.net, CC BY 3.0, zmienione (bez tła, jasny kolor)” |
| a new game's pick of an action shows neither | „Programy”, „+ reguła”, the pick of the action | passed for the step as opened (group „Ruch”) and the whole page text held neither name; the group „Zbieranie” was not opened |
| side observation | console | one error, the 401 of `/api/account` before sign-in |

Not checked: the group „Zbieranie” in the pick; the credits window over „Siedziba” after sign-in (my script
did not get it to show its list, cause not examined; it renders the same list component); the phone layout;
any screen with ore known, which no map allows before slice 20. No screenshot.

Left to later slices: the refusal and the effect of the two actions (11), when the player learns them (12),
the pick, greying and reasons (19), the walk with ore on a map (20), icons (21, 22), movements (17).

## Working copies

- `.runs/executor-8/base`, detached worktree of `a15d4fec`: removed with `git worktree remove --force` and
  pruned.
- `.runs/executor-8/` (logs, helper scripts, probe): removed. It was removed and made again for the walk.
- My session files in `.playwright-cli/` (stamped `2026-12-26T15-3*`): deleted by name; the directory
  itself was there before and stays. The local starts were stopped with `npm run local:stop`.

## Other places that state what changed

Search: `git ls-files` with `rg` for „Zbierz” and „Obchód”, `checkFoodResource`, `ActionMinutes`, "as „Zbierz”".
Changed: only the comment named above. Named only, outside my *Change*:

- `.claude/skills/loop2-scene-art/SKILL.md:283-293` and `.agents/skills/loop2-scene-art/SKILL.md:283-293`:
  every action outside a fight other than „Zbierz” and „Obchód” shows a movement.
- `foundations/decisions.md:14713-14715` (D-720), the same statement; `foundations/decisions.md:11898`, the
  icon „Zbierz” and „Obchód” share, which „Odłup” and „Rozłup” share for now.
- `foundations/invariants.md:1359`, movements of actions.
- `src/browser/view/rule-sentence.ts:39-58`: the kinds that name a resource lack `chip` and `split` (slice 19).
- `sim/understanding.ts`, `sim/revealing-events.ts`: switches over resource kinds without them (slices 11, 12).

## Unread material

The plan and the task were not read whole. I read the plan's slice 8 and, by search, the lines of slices 9,
11, 12, 17, 19 to 22 that name the files and tests above.

## Searches not found or unclear

`action-coverage`, `item-sources` and `rule-pick-data` stand in no line of the plan (`grep` over `plan.md`).

## Problems observed

- `tests/sim/discovery.test.mjs:687` fails on `a15d4fec` without this slice.

## After the orchestrator's answer

- The question: yes. Slice 9 gets `src/browser/sim/data/actions.ts` in its *Change* and replaces the interim
  `revealedBy` of „Rozłup”; the interim line stays until then.
- Owners in the plan now (as the orchestrator says): `view/action-coverage` slice 17, `view/program-editor`
  slice 19.
- Changed outside my *Change*, as the orchestrator asked: `stryker.config.json` +1 -0, adding
  `tests/sim/extraction-tools.test.mjs` (slice 6's file) to `tap.testFiles` in the list's order. Commit
  `2d1ef4c1`, that file alone. Checks: `npx prettier --check stryker.config.json` 0,
  `foundation_check.py` 0 errors. The mutation run itself was not run.
- `node_modules`: I had removed one with my own base copy (see „Reach beyond the dispatch”). I install none
  in a copy I will remove from now on.
