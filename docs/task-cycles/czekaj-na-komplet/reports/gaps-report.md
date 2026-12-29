# Report: the gaps the mutation run found, and the kept document of version 39

**Status:** done

One survivor is a real gap and has a test now. No survivor shows a bug in the code. Nothing under
`src/` changed. StrykerJS was not run.

## Changes and commits

- `6696cbca5` `tests/sim/waited-things.test.mjs` +21 -0: the set of a waiting character is cut by its
  own backpack, also where it is not the first of the team.
- `6d22fcfca` `tests/sim/carried-document-39.mjs` +11 -1, `tests/sim/carried-versions.test.mjs`
  +16 -2: Minor 1 of `review-merge-report.md`, added by the orchestrator. The kept document of version
  39 holds one breastplate (reduction 3, insulation 12, blows 43, wear 7) and one iron pickaxe (uses
  54, wear 5) in the chest, with numbers other than those of a new piece, and the tests assert their
  counts, numbers and wear after the carrying. The header of the document says what was added to the
  copy. Cause of changing a kept test: that finding; no assertion is weakened.

## Classification of the 28 survivors

Lines are those of `68c1b7e22`; `loop.ts`, `waiting-loop.ts`, `waited-things.ts` and
`carried-closing.ts` are the same at the head.

| Survivor | Class | Reason |
|---|---|---|
| `waited-things.ts:139` `id === characterId` -> `true` | real gap, test added | The set would be cut by the backpack of the first character of the team. |
| `waited-things.ts:152` `missing.length === 0` -> `false` | equivalent | With nothing missing, the map over `missing` gives the same `[]`; the branch saves work only. |
| `loop.ts:498` guard of `takeSetOff` -> `false` | equivalent | `takeSetOff` is private and called only for a place `waiting`, which has `run === null`. |
| `loop.ts:499` message (no coverage) | equivalent | The throw is unreachable, as above. |
| `loop.ts:517` `"setOff"` -> `""` | equivalent; does not compile | No reader compares the kind with `"setOff"`. |
| `waiting-loop.ts:51` whole condition -> `false` | equivalent | The set is counted anew every minute: the same answers, only slower. |
| `waiting-loop.ts:51` `short.character === character` -> `true` | equivalent | A check lives for one wait in one pass. Within it the backpack height (traits and back gear) of the waiting character does not change: a landing at the camp changes its skills only, and gear changes come between passes, each of which makes a new check. |
| `waiting-loop.ts:51` `===` -> `!==` | equivalent | Same ground: where it answers `false` without counting, the count would be short too. |
| `waiting-loop.ts:53` `{ chest, character }` -> `{}` | equivalent | The memory never hits, so every minute is counted; `{}` is not `null`, so the answer is the same. |
| `loop.ts:175` three (map id refusal) | equivalent | `completedMaps` holds only known maps (both readers filter by the map data), so the next condition refuses an unknown or non-text id the same way. |
| `loop.ts:202` three, `loop.ts:204` two | equivalent | At `startLoop` the character has no loop, and then `changedSlots` is always empty: the ends and „Zatrzymaj” clear it, the strict load refuses the opposite, the carrying writes `[]`. `false` only makes an equal copy. |
| `loop.ts:373` `"none"`, `377` `"completion"`, `401` `"noPractice"` -> `""` | equivalent; does not compile | These kinds are never compared; only `"stopped"` and `"covered"` are. |
| `loop.ts:374` `"endLoopRun"` -> `""` | not worth holding | The name in the message of a RangeError. |
| `loop.ts:406` `false` -> `true` | not a gap: held outside the run's test files | By hand: exit 1, 9 failures among `loop`, `gear-acts` and `gear-transfer` tests, those of the merge of gear at a completion. |
| `loop.ts:670` `[]` -> `["Stryker was here"]` | does not compile | A text among the turns matches no character and no kind. |
| `loop.ts:690` `"manualRun"` -> `""` | equivalent; does not compile | Any value other than `camp`, `waiting`, `loop` is passed over the same way. |
| `loop.ts:708` `place.in === "loop"` -> `true` | equivalent; does not compile | Only a `loop` place has `endMinute`, so the comparison with `minute` is false for the others. |
| `loop.ts:794` message -> empty | not worth holding | Wording of a RangeError; its type is the contract. |
| `loop.ts:798` `[]` -> `["Stryker was here"]` | does not compile; not worth holding | The events of a team with no character; consumers match events by `kind`, which a text has none of. |
| `carried-closing.ts:91` condition -> `true` | not a gap: held outside the run's test files | By hand: exit 1, 9 failures among `carried-save` and `carried-fields` tests. |

