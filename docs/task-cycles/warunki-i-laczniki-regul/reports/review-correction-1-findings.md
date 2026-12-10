# Findings of the review of correction 1, in the reviewer's words

## Findings

### Critical

none

### Important

1. **Remark 4a is not made: the tutorial hint still lies over the header of the first group.**
   - Place: no change in the range; the place the styleguide gives the stack of the program column,
     `guidelines/styleguide-browser-view.md:1788-1793` („w jednym stosie w kolumnie programu, tuż pod
     nagłówkiem kopii … przed „sprawdzane od góry”, na liście reguł”), and the state the correction
     report shows itself at 1280 × 720 (`reports/correction-1-report.md:87-99`): hint 5 over
     „sprawdzane od góry” and the first lines of the header of group 1, the last line of the header,
     „lub Temperatura poniżej 36,5 °C”, showing under the frame's lower edge, cut off from the group's
     name.
   - What is wrong: the remark says „the tutorial hint covering the header of the first group … — fix
     both in this request, not as a task. Both are small and something on screen is broken; show each
     before and after on a screenshot.” The correction changed nothing of it and shows no "after"; it
     goes back to the human in the request. The ground the dispatch gives for that — D-482 binds that a
     hint moves nothing and covers what lies under it, and the remarks carry no change of it — holds
     against the way (a) of the correction's question 1 (the stack taking height pushes the list,
     against D-482's binding sentence), not against the remark: the way (b) of the same question, the
     stack over the head of the column with its lower edge at the start of the list, keeps D-482's
     binding sentence word for word („lies in a frame over the screen, at the element it speaks of, and
     moves nothing; it covers a part of what lies under it”) and changes only the place the styleguide
     rule "Hints of the tutorial" gives, a guideline this very correction changes elsewhere. So the
     remark can be met without a change of D-482; which way, and at what cost (way (b) covers „Zapisz w
     programie”, which hint 8 names), is a choice inside the remark, not a reason to leave it unmade.
     The header the hint cuts is also this task's own work: a group's condition standing on several
     lines is what makes the last line show under the frame.
   - Why it matters: the human asked explicitly for this fix in this request and not later; the
     request would come back with the same screen the remark calls broken, and the decision the human
     already took is put before them a second time.
   - Evidence: `git diff 1c39bdd2..3754a801 --stat` touches no file of the hints
     (`src/browser/styles.css`, `src/browser/view/program-panel.tsx`, the styleguide rule "Hints of the
     tutorial"); the correction report's "Defects left uncorrected", second item, and its question 1.
   - What would meet it: a way chosen among (a) and (b) of the correction's question 1 (or another that
     uncovers the header), made with its before and after screenshots — or the human's own word, in
     place of the orchestrator's, that the remark is withdrawn.
   - Contradiction: no

### Minor

1. **D-40's shortened binding sentence reads with an unclear "each".** `foundations/decisions.md:5107`:
   „Each of the five stands as text on the backgrounds `page`, `panel`, `highlight`, `rule-winning`,
   `rule-running` and `hint`, each written with `text`.” The old wording, „and `text` is the text each
   of these backgrounds is written with”, said plainly that `text` is the text written on each
   background; the new trailing „each written with `text`” can be attached to the five text roles as
   well as to the backgrounds. A reader resolves it to the backgrounds, since the other reading makes no
   sense, so no rule is read wrongly today; the shortening was made only to keep 600 binding words.
   A wording such as „…and `hint`, `text` being the text each of them is written with” would keep the
   old meaning at about the same count.
