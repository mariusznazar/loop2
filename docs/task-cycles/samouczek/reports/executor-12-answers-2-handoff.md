# Handoff: executor of slice 12, answers to the two questions of your second report, task samouczek

Your stage, boundary and rules are those of `reports/executor-12-handoff.md`.

## Q1: way b

*To do* 1 settles it: „Każda podpowiedź leży w ramce nad ekranem, przy elemencie, którego dotyczy, nad tym, co stoi obok, i niczego nie przesuwa; zakrywa część tego, co pod nią, aż jej chwila minie albo gracz ją zamknie „✕” (pytanie 9). […] To, nad czym ramka leży, jest poza zasięgiem klawiatury i myszy, dopóki ona stoi”; the answer to question 9 accepts that in the phone layout the frame covers controls under it until „✕”. Way a moves the areas, against „niczego nie przesuwa”. The words „nothing outside its area” are the plan's Choice C14, which yields where a stack is taller than its area: such a stack lies over what stands below its area on the same screen, and the controls it lies over are out of reach too. It still never covers the menu bar, the row of warnings, the header of the screen of a map run or another frame, and never scrolls the page to the side. Say so in the styleguide's rule „Hints of the tutorial” in place of the words that forbid it, hold it with a case in `tests/view/hint-frame.test.mjs`, seen failing, and walk it at 360 px.

## Q2: yes

`src/browser/view/rule-list.tsx` is added to your *Change*: replace the call with `focusClearOfHints` as you recommend, adding no line to `RuleListView`, with a case in `tests/view/hints-program-panel.test.mjs`, and widen the new sentence of the styleguide.

Commit by path, run your focused checks, the view test files that drive what you change, and the size and quality checks, and write `.runs/task-cycles/samouczek/reports/executor-12-report-3.md` with the sections of the method.
