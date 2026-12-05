# Handoff: executor of slice 12, answers to your five questions, task samouczek

Your stage, boundary and rules are those of `reports/executor-12-handoff.md`. The plan's section of your slice now holds the files named below in its *Change*. Your proposal `reports/executor-12-proposal.patch` is yours to take up, as far as these answers go with it.

## Q1: yes

`src/browser/view/rule-panel.tsx` and `src/browser/program-panel.css` are added to your *Change*: the header, the sentence of D-302 and the handler of a pick stand in the former, and „moves nothing” (D-482) needs the latter.

## Q2: change the expected element of the case on Programy

The placing is the plan's Choice C12 and the styleguide's rule „Hints of the tutorial”: right under the header of the window and the sentence of D-302, over its fields; the header is the row that holds the heading and „✕”. The case asks for the heading inside that row, a narrower reading no source gives. Change its expected element to the header row, and nothing else of the case.

## Q3: change the case of hint 8 as you recommend

It contradicts the requirement, which these passages settle: *To do* 1: „Podpowiedź 5: dwie reguły liczy się w całej kopii, we wszystkich grupach, razem z regułą dopisaną przez grę (D-123)” — so hint 5 stands too; D-482: a hint that has been shown does not come back; *To do* 1: „Podpowiedź 8: zmiana kopii to każda zmiana, po której kopia różni się od swojego programu — ta sama miara co linia „Niezapisane zmiany w kopii.””. Each way in a fresh page, asserting on the frame of hint 8 alone, the undoing edit one that leaves the copy equal to its program by that measure.

## Q4: yes

The case of `tests/view/end-question.test.mjs` keeps what D-324 asks of the place of the question and compares the list without the place of the stack, which *To do* 1 puts there and which takes no height. The file is added to your *Change*.

## Q5: way a

*To do* 1 settles that what lies under a frame stays out of reach: „To, nad czym ramka leży, jest poza zasięgiem klawiatury i myszy, dopóki ona stoi […] a „✕” ramki jest w zasięgu klawiatury, myszy i dotyku.” The styleguide's rule „Focus does not fall to the page” stands too. So take your fix of `useCoverBelow`, and where the row that is to get the focus lies under a frame, give the focus to that frame's „✕”. Hold it with a case, seen failing, and write the sentence into the styleguide's rule „Hints of the tutorial”. `src/browser/view/controls/react-hint.tsx`, `tests/view/hint-frame.test.mjs`, `tests/view/hints-program-panel.test.mjs` and `guidelines/styleguide-browser-view.md` are added to your *Change*.

## Further

- Your own-work check names a doubt: „+ reguła” commits the edit, which draws the stack with no window, before the window opens, so a frame the window then covers whole may already count as stood. Choice C18: „a frame counts as having stood only while some part of its box lies outside the window's box, so a frame the window covered whole through its moment spends nothing”. Reproduce it or show it cannot happen, and correct it where it does.
- `tests/view/account-screen.test.mjs` fails on your base on one case (around line 4428: after „Zakończ” and the answer one more `saveGame` waits). Find the cause. Where it is the save that D-207 now asks right after a hint comes to count as shown, bring the case to that requirement without weakening what it holds, and say which hint it is; where it is a fault of the product, correct it. The file is added to your *Change*. Run the other test files of the view that drive saving or the screens you or slices 8 and 10 changed, one file at a time, and name any that fail; run no `npm test` with no file.
- Finish the walk on the committed build, take and publish the screenshots, and say in your second report which rows of the first walk still stand.

Write `.runs/task-cycles/samouczek/reports/executor-12-report-2.md` with the sections of the method.
