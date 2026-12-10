# Findings of the reading of the neighbouring decisions (correction 1), in the reviewer's words

## Findings

### Critical

none

### Important

1. **The lines of a bracket take the text role `text-label`, which D-40 — rewritten by this change —
   gives to words alone, and D-279, cited for it, does not cover them.**
   - Places: `src/browser/program-panel.css:774-777` (`.condition-bracket`, the line at the left of
     a bracket in the window, `var(--text-label)`); `:436-438` (`.rule-line-cell + .rule-line-cell`,
     the line of a bracket's column in a rule's row and a group's header, `var(--text-label)`);
     `:808-814` (`.condition-deep`, the top and bottom lines of a list past the fourth, which with its
     left line draw „[”, `var(--text-label)`). The same column on the list holds „(” in the colour of
     the condition: `:431-434` (`.rule-line-cell.opens { color: inherit }`) under `:354-357`
     (`.rule-condition { color: var(--text) }`), `src/browser/view/rule-list.tsx:297-311`. The
     styleguide the change writes: `guidelines/styleguide-browser-view.md:1498-1500` („Kolumna
     nawiasu ma po lewej linię … w `text-label`, jak nawias w oknie (D-279); przy jego pierwszym
     warunku stoi w niej „(” w kolorze warunku”) and `:1688-1693` („Nawias … z linią po lewej w
     `text-label`, w kolorze słów łączników obok (D-279) … głębokość pokazują linie w `text-label` u jej
     góry i dołu”); the comments `program-panel.css:395-398`, `:714-717`, `:785-787`.
   - What is wrong: D-40, as this change rewrote it (`foundations/decisions.md:5107`), gives
     `text-label` „the name of a field or section, a date, or a word joining conditions, or a
     condition to an action, „i”, „lub” or „→””, and its new *Rationale* sentence accepts only that
     „`text-label` stands at words that are no name of a field and no date” (`:5123`). D-40 names
     every use of a text role at something that is no text one by one („though it is no text”, its
     paragraphs 2 and 3; „Accepted with it: a role of the kind text stands at something that is no
     text”), and its *violates* list holds the pattern of a role used for a line outside its meaning
     („`condition-unmet` used for the line between two sections”). A line of a bracket is in none of
     them. The code and the styleguide lean on D-279 instead, but D-279 gives a frame or a bar „drawn
     at a text to set it apart” „the colour of that text” (`:5598-5601`), and its *violates* example
     is a bar in one text role beside a sentence in another („the bar of the answer in
     `text-secondary` beside its sentence in `text`”). On the list the bracket's line stands in the
     column whose first line is „(” in `text`, and what it sets apart are the bracket's conditions,
     in `text`; by D-279 it would take `text`, not the colour of the words of the following lines.
     The top and bottom lines of a deeper list stand at no text at all: they draw a shape. The
     styleguide thus states D-279 more broadly than D-279 does („w kolorze słów łączników obok”), and
     the code gives a text role a use that the entry the change rewrote does not give it — the rule
     "Each role in its meaning" (`guidelines/styleguide-browser-view.md:62-66`) asks such a use to go
     through its decision first.
   - Why it matters: the player sees nothing wrong today. The cost falls on the next task in the
     queue, which writes the colour roles (task 2, screen Postać and colour roles): its agent reads
     D-40 and D-279 for the meaning of `text-label` and finds no line of a bracket in either, so it
     either "fixes" the line or carries the gap on, and its review can stop on it — the very
     question the review of the whole change set aside as taste. A changed value of `text-label`
     also moves these lines with no entry saying it should.
   - Evidence: the lines above; the binding sentences and the *Rationale* of D-40 and D-279 quoted
     above. No test holds the colour of any of these lines (`grep` of `tests/` for
     `condition-bracket`, `rule-line-cell`, `condition-deep` with a colour: none).
   - What would meet it: either D-40 gets, through `the-way-record-decision`, a clause naming the
     line of a bracket of a condition — in the window, in a rule's row and a group's header, and the
     top and bottom lines of a list past the fourth — in `text-label`, with its „Accepted with it”
     (a text role at a line, so a change of that role's value moves it), shown in the request as the
     cycle's words; or the lines take the colour of the text D-279 points to (`text`, or
     `currentColor` of the bracket's conditions). Either way the styleguide's two sentences stop
     citing D-279 for the colour of the words beside the line.
   - Contradiction: yes — D-40 (its first paragraph and *Rationale* as this change rewrote them, and
     the styleguide rule "Each role in its meaning" that rests on it) and D-279 (its binding sentence
     „takes the colour of that text”, cited by the code for a line that does not stand at a text of
     that colour).

### Minor

1. **The new part of D-40's binding sentence — „i”, „lub” and „→” in `text-label` — has neither a test
   nor an example.** D-40's *Verification* (`foundations/decisions.md:5118-5120`) still holds
   „the date of a row written in `text-label`” and nothing on the words of a connective; no test of
   `tests/view/` reads the colour of `.condition-connective`, `.rule-line-cell` or `.rule-arrow`
   (`grep` above; `tests/view/condition-lines.test.mjs` and `tests/view/rule-editor.test.mjs:251`
   read their text only). The base gave this part nothing, so WAY-419 does not make it blocking; but
   task 2 changes the colour roles next, and moving these words to another role would fail no check.
   A complies example („the words „i”, „lub” and „→” of a rule's row in `text-label`, the condition in
   `text` and the action in `text-strong`”) or a test through the real stylesheet would hold it.

### Out of scope

1. **The combat paragraph writes „Mam co najmniej” without its item.** Beyond the task: creature
   rules keep one condition and the data give none of them this kind. `src/browser/view/combat-line.ts:60-69`
   (`conditionText`) names an item only for `hereBelow` and `itemBelow`; the change added
   `itemAtLeast` to the type `Condition` that creature rules share
   (`src/browser/sim/data/creatures.ts:6`), so a creature rule with it would read „Mam co najmniej 5
   szt.” with no item, and with no decimal comma or „·” unlike the rule sentence of
   `src/browser/view/rule-sentence.ts:60-78`. Task 7 rewrites the combat paragraph; it is the place
   to take it up.