On the handoff's „condition -> true” at `waiting-loop.ts:51`: in the run's report the mutant that
replaces the whole condition with `true` is **Killed**; the survivor with `true` is the right operand
alone. Verified by hand all the same: `if (true)` gives exit 1, 9 failures in the `waiting-loop`,
`waiting-minutes` and `catch-up` tests (the characters never set off).

## Checks

Mutants were applied to the built file under `dist/` by `reports/gaps-probe.py`
(`python gaps-probe.py <module> <old text> <new text> <test files>`, from the worktree's root), which
restores the file afterwards; `src/` was never edited.

| Check | Result |
|---|---|
| `node scripts/build.mjs` | exit 0 |
| New test of the set, clean | pass (`waited-things.test.mjs`, exit 0 in the clean run below) |
| Mutant `waited-things.ts:139` | exit 1: 8 pass, 1 fail, the new test |
| `node --test --test-concurrency=2` on `waited-things`, `waiting-loop`, `waiting-minutes`, `catch-up`, `loop`, `gear-acts`, `gear-transfer`, `carried-save`, `carried-waiting-loop`, `carried-fields-38`, `carried-fields-39`, clean | exit 0 |
| Mutant `waiting-loop.ts:51` `if (false)` | exit 0, 61 pass (equivalent, as classified) |
| `node --test --test-concurrency=2` on `carried-versions`, `carried-fields-39`, `carried-fields` after the change of the document | exit 0, 76 pass |
| Mutant of `carried-team` that gives a carried breastplate the insulation 10 of a new one | exit 1: 72 pass, 1 fail, the version 39 test of characters, skills and programs, which lists the chest's pieces |
| `npx eslint`, `npx prettier --check` on the three files changed | exit 0 |
| `foundation_check.py` | 0 errors |
| `tests/quality/test_function_and_file_size.py` (queue) | exit 0, 2 tests |

Not run: the full gate, `npm test`, the rest of `tests/quality`, StrykerJS, a browser.
No check ran longer than 15 minutes.

**Own-work check.** The requirement most likely unmet: the kept document really tells a reader that
loses the numbers of the new things from a right one. The mutant of `carried-team` above showed it does.

**Walk:** none; only tests changed, no behaviour a user sees.

## Choices

- The two things stand in the chest only, not worn: the finding is about their numbers being carried,
  and a worn piece would change the assertions on the characters. Cost if wrong: a few lines more.
- `understanding.items` of the kept document was not extended: the reader compares the chest with
  nothing of it. A game that held these things would also know them; the document does not show that.
- The survivors held only by tests outside the run's 14 files got no second test.

## Reaches beyond the dispatch

`.runs/stryker/` (configs, reports, drivers); `src/browser/sim/` `camp-landing.ts`, `camp-minutes.ts`,
`character.ts`, `gear.ts`, `carried-save.ts`, `saved-game.ts`, to show the equivalences;
`guidelines/coding-saved-game.md` and `review-merge-report.md` with its probe, for the second item.

## Working copies

`.runs/gaps/` of the worktree (scripts and logs): removed; the probe script is kept as
`reports/gaps-probe.py`.

## Other places that state what changed

Searched for the header's „copied whole and unchanged” and for users of `DOCUMENT_OF_39`:
`carried-versions.test.mjs` (changed), `carried-fields-39.test.mjs` (unaffected, passes). The first
commit alters nothing a file states.

## Unread material

The plan: not read, the handoff names no section of it. Of the files changed, `carried-versions.test.mjs` and `carried-document-39.mjs` were read in part only, the passages the change touches and those found by search, not whole as the method asks; the run of their tests passes. `waited-things.test.mjs` and everything the two requests name were read whole.

## Searches not found or unclear

The handoff's „condition -> true” survivor of `waiting-loop.ts:51` is not in the run's report as
described (see above).
