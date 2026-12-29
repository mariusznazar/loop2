# Executor-3 report — Slice 3: the two cooking actions and why they cannot start

**Status:** done with concerns

## Commits and files

- Commit `4d365e8ed` on `task/potrawy-kucharza`: `feat: :sparkles: add the two cooking actions and why a cooking cannot start`
- `src/browser/sim/types.ts`: +4 (two `Action` members `cookDish` and `cookPot`, each with an item)
- `src/browser/sim/data/actions.ts`: +37 (the `cooks?: { portions }` field on `ActionDef`, and the two entries `cookDish` (15 min, portions 1) and `cookPot` (25 min, portions 3), both group `food`, `itemTargets: { property: "dish" }`, `revealedBy: met cook`, icon `camp-cooking-pot`, title `Camp cooking pot icon`). Prettier reflowed one description line of my own.
- `src/browser/sim/cooking.ts`: new file, 46 lines. `cookingPieces(kind, dish)` gives the dish's `of` item times the portions; `cookingRefusal(run, action)` gives `tu nie płonie ognisko` unless `campfireHere(run)` has `minutesLeft > 0`, then `lacking(...)` for the pieces, in that order (D-380).
- `src/browser/sim/program.ts`: +8 (import; `worldRefusal` case calling `cookingRefusal`; `actionPrice` case pushing `cookingPieces`).
- `src/browser/view/rule-fault-words.ts`: +2 (`DOING_NOUN` entries `cookDish` and `cookPot`, both `Gotowanie`).
- `src/browser/sim/activity-start.ts`: +2 — **outside the handoff's *Change* list**. Added the two kinds to the `dataMinutes` case list so the switch gives them their fixed minutes instead of an undefined value. Adapted as a small mismatch; the switch has no default, so without it the minutes would be undefined. Not a behaviour change for any character (see below).

Line counts of `program.ts`: 742 code lines before (measured without comments and blank lines), about 750 after. `worldRefusal` is 150 code lines, under the 200 limit of D-425.

## Checks

- `npm run typecheck`: exit 0 (first run exit 1 with one error in `worldRefusal` lacking a return for the new kinds; fixed by the case above).
- `npm run build`: exit 0 (run before the commit and again after the last edit).
- `node --test --test-concurrency=2 tests/sim/content-identifiers.test.mjs tests/sim/rules.test.mjs tests/sim/actions.test.mjs tests/sim/action-targets.test.mjs tests/view/rule-fault-words.test.mjs`: exit 0, 109 of 109 pass.
- `npx prettier --check` on the six changed files: pass after `--write` on `actions.ts`.
- `npx eslint` on the changed `.ts` files (cooking, program, actions, rule-fault-words, activity-start, types): exit 0.
- No test was changed or added (as the handoff requires). The five test files the plan lists as left failing until Slices 4, 5, 8 and 22 were not run, since they are not in this slice's *Checks*.
- Memory was about 13.5 GB free at the start; no heavy queue was needed for these checks.

## Own-work check

- Requirement: a cooking starts only where a campfire burns on the character's tile, fire first (the reason `tu nie płonie ognisko`), then the pieces; a campfire that is out or on another tile refuses; the pot takes three times the pieces (9 berries for `berrySoup`, 3 moss for `mossBrew` per portion).
- Check: a probe script that imported `dist/browser/sim/cooking.js` and called `cookingRefusal` and `cookingPieces` on hand-written runs. The probe file was in the session scratchpad and has been deleted; it held no finding.
- Result (as printed):
  - no fire, 3 berries: `tu nie płonie ognisko`
  - fire burning out (minutesLeft 0), 3 berries: `tu nie płonie ognisko`
  - fire burning, 2 berries: `brakuje 1 × jagoda`
  - fire burning, 3 berries: `null` (startable)
  - no fire, no berries: `tu nie płonie ognisko` (fire first)
  - fire on another tile: `tu nie płonie ognisko`
  - pot, fire, 8 berries: `brakuje 1 × jagoda`; 9 berries: `null`
  - `cookingPieces("cookDish","mossBrew")` = moss × 3; `cookingPieces("cookPot","berrySoup")` = berry × 9
