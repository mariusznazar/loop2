# Plan — loop2: skrócić reguły ogólne przewodnika wyglądu

- Task: .runs/task-cycles/skrocic-przewodnik-wygladu/task.md
- Spec: none
- Base: 238c6ce5657765d2bdbc53707fd464b41335db56

## Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| D-931 — the limit on the length of the whole styleguide: 170 000 characters, or the length after the shortening plus 7000 where less than 7000 is left; raised only by a change of the decision, with a reason, when no repetition is left; no rule moved out of the repository | decision | Settlements to record, row 1 | Slice 11 |

Settlements to record, row 2, and Settlements to record, row 3, are no foundation entries: slice 11 writes the first as a rule of the styleguide and slice 1 writes the second as `.prettierignore` and a test. The foundation step writes D-931 with 170 000 and with a pair of examples in *Verification*, since no test holds it until slice 11.

## Slices

### Slice 1 — tables of the guidelines without padding, and a test that keeps them so

- **Goal:** In every table of `guidelines/*.md` outside fenced code no cell carries spaces that align its column: one space stands between the content of a cell and `|`, and the line under the header holds `---` in every column. The content of no cell changes, no line moves, and the indentation before a table inside a list item stays as it is (two spaces in the two tables of colours of „The style of the mage and of the wolf”). A throwaway script in the slice's directory for working copies does it as one unit over the pattern `guidelines/*.md`; it is not committed and the files are not edited by hand. Nine files change; the other eight, whose separator line reads `|---|---|`, are already without padding and stay as they are, so the test accepts a separator with and without spaces around `---`.
  At the root stands `.prettierignore` with the single entry `guidelines/`, claimed in the part map by `build-tools` beside `prettier.config.mjs`. The gate's Prettier run reads `.gitignore` alone (D-32) and is not changed.
  A new test in `tests/quality/` runs in `npm test` and fails when padding returns to a table of a file `guidelines/*.md` outside fenced code. Its message names the file and the line and says that the guidelines are not formatted with Prettier. A control case on made-up text shows that it finds a padded cell, a padded separator and a padded table indented in a list, and passes a table in fenced code, a table without padding and both forms of the separator. The test is written first and seen failing on the padded files. This carries Settlements to record, row 3.
  The copies in `.runs/guidelines-lite/` are for reading only, never a source to copy from: they lost one space of indentation in those two tables of colours.
- **Change:** `guidelines/*.md` · `.prettierignore` · `foundations/part_map.md` · `tests/quality/test_guideline_tables.py`
- **Read:** `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:31-33` items 1 to 3 of To do ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:61-65` the question on the padding of tables ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:92-93` Prettier and the trial of the ignore file ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:125-125` Settlements to record, row 3 ·
  `.runs/guidelines-lite/testing.md` ·
  `.runs/guidelines-lite/coding.md` ·
  `tests/quality/test_function_and_file_size.py` ·
  `tests/quality/test_quality_invariants.py` ·
  `foundations/part_map.md:79-131` build-tools ·
  `foundations/part_map.md:144-161` agent-workflow ·
  `foundations/decisions.md:542-555` D-32 ·
  `foundations/decisions.md:953-968` D-433 ·
  `foundations/invariants.md:437-446` prettier-source-format
- **Model:** same — a script over nine files and a test that guards them; the class below the orchestrator's is too weak for it
- **Risk:** none
- **Checks:** first the new test, failing on the padded files, then passing: `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_guideline_tables.py` · `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_source_tool_scope.py` · `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_quality_invariants.py`, each in the background, with at least 5 GB of memory free and at most 2 test processes at once · a script that compares every line of the seventeen files with the base after runs of spaces and hyphens inside the lines of tables are made one, finding no other difference · `node node_modules/prettier/bin/prettier.cjs --check guidelines/testing.md`, which now skips the file · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** none

### Slice 2 — „States of shared controls”, from the list of states to the checkbox

- **Goal:** The first part of the rule „States of shared controls”, lines 331 to 580 at the plan's base, from its fields to the entry of the checkbox, holds only what stands nowhere else or departs from the list of states. The four fields of the rule belong to this slice. An entry of a control whose departure can be seen only in code keeps its path and its reason; an entry that says only that a state does not apply may go whole where the kitchen-sink page shows that reason.
  A sentence is removed only when it stands elsewhere: in a binding sentence of a decision (the paragraphs before the entry's first field, never its *Verification*, *Rationale* or *Rejected*), in the sentence of an invariant, in another rule of the styleguide, or in an assertion of a test of `npm test` that fails when someone breaks the sentence; that place must cover at least the same cases, so a rule in the section of one screen does not stand for a sentence about all screens. For the mere reason that a state does not apply to a control the kitchen-sink page is enough (D-45). A sentence that only lists the state of the code goes too, unless a change of the code against it would be a fault. Code, a stylesheet and a comment are no place. A sentence with no place found stays; it may be written shorter where every requirement, every case and the reason are kept (WAY-312). *Good* and *Bad* lines are held to the same criteria. A binding sentence of a decision this section's *Read* does not give may still be the place: search the log, read that entry whole and name it in the report as a reach.
  The headings of all rules stay word for word, every rule keeps its four fields, and *Decision* and *Invariant* keep their values, since the identifiers lead the reader to the sentences that left. Before a removal search the words of the sentence and the name of the rule in `src/`, `tests/`, `scripts/`, `foundations/`, `.claude/skills/` and `.agents/skills/`: where something points at that sentence of the styleguide as its source, the sentence stays. The sections whose heading begins with "The screen " or "The list of accounts" do not change.
  Every removed sentence goes, quoted word for word, with its rule and its place (identifier, rule heading, or test file with the name of the case, or "state of the code"), into the list `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/removed-sentences.md`, kept outside git, which this slice creates. The list is searched, not read whole. A sentence of the styleguide that it names as the place of a removed one is not removed, and is shortened only with its cases kept. The report says the length of the whole file and of the general rules, in Unicode characters, before and after the slice; 110 000 characters of general rules is only a direction, never a ground for a removal.
- **Change:** `guidelines/styleguide-browser-view.md`
- **Read:** `guidelines/styleguide-browser-view.md:331-580` States of shared controls, to the checkbox ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:34-39` item 4 of To do ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:49-51` item 8 of To do ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:53-57` Acceptance criteria ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:66-71` the question on which sentence may be removed ·
  `.the-way/product-guidelines/template.md` ·
  `.the-way/product-guidelines/styleguide/template.md` ·
  `.the-way/foundations/decisions.md:10479-10534` WAY-312 ·
  `foundations/part_map.md:144-161` agent-workflow ·
  `foundations/decisions.md:5335-5410` D-27 ·
  `foundations/decisions.md:5412-5425` D-38 ·
  `foundations/decisions.md:5427-5444` D-39 ·
  `foundations/decisions.md:5446-5471` D-40 ·
  `foundations/decisions.md:5488-5507` D-42 ·
  `foundations/decisions.md:5509-5522` D-43 ·
  `foundations/decisions.md:5524-5543` D-44 ·
  `foundations/decisions.md:5575-5588` D-47 ·
  `foundations/decisions.md:3275-3303` D-97 ·
  `foundations/decisions.md:6426-6444` D-130 ·
  `foundations/decisions.md:10408-10442` D-173 ·
  `foundations/decisions.md:10568-10592` D-180 ·
  `foundations/decisions.md:3734-3809` D-222 ·
  `foundations/decisions.md:11097-11219` D-246 ·
  `foundations/decisions.md:4706-4752` D-265 ·
  `foundations/decisions.md:5846-5871` D-274 ·
  `foundations/decisions.md:5873-5919` D-275 ·
  `foundations/decisions.md:5921-5938` D-276 ·
  `foundations/decisions.md:5959-5973` D-279 ·
  `foundations/decisions.md:5028-5082` D-285 ·
  `foundations/decisions.md:12824-12904` D-287 ·
  `foundations/decisions.md:11390-11452` D-288 ·
  `foundations/decisions.md:11557-11570` D-296 ·
  `foundations/decisions.md:12906-13031` D-311 ·
  `foundations/decisions.md:5101-5118` D-323 ·
  `foundations/decisions.md:12441-12464` D-329 ·
  `foundations/decisions.md:4566-4585` D-402 ·
  `foundations/decisions.md:5167-5178` D-411 ·
  `foundations/decisions.md:15184-15221` D-439 ·
  `foundations/decisions.md:5261-5295` D-447 ·
  `foundations/decisions.md:12283-12300` D-486 ·
  `foundations/decisions.md:6015-6028` D-500 ·
  `foundations/decisions.md:6030-6047` D-501 ·
  `foundations/decisions.md:12613-12633` D-502 ·
  `foundations/decisions.md:6049-6064` D-507 ·
  `foundations/decisions.md:6081-6092` D-514 ·
  `foundations/decisions.md:11774-11796` D-516 ·
  `foundations/decisions.md:4587-4603` D-544 ·
  `src/browser/kitchen-sink/sample-parts.tsx` ·
  `src/browser/kitchen-sink/run-control-samples.tsx` ·
  `foundations/invariants.md:517-525` application-build-kitchen-sink
- **Model:** same — each removal is a judgement whether another text covers every case of a sentence, and a wrong one drops a requirement that no test guards
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `python -B .the-way/instruction-files/check_instructions.py` · `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_guideline_tables.py`, in the background, with at least 5 GB of memory free and at most 2 test processes at once · `git diff -U0 HEAD -- guidelines/styleguide-browser-view.md` read whole (against the slice's base once committed): each removed line answered by an entry of the list or by a shorter sentence, no `### ` line removed or changed, no hunk outside the sections of this slice
- **Depends on:** Slice 1

