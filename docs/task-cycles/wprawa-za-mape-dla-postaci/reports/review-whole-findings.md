# Findings of the review of the whole change

The words of the reviewer (`reports/review-whole-report.md`), head `a95bc638`.

## Blocking

**I-1. No test tells the practice line of a run of a map another character completed from the line of a
run of a map its own character completed.**
Place: `src/browser/view/world-area.tsx:90` and `:116` (the reads of `run.characterSolvedMapRun` that
choose between „Wprawa w tym przejściu: …” in `text` and „Wprawa zebrana w tym przejściu, która nie
wejdzie do umiejętności: …” in `text-secondary`); tests `tests/view/world-area.test.mjs` (its
`solvedSent` gives every character the map, so `solvedMapRun` and `characterSolvedMapRun` are both
true) and `tests/view/trip.test.mjs` (its new `solvedByAnotherSent` case checks only the D-215
sentence, not the practice line).
What is wrong: *To do* 4 requires that „przejście mapy rozwiązanej przez inną postać, a nie przez tę,
nie ma tego zdania i pokazuje zwykłą linię „Wprawa w tym przejściu: …”", and D-201 as the change
writes it binds the unpaid line to „a manual run of a map its character has already completed”. The
code does this today (the author's walk saw it in the browser), but no test holds it: every view test
that draws the practice line draws it on a run where the account's mark and the character's mark
agree. A change that reads the account's mark there again — exactly the behaviour before this task —
passes the whole view suite.
Why it matters: that regression shows a player whose second character is being paid on a map the first
one solved the words „która nie wejdzie do umiejętności”, in grey, over practice the run does pay —
the player reads that the run earns nothing and may stop it. It is the one visible half of D-489 on
the screen of a run, and no later review or gate run would see it break.
Evidence: probe `reports/review-whole-probe-practice-line.diff` (both reads in `world-area.tsx`
switched to `run.solvedMapRun`) built on a worktree of the head, then `node --test
"tests/view/*.test.mjs"`: exit 0, 2241 of 2241 pass
(`reports/review-whole-probe-practice-line-result.txt`).
Fix that would close it: a case in `tests/view/world-area.test.mjs` (or the run-screen test that
already checks roles through the real stylesheet) for a run sent on a map the account solved and its
character has not completed — the line „Wprawa w tym przejściu: …” in `text`, no `unpaid` class —
beside the existing case of a map the character completed.
Contradiction: no

## Minor, within the task

**M-1 (within the task). The character's list and the run's mark are named `solvedMaps` and
`characterSolvedMapRun`, the word the glossary gives to the account's maps.**
Place: `src/browser/sim/types.ts:628` (`Character.solvedMaps`), `src/browser/sim/types.ts:503`
(`characterSolvedMapRun`), and the keys of the same names in the saved document
(`src/browser/sim/saved-game.ts:629`, `:1455`).
What is wrong: the glossary's „solved map” is a map any character of the player completed
(`foundations/glossary.md:148`), and `GameState.solvedMaps` keeps that meaning, while
`Character.solvedMaps` holds the maps one character completed itself — the foundation and the
type's own comment call them „completed”. The same key now means two things one level apart in the
same document (`game.solvedMaps` and `game.team.characters[i].solvedMaps`), and `characterSolvedMapRun`
reads as „the character's run of a solved map”, the meaning the old `solvedMapRun` had.
Why it matters, and when: a reader of the save, of the play skill or of the loader can take one list
for the other. A rename now costs little: no saved game of version 20 exists anywhere yet, so the
rule of `guidelines/coding-saved-game.md` ("Wersja podnoszona razem z kształtem") lets the test document be
rewritten without another raise. After the merge deploys, the same rename needs version 21 and
discards every save again. Left as is, nothing breaks; the names stay.

**M-2 (within the task). D-189's *Rationale* keeps a sentence whose point moved to D-214.**
Place: `foundations/decisions.md`, D-189 *Rationale*, the sentence „What decides that a map run is a
manual map run of a solved map is the state of the map when the map run starts, so a „Restart” after
the completion that solved the map is already one: a restart is a map run the player starts, and the
map is then solved.”
What is wrong: in the base the sentence justified why a restart after the solving completion pays no
practice; D-189 no longer speaks of practice for a manual run (that went to D-489), and D-214 now carries
the rule for a restart by the character's completion with a rationale of its own. The sentence is not
false — the account's mark still binds at the start — but it no longer supports anything D-189 says,
and the definition's rule for this task moves *Rationale* with the sentence it backs.
Why it matters: low; a reader of D-189 looks for a binding sentence this rationale explains and finds
none.

**M-3 (within the task). The no-throw sweep's precondition list does not name the new places.**
Place: `tests/sim/saved-game.test.mjs:5988` and the precondition loop below it, „no value a document can
hold, at any place of it, throws out of the load”.
What is wrong: the sweep walks every key of `DOCUMENT`, so today it does reach
`game.team.characters.N.solvedMaps`, their items and `game.run.characterSolvedMapRun`, and the case
passes. Earlier version raises each added their new places to the list of places the sweep must reach
(`game.hints…`, `…gear.back`, `game.run.minutesByAction.drop`); this one does not. A later rewrite of
`DOCUMENT` that gives every character an empty list, or drops the manual map run, would quietly stop the
sweep from reaching the new character-list items or the run's mark, and no assertion would say so.
Why it matters: low; the refusals themselves stay covered by the `CRAFTED` entries. Two lines
(`"game.team.characters.0.solvedMaps.0"`, `"game.run.characterSolvedMapRun"`) would keep the
sweep's reach checked.
