# Handoff — slice 7, executor

The person who requested the cycle has delegated intermediate choices to the orchestrator; you never ask the human.

- Worktree (work from its root): .runs/worktrees/zmienne-w-funkcjach
- Method (read it whole, and a file it names only when its step comes): .the-way/task-cycle/change/SKILL.md, variant "a slice, or the retry of a slice"
- A foundation entry you write (only where your section says so) goes by the SKILL.md of its element at .the-way/elements/<element>/skill/SKILL.md.
- Commit by path on the task branch, message in English in the form of the repository's commits. Do not push.
- Spec: none. Task branch base: 3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6. Trust boundary of the task: the saved game and program-check.ts.
- Do not read .runs/task-cycles/zmienne-w-funkcjach/cycle.md, plan.md, task.md or other agents' handoffs and reports unless this handoff names them.
- Report path (write it as a file; the cycle's scripts read it): .runs/task-cycles/zmienne-w-funkcjach/reports/executor-7-report.md
- Your directory for working copies: .runs/executor-7/

## Your section of the plan (.runs/task-cycles/zmienne-w-funkcjach/plan.md:98-106)

Where a range of lines in it differs from a current range below, the current one holds; a range of code or tests may have moved with earlier slices — the identifier or name after it is the address.

### Slice 7 — the turquoise field and the turquoise underline as roles

- **Goal:** The browser view has two new roles, each a token in `src/browser/tokens.css` with its `Source:`, a line of the table of roles in the styleguide and a sample on the kitchen-sink page. Choice 7, word for word: "`variable-field` is a background, `#1f5f66`, the value of `plate-function`, with `text-strong` on it: here stands the name of a variable of a function. `variable-place` is a line, a dashed underline in a lighter turquoise read from the mockup: this thing or number of the rules can be made a variable. `plate-function` keeps its one meaning." `text-strong` on `variable-field` keeps at least 4.5:1, `variable-place` at least 3:1 against `page`, `panel` and `highlight`; where the value read from the mockup misses that, the nearest lighter one that keeps it. The rule "A line at a text takes the colour of that text" says that the underline of a place to choose is not such a line. Nothing on a screen of the game uses the roles yet: Slice 8 and Slice 11 do. Writes Foundation entries, row 22, with its test, and no other entry. The meanings of the two roles stand in D-1208 (D-40 only points there); cite D-1208, and where the invariant `design-token-contrast` names it in *Derives from*, D-1208 names that invariant in *Verification*.
- **Change:** `src/browser/tokens.css` · `src/browser/kitchen-sink/role-samples.tsx` · `tests/invariants/test_design_token_contrast.py` · `guidelines/styleguide-browser-view.md` · `foundations/invariants.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `src/browser/tokens.css:10-35` the backgrounds and the text · `src/browser/tokens.css:178-190` the plates · `.runs/task-cycles/zmienne-w-funkcjach/task.md:30-30` To do, item 3 · `.runs/task-cycles/zmienne-w-funkcjach/task.md:52-52` To do, item 13 · `.runs/task-cycles/zmienne-w-funkcjach/task.md:126-130` question M3 · .runs/refine/puste-miejsca/m2b-poprawiona.png (to be looked at; outside the repository) · `foundations/invariants.md:488-527` browser-view-token-values, design-token-contrast, design-token-sources · `foundations/decisions.md:5458-5488` D-40 · `foundations/decisions.md:5504-5524` D-42 · Foundation entries, rows 16 and 22
- **Model:** same — little to change, but its reading of about 140 000 tokens is too much for a cheaper class
- **Risk:** none
- **Checks:** first the failing pairs in the test of the contrast; then `python -B -m unittest tests/invariants/test_design_token_contrast.py tests/invariants/test_design_token_sources.py tests/invariants/test_browser_view_token_values.py`, `npm run build`, `node --test tests/view/icons.test.mjs`, a look at the kitchen-sink page (`npm run kitchen-sink`), `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** none

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 16 — Nazwa zmiennej stoi w regułach funkcji i na ekranie jej wyboru na turkusowym polu. — D-1208, D-40, D-42

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 16 — the name of a variable on the turquoise field, with the meanings of the two roles it needs, `variable-field` and `variable-place`, in D-40 and their pairs in D-42, as the seventh of the Choices gives them — D-1208, D-40, D-42
- Foundation entries, row 22 — (written in Slice 7) the contrast pairs of `variable-field` and `variable-place` — invariant design-token-contrast

## Foundation entries it names, at their current ranges (read each whole)

- D-40 — foundations/decisions.md:5458-5487
- D-42 — foundations/decisions.md:5504-5525
- D-1208 — foundations/decisions.md:10886-10900
- invariant browser-view-token-values — foundations/invariants.md:488-496
- invariant design-token-contrast — foundations/invariants.md:508-516
- invariant design-token-sources — foundations/invariants.md:518-526

## Passages of the task your section names (they bind where the section says less)

From .runs/task-cycles/zmienne-w-funkcjach/task.md:30-30

   - Widać reguły grupy, a rzeczy i liczby, które można wybrać, są podkreślone. Kliknięcie robi z nich zmienną, a w regułach od razu stoi tam jej nazwa, wyraźnie zaznaczona.

From .runs/task-cycles/zmienne-w-funkcjach/task.md:52-52

13. Wiersz reguły z funkcją pokazuje jej wartości zaraz za nazwą, w kolejności zmiennych, a liczbę z jednostką: „Przerób — Patyk · Szczapa · 3 szt.”, jak na `m1a-wiersz.png` i `m1a-telefon.png`. Przy więcej niż trzech zmiennych zwinięty wiersz podaje trzy pierwsze wartości i „+ {n} więcej”, a wszystkie, z nazwami zmiennych, widać po rozwinięciu i w edycji reguły. Tak samo czyta się zdanie w edycji reguły. Po rozwinięciu w programie reguły funkcji stoją z wpisanymi wartościami, a wartości z tego użycia są podkreślone. Na stronie funkcji zamiast wartości stoją nazwy zmiennych na turkusowym polu, jak na `m3a-w-funkcji.png`. Tak samo wygląda nazwa na ekranie wyboru z punktu 3.

From .runs/task-cycles/zmienne-w-funkcjach/task.md:126-130

- M3. Do Mariusza: jak zmienna wygląda w regułach samej funkcji?
  - Answer: Nazwa na kolorowym, turkusowym polu, taka sama na ekranie tworzenia i w regułach funkcji.
  - Not chosen:
    - nazwa w nawiasach kwadratowych — słabiej odróżnia się od zwykłego tekstu reguły
  - Source: Mariusz, 2026-12-30, przekazane przez doradcę dnia: „M3 a, wybór Mariusza”

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.


## Limits of this computer (from the human, bind every agent)

- Before every test run and every build check that at least 5 GB of memory are free. Run tests in 2 processes.
- Wait for a result with a loop that checks for it, never with a fixed sleep.
- `tests/quality`, `npm ci` and any larger batch of tests run always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- Break code on purpose only with the one test that must catch it.
- Do not run the full gate (`npm test`) locally; CI on the pull request is the gate.
- A browser: one at a time on this computer, with at least 6 GB free, headless.
- Other sessions work on this computer and repository: a fight with announced attacks changes `types.ts`, `program-check.ts` and the save version on its own branch; do not touch other worktrees.
- Model ceiling: opus. Naming in game texts, decisions and glossary: „zmienna”, never „puste miejsce”.