### Slice 3 — „States of shared controls”, from the select list to the end

- **Goal:** The rest of the rule „States of shared controls”, from the entry of the select list to its closing paragraph (lines 581 to 706 at the plan's base), holds only what stands nowhere else or departs from the list of states. An entry of a control whose departure can be seen only in code keeps its path and its reason; an entry that says only that a state does not apply may go whole where the kitchen-sink page shows that reason. The closing paragraph is brought in line with both halves of the rule: a control stands there with its path and reason where it departs from the list in more than a state that does not apply, and the reason of such a state may stand on the page alone.
  A sentence is removed only when it stands elsewhere: in a binding sentence of a decision (the paragraphs before the entry's first field, never its *Verification*, *Rationale* or *Rejected*), in the sentence of an invariant, in another rule of the styleguide, or in an assertion of a test of `npm test` that fails when someone breaks the sentence; that place must cover at least the same cases, so a rule in the section of one screen does not stand for a sentence about all screens. For the mere reason that a state does not apply to a control the kitchen-sink page is enough (D-45). A sentence that only lists the state of the code goes too, unless a change of the code against it would be a fault. Code, a stylesheet and a comment are no place. A sentence with no place found stays; it may be written shorter where every requirement, every case and the reason are kept (WAY-312). *Good* and *Bad* lines are held to the same criteria. A binding sentence of a decision this section's *Read* does not give may still be the place: search the log, read that entry whole and name it in the report as a reach.
  The headings of all rules stay word for word, every rule keeps its four fields, and *Decision* and *Invariant* keep their values, since the identifiers lead the reader to the sentences that left. Before a removal search the words of the sentence and the name of the rule in `src/`, `tests/`, `scripts/`, `foundations/`, `.claude/skills/` and `.agents/skills/`: where something points at that sentence of the styleguide as its source, the sentence stays. The sections whose heading begins with "The screen " or "The list of accounts" do not change.
  Every removed sentence goes, quoted word for word, with its rule and its place (identifier, rule heading, or test file with the name of the case, or "state of the code"), into the list `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/removed-sentences.md`, kept outside git, which this slice continues. The list is searched, not read whole. A sentence of the styleguide that it names as the place of a removed one is not removed, and is shortened only with its cases kept. The report says the length of the whole file and of the general rules, in Unicode characters, before and after the slice; 110 000 characters of general rules is only a direction, never a ground for a removal.
  Slice 2 removed whole entries of controls whose departure from the list stands in a binding sentence of a decision or in a test (the plain, destructive and selected button, the button in `positive`, the dashed button, the switch of a setting, the badge of an item), so the closing paragraph is written so that it stays true of them: it asks for path and reason only for a departure that no such place states.
- **Change:** `guidelines/styleguide-browser-view.md`
- **Read:** `guidelines/styleguide-browser-view.md:331-706` States of shared controls ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:34-39` item 4 of To do ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:49-51` item 8 of To do ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:53-57` Acceptance criteria ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:66-71` the question on which sentence may be removed ·
  `.the-way/product-guidelines/template.md` ·
  `.the-way/product-guidelines/styleguide/template.md` ·
  `.the-way/foundations/decisions.md:10479-10534` WAY-312 ·
  `foundations/part_map.md:144-161` agent-workflow ·
  `foundations/decisions.md:5446-5471` D-40 ·
  `foundations/decisions.md:5488-5507` D-42 ·
  `foundations/decisions.md:5509-5522` D-43 ·
  `foundations/decisions.md:5524-5543` D-44 ·
  `foundations/decisions.md:5545-5558` D-45 ·
  `foundations/decisions.md:5575-5588` D-47 ·
  `foundations/decisions.md:7269-7298` D-217 ·
  `foundations/decisions.md:5846-5871` D-274 ·
  `foundations/decisions.md:5873-5919` D-275 ·
  `foundations/decisions.md:11390-11452` D-288 ·
  `foundations/decisions.md:11830-11900` D-289 ·
  `foundations/decisions.md:11945-11977` D-291 ·
  `foundations/decisions.md:12441-12464` D-329 ·
  `foundations/decisions.md:13209-13319` D-337 ·
  `foundations/decisions.md:5975-5994` D-396 ·
  `foundations/decisions.md:13543-13623` D-450 ·
  `foundations/decisions.md:15499-15520` D-461 ·
  `foundations/decisions.md:15969-15988` D-482 ·
  `foundations/decisions.md:12283-12300` D-486 ·
  `foundations/decisions.md:5996-6013` D-499 ·
  `foundations/decisions.md:6030-6047` D-501 ·
  `foundations/decisions.md:12635-12664` D-503 ·
  `foundations/decisions.md:12681-12692` D-505 ·
  `foundations/decisions.md:13625-13666` D-509 ·
  `foundations/decisions.md:6094-6107` D-535 ·
  `src/browser/kitchen-sink/tile-kind-samples.tsx` ·
  `src/browser/kitchen-sink/pick-samples.tsx` ·
  `src/browser/kitchen-sink/tutorial-samples.tsx` ·
  `src/browser/kitchen-sink/sample-parts.tsx` ·
  `foundations/invariants.md:487-495` browser-view-focus-outline
- **Model:** same — each removal is a judgement whether another text covers every case of a sentence, and a wrong one drops a requirement that no test guards
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `python -B .the-way/instruction-files/check_instructions.py` · `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_guideline_tables.py`, in the background, with at least 5 GB of memory free and at most 2 test processes at once · `git diff -U0 HEAD -- guidelines/styleguide-browser-view.md` read whole (against the slice's base once committed): each removed line answered by an entry of the list or by a shorter sentence, no `### ` line removed or changed, no hunk outside the sections of this slice
- **Depends on:** Slice 2

### Slice 4 — roles, backgrounds and contrast

- **Goal:** The table of Roles and the rules „Each role in its meaning”, „Every background with its text” and „Contrast of every pair” hold only what stands nowhere else. The table keeps every role, its five columns and one sentence of meaning for each role, as the template of the styleguide requires; a use in a cell goes only where the criteria below allow it. In the rule of contrast a pair with its threshold may go where the sentence of the invariant `design-token-contrast` or a binding sentence of D-42 states that pair; a note that a pair adds no threshold, an exception, and what only a review checks, such as the frame in `accent` on the backgrounds no pair of the test names, are weighed one by one.
  A sentence is removed only when it stands elsewhere: in a binding sentence of a decision (the paragraphs before the entry's first field, never its *Verification*, *Rationale* or *Rejected*), in the sentence of an invariant, in another rule of the styleguide, or in an assertion of a test of `npm test` that fails when someone breaks the sentence; that place must cover at least the same cases, so a rule in the section of one screen does not stand for a sentence about all screens. For the mere reason that a state does not apply to a control the kitchen-sink page is enough (D-45). A sentence that only lists the state of the code goes too, unless a change of the code against it would be a fault. Code, a stylesheet and a comment are no place. A sentence with no place found stays; it may be written shorter where every requirement, every case and the reason are kept (WAY-312). *Good* and *Bad* lines are held to the same criteria. A binding sentence of a decision this section's *Read* does not give may still be the place: search the log, read that entry whole and name it in the report as a reach.
  The headings of all rules stay word for word, every rule keeps its four fields, and *Decision* and *Invariant* keep their values, since the identifiers lead the reader to the sentences that left. Before a removal search the words of the sentence and the name of the rule in `src/`, `tests/`, `scripts/`, `foundations/`, `.claude/skills/` and `.agents/skills/`: where something points at that sentence of the styleguide as its source, the sentence stays. The sections whose heading begins with "The screen " or "The list of accounts" do not change.
  Every removed sentence goes, quoted word for word, with its rule and its place (identifier, rule heading, or test file with the name of the case, or "state of the code"), into the list `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/removed-sentences.md`, kept outside git, which this slice continues. The list is searched, not read whole. A sentence of the styleguide that it names as the place of a removed one is not removed, and is shortened only with its cases kept. The report says the length of the whole file and of the general rules, in Unicode characters, before and after the slice; 110 000 characters of general rules is only a direction, never a ground for a removal.
- **Change:** `guidelines/styleguide-browser-view.md`
- **Read:** `guidelines/styleguide-browser-view.md:12-104` Roles, Each role in its meaning, Every background with its text ·
  `guidelines/styleguide-browser-view.md:228-330` Contrast of every pair ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:34-39` item 4 of To do ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:49-51` item 8 of To do ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:53-57` Acceptance criteria ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:66-71` the question on which sentence may be removed ·
  `.the-way/product-guidelines/template.md` ·
  `.the-way/product-guidelines/styleguide/template.md` ·
  `.the-way/foundations/decisions.md:10479-10534` WAY-312 ·
  `foundations/part_map.md:144-161` agent-workflow ·
  `foundations/decisions.md:5412-5425` D-38 ·
  `foundations/decisions.md:5427-5444` D-39 ·
  `foundations/decisions.md:5446-5471` D-40 ·
  `foundations/decisions.md:5473-5486` D-41 ·
  `foundations/decisions.md:5488-5507` D-42 ·
  `foundations/decisions.md:5509-5522` D-43 ·
  `foundations/decisions.md:6550-6595` D-133 ·
  `foundations/decisions.md:6663-6676` D-149 ·
  `foundations/decisions.md:8609-8677` D-199 ·
  `foundations/decisions.md:11097-11219` D-246 ·
  `foundations/decisions.md:5739-5829` D-272 ·
  `foundations/decisions.md:5846-5871` D-274 ·
  `foundations/decisions.md:5921-5938` D-276 ·
  `foundations/decisions.md:5940-5957` D-277 ·
  `foundations/decisions.md:11390-11452` D-288 ·
  `foundations/decisions.md:12061-12140` D-308 ·
  `foundations/decisions.md:14395-14434` D-320 ·
  `foundations/decisions.md:14457-14515` D-322 ·
  `foundations/decisions.md:12334-12352` D-325 ·
  `foundations/decisions.md:12485-12502` D-331 ·
  `foundations/decisions.md:13054-13107` D-334 ·
  `foundations/decisions.md:14532-14549` D-365 ·
  `foundations/decisions.md:5180-5203` D-416 ·
  `foundations/decisions.md:5261-5295` D-447 ·
  `foundations/decisions.md:13543-13623` D-450 ·
  `foundations/decisions.md:15969-15988` D-482 ·
  `foundations/decisions.md:5996-6013` D-499 ·
  `foundations/decisions.md:6015-6028` D-500 ·
  `foundations/decisions.md:6030-6047` D-501 ·
  `foundations/decisions.md:13625-13666` D-509 ·
  `foundations/decisions.md:11759-11772` D-510 ·
  `foundations/decisions.md:13668-13679` D-512 ·
  `foundations/decisions.md:8986-8997` D-513 ·
  `foundations/decisions.md:5314-5329` D-534 ·
  `foundations/decisions.md:6094-6107` D-535 ·
  `foundations/invariants.md:497-505` design-token-contrast
- **Model:** same — each removal is a judgement whether another text covers every case of a sentence, and a wrong one drops a requirement that no test guards
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `python -B .the-way/instruction-files/check_instructions.py` · `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_guideline_tables.py`, in the background, with at least 5 GB of memory free and at most 2 test processes at once · `git diff -U0 HEAD -- guidelines/styleguide-browser-view.md` read whole (against the slice's base once committed): each removed line answered by an entry of the list or by a shorter sentence, no `### ` line removed or changed, no hunk outside the sections of this slice
- **Depends on:** Slice 3

### Slice 5 — tokens, focus, sources of values and stylesheets

- **Goal:** The rules „No value in place of a design token”, „Visible focus”, „A fault of one screen is fixed in its component”, „Every value with its source” and „A stylesheet of its own for each screen and each shared part” hold only what stands nowhere else. The lists of the files where the times and the geometry of the scene stand are the plainest state of the code here; that a kind of value is free of the rule of tokens is a requirement and stays unless a decision binds it. „Every value with its source” keeps the source of values settled for the product, as the template asks. `src/browser/AGENTS.md` and `src/browser/tokens.css` point at two of these rules by name.
  A sentence is removed only when it stands elsewhere: in a binding sentence of a decision (the paragraphs before the entry's first field, never its *Verification*, *Rationale* or *Rejected*), in the sentence of an invariant, in another rule of the styleguide, or in an assertion of a test of `npm test` that fails when someone breaks the sentence; that place must cover at least the same cases, so a rule in the section of one screen does not stand for a sentence about all screens. For the mere reason that a state does not apply to a control the kitchen-sink page is enough (D-45). A sentence that only lists the state of the code goes too, unless a change of the code against it would be a fault. Code, a stylesheet and a comment are no place. A sentence with no place found stays; it may be written shorter where every requirement, every case and the reason are kept (WAY-312). *Good* and *Bad* lines are held to the same criteria. A binding sentence of a decision this section's *Read* does not give may still be the place: search the log, read that entry whole and name it in the report as a reach.
  The headings of all rules stay word for word, every rule keeps its four fields, and *Decision* and *Invariant* keep their values, since the identifiers lead the reader to the sentences that left. Before a removal search the words of the sentence and the name of the rule in `src/`, `tests/`, `scripts/`, `foundations/`, `.claude/skills/` and `.agents/skills/`: where something points at that sentence of the styleguide as its source, the sentence stays. The sections whose heading begins with "The screen " or "The list of accounts" do not change.
  Every removed sentence goes, quoted word for word, with its rule and its place (identifier, rule heading, or test file with the name of the case, or "state of the code"), into the list `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/removed-sentences.md`, kept outside git, which this slice continues. The list is searched, not read whole. A sentence of the styleguide that it names as the place of a removed one is not removed, and is shortened only with its cases kept. The report says the length of the whole file and of the general rules, in Unicode characters, before and after the slice; 110 000 characters of general rules is only a direction, never a ground for a removal.
- **Change:** `guidelines/styleguide-browser-view.md`
- **Read:** `guidelines/styleguide-browser-view.md:105-227` No value in place of a design token, Visible focus ·
  `guidelines/styleguide-browser-view.md:707-806` A fault of one screen is fixed in its component, Every value with its source ·
  `guidelines/styleguide-browser-view.md:915-969` A stylesheet of its own for each screen and each shared part ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:34-39` item 4 of To do ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:49-51` item 8 of To do ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:53-57` Acceptance criteria ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:66-71` the question on which sentence may be removed ·
  `.the-way/product-guidelines/template.md` ·
  `.the-way/product-guidelines/styleguide/template.md` ·
  `.the-way/foundations/decisions.md:10479-10534` WAY-312 ·
  `foundations/part_map.md:144-161` agent-workflow ·
  `foundations/decisions.md:482-495` D-28 ·
  `foundations/decisions.md:5412-5425` D-38 ·
  `foundations/decisions.md:5427-5444` D-39 ·
  `foundations/decisions.md:5446-5471` D-40 ·
  `foundations/decisions.md:5473-5486` D-41 ·
  `foundations/decisions.md:5488-5507` D-42 ·
  `foundations/decisions.md:5509-5522` D-43 ·
  `foundations/decisions.md:5560-5573` D-46 ·
  `foundations/decisions.md:5575-5588` D-47 ·
  `foundations/decisions.md:5590-5603` D-48 ·
  `foundations/decisions.md:4706-4752` D-265 ·
  `foundations/decisions.md:5739-5829` D-272 ·
  `foundations/decisions.md:4989-5026` D-282 ·
  `foundations/decisions.md:14457-14515` D-322 ·
  `foundations/decisions.md:13353-13428` D-349 ·
  `foundations/decisions.md:12546-12611` D-389 ·
  `foundations/decisions.md:5975-5994` D-396 ·
  `foundations/decisions.md:5152-5165` D-408 ·
  `foundations/decisions.md:14614-14633` D-415 ·
  `foundations/decisions.md:5205-5220` D-421 ·
  `foundations/decisions.md:5222-5240` D-445 ·
  `foundations/decisions.md:5242-5259` D-446 ·
  `foundations/decisions.md:461-476` D-550 ·
  `foundations/decisions.md:14654-14671` D-551 ·
  `foundations/decisions.md:14673-14688` D-552 ·
  `foundations/decisions.md:14690-14703` D-553 ·
  `foundations/decisions.md:1293-1306` D-554 ·
  `foundations/decisions.md:14705-14716` D-555 ·
  `foundations/decisions.md:6130-6147` D-600 ·
  `foundations/decisions.md:14784-14801` D-710 ·
  `foundations/decisions.md:14942-14957` D-834 ·
  `src/browser/AGENTS.md` ·
  `foundations/invariants.md:477-515` browser-view-token-values, browser-view-focus-outline, design-token-contrast, design-token-sources
- **Model:** same — each removal is a judgement whether another text covers every case of a sentence, and a wrong one drops a requirement that no test guards
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `python -B .the-way/instruction-files/check_instructions.py` · `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_guideline_tables.py`, in the background, with at least 5 GB of memory free and at most 2 test processes at once · `git diff -U0 HEAD -- guidelines/styleguide-browser-view.md` read whole (against the slice's base once committed): each removed line answered by an entry of the list or by a shorter sentence, no `### ` line removed or changed, no hunk outside the sections of this slice
- **Depends on:** Slice 4

### Slice 6 — pages of samples, sections of screens and the two layouts

- **Goal:** The rules „The kitchen-sink page”, „The drawings page”, „Sections of screens”, „Two layouts and one threshold between them”, „Nothing scrolls to the side in the phone layout, and no text crosses its frame”, „Everything is done by touch, and every control holds the touch target” and „A change is checked in both layouts” hold only what stands nowhere else. „Sections of screens” keeps what a section of a screen holds and when it changes, since the author of a screen reads the styleguide and not the template. The exception of the page of samples covers only the reason why a state does not apply, never what the page has to show. A step of the skill `loop2-play` is no place in the sense of the criteria.
  A sentence is removed only when it stands elsewhere: in a binding sentence of a decision (the paragraphs before the entry's first field, never its *Verification*, *Rationale* or *Rejected*), in the sentence of an invariant, in another rule of the styleguide, or in an assertion of a test of `npm test` that fails when someone breaks the sentence; that place must cover at least the same cases, so a rule in the section of one screen does not stand for a sentence about all screens. For the mere reason that a state does not apply to a control the kitchen-sink page is enough (D-45). A sentence that only lists the state of the code goes too, unless a change of the code against it would be a fault. Code, a stylesheet and a comment are no place. A sentence with no place found stays; it may be written shorter where every requirement, every case and the reason are kept (WAY-312). *Good* and *Bad* lines are held to the same criteria. A binding sentence of a decision this section's *Read* does not give may still be the place: search the log, read that entry whole and name it in the report as a reach.
  The headings of all rules stay word for word, every rule keeps its four fields, and *Decision* and *Invariant* keep their values, since the identifiers lead the reader to the sentences that left. Before a removal search the words of the sentence and the name of the rule in `src/`, `tests/`, `scripts/`, `foundations/`, `.claude/skills/` and `.agents/skills/`: where something points at that sentence of the styleguide as its source, the sentence stays. The sections whose heading begins with "The screen " or "The list of accounts" do not change.
  Every removed sentence goes, quoted word for word, with its rule and its place (identifier, rule heading, or test file with the name of the case, or "state of the code"), into the list `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/removed-sentences.md`, kept outside git, which this slice continues. The list is searched, not read whole. A sentence of the styleguide that it names as the place of a removed one is not removed, and is shortened only with its cases kept. The report says the length of the whole file and of the general rules, in Unicode characters, before and after the slice; 110 000 characters of general rules is only a direction, never a ground for a removal.
- **Change:** `guidelines/styleguide-browser-view.md`
- **Read:** `guidelines/styleguide-browser-view.md:807-914` The kitchen-sink page, The drawings page, Sections of screens ·
  `guidelines/styleguide-browser-view.md:970-1167` Two layouts and one threshold between them to A change is checked in both layouts ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:34-39` item 4 of To do ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:49-51` item 8 of To do ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:53-57` Acceptance criteria ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:66-71` the question on which sentence may be removed ·
  `.the-way/product-guidelines/template.md` ·
  `.the-way/product-guidelines/styleguide/template.md` ·
  `.the-way/foundations/decisions.md:10479-10534` WAY-312 ·
  `foundations/part_map.md:144-161` agent-workflow ·
  `foundations/decisions.md:59-199` D-04 ·
  `foundations/decisions.md:12726-12780` D-19 ·
  `foundations/decisions.md:5412-5425` D-38 ·
  `foundations/decisions.md:5427-5444` D-39 ·
  `foundations/decisions.md:5509-5522` D-43 ·
  `foundations/decisions.md:5524-5543` D-44 ·
  `foundations/decisions.md:5545-5558` D-45 ·
  `foundations/decisions.md:5575-5588` D-47 ·
  `foundations/decisions.md:6426-6444` D-130 ·
  `foundations/decisions.md:3645-3658` D-157 ·
  `foundations/decisions.md:7269-7298` D-217 ·
  `foundations/decisions.md:3734-3809` D-222 ·
  `foundations/decisions.md:4783-4814` D-269 ·
  `foundations/decisions.md:5605-5737` D-271 ·
  `foundations/decisions.md:5846-5871` D-274 ·
  `foundations/decisions.md:5921-5938` D-276 ·
  `foundations/decisions.md:4845-4941` D-280 ·
  `foundations/decisions.md:4989-5026` D-282 ·
  `foundations/decisions.md:11390-11452` D-288 ·
  `foundations/decisions.md:11557-11570` D-296 ·
  `foundations/decisions.md:11670-11739` D-305 ·
  `foundations/decisions.md:12018-12059` D-306 ·
  `foundations/decisions.md:12906-13031` D-311 ·
  `foundations/decisions.md:12485-12502` D-331 ·
  `foundations/decisions.md:13353-13428` D-349 ·
  `foundations/decisions.md:12546-12611` D-389 ·
  `foundations/decisions.md:5975-5994` D-396 ·
  `foundations/decisions.md:4566-4585` D-402 ·
  `foundations/decisions.md:5205-5220` D-421 ·
  `foundations/decisions.md:15969-15988` D-482 ·
  `foundations/decisions.md:12283-12300` D-486 ·
  `foundations/decisions.md:6015-6028` D-500 ·
  `foundations/decisions.md:6030-6047` D-501 ·
  `foundations/decisions.md:12635-12664` D-503 ·
  `foundations/decisions.md:12666-12679` D-504 ·
  `foundations/decisions.md:6094-6107` D-535 ·
  `foundations/decisions.md:6130-6147` D-600 ·
  `foundations/decisions.md:6149-6166` D-601 ·
  `foundations/decisions.md:14718-14733` D-620 ·
  `foundations/decisions.md:1323-1336` D-691 ·
  `foundations/invariants.md:517-535` application-build-kitchen-sink, application-build-drawings
- **Model:** same — each removal is a judgement whether another text covers every case of a sentence, and a wrong one drops a requirement that no test guards
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `python -B .the-way/instruction-files/check_instructions.py` · `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_guideline_tables.py`, in the background, with at least 5 GB of memory free and at most 2 test processes at once · `git diff -U0 HEAD -- guidelines/styleguide-browser-view.md` read whole (against the slice's base once committed): each removed line answered by an entry of the list or by a shorter sentence, no `### ` line removed or changed, no hunk outside the sections of this slice
- **Depends on:** Slice 5

### Slice 7 — buttons, lines at a text, bars, typed names and focus

- **Goal:** The rules „Main button, secondary action and tab”, „A line at a text takes the colour of that text”, „Bars of the game”, „A name typed by the player breaks in its row”, „Focus does not fall to the page” and „The menu bar stays in sight when the screen of a map run opens” hold only what stands nowhere else. A size that no decision binds and no test asserts stays.
  A sentence is removed only when it stands elsewhere: in a binding sentence of a decision (the paragraphs before the entry's first field, never its *Verification*, *Rationale* or *Rejected*), in the sentence of an invariant, in another rule of the styleguide, or in an assertion of a test of `npm test` that fails when someone breaks the sentence; that place must cover at least the same cases, so a rule in the section of one screen does not stand for a sentence about all screens. For the mere reason that a state does not apply to a control the kitchen-sink page is enough (D-45). A sentence that only lists the state of the code goes too, unless a change of the code against it would be a fault. Code, a stylesheet and a comment are no place. A sentence with no place found stays; it may be written shorter where every requirement, every case and the reason are kept (WAY-312). *Good* and *Bad* lines are held to the same criteria. A binding sentence of a decision this section's *Read* does not give may still be the place: search the log, read that entry whole and name it in the report as a reach.
  The headings of all rules stay word for word, every rule keeps its four fields, and *Decision* and *Invariant* keep their values, since the identifiers lead the reader to the sentences that left. Before a removal search the words of the sentence and the name of the rule in `src/`, `tests/`, `scripts/`, `foundations/`, `.claude/skills/` and `.agents/skills/`: where something points at that sentence of the styleguide as its source, the sentence stays. The sections whose heading begins with "The screen " or "The list of accounts" do not change.
  Every removed sentence goes, quoted word for word, with its rule and its place (identifier, rule heading, or test file with the name of the case, or "state of the code"), into the list `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/removed-sentences.md`, kept outside git, which this slice continues. The list is searched, not read whole. A sentence of the styleguide that it names as the place of a removed one is not removed, and is shortened only with its cases kept. The report says the length of the whole file and of the general rules, in Unicode characters, before and after the slice; 110 000 characters of general rules is only a direction, never a ground for a removal.
- **Change:** `guidelines/styleguide-browser-view.md`
- **Read:** `guidelines/styleguide-browser-view.md:1168-1415` Main button, secondary action and tab to The menu bar stays in sight when the screen of a map run opens ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:34-39` item 4 of To do ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:49-51` item 8 of To do ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:53-57` Acceptance criteria ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:66-71` the question on which sentence may be removed ·
  `.the-way/product-guidelines/template.md` ·
  `.the-way/product-guidelines/styleguide/template.md` ·
  `.the-way/foundations/decisions.md:10479-10534` WAY-312 ·
  `foundations/part_map.md:144-161` agent-workflow ·
  `foundations/decisions.md:5335-5410` D-27 ·
  `foundations/decisions.md:5427-5444` D-39 ·
  `foundations/decisions.md:5446-5471` D-40 ·
  `foundations/decisions.md:5524-5543` D-44 ·
  `foundations/decisions.md:5575-5588` D-47 ·
  `foundations/decisions.md:6426-6444` D-130 ·
  `foundations/decisions.md:6663-6676` D-149 ·
  `foundations/decisions.md:10973-11035` D-243 ·
  `foundations/decisions.md:11097-11219` D-246 ·
  `foundations/decisions.md:4706-4752` D-265 ·
  `foundations/decisions.md:5846-5871` D-274 ·
  `foundations/decisions.md:5873-5919` D-275 ·
  `foundations/decisions.md:5921-5938` D-276 ·
  `foundations/decisions.md:5940-5957` D-277 ·
  `foundations/decisions.md:5959-5973` D-279 ·
  `foundations/decisions.md:4845-4941` D-280 ·
  `foundations/decisions.md:4943-4987` D-281 ·
  `foundations/decisions.md:12824-12904` D-287 ·
  `foundations/decisions.md:11390-11452` D-288 ·
  `foundations/decisions.md:11654-11668` D-304 ·
  `foundations/decisions.md:12906-13031` D-311 ·
  `foundations/decisions.md:12441-12464` D-329 ·
  `foundations/decisions.md:12466-12483` D-330 ·
  `foundations/decisions.md:12485-12502` D-331 ·
  `foundations/decisions.md:5975-5994` D-396 ·
  `foundations/decisions.md:5180-5203` D-416 ·
  `foundations/decisions.md:5261-5295` D-447 ·
  `foundations/decisions.md:5996-6013` D-499 ·
  `foundations/decisions.md:6015-6028` D-500 ·
  `foundations/decisions.md:6030-6047` D-501 ·
  `foundations/decisions.md:11759-11772` D-510 ·
  `foundations/decisions.md:8986-8997` D-513
- **Model:** same — each removal is a judgement whether another text covers every case of a sentence, and a wrong one drops a requirement that no test guards
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `python -B .the-way/instruction-files/check_instructions.py` · `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_guideline_tables.py`, in the background, with at least 5 GB of memory free and at most 2 test processes at once · `git diff -U0 HEAD -- guidelines/styleguide-browser-view.md` read whole (against the slice's base once committed): each removed line answered by an entry of the list or by a shorter sentence, no `### ` line removed or changed, no hunk outside the sections of this slice
- **Depends on:** Slice 6

### Slice 8 — menu bar, blocks over the screen, headings and entering a screen

- **Goal:** The rules „Menu bar, the menu „Konto” and the list of programs”, „A block over the screen closes where the click lands”, „Section headings, group headings and cards”, „A picture of a character and the dot before its line name no one” and „A screen is entered by a change of its address” hold only what stands nowhere else.
  A sentence is removed only when it stands elsewhere: in a binding sentence of a decision (the paragraphs before the entry's first field, never its *Verification*, *Rationale* or *Rejected*), in the sentence of an invariant, in another rule of the styleguide, or in an assertion of a test of `npm test` that fails when someone breaks the sentence; that place must cover at least the same cases, so a rule in the section of one screen does not stand for a sentence about all screens. For the mere reason that a state does not apply to a control the kitchen-sink page is enough (D-45). A sentence that only lists the state of the code goes too, unless a change of the code against it would be a fault. Code, a stylesheet and a comment are no place. A sentence with no place found stays; it may be written shorter where every requirement, every case and the reason are kept (WAY-312). *Good* and *Bad* lines are held to the same criteria. A binding sentence of a decision this section's *Read* does not give may still be the place: search the log, read that entry whole and name it in the report as a reach.
  The headings of all rules stay word for word, every rule keeps its four fields, and *Decision* and *Invariant* keep their values, since the identifiers lead the reader to the sentences that left. Before a removal search the words of the sentence and the name of the rule in `src/`, `tests/`, `scripts/`, `foundations/`, `.claude/skills/` and `.agents/skills/`: where something points at that sentence of the styleguide as its source, the sentence stays. The sections whose heading begins with "The screen " or "The list of accounts" do not change.
  Every removed sentence goes, quoted word for word, with its rule and its place (identifier, rule heading, or test file with the name of the case, or "state of the code"), into the list `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/removed-sentences.md`, kept outside git, which this slice continues. The list is searched, not read whole. A sentence of the styleguide that it names as the place of a removed one is not removed, and is shortened only with its cases kept. The report says the length of the whole file and of the general rules, in Unicode characters, before and after the slice; 110 000 characters of general rules is only a direction, never a ground for a removal.
- **Change:** `guidelines/styleguide-browser-view.md`
- **Read:** `guidelines/styleguide-browser-view.md:1416-1594` Menu bar, the menu „Konto” and the list of programs to A screen is entered by a change of its address ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:34-39` item 4 of To do ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:49-51` item 8 of To do ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:53-57` Acceptance criteria ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:66-71` the question on which sentence may be removed ·
  `.the-way/product-guidelines/template.md` ·
  `.the-way/product-guidelines/styleguide/template.md` ·
  `.the-way/foundations/decisions.md:10479-10534` WAY-312 ·
  `foundations/part_map.md:144-161` agent-workflow ·
  `foundations/decisions.md:5335-5410` D-27 ·
  `foundations/decisions.md:5427-5444` D-39 ·
  `foundations/decisions.md:5446-5471` D-40 ·
  `foundations/decisions.md:5488-5507` D-42 ·
  `foundations/decisions.md:5509-5522` D-43 ·
  `foundations/decisions.md:5524-5543` D-44 ·
  `foundations/decisions.md:5575-5588` D-47 ·
  `foundations/decisions.md:9957-10012` D-93 ·
  `foundations/decisions.md:3275-3303` D-97 ·
  `foundations/decisions.md:3645-3658` D-157 ·
  `foundations/decisions.md:10568-10592` D-180 ·
  `foundations/decisions.md:4247-4278` D-208 ·
  `foundations/decisions.md:7269-7298` D-217 ·
  `foundations/decisions.md:3435-3484` D-262 ·
  `foundations/decisions.md:5873-5919` D-275 ·
  `foundations/decisions.md:5921-5938` D-276 ·
  `foundations/decisions.md:5940-5957` D-277 ·
  `foundations/decisions.md:5959-5973` D-279 ·
  `foundations/decisions.md:4845-4941` D-280 ·
  `foundations/decisions.md:4943-4987` D-281 ·
  `foundations/decisions.md:5028-5082` D-285 ·
  `foundations/decisions.md:12824-12904` D-287 ·
  `foundations/decisions.md:11390-11452` D-288 ·
  `foundations/decisions.md:12906-13031` D-311 ·
  `foundations/decisions.md:12334-12352` D-325 ·
  `foundations/decisions.md:12373-12419` D-327 ·
  `foundations/decisions.md:12441-12464` D-329 ·
  `foundations/decisions.md:12466-12483` D-330 ·
  `foundations/decisions.md:12485-12502` D-331 ·
  `foundations/decisions.md:5975-5994` D-396 ·
  `foundations/decisions.md:3184-3199` D-410 ·
  `foundations/decisions.md:5167-5178` D-411 ·
  `foundations/decisions.md:5180-5203` D-416 ·
  `foundations/decisions.md:5222-5240` D-445 ·
  `foundations/decisions.md:5242-5259` D-446 ·
  `foundations/decisions.md:5261-5295` D-447 ·
  `foundations/decisions.md:15969-15988` D-482 ·
  `foundations/decisions.md:5996-6013` D-499 ·
  `foundations/decisions.md:6015-6028` D-500 ·
  `foundations/decisions.md:12613-12633` D-502 ·
  `foundations/decisions.md:12635-12664` D-503
- **Model:** same — each removal is a judgement whether another text covers every case of a sentence, and a wrong one drops a requirement that no test guards
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `python -B .the-way/instruction-files/check_instructions.py` · `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_guideline_tables.py`, in the background, with at least 5 GB of memory free and at most 2 test processes at once · `git diff -U0 HEAD -- guidelines/styleguide-browser-view.md` read whole (against the slice's base once committed): each removed line answered by an entry of the list or by a shorter sentence, no `### ` line removed or changed, no hunk outside the sections of this slice
- **Depends on:** Slice 7

### Slice 9 — program editor, hints of the tutorial, style of the figures and the examples

- **Goal:** The rules „Program editor and the editing of a rule”, „Hints of the tutorial” and „The style of the mage and of the wolf”, the sections before the table of Roles and the sections „Examples” and „Where in code” hold only what stands nowhere else. Little is expected here: most of it stands in the styleguide alone and stays. The skill `loop2-scene-art`, in both copies, sends the author of a drawing to „The style of the mage and of the wolf” for the style, so the proportions, outlines, shades and palettes stay. The examples „Mockups” and „Plan of a user-interface change” stay, as D-38 requires.
  A sentence is removed only when it stands elsewhere: in a binding sentence of a decision (the paragraphs before the entry's first field, never its *Verification*, *Rationale* or *Rejected*), in the sentence of an invariant, in another rule of the styleguide, or in an assertion of a test of `npm test` that fails when someone breaks the sentence; that place must cover at least the same cases, so a rule in the section of one screen does not stand for a sentence about all screens. For the mere reason that a state does not apply to a control the kitchen-sink page is enough (D-45). A sentence that only lists the state of the code goes too, unless a change of the code against it would be a fault. Code, a stylesheet and a comment are no place. A sentence with no place found stays; it may be written shorter where every requirement, every case and the reason are kept (WAY-312). *Good* and *Bad* lines are held to the same criteria. A binding sentence of a decision this section's *Read* does not give may still be the place: search the log, read that entry whole and name it in the report as a reach.
  The headings of all rules stay word for word, every rule keeps its four fields, and *Decision* and *Invariant* keep their values, since the identifiers lead the reader to the sentences that left. Before a removal search the words of the sentence and the name of the rule in `src/`, `tests/`, `scripts/`, `foundations/`, `.claude/skills/` and `.agents/skills/`: where something points at that sentence of the styleguide as its source, the sentence stays. The sections whose heading begins with "The screen " or "The list of accounts" do not change.
  Every removed sentence goes, quoted word for word, with its rule and its place (identifier, rule heading, or test file with the name of the case, or "state of the code"), into the list `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/removed-sentences.md`, kept outside git, which this slice continues. The list is searched, not read whole. A sentence of the styleguide that it names as the place of a removed one is not removed, and is shortened only with its cases kept. The report says the length of the whole file and of the general rules, in Unicode characters, before and after the slice; 110 000 characters of general rules is only a direction, never a ground for a removal.
- **Change:** `guidelines/styleguide-browser-view.md`
- **Read:** `guidelines/styleguide-browser-view.md:1-11` header and When to read ·
  `guidelines/styleguide-browser-view.md:1595-1728` Program editor and the editing of a rule, Hints of the tutorial, The style of the mage and of the wolf ·
  `guidelines/styleguide-browser-view.md:1969-1993` Examples, Where in code ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:34-39` item 4 of To do ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:49-51` item 8 of To do ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:53-57` Acceptance criteria ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:66-71` the question on which sentence may be removed ·
  `.the-way/product-guidelines/template.md` ·
  `.the-way/product-guidelines/styleguide/template.md` ·
  `.the-way/foundations/decisions.md:10479-10534` WAY-312 ·
  `foundations/part_map.md:144-161` agent-workflow ·
  `foundations/decisions.md:59-199` D-04 ·
  `foundations/decisions.md:5412-5425` D-38 ·
  `foundations/decisions.md:5446-5471` D-40 ·
  `foundations/decisions.md:5488-5507` D-42 ·
  `foundations/decisions.md:5524-5543` D-44 ·
  `foundations/decisions.md:5545-5558` D-45 ·
  `foundations/decisions.md:9957-10012` D-93 ·
  `foundations/decisions.md:4706-4752` D-265 ·
  `foundations/decisions.md:5959-5973` D-279 ·
  `foundations/decisions.md:5084-5099` D-286 ·
  `foundations/decisions.md:11390-11452` D-288 ·
  `foundations/decisions.md:11471-11501` D-293 ·
  `foundations/decisions.md:11531-11555` D-295 ·
  `foundations/decisions.md:11627-11639` D-301 ·
  `foundations/decisions.md:12001-12016` D-302 ·
  `foundations/decisions.md:11641-11652` D-303 ·
  `foundations/decisions.md:11670-11739` D-305 ·
  `foundations/decisions.md:12061-12140` D-308 ·
  `foundations/decisions.md:5975-5994` D-396 ·
  `foundations/decisions.md:15969-15988` D-482 ·
  `foundations/decisions.md:10163-10193` D-491 ·
  `foundations/decisions.md:5996-6013` D-499 ·
  `foundations/decisions.md:6030-6047` D-501 ·
  `foundations/decisions.md:11774-11796` D-516 ·
  `foundations/decisions.md:16089-16100` D-525 ·
  `foundations/decisions.md:16145-16160` D-529 ·
  `foundations/decisions.md:16177-16197` D-536 ·
  `foundations/decisions.md:10195-10210` D-547 ·
  `foundations/decisions.md:11798-11824` D-811 ·
  `.claude/skills/loop2-scene-art/SKILL.md:1-108` the opening and The order of steps
- **Model:** same — each removal is a judgement whether another text covers every case of a sentence, and a wrong one drops a requirement that no test guards
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `python -B .the-way/instruction-files/check_instructions.py` · `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_guideline_tables.py`, in the background, with at least 5 GB of memory free and at most 2 test processes at once · `git diff -U0 HEAD -- guidelines/styleguide-browser-view.md` read whole (against the slice's base once committed): each removed line answered by an entry of the list or by a shorter sentence, no `### ` line removed or changed, no hunk outside the sections of this slice
- **Depends on:** Slice 8

### Slice 10 — comments of the kitchen-sink page that point at reasons the styleguide no longer holds

- **Goal:** In `src/browser/kitchen-sink/` a comment that says the reasons why a state does not apply stand "in the words of the styleguide's rule" no longer points at the styleguide where, after slices 2 and 3 shortened „States of shared controls”, the reason stands on the page alone; the reasons themselves, the texts the page shows and the numbers of decisions in the comments stay. At the plan's base five comments say so: one in `run-control-samples.tsx`, one in `sample-parts.tsx` and three in `tile-kind-samples.tsx`. For each the slice compares the reasons it heads with the rule as it now stands; a comment whose reasons all still stand in the rule stays. Comments that name the rule „States of shared controls” for its list of the seven states stay true and stay. Nothing but comments changes in `src/`.
- **Change:** `src/browser/kitchen-sink/run-control-samples.tsx` · `src/browser/kitchen-sink/sample-parts.tsx` · `src/browser/kitchen-sink/tile-kind-samples.tsx`
- **Read:** `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:48-48` item 7 of To do ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:53-57` Acceptance criteria ·
  `guidelines/styleguide-browser-view.md` ·
  `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/coding-browser-api-client.md` ·
  `src/browser/AGENTS.md` ·
  `foundations/part_map.md:3-35` browser-view ·
  `foundations/decisions.md:542-555` D-32 ·
  `foundations/decisions.md:5545-5558` D-45
- **Model:** cheaper
- **Risk:** none
- **Checks:** `git grep -n -i -E "styleguide" -- src/browser/kitchen-sink`, each hit read against the rule · `git diff` of the three files, showing changed comment lines alone · `node node_modules/prettier/bin/prettier.cjs --check --no-config --no-editorconfig --ignore-path .gitignore src/browser/kitchen-sink/run-control-samples.tsx src/browser/kitchen-sink/sample-parts.tsx src/browser/kitchen-sink/tile-kind-samples.tsx` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 3

### Slice 11 — the rule „What a general rule holds”, the limit of D-931 and its test

- **Goal:** The styleguide has, right after „Sections of screens”, the last rule the template requires, a general rule headed `What a general rule holds`, with *Decision* D-931 and *Invariant* `none`. It says when a sentence of a general rule may be removed, as item 4 of the task's *To do* gives it, and what may be added: only a requirement that stands in none of those places and lists no state of the code, while a rule a second screen takes still moves to the general rules (WAY-422). It gives none of the numbers of the limit and points to D-931. This carries Settlements to record, row 2.
  A new test in `tests/quality/` runs in `npm test` and fails when the length of the whole `guidelines/styleguide-browser-view.md` passes the limit, counted in Unicode characters with an end of line as one character. It names the sentence of D-931 with a line `decision:` and no invariant. Its message gives the length and the limit and says what to do: first remove what is repeated, by the rule „What a general rule holds”, and only when no repetition is left raise the limit by a change of D-931, with a reason; it forbids moving rules out of the repository. A control case on made-up text shows that a file at the limit passes, a file one character over fails, a letter outside ASCII counts as one and CRLF as one. The test is written first and seen failing with a limit below the length.
  D-931, which the foundation step wrote as Foundation entries, row 1, with the limit of 170 000 characters, agrees with the finished file: where the finished file leaves fewer than 7000 characters below 170 000, the limit in D-931, in the quoted sentence and in the test is the finished length plus 7000. The *Verification* of D-931 no longer gives for an agent to compare the part the test now holds.
  The slice closes the shortening of slices 2 to 9, which kept in `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/removed-sentences.md` each removed sentence with the place it stands in now: every place in the styleguide that the list names still stands in the finished file with the same cases, and a sentence whose place has gone comes back. The report gives, for the description of the request, the length in Unicode characters of the general rules (the whole file but the sections whose heading begins with "The screen " or "The list of accounts"), of the whole styleguide and of the five files `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md` and `guidelines/coding-browser-api-client.md`, at the base 238c6ce5657765d2bdbc53707fd464b41335db56 and finished.
- **Change:** `guidelines/styleguide-browser-view.md` · `tests/quality/test_styleguide_length.py` · `foundations/decisions.md`
- **Read:** `guidelines/styleguide-browser-view.md:331-344` States of shared controls, its opening ·
  `guidelines/styleguide-browser-view.md:807-914` The kitchen-sink page, The drawings page, Sections of screens ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:34-47` items 4 to 6 of To do ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:49-51` item 8 of To do ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:53-57` Acceptance criteria ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:66-71` the question on which sentence may be removed ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:78-83` the question on the growth of the styleguide ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:123-124` Settlements to record, rows 1 and 2 ·
  Foundation entries, row 1 ·
  `.the-way/product-guidelines/template.md` ·
  `.the-way/product-guidelines/styleguide/template.md` ·
  `.the-way/foundations/decisions.md:10479-10534` WAY-312 ·
  `.the-way/foundations/decisions.md:10260-10339` WAY-168 ·
  `.the-way/foundations/decisions.md:10536-10583` WAY-422 ·
  `.the-way/elements/decisions/skill/SKILL.md` ·
  `.the-way/elements/decisions/template.md` ·
  `foundations/decisions.md:5331-5334` the section Look of the browser view ·
  `foundations/decisions.md:5412-5425` D-38 ·
  `foundations/decisions.md:5545-5558` D-45 ·
  `foundations/decisions.md:919-936` D-425 ·
  `guidelines/testing.md` ·
  `guidelines/coding.md` ·
  `tests/quality/test_function_and_file_size.py` ·
  `foundations/part_map.md:79-131` build-tools ·
  `foundations/part_map.md:144-161` agent-workflow
- **Model:** same — writes a binding rule and checks every place the removed sentences rely on
- **Risk:** none
- **Checks:** the new test, seen failing first, then passing: `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_styleguide_length.py` · `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_guideline_tables.py` · `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_quality_invariants.py`, for the form of the new Python file, each in the background, with at least 5 GB of memory free and at most 2 test processes at once · `python -B .the-way/elements/common/foundation_check.py` · `python -B .the-way/instruction-files/check_instructions.py` · the headings of the styleguide at the base and now compared by a script: the new one alone is added, none is gone
- **Depends on:** Slice 1 · Slice 9 · Slice 10 · Foundation entries, row 1

## Coverage

| What the task requires | Slices or entries |
|---|---|
| To do 1: tables without padding in all `guidelines/*.md` | Slice 1 |
| To do 2: `.prettierignore` and its place in the part map | Slice 1 |
| To do 3: the test that padding does not return | Slice 1 |
| To do 4: the general rules shortened, „States of shared controls” first | Slices 2 and 3, then 4 to 9; together they cover every line outside the sections of screens |
| To do 5: the rule „What a general rule holds” | Slice 11 |
| To do 6: D-931 and its test | Foundation entries, row 1 · Slice 11 |
| To do 7: comments of the kitchen-sink page | Slice 10 |
| To do 8: removed sentences with their places, lengths before and after | the list kept by slices 2 to 9 · Slice 11 for the lengths and the check of the places; the orchestrator puts both into the description |
| Acceptance: only comments change in `src/` | Slice 10; no other slice changes `src/` |
| Acceptance: about 110 000 characters of general rules, or the larger number reported | Slices 2 to 9 · Slice 11 |
| Acceptance: headings that are pointed at stay | Slices 2 to 9 keep every heading · Slice 11 checks it |
| Settlements to record, row 1 | Foundation entries, row 1 · Slice 11 |
| Settlements to record, row 2 | Slice 11 |
| Settlements to record, row 3 | Slice 1 |

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| D-931 is written before the slices with 170 000, and slice 11 changes the number only if the finished file leaves less than 7000 | the entry written in slice 11, once the length is known | one more edit of the entry; after a fix of the review the length is measured again and the number checked once more by the orchestrator |
| The general rules are shortened in eight slices, one after another, cut by the decisions their sentences rest on | one slice for each rule, or one for the whole | too few: an agent past the reading limit; too many: the same decisions read again |
| Slices 2 to 9 may be measured by ranges of the styleguide; each agent reads its own sections and searches the rest of the file for a sentence said twice | the whole styleguide in each *Read*, with about twice as many slices | a repetition worded differently in another rule is missed and the sentence stays, so the file is somewhat longer and nothing is lost |
| One list of removed sentences, outside git, carried from slice to slice | each slice's own report alone | two rules could each lose a sentence because the other holds it |
| *Decision* and *Invariant* of a shortened rule keep their values, and all headings stay | the identifiers pruned with the sentences | a few hundred characters |
| The separator line may stand with or without spaces around `---` | one form forced in all seventeen files | eight files changed for no shorter text, or two forms side by side |
| `guidelines/*.md` in slice 1 counts as one path pattern, since one script rewrites the files as a unit and none is edited by hand | the guidelines and the test in two slices | none known; slice 1 stays reviewable by the script that compares the content |
| Two test files, one for the tables and one for the length | one file for both | a small repeat in reading the files |