- The check passed on the first run; nothing failed and was rerun.

## Walk (walkthrough.md)

- **Not performed in the browser.** The handoff asks for a walk of the running product. I did not start the game or a browser. My judgement was that the one visible change is the two new actions appearing in the rule pick after the cook is met, and the plan gives their greyed "robi to kucharz" reading and their icon to Slice 5, which takes over that walk. This is a judgement, and the orchestrator may prefer me to run the browser walk now; I can do it if asked.
- What the change alters for a user: after the meeting with the cook, the pick of a rule shows „Ugotuj” and „Ugotuj garnek” under Żywność (not yet with the icon, which is not in the repository). No character can start a cooking yet: the cook has no skill that grows by it (Slice 6), and nothing finishes a cooking (Slice 14).
- Cases not checked: the pick display and the greyed reason (Slice 5); the icon (Slice 5, not verified in the repository, since I did not find the icon folder by search); the start and finish of a cooking (no skill, no completion yet).

## Scope notes

- **Completion is not implemented.** `landing.ts` has no case for `cookDish` and `cookPot`, so a cooking that somehow started would consume and give nothing. The plan's Slice 14 gives "what a finished cooking gives", so I read the Goal's "put what they make into the backpack" as the declared `addsToBackpack: "makes"` in the data, not as an engine effect. If the orchestrator reads it the other way, the change belongs to a slice that touches `landing.ts` and the decision D-1024 is not yet implemented.
- `addsToBackpack: "makes"` is reused for the dishes. The landing code for `makes` is recipe-based, so it must not be reached by the cooking kinds until Slice 14.
- Not changed (named for later slices): untyped kind comparisons and lists in `camp-landing.ts`, `camp-pick.ts`, `camp-programs.ts`, `program-check.ts`, `saved-game.ts` (MOVES), `camp-lines.ts`, `scene-actions.ts`, and `revealing-events.ts`. The typecheck is exhaustive where the code is typed; the untyped comparisons do not name the new kinds and were not reviewed one by one.

## Decisions and choices

- The description of `cookDish` says „bez garnka” (without a pot), following the plan's "Osobnego garnka nie potrzeba".
- The `cooks?: { portions }` field is my shape for "one count of portions, 1 and 3, stands in the data"; the price multiplies the dish's `of.count` by it. Rejected: a second field for the price, which would duplicate the portions.
- Ingredient check uses `holds` and `lacking` from `character.ts`, the same words as the other actions.

## Other places that state what changed

- Searched for lists that name the actions of the food group: the typed `Record<Action["kind"], ...>` tables (`DOING_NOUN`, `ACTIONS`) and the switches in `program.ts`, `activity-start.ts`, `landing.ts`. The typed tables were updated (`DOING_NOUN`) or are covered by the typecheck. Untyped lists were named under Scope notes, not changed.
- No doc under `foundations/` was edited by this slice.

## Unread material

- `foundations/decisions.md` D-1023, D-1025 and D-1026 were not read; the data comments that quote them were relied on for the price and the `dish` shape.
- `foundations/decisions.md` D-380, D-1024, D-1017, D-289, D-290 were read by line range (the ranges in the handoff); D-1017 and D-289/D-290 were read only for the cited parts.
- `guidelines/styleguide-browser-view.md` was not read (no browser-view file was changed).
- `src/browser/sim/program.ts` was read in parts (lines 1–330 and 600–800), not whole; `src/browser/view/rule-fault-words.ts` read 1–140 of 285; `src/browser/sim/data/actions.ts` read in parts.
- `task.md` read at lines 20–60 (items 1–13 of To do, and the start), which covers the handoff's 27–31 and 52.

## Searches not found or unclear

- The icon folder for `camp-cooking-pot`: an `ls` of `assets/icons` found nothing, and the asset location of the repository was not established. The handoff says the icon comes with Slice 5, so this is named, not solved.
- Whether a cooking must check the skill at start in `cookingRefusal`: the plan says the character without the skill does not cook; I relied on the repertoire check that already holds the rule to the archetype, and did not verify how it handles a cook action with no skill.

## Working copies

- None made. The probe script was in the session scratchpad and was deleted.
