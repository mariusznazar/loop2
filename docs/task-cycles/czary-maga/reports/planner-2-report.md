# Planner 2 report — task `czary-maga`

- **Status:** done with concerns
- **Plan:** `.runs/task-cycles/czary-maga/plan.md`
- **Size report:** `.runs/task-cycles/czary-maga/plan-size.md` — `python -B .the-way/task-cycle/slice_size.py .runs/task-cycles/czary-maga/plan.md`, exit 0: all 23 slices fit. Four fit by ranges of one file:
  - slice 5: `tests/sim/saved-game.test.mjs`
  - slice 12: `tests/view/rule-editor.test.mjs`
  - slice 13: `tests/view/program-editor.test.mjs`
  - slice 16: `src/browser/view/scene.tsx`
- **Open design choice:** none found that the spec leaves open. One way of making the change would have opened one: Otulina's effect as a picture from a pack would change D-271. The plan takes the CSS layer instead and lists it under *Choices*.
- **Reserved choice:** none.

## 1. The plan in short

The foundation entries come first. They are the spec's list plus D-451 and the six environment facts, and a note on the glossary term „combat turn”. Then 23 slices in a chain:

- **1:** data.
- **2–3:** icon files and credits, then the test tables.
- **4:** what reveals each spell (tests).
- **5:** the state of the spells and the saved game of version 15.
- **6:** the reader of previous programs.
- **7:** the spells as actions of a program.
- **8–10:** the engine: Otulina; Wyczuj and Odnów; the spells of combat.
- **11–13:** the pick of the rule panel and the test expectations of the pick.
- **14:** the body row.
- **15:** the combat record.
- **16–17:** the scene layer and its look.
- **18:** the trees on Postać and in Wiedza (a test).
- **19:** two reference programs.
- **20:** the measurement, with the check for *To do* 16 first.
- **21:** the styleguide.
- **22:** the testing and saved-game guidelines.
- **23:** the browser check of *To do* 17 and of the changed screens in both layouts.

Trust-boundary slices:

- **2:** `assets/icons/**`
- **5:** `src/browser/sim/saved-game.ts`
- **6:** `src/browser/sim/previous-programs.ts`
- **7:** `src/browser/sim/saved-game.ts`. It adds the verbs of combat to `COMBAT_VERBS`, an exhaustive record of the load.

No slice holds an operation that cannot be undone.

Classes of model:

- **strongest:** slices 5, 8, 9 and 10 (the handoff's list of engine design).
- **same:** slices 7, 17, 20 and 23, each with its reason.
- **cheaper:** all the others.

No slice's *Checks* runs `npm test`. One test file runs as `npm run build` followed by `node scripts/test-node-file.mjs <file>`, or as `python -B scripts/test.py <file>` for Python. These are the two halves of what `scripts/test.py` runs for `npm test -- <file>`.

## 2. Concerns

1. **Many view slices sit close to the limit of reading.** Two guidelines alone take most of a view slice's budget:
   - `guidelines/styleguide-browser-view.md`: 200,777 characters, about 80,000 tokens.
   - `guidelines/testing.md`: 91,797 characters, about 37,000 tokens.
   - With `guidelines/coding.md` and `guidelines/coding-browser-module.md`, a view slice that writes a test reads about 136,000 tokens before any code.

   This cut the view work into small slices: 11–18, and 2–3. The view test-only slices 12 and 13 exist only because slice 1 breaks the pinned lists of the pick. The slices nearest the limit are:
   - slice 11: 147,607 tokens
   - slice 7: 144,009
   - slice 3: 143,771
   - slice 16: 141,851
   - slice 1: 141,057

   An agent that reads more than its *Read* will pass the limit.
2. **Several tests stay failing across slices.** Slice 1 adds the spells to the data, and that breaks tests that pin lists or older documents. Each test is named in slice 1's *Goal* together with the slice that makes it pass:
   - saved-game tests: slice 5
   - discovery, encounters and craft-and-tend tests: slice 4
   - the icon tests: slice 3
   - `rule-editor`, `pressure-pick` and `gear-editor`: slice 12
   - `program-editor`: slice 13

   Which tests break is predicted from the code at the base. It is not run. The executor's measure on its base decides.
3. **Some of `run.ts`'s room is still spent.** `run.ts` stands at 768 of 800 lines of code. Slices 5 and 7–10 add calls to it: the start of Otulina at a new map run, the minutes of the spells, the landings, the body's step, and the result and cooldown in `finishMinute`. The new logic goes into `src/browser/sim/spells.ts` and `src/browser/sim/combat-spells.ts`. Each of these slices runs `tests/quality/test_function_and_file_size.py`. No move-first slice is planned, because nothing stands over a threshold at the base.

## 3. Guidelines found missing or uncertain

- **The scene's order of layers** (`guidelines/styleguide-browser-view.md:1542-1544`) has no place for a lasting effect around the mage. Slice 16 places it, and slice 21 writes the row.
- **The Roles row `warming-frame`** (`guidelines/styleguide-browser-view.md:47`) ties the amber frame to „coś się pali”. Slice 21 changes it as spec D1 gives.
- **The rule of size** (`guidelines/coding.md:289-310`) speaks only of code already over a threshold. It says nothing of a change that would push code near a threshold over it, so the margins rest on each slice's size test.
- **One-file test command (uncertain).** `guidelines/testing.md` (Test files in the gate, and the recipe *Command*) names `npm test -- <plik testu>` as the only way to run one file. With the human's hold on `npm test`, I used the equivalent commands from `scripts/test.py`.
- **Reading for test-only view slices (uncertain).** It is unclear whether a slice that changes only tests under `tests/view/` must read:
  - `guidelines/coding-browser-module.md`: its *When to read* names view modules in `src/browser/view/`;
  - `src/browser/AGENTS.md`: it is for work in `src/browser/`.

  I left both out of the test-only view slices 3, 12, 13 and 18.
- **Maintenance, no gap:**
  - The table of trust boundaries in `guidelines/testing.md` needs the refusal case of version 14 and the new refusal cases.
  - `guidelines/coding-saved-game.md:116-131` needs the new state among what the load checks.
  - Slice 22 does both.

## 4. Order against the styleguide's example of the order of work

The example (`guidelines/styleguide-browser-view.md:2200-2207`) runs from environment, to values, to one screen, to its states. The plan follows it where it applies:

- The icon files (slices 2–3) come before any screen.
- The token of Otulina's layer comes with the scene (slice 17).
- The screens come after the engine that feeds them: slices 11–18.

One departure: the styleguide text itself comes after the view (slice 21). The spec lists its changes as following the view, and the view slices follow the changed decisions, which stand before any code. Its rows would otherwise describe a look not yet seen at 360 px.

## 5. Reaches beyond the handoff

- **An earlier cycle's plan.** From git history: commit `9b719f27`, files `docs/task-cycles/przedmioty-jako-egzemplarze/plan.md` and `plan-size.md`. I read them for the product's form of a plan, its check commands and the sizes slices reached. Copied into my directory and removed.
- **`scripts/test.py`, `scripts/test-node-file.mjs`, and the scripts of `package.json`.** To name one-file checks without the command `npm test`.
- **`.the-way/task-cycle/slice_size.py`, its docstring.** To know how a slice is counted, and that a file created by an earlier slice cannot stand in *Read*.
- **Code beyond the handoff's list:**
  - read in part: `src/browser/sim/action-targets.ts`, `understanding.ts`, `programs.ts`, `src/browser/view/program-editor.ts`, `credits.ts`, `credit-lines.ts` and `scene-picture.ts`;
  - searched only: `tests/view/icons.test.mjs`, `tests/invariants/test_icon_credits.py` and `tests/sim/reference-programs.mjs`.

  Reason: to find every file a new kind of action or a new list of the data forces to change.
- **Test files searched for pinned lists, to name the failing windows:**
  - `tests/sim/`: `data`, `skills`, `pressure`, `gear-wear`, `discovery`, `encounters`, `acceptance`, `first-map-balance`, `new-account-first-pass`, `saved-game` (the anchors of its documents)
  - `tests/view/`: `rule-editor`, `program-editor`, `pressure-pick`, `repair-pick`, `gear-editor`
- **`foundations/environment_facts.md`, searched for `auto-repair`.** The form of an icon title's fact.
- **`.claude/skills/loop2-balance/SKILL.md` and `loop2-play/SKILL.md`.** Searched for the progression command and the section names that slices 17, 20 and 23 cite.
- **`.claude/skills/the-way-maintain-styleguide/SKILL.md` and `.the-way/product-guidelines/*/SKILL.md`.** Sizes only, for slices 21–22.
- **The author's rules file** `a note in the author's private vault`. Delivered by a hook before my first script, and read.

## 6. Working copies

- **`.runs/planner-2/`** held six files:
  - `prev-plan.md` and `prev-plan-size.md`: the earlier cycle's plan from git;
  - `ranges.txt` and `range-chars.txt`: line ranges and character sizes of every decision of the log;
  - `inv-ranges.txt` and `inv.txt`: ranges and the text of the invariants the change reaches.

  All six were removed with `rm` by full path, and the empty directory with `rmdir`. Nothing remains.
- **No worktree was made, and I did not run the rule-of-size test.** The sizes come from the first planner's probe at the same base `6ee55e7e`, kept in `.runs/task-cycles/czary-maga/reports/planner-size-probe.txt`. The base has not moved since then.

## 7. Unread material

- **Task:** read whole (265 lines).
- **Spec:** read whole.
- **First planner's report:** read §1.3 to §8 (`planner-report.md:47-186`). §1.1–§1.2 not read, since the spec settles them.
- **Guidelines:**
  - Read whole: `coding.md`, `coding-content-data.md`, `coding-simulation-module.md`, `coding-saved-game.md`, `coding-browser-module.md`, `styleguide-browser-view.md` and `testing.md`.
  - `coding-balance-instrument.md`: not read, since no slice changes `balance/`.
- **Part map and glossary:** read whole.
- **`.the-way/product-guidelines/reading.md` and `.the-way/task-cycle/change/ui_check.md`:** read whole.
- **The decision index `.runs/orchestrator/index-plan-2.md`:**
  - Read: the part „Listed in full” (lines 1–1101).
  - Not read: the part „Listed by heading alone” (lines 1102–1335).
- **Decisions opened whole:**
  - D-71, D-140 to D-147 (`foundations/decisions.md:6999-7245`), D-150
  - D-58, D-59, D-60, D-337, D-39
  - D-177, D-379, D-25, D-120, D-121
  - D-289, D-290, D-316, D-317, D-318, D-451, D-380
- **Decisions not opened whole, which the handoff names:**
  - D-199, D-416, D-195 and D-310: read by their index sentences, and their rationale and *Rejected* lines scanned for the counts of trees.
  - D-206, D-448, D-438 and D-449: read by their index sentences only.
  - The scan of D-416 did not find „nine trees” (see §8).
- **Invariants:**
  - Read whole: the eight the handoff names. Also `action-in-progress`, `icon-file-content`, `icon-credits`, `loop2-container-icons`, `minute-span-split`, `nature-energy-range`, `rule-state-from-pick`, `previous-save-programs-reader`, `first-exploration-discovery`, `function-and-file-size`, `balance-instrument-file-writes` and `balance-instrument-repeatability`.
  - The others whose *Part* names simulation, browser-view or every: read by name and *Part* only.
- **Code read in part** (with the lines of each file):
  - `src/browser/sim/run.ts:286-300`, `:390-446`, `:641-926`
  - `src/browser/sim/combat.ts:100-264`
  - `src/browser/sim/body.ts:140-224`
  - `src/browser/view/body-row.ts:60-189`
  - `src/browser/view/scene-picture.ts:172-241`, `:570-600`
  - `src/browser/sim/program.ts:462-470`, `:540-566`
  - `src/browser/sim/programs.ts:180-235`
  - `src/browser/sim/types.ts:60-95`
  - `src/browser/sim/data/actions.ts:1-60`
  - `src/browser/sim/saved-game.ts:870-960`
  - `src/browser/sim/understanding.ts:130-145`, `:250-265`, `:345-360`
  - `src/browser/view/program-editor.ts:125-145`, `:375-420`
  - `src/browser/view/credits.ts:1-40`
- **Code read whole:** `src/browser/sim/action-targets.ts`.
- **Code searched only:** `src/browser/sim/data/skills.ts` and the rest of `program.ts`, `types.ts`, `saved-game.ts` and `actions.ts`.
- **Code not read:** `hex.ts`, `wear.ts`, `game.ts`, `archetypes.ts`, `items.ts`, `character-skills.ts`, `knowledge-lines.ts`, `combat-line.ts` (searched only), `scene.tsx` (searched only), `rule-panel.tsx`, `assets/icons/`, and `tests/sim/reference-programs.mjs` (head and tail only).
- **Skills:** `.claude/skills/loop2-scene-art/SKILL.md`, `loop2-play/SKILL.md` and `loop2-balance/SKILL.md` were searched, not read whole. The handoff names them for the slices that use them.
- **`.the-way/task-cycle/plan/too_large.md`:** not read, as the handoff says.

## 8. Searches not found or unclear

- **The tutorial hints of task 22: not found at the base.** I searched `src/` and `foundations/decisions.md` for „podpowied”, „samoucz”, „tutorial” and „Grzeje ją na przykład”. The hits:
  - the word „podpowiedź” as a field's hint in `src/browser/kitchen-sink/control-samples.tsx:446`;
  - „tutorial hints” inside the *Rejected* of a decision at `foundations/decisions.md:4819`.

  So *To do* 16 drops unless the branch's base moves. Slice 20 checks again first.
- **A one-file test command outside `npm test`:** none in the guidelines. I took it from `scripts/test.py`.
- **Whether a view file switches over the kinds of action exhaustively:** I found none.
  - `goalOf` in `scene-picture.ts` has a `default`.
  - The switch in `program-editor.ts:384` is over conditions.

  Not proven: slice 7's `npm run typecheck` shows it. If a view file must change there, that slice cannot take it, since it reads no styleguide.
- **Whether `tests/sim/craft-and-tend.test.mjs` breaks after slice 1: unclear.** Predicted for `discovery.test.mjs:157, 765, 817` and `encounters.test.mjs:545, 590`, from their pinned lists.
- **Whether D-271 admits a recoloured Smoke & Fire sprite for Otulina without a change: unclear.** I read its first paragraph as naming each sprite's use, so the plan takes the CSS layer.
- **The counts in D-416's rationale: unclear.** The spec says D-199 and D-416 both hold „nine trees and eighteen branches”. My scan found it in D-199 (rationale and *Rejected*) but not in D-416's first 600 characters of each line. The foundation step should check D-416.

## 9. Questions for the orchestrator, with proposed answers

1. **The check commands.** The handoff bans `npm test`, so the focused checks run `npm run build` and then `node scripts/test-node-file.mjs <file>`, or `python -B scripts/test.py <file>`. Proposed: accept. They run exactly what `npm test -- <file>` runs. If the hold covers only the full gate, the plan's commands can be written as `npm test -- <file>` with no other change.
2. **Otulina's effect as a CSS layer** (*Questions carried to cycle*; *Choices*). Proposed: accept. A picture from a pack would change D-271, an entry neither the task's rows nor the spec name. That would be an open design choice and send the cycle back to a spec.
3. **Slice 20 may change a number an entry gives:** D-58's warmth, D-144's damage, or D-379's thresholds and branches. The slice names the entry and writes none. Proposed: the orchestrator has the foundation step rewrite the entry in the same branch before the return step.
4. **Slice 23 changes no file.** Proposed: each fault it reports — a layout fault, or a wrong piece on the club's road — becomes a fix the orchestrator plans. The stylesheets it would need to change would put the slice over the limit of reading.
