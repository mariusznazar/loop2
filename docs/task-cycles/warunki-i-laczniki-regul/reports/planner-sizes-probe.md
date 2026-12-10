# Planner probe: sizes of functions and files at the base 2db16d16

Run from the main checkout of the repository (its node_modules, since the worktree has none; nothing written there), ESLint with the two size rules of D-425, max-lines 1 and max-lines-per-function 120, so that each file reports its size; lines counted without comments and blank lines. Command:

```sh
cd <main checkout> && node --input-type=module -e "<ESLint with max-lines 1, max-lines-per-function 120, skipBlankLines and skipComments, typescript-eslint parser for .ts/.tsx>" <worktree> <files>
```

Output (file:line KIND size name):

```text
src/browser/sim/types.ts:2 FILE 335 
src/browser/sim/program.ts:2 FILE 660 
src/browser/sim/programs.ts:2 FILE 715 
src/browser/sim/understanding.ts:2 FILE 525 
src/browser/sim/previous-programs.ts:2 FILE 173 
src/browser/sim/data/conditions.ts:2 FILE 145 
src/browser/view/program-editor.ts:2 FILE 793 
src/browser/view/rule-list.tsx:27 FILE 645 
src/browser/view/rule-list.tsx:578 FN 198 Function 'RuleListView'
src/browser/view/rule-panel.tsx:25 FILE 727 
src/browser/view/rule-panel.tsx:676 FN 182 Function 'RulePanelView'
src/browser/view/rule-window.tsx:14 FILE 322 
src/browser/view/end-window-lines.ts:7 FILE 187 
src/browser/view/chronicle-entries.ts:9 FILE 386 
src/browser/view/combat-line.ts:2 FILE 132 
src/browser/view/status-row.ts:2 FILE 77 
src/browser/sim/combat.ts:2 FILE 332 
balance/describe.mjs:8 FILE 81 
src/browser/view/program-panel.tsx:24 FILE 775 
src/browser/view/program-panel.tsx:523 FN 144 Function 'RunHead'
src/browser/view/program-panel.tsx:703 FN 173 Function 'ProgramPanelView'
src/browser/view/program-panel-acts.ts:10 FILE 65 
```
