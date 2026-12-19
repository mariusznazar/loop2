# Executor report — slice 10 (The setting of „Objaśnienia” at its trust boundary)

**Status:** done

**Commit:** 3b46d333 — `docs: :memo: name the switch „Objaśnienia” in the header of the program in the comments of its setting, the key and the reading stay`

**Files changed (by path):**
- `src/browser/view/descriptions-setting.ts` — header comment and the comment of the setting type `DescriptionsSetting`'s reader now name the switch „Objaśnienia” in the header of the program; added one sentence that the key keeps the old form's name so a player who turned it off keeps it off. Code unchanged. Diff of the three files: 10 insertions, 8 deletions, all comments or quotation lines.
- `src/browser/view/game-view.ts` — comment at lines 215–217 names „Objaśnienia” in the header of the program. Code unchanged.
- `tests/view/descriptions-setting.test.mjs` — header comment names „Objaśnienia”; the two `// decision: D-486` quotations now quote the current binding sentence of D-486 (the same sentence `tests/view/descriptions-game.test.mjs` quotes), replacing the withdrawn wording of the window of a rule. Test code unchanged.

**Behaviour:** none changed. Key `loop2-descriptions-1`, reading and writing untouched.

**Checks run:**
- `npx prettier --check` on the three files — exit 0.
- `npx eslint` on the three files — exit 0.
- `python -B .the-way/elements/common/foundation_check.py` — exit 1, 191 errors, none in the three changed files (no citation failure in this slice's *Change*). Output in `.runs/executor-10/foundation-check.txt`. Errors are in other files (e.g. `D-511` withdrawn in `guidelines/styleguide-browser-view.md`, `tests/sim/condition-marks.test.mjs`, `tests/view/condition-lines.test.mjs`) — later slices'/other agents' work, not checked here as failing on base by me.
- `npm test -- tests/view/descriptions-setting.test.mjs` — exit 0, 9 pass, 0 fail.
- `npm test -- tests/view/descriptions-game.test.mjs` — exit 0, 4 pass, 0 fail.

**Red-first:** not applicable — no behaviour changed; the invariant test `descriptions-setting-reading` already exists and passes unchanged in code. Only the quotation line of a decision was changed, and the foundation check shows no citation failure for the file.

**Own-work check (section 3):** requirement — the setting still reads the same key and the switch's name in comments matches the foundation. Check — the two focused test files above, plus the foundation check's citation output filtered for the three files. Result — both pass; no citation error in the three files.

**Working copies:** none made. `.runs/executor-10/` holds only the text outputs of the checks (`foundation-check.txt`, `test-setting.txt`, `test-game.txt`); no worktree, clone or screenshot.

**Other places that state what changed (not in my Change, named only):**
- `guidelines/testing.md:177` (row of `src/browser/view/descriptions-setting.ts` in Trust boundaries table) — still says „ustawienia przełącznika „Opisy”” — the case names are unchanged; the switch's name is stale. Outside *Change*; not changed.
- `guidelines/styleguide-browser-view.md:499` and `:569` — „Opisy” okna reguły — outside *Change*; not changed.
- `src/browser/view/rule-panel.tsx:19, 189, 355`; `src/browser/view/rule-pick.tsx:128`; `src/browser/view/program-panel-acts.ts:6, 26`; `src/browser/view/controls/react-switch.tsx:2`; `src/browser/kitchen-sink/control-samples.tsx:333` — comments still naming „Opisy”. Outside *Change*; not changed.
- `tests/view/descriptions-game.test.mjs:110, 113` — code checks `"Opisy"` as the old label of a button; behaviour check, outside *Change*; not changed.

**Defects left uncorrected:** none observed beyond the above stale comments.

**Unread material:**
- `guidelines/styleguide-browser-view.md`: lines 1–1359 read; lines 1360–1746 not read whole — searched by grep for „Opisy|Objaśnienia|descriptions-setting|D-486” from line 1360 on, no match. The part is about other screens; the slice does not change styles or controls.
- `foundations/part_map.md`, `foundations/decisions.md` beyond D-486 entry (11342–11360), `foundations/invariants.md` beyond row 20 (1488–1497): not read; the handoff named only these ranges.
- Foundation entry row 8 (D-486 at `foundations/decisions.md:11342-11360`) — read whole. Row 20 — read whole. Row 34 (browser-view part entry) — not read; the handoff places it in the foundation agent's work and it is outside the slice's *Change*. Not located by name in this pass.
- `src/browser/AGENTS.md`, `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-browser-module.md`, `guidelines/styleguide-browser-view.md` — read (styleguide as above).
- `task-frozen.md`: lines 85–94 and 283–288 read.

**Searches not found or unclear:**
- Row 34 (browser-view part entry) — not searched by name in `foundations/`; the handoff gives no line range for it.
- The handoff's Checks line for `descriptions-game.test.mjs` — ran it; passes.

**Choices:** kept the Polish comment language of the files (the files carry Polish comments; coding rule says follow repo convention). Added the sentence about the key's old name in `descriptions-setting.ts` as a why-comment (it explains why the key says „descriptions" while the switch says „Objaśnienia"); rejected rewording the key or its version, as the Goal forbids it.
