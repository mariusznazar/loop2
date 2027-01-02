# Slice 7 report — the scene's two sizes and the lines of the tabs under the world

**Status:** done

**Worktree:** `the task's worktree`
**Base:** `96ecde1e212ac33acbfb93763f170d8fb4bf2e00`
**Commit:** `53c5d0448` — `docs: :memo: say the character's head in the binding words of D-349, quote the fill of D-320 in its badge test and cite D-311 for the tabs under the world`

## Files changed

| File | Added | Removed |
|---|---|---|
| `foundations/decisions.md` | 2 | 7 |
| `tests/view/world-look.test.mjs` | 2 | 2 |
| `tests/view/tabs-area.test.mjs` | 2 | 2 |

### What changed

1. **D-349, binding words** (`foundations/decisions.md`, about line 14444): „the badge over the mage's head” → „the badge over the character's head”, word for word from the plan's Ready wordings (plan line 389).
2. **D-349, Verification** (about line 14455): the `tests:` clause is removed. Its parts were matched as follows:
   - scene drawn 672 × 304 px in the computer layout, in the states and where the browser cannot draw it: held by `tests/view/world-area.test.mjs:540` (existing `decision:` line, file not changed here).
   - place of the scene in the phone layout reaching over the card's padding: held by `tests/view/world-look.test.mjs:157` (existing line).
   - badge over the head at one size at both sizes of the scene: held by `tests/view/world-look.test.mjs:370` (existing line, quotation updated).
   - frame of 336 × 152 px, a tree drawn smaller the farther away, the camera coming closer in a fight to 1.28 times: no `decision: D-349` line in any test; the test files that hold them (`scene-landscape`, `scene-stage-figure`, and others) are not changed by this slice, so these parts go to the unchecked ones.
   - phone-layout crop, plaque, pixels of things, effects and frost under the camera: no test line; listed as unchecked, as the field already said.
   The new field reads: „No invariant and no test checks the frame of the scene at 336 × 152 pixels, a tree drawn smaller the farther away it stands, or the camera coming closer in a fight, and in the phone layout the crop, the plaque of a discovery, the pixels of the things, the effects of the scene and the frost under its camera. An agent compares a change with that part:”, with the existing complies/violates pair unchanged.
