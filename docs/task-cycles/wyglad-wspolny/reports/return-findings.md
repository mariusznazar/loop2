# Findings of the review of the return step

In the reviewer's words, cut from `reports/review-return-report.md`: the blocking finding. Its Minor findings are not fixed; they go to the request's list.

## Important

### 1. D-343 says every filter of the chronicle is a rounded pill, while in the phone layout the code draws each as a 48 px button with the corners of a button

**Anchor:** `foundations/decisions.md:12896` (binding sentence) and `foundations/decisions.md:12910` (*Verification*); code `src/browser/styles.css:1205`, `src/browser/styles.css:1244-1247`; test `tests/view/shared-controls.test.mjs:1722-1737`.

**Do wklejenia:** The new sentence of D-343 makes every filter of the chronicle „a rounded pill of the shared button with its text at 12 px”, with no layout named, but in the phone layout the stylesheet turns the pills into buttons of the touch target's height with the corners of `--radius-control`, and a test asserts it. The sentence needs the qualification of the computer layout, or a clause for the phone layout.

**Dlaczego to zgłaszam:** The return step rewrote D-343's binding sentence from „a row of filter buttons in the look of the pace buttons” (true in both layouts: the pace buttons also grow to 48 px on a phone) to „each a rounded pill of the shared button with its text at 12 px, the picked one in the look of the picked pace button (D-130)”. The code holds that only in the computer layout:

- `src/browser/styles.css:984-989` — `.button.filter-pill` with `border-radius: 1lh`, `font-size: var(--font-size-pill)` (12 px, `src/browser/tokens.css:78`): the pill, computer layout.
- `src/browser/styles.css:1205` — in `@media (width < 1280px)` `.button.filter-pill` takes `min-height: var(--touch-target-min)` (48 px).
- `src/browser/styles.css:1244-1247` — in the same block `.button.combiner-pill, .button.filter-pill { border-radius: var(--radius-control); }`; the comment above the variants (`src/browser/styles.css:945-946`) says „In the phone layout … the pills become buttons”.
- `tests/view/shared-controls.test.mjs:1722-1737`, test „the close variant has no frame, and a pill takes the corners of a button in the phone layout” — asserts `radius` = `var(--radius-control)` for `filter-pill` at the phone media; its comment names the break it catches as „the pill kept small on a phone with its round shape instead of becoming a button”.
- The task settles this look: *To do* 4, third bullet, „przełącznik „wszystkie / którykolwiek” i filtry kroniki, które z małych pigułek stają się na telefonie przyciskami 48 px”, under Q7, question 3, way a; the styleguide says the same (`guidelines/styleguide-browser-view.md:1002-1006`, „filtry kroniki, które z pigułek stają się przyciskami”).

So the decision states the look more broadly than the code makes it, without the qualification of a layout — the case WAY-263 grades Important for an entry the change itself writes. A reader of D-343 who works on the phone layout of the chronicle (a later task of the plan rebuilds the screen of a map run) reads that the filters stay pills on a phone and would „fix” the code back to a pill of about 20 px, under the touch target of D-396 and against the settled Q7 answer. The *Verification* clause („the seven filter buttons as rounded pills”) carries the same unqualified claim. The words „with its text at 12 px” stay true in both layouts (the phone block does not change `--font-size-pill`).

A fix within this entry: „… stands a row of filter buttons, each in the computer layout a rounded pill of the shared button with its text at 12 px, the picked one in the look of the picked pace button (D-130), …”, and in *Verification* „as rounded pills in the computer layout”; or one clause that in the phone layout each stands as a button of the touch target's height (D-396).

Contradiction: yes — D-343 as this step writes it, against what the code does under the task's Q7, question 3, way a (*To do* 4).
