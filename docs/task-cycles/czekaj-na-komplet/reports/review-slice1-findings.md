# Findings of the review of slice 1 (blocking, in the reviewer's words)

## Important (1, blocking)

1. **D-447: the new binding part about the tutorial has no test, no pair and no mention that it is
   unchecked (WAY-419).** `foundations/decisions.md:5246` adds „It … is not … one at which the steps
   of D-520 stand” and *Relations* adds `narrows D-520`. *Verification* (`decisions.md:5251` and the
   lines under it) names unchecked only „how a character whose earning loop waits looks”, the place of
   the header button and the line after a stop. Whether the tutorial's steps stand at a waiting
   character is not how the character looks. Neither new pair covers it (they speak of the frame, the
   dot, „Zatrzymaj”, the work line and „Wybierz mapę →”). D-520 is unchanged and its `tests:` text
   speaks of „a character … at the camp”, a term this range widens to the waiting character, so a
   reader takes the opposite behaviour for tested. A change that starts the steps at a waiting
   character would be seen by nothing here. Fix: name the part in D-447's *Verification* (for example
   „… or that no step of D-520 stands at it”), or add it to the pair.