3. **`tests/view/world-look.test.mjs`, about line 369:** the D-320 line now quotes „The fill of the bar, in `positive`” (the plan's instruction). The test already asserts `declared(fill, "background") === "var(--positive)"`.
4. **`tests/view/world-look.test.mjs`, about line 370:** the D-349 line quotes the new sentence with „character's head”.
5. **`tests/view/tabs-area.test.mjs`, about line 209:** the D-276 line is shortened to end at „in the phone layout alike”.
6. **`tests/view/tabs-area.test.mjs`, about line 211:** the D-311 line (the one the test already had) now quotes the sentence through „an area with the tabs „Kronika” and „Teren” holding one content at a time”, so D-311 is cited for the tabs under the world.

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` | 0 | `0 errors`; output in `.runs/slice-07/foundation.txt` |
| World-look test | `LOOP2_INVARIANT_PROCESSES=2 npm test -- tests/view/world-look.test.mjs` | 0 | 9 of 9 pass |
| Tabs-area test | `LOOP2_INVARIANT_PROCESSES=2 npm test -- tests/view/tabs-area.test.mjs` | 0 | 18 of 18 pass |
| Quality invariants | `python the shared heavy-run queue script -- npm test -- tests/quality/test_quality_invariants.py` | 0 | 8 tests OK, 80.8 s, in the shared queue |

Disk before the runs: about 170 GB free on C:. No check failed, so no check was run again. Outputs are in `.runs/slice-07/`.

No test was written first. This slice changes only quotations and prose in tests, and the decision's wording. The foundation check is the check that the quotations match the binding words, and it passed.

Own-work check: the requirement is that each `decision:` line quotes the words that stand in the binding sentences after the change. The foundation check confirms that for D-349, D-320 and D-276, and the D-349 binding words stay under 600. The behaviour of the two test files is unchanged, and both pass.

Not run: the full gate, as the handoff forbids. The other view tests that hold D-349 (`world-area`, `scene-*`) were not run; the slice did not change them.

## Other places that state what changed

Search: `git ls-files -- ':!.the-way' | xargs rg` for `badge over the mage's head` and `over the mage's head`.

- `foundations/glossary.md:410` — the term „badge over the mage's head” for the block. Outside my Change; not changed. It is the name of the block, not a binding sentence, and the glossary is not in this slice's files. The orchestrator should decide whether the glossary follows the later D-320 change (slice 8).
- `foundations/decisions.md:15521` — D-320 heading „What stands over the mage's head?” and its binding words. Slice 8 changes them; not changed here, per the plan.
- `tests/view/world-look.test.mjs:3`, `:10`, `:183`, `:202`, `:363` and `src/browser/run-screen.css:362`, `:920`, `src/browser/tokens.css:471`, `src/browser/view/now-rows.tsx:75`, `src/browser/view/scene-picture.ts:109`, `:140`, `:160`, `src/browser/view/now-lines.ts:199`, `tests/view/now-frame.test.mjs:8`, `:100`, `:105`, `tests/view/scene-badge-words.test.mjs:1`, `foundations/decisions.md:6641`, `:9206`, `:12853`, `:12891`, `:14180`, `:14183`, `:15563`, `:15579` — prose comments and other decisions that use the name „the mage's head”. Outside my Change, not changed. In `tests/view/world-look.test.mjs` the header comment and the section heading still say „the mage's head”; they are comments in a file I changed, and the slice needed no change to them.
- `tests/view/rule-editor.test.mjs:404`, `tests/view/now-lines.test.mjs:64`, `:212`, `:259`, `tests/view/scene-view.test.mjs:180` — D-291 quotations with „over the mage's head”. Not D-349 or D-320 binding words; unaffected.

## Unread material

- `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` — only grepped for D-349, D-320, D-276 and D-311; not read whole, as the handoff says. The rows of the task's Decisions in play name D-349 in a list (line 207) and give no words beyond the plan's Ready wordings.
- `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md` — read only the slice 7 section and the lines that name slice 7 or the decisions. The rest of it was not read.
- `.the-way/elements/decisions/skill/SKILL.md` was read; its `read.md`, `decide_entry.md` and `projected.md` were not read, and the `the-way-record-decision` skill was not run (see Choices).
- `.the-way/task-cycle/change/SKILL.md`, `slice.md` and `coding.md`/`testing.md` were read whole. `ui_check.md` and `walkthrough.md` were not read: the slice changes no screen and no behaviour a user sees, only a test quotation and decision wording.
- `foundations/decisions.md` was read only by ranges: D-349 (14435–14510), D-320 (15526–15557), D-276 (5992–6011), D-311 (14015–14131).
- `tests/view/tabs-area.test.mjs` was read at 196–259 only, which covers the test of D-276/D-311.

## Searches not found or unclear

- `handoff_rows_check.py` was not run: the plan names no Settlements row number for this slice, and the ready words are given in the plan.
- The slice's Ready wordings list only D-349 for this slice; D-320's heading and binding words are for slice 8. Nothing more was found in the plan for this slice's files.
- Whether the frame of 336 × 152 px in the phone layout is held by any test with a `decision: D-349` line: the search found none (`scene-landscape.test.mjs:237` asserts the landscape's size but carries no line). Treated as unchecked.

## Choices and deviations

- **Foundation entry written without the project skill.** AGENTS.md says foundation entries are written only through the project skills, including `the-way-record-decision`. I edited D-349 in place, following `elements/decisions/template.md` and `elements/decisions/skill/SKILL.md` by hand, because the handoff's method is the change method and I have no Skill tool. The orchestrator should decide whether the D-349 edit must be re-made through `the-way-record-decision` or accepted as it stands. The text is checked by the foundation check, which passes.
- **D-320's test line.** The plan says the D-320 line in `world-look` quotes the fill sentence instead of its first sentence. The test name and comments still describe the badge's words in `text-strong`; that assertion is now held by no line. Accepted because the plan says so, and slice 8 changes the D-320 sentence anyway.
- **D-311 line.** I replaced the existing D-311 line (`tabs-area.test.mjs:211`) with a longer quotation, rather than adding a second line for the same decision.

## Problems observed

None that block the slice. Worth noting for the orchestrator: the handoff asked for reports and the final check result; the `decision:` line for the fill of D-320 quotes a short sentence that starts a paragraph, which the foundation check accepts.

## Working copies

None made. The files in `.runs/slice-07/` are outputs of the checks (`foundation.txt`, `world-look.txt`, `tabs-area.txt`, `quality.txt`), not working copies; they stay there for the record.

## Changed outside my Change (correction sent by the coordinator)

Commit `b845fe96d` — `docs: :memo: name the badge over the character's head, not the mage's, in the glossary and in the comments of the map run's screen`. Comments and one glossary line only; no code changed.

- `foundations/glossary.md`, the *Not* line of „badge of an item” (about line 410): „badge over the mage's head” → „badge over the character's head”, and the block's description says „character's head”. Same meaning; the glossary element's `write.md` step 4.4 covers a use whose meaning moves, and none moved. I followed the element's SKILL.md by hand, as before, without the Skill tool.
- `tests/view/world-look.test.mjs`: header comment (lines 3 and 10), the comments on the fill and on the reduced-motion jump (lines 183, 202), and the section heading (line 363).
- `tests/view/now-frame.test.mjs`: header comment (line 8) and the comment on the badge's words (line 100).
- `src/browser/view/now-rows.tsx` (line 75), `src/browser/view/now-lines.ts` (line 199), `src/browser/run-screen.css` (lines 362, 920), `src/browser/tokens.css` (line 471), `src/browser/view/scene-picture.ts` (lines 109, 140, 160): doc comments only.

Left as they are:
- `tests/view/now-frame.test.mjs:105`: the assertion message „the badge over the mage names the action” — a string in code, not a comment, so not changed.
- `scene-picture.ts` comments that speak of the mage alone (lines 53, 66, 75, 101 and the rest of the file's `mage` fields) — not the badge.
- D-320 itself, the scene-badge-words, scene-timeline, scene-view and scene-picture test files — per the coordinator, for a later slice.
- Other decisions' prose and D-291 quotations that say „over the mage's head” — quotations or other entries, not named in this correction.

Checks for this correction:
- Foundation check: exit 0, `0 errors` (`.runs/slice-07/foundation-2.txt`).
- `npm run typecheck`: exit 0 (`.runs/slice-07/typecheck.txt`).
- `LOOP2_INVARIANT_PROCESSES=2 npm test -- tests/view/world-look.test.mjs`: exit 0, 9 of 9 pass.
- `LOOP2_INVARIANT_PROCESSES=2 npm test -- tests/view/now-frame.test.mjs`: exit 0, 5 of 5 pass.
- Search after the change: no „mage's head” left in the glossary, `src/browser` or those two test files.

Working copies: none made. The `.runs/slice-07/` folder was missing when I returned to write the outputs, so I recreated it for the output files above.
