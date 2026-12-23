# Handoff — executor of slice 2 of plan-2.md (make-change: a slice, or the retry of a slice)

The person who requested this cycle delegated intermediate choices to the orchestrator. Never label an answer as that person's approval.

- Worktree (work only here, from its root): , branch task/wlasny-mag-i-wilk. The slice's base is the head you find there.
- Method: `.the-way/task-cycle/change/SKILL.md`, your variant: "a slice, or the retry of a slice". Stage boundary: this slice only; return before review.
- Report: `docs/task-cycles/wlasny-mag-i-wilk/reports/executor-10-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); writing it is required.
- Your directory for working copies: `.runs/executor-10/`.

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

`cycle.md` and the other files of the record directory are not yours to read unless this handoff names them.

## Answers of the start of the cycle

- Trust boundary: yes — `assets/sprites/**`, `assets/sprite-variants/**` (files from outside). Irreversible operation: no.
- Run no full test gate and no browser; focused checks only, one Node test run at a time (memory is short, nine sessions work). Node and mutation tests in at most 3 processes side by side (--test-concurrency=3, Stryker --concurrency 3); a background command killed for lack of memory is no test failure, run it again later; before any run of a browser or the whole test set check free memory and below 6 GB wait. Run long commands in the background rather than letting them time out.
- Commit by path (`git add <file> ...`, never `-A` or `.`), message in English in the form of the repository's commits (type, gitmoji, text). Do not push.

## Notes

- The human chose mage 2 and wolf 3, both as seen; no correction of a drawing.
- Another agent of this cycle works in this worktree at the same time on the style guide and the skill loop2-scene-art. It commits first; commit only your own files by path, after you have made your change, and wait and try again where git holds its lock.


## Your section of the plan (word for word)

### Slice 2 — the foundation says whose the drawings are

- **Goal:** The foundation holds Foundation entries, rows 1 and 3 to 8, each written through its project skill of the-way, and the lines `decision:` of the tests quote the new words. The new decision takes the identifier D-640; another number up to D-659 only if D-640 is taken. D-271 gets the three projected paragraphs of the task's *Decisions in play* and its craftsman paragraph, without the parts that passage gives to other tasks: no „what they wear”, no landscapes, no own drawings of things, no sentence on a movement drawn for a kept figure of a pack beyond the exception the craftsman's paragraph states, and no LPC Wolf, because none of its pictures remains. The last paragraph, on what the view draws without a file, stays word for word. The words „A sprite file holds pixels alone” stay a sentence of its own that begins with a capital letter, because eleven or more test lines quote it so; its meaning in the projected paragraph is the same. Both comparisons of the craftsman with the mage stay true, since the mage remains finished files with its feet on the bottom row. *Verification* and *Rationale* of D-271 lose what stopped being true, the mage of Pixel Crawler, the wolf of LPC Wolf and „the four named” included. The *Based on* fields that named the withdrawn fact change with it. The approval of none of these words is recorded as the human's: the task names the day's advisor as their source. The pictures themselves change in Slices 3 and 4, so for those two commits the branch's texts run ahead of its files. In the four test files only quoted lines change, and no assertion.
- **Change:** `foundations/decisions.md` · `foundations/environment_facts.md` · `foundations/invariants.md` · `foundations/part_map.md` · `tests/view/icons.test.mjs` · `tests/view/camp-picture.test.mjs` · `tests/view/character-screen.test.mjs` · `tests/craftsman-sprites.test.mjs`
- **Read:** `docs/task-cycles/wlasny-mag-i-wilk/task.md:73-73` To do 8 · `docs/task-cycles/wlasny-mag-i-wilk/task.md:77-78` To do 10 · `docs/task-cycles/wlasny-mag-i-wilk/task.md:252-271` D-271 in Decisions in play · `docs/task-cycles/wlasny-mag-i-wilk/task.md:299-311` Settlements to record · `docs/task-cycles/wlasny-mag-i-wilk/task.md:156-160` Q11 · `docs/task-cycles/wlasny-mag-i-wilk/spec.md:50-76` 2. What a mage's materials hold · `docs/task-cycles/wlasny-mag-i-wilk/spec.md:195-214` 9. What phase 2 inherits; Foundation entries · `foundations/decisions.md:5524-5660` D-271 · `foundations/decisions.md:6032-6047` D-539 · `foundations/decisions.md:14110-14125` D-415 · `foundations/decisions.md:13517-13557` D-315 · `foundations/decisions.md:456-471` D-550 · `foundations/decisions.md:13488-13490` Scene, the head of the section the new decision may stand in · `foundations/decisions.md:5251-5253` Look of the browser view, the head of the section D-271 stands in · `foundations/invariants.md:1337-1345` sprite-credits · `foundations/invariants.md:1237-1245` sprite-file-content · `foundations/environment_facts.md:1092-1096` lpc-wolf-licence · `foundations/environment_facts.md:1333-1349` Withdrawn identifiers · `foundations/environment_facts.md:948-952` pixel-crawler-terms · `foundations/part_map.md:3-35` browser-view · `foundations/part_map.md:79-128` build-tools · `foundations/part_map.md:220-240` External context · `tests/view/icons.test.mjs:676-684` the credit lines of the packs · `tests/view/icons.test.mjs:805-850` the assignment of the files to packs · `tests/view/camp-picture.test.mjs:90-98` the picture band · `tests/view/character-screen.test.mjs:1108-1118` the figure on Postać · `tests/craftsman-sprites.test.mjs:103-136` the colours and the feet of the craftsman · `.the-way/elements/decisions/skill/SKILL.md` · `.the-way/elements/invariants/skill/SKILL.md` · `.the-way/elements/environment-facts/skill/SKILL.md` · `.the-way/elements/part-map/skill/SKILL.md` · `guidelines/coding.md` · `guidelines/testing.md`
- **Model:** same — it changes linked entries across four foundation files whose words bind every later drawing task.
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `git ls-files -z -- 'foundations/*' | xargs -0 rg -Un 'LPC\s+Wolf|lpc-wolf|\[LPC\]\s+Wolf'` prints the row of the withdrawn identifier and no other place that says the game uses the pack · `npm test -- tests/view/camp-picture.test.mjs`
- **Depends on:** none

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Własny mag jest złożony z części, które ruch przesuwa, a ubranie rysuje się na nie raz, w kilku ułożeniach; własny wilk ma gotowe klatki, a pozę, której w nich brakuje, dorysowuje się. — no entry
- Settlements to record, row 3 — Dopóki Mariusz nie wybierze własnego rzemieślnika, ręcznie dorysowany strój obecnego jest jedynym wyjątkiem od reguły, że do postaci z paczki dorysowuje się tylko brakujący ruch. — no entry

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. Own mage of parts that movement shifts, clothing drawn on them once in a few arrangements, a worn item in place of the starting clothes of its gear place and of no other; own wolf of ready frames, a missing pose drawn in — no entry
- Foundation entries, row 3 — 3. D-271: the game's own drawings are the source of its pictures, in the words the task carries, the craftsman's outfit the one exception, LPC Wolf not named — D-271

## Passages of the task and the spec that your Read names

### From `docs/task-cycles/wlasny-mag-i-wilk/task.md:73-73` — To do 8

8. Gdy wchodzi własny mag, znikają pliki `mage-*.png` z paczki. Gdy wchodzi własny wilk, znikają pliki `wolf-*.png`, a jeśli nie zostaje żaden inny obrazek paczki LPC Wolf, znika też jej wiersz z listy autorów w grze i wszystko, co w fundamencie, czyli w spisie decyzji i faktów w `foundations/`, i w opisie obrazków mówi, że gra jej używa. Ikona wilka na listach (`wolf-head`) to inny obrazek innego autora i zostaje.

### From `docs/task-cycles/wlasny-mag-i-wilk/task.md:77-78` — To do 10

10. Do fundamentu wchodzi ta część D-271, którą podaje *Decisions in play*, dopasowana do tego, co Mariusz wybrał, oraz to z tabeli *Settlements to record*, co dotyczy rysunku, który wszedł. Gdy zostaje obecny mag, nie wchodzą słowa o magu z części ani o stylu rzemieślnika, a gdy obecny wilk, słowa o jego klatkach ani o stylu niedźwiedzia i lisa. Akapit o rzemieślniku z paczki zostaje w brzmieniu podanym tam; usuwa go zadanie 5, gdy wchodzi własny rzemieślnik.

### From `docs/task-cycles/wlasny-mag-i-wilk/task.md:252-271` — D-271 in Decisions in play

### D-271 — Where do the scene's pictures come from?

Z definicji. To zadanie wpisuje trzy pierwsze akapity poza częściami innych zadań: słowa „what they wear” dokłada zadanie 9, zdania o krajobrazach zadanie 3, zdanie o ruchu dorysowanym do postaci z paczki zadanie 6, a słowa o własnych rysunkach rzeczy zadanie 6, które rysuje broń (Q10), gdy wejdzie przed tym zadaniem. Ostatni akapit, o tym, co widok rysuje bez pliku, wpisało już zadanie 1, a słowo o pogodzie dokłada w nim zadanie 3. Kto scala jako drugi, bierze brzmienie po pierwszym. Nazwa paczki LPC Wolf stoi we wpisie tylko wtedy, gdy gra dalej ma jej obrazek.

> The game's own drawings are the source of its pictures: the characters, what they wear, the creatures, the things, the plants and the landscapes, drawn in the spirit of the pictures of the pack Pixel Crawler and traced from no picture of a pack; only a movement a kept figure of a pack lacks is drawn from that figure. A picture of a pack the game already uses — Pixel Crawler, LPC Wolf, „[LPC] bears, deer, lions and more” and Smoke & Fire Animated Particle [16x16] — stays until the human chooses the own drawing that takes its place from variants shown in motion beside it, and no further pack comes in.
>
> Every picture is kept in `assets/sprites/` outside the directory the account and save server serves and copied into it when the application is built, and a sprite file holds pixels alone. The game credits each pack whose licence asks for a credit as long as a picture of that pack, or one altered from it, stands in the game.
>
> The picture of each region on the screen Mapy and at the top of the page of a map, the clearing of Siedziba with its chest, one still picture whatever it holds, and the picture behind the login card stay as they are, composed of the pictures of Pixel Crawler, the regions differing by their pictures and Pustkowie standing on dry ground.

Z obecnej D-271 znikają zdania, które przestają być prawdą, także w jej *Verification* i *Rationale*, między innymi te, i tylko gdy wchodzi rysunek, o którym mówią:

> […] the game takes the pack LPC Wolf under its licence CC BY 3.0 […] and the mage of the scene is the mage of Pixel Crawler.

Akapit obecnej D-271 o rzemieślniku zostaje, dopóki zadanie 5 nie wprowadzi własnego, ale w nowym brzmieniu. Dotychczasowe przeczyłoby zdaniu, że do postaci z paczki dorysowuje się tylko brakujący ruch. Wpisuje je to z zadań 4 i 6, które wejdzie pierwsze (doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: propozycja R2 przyjęta). Zmienia się tylko początek i koniec pierwszego zdania:

> Until the human chooses the craftsman's own drawing, the craftsman of the scene is the base character of Pixel Crawler in its sheets of standing, running, gathering and dying, with an outfit drawn by hand as a layer of its own over each frame, in colours of the palettes of the packs, the one exception to the rule that only a missing movement is drawn from a figure of a pack. A script joins the body and the outfit into the craftsman's sprite files before the game takes them (D-539), so that the game draws them as it draws the mage's, and each frame stands in the frame of the scene as the mage's does.

Drugie zdanie porównuje rzemieślnika z magiem z paczki. Gdy wchodzi własny mag, cykl sprawdza oba porównania („as it draws the mage's”, „as the mage's does”) i usuwa to, które przestało być prawdą.

### From `docs/task-cycles/wlasny-mag-i-wilk/task.md:299-311` — Settlements to record

## Settlements to record

Candidates: 9 shown, 4 accepted — 2026-12-23

Wiersze 1 i 4 powtarzają wybór między pokazanymi drogami. Wiersze 2 i 3 to propozycje agentów. Wszystkie cztery przyjął doradca dnia za Mariusza, 2026-12-23; Mariusz żadnego jeszcze nie potwierdził.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Własny mag jest złożony z części, które ruch przesuwa, a ubranie rysuje się na nie raz, w kilku ułożeniach; własny wilk ma gotowe klatki, a pozę, której w nich brakuje, dorysowuje się. | decision | Q1, z *Not chosen* | Narysowałby maga klatka po klatce, a każde ubranie do każdej klatki od nowa. |
| 2 | Rzemieślnik powstaje w stylu wybranego maga, a niedźwiedź i lis w stylu wybranego wilka; styl obojga opisuje przewodnik wyglądu. | guidelines: styleguide | *To do* 9; Q2, ostatnie zdanie odpowiedzi; propozycja M2 z drugiej listy | Opisałby jeden wspólny styl albo żadnego, a zadanie 5 odgadywałoby go z obrazka. |
| 3 | Dopóki Mariusz nie wybierze własnego rzemieślnika, ręcznie dorysowany strój obecnego jest jedynym wyjątkiem od reguły, że do postaci z paczki dorysowuje się tylko brakujący ruch. | sentence of D-271 | *Decisions in play*, D-271, akapit o rzemieślniku; propozycja R2 z drugiej listy | Zostawiłby stary akapit, a D-271 przeczyłaby sama sobie. |
| 4 | Ruch dorysowany postaci albo zwierzęciu, których rysunek Mariusz już wybrał, wchodzi do gry bez ponownego pytania; prośba o scalenie pokazuje go w ruchu, a Mariusz może kazać go zmienić. | sentence of D-415 | Q11, z *Not chosen* | Zasada zostałaby tylko w tym dokumencie, a każde późniejsze zadanie z nowym ruchem pytałoby Mariusza albo zgadywało, że nie musi. |

### From `docs/task-cycles/wlasny-mag-i-wilk/task.md:156-160` — Q11

- Q11. Czy ruch dorysowany postaci albo zwierzęciu, których rysunek Mariusz już wybrał, wchodzi do gry bez ponownego pytania? (pytanie wspólne z zadaniem 5)
  - Answer: tak, na stałe, także w zadaniach 5, 7 i 8 i przy nowych czynnościach z projektu 3. Prośba o scalenie pokazuje go w ruchu, a Mariusz może kazać go zmienić. Gracze mogą przez to zobaczyć źle dorysowany ruch przed Mariuszem.
  - Not chosen:
    - tylko w tym zadaniu — każde późniejsze zadanie z nowym ruchem pyta od nowa albo zgaduje
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „3 a” (lista dodatkowa)

### From `docs/task-cycles/wlasny-mag-i-wilk/spec.md:50-76` — 2. What a mage's materials hold

### 2. What a mage's materials hold

These requirements are firm; the form of the files is decision 3.

- **Six parts:** head (face, hair, beard), torso, near arm, far arm, near leg, far leg. "Near" is the side turned to the viewer when the mage faces right. Each is drawn whole, including what another part normally hides, and no part holds pixels of another.
- **Drawings of a part.** A part has a few drawings, one for each distinct direction or bend it needs: at most four for an arm or a leg and three for the torso or the head. A joint is changed by taking another drawing, never by turning pixels through a free angle.
- **Points.** All are whole pixels, and every drawing of a part records its own:

  | Part | The point it is placed by | Other points it records |
  |---|---|---|
  | torso | its base, the pixel in the middle between the hips | neck, near and far shoulder, near and far hip |
  | head | the pixel that sits on the neck | none |
  | arm | its pivot, at the shoulder | the hand point, where a held thing is gripped |
  | leg | its pivot, at the hip | none |

- **Placing.** For each frame the recipe gives the torso's base a place in the 64 × 64 frame. The torso's points then place everything else: the head's point falls on the neck, each arm's pivot on its shoulder and each leg's pivot on its hip. When the torso takes a quarter turn, its points turn with it. A frame may shift a head, an arm or a leg from its point by at most 2 pixels across and 2 down or up; the first standing frame shifts nothing. A wrong point therefore shows in the sheets instead of passing unseen to the other cycle.
- **A point is misplaced** when it lies outside its drawing's cell or on a pixel that is transparent in that drawing's *body* layer.
- **Three layers, each registered to the same drawings:**
  - *body* — the figure without its starting clothes, hat included;
  - *start* — the clothes the mage begins in, divided by the gear places `head`, `torso` and `legs`; sleeves belong to `torso`;
  - *kaftan* — the fibre kaftan, which belongs to `torso` and so covers the torso and both arms.
- **What wearing means.** A worn item hides the *start* pieces of its gear place and is drawn over the body there. A cap therefore replaces a wide hat, which a cap laid over the hat could not cover.
- **Room for the other clothes.** The space kept around each drawing lets a later layer reach at least 4 pixels beyond the bare head on every side and at least 8 pixels behind the torso, for a carrier. In the standing frame at least 5 rows of each leg stay visible below the starting clothes and below the kaftan, so that leggings can be seen.
- *Rejected: clothes painted over the finished frames,* as the craftsman's outfit is. That is a drawing for each of 20 frames and for every later movement, which Q1 rules out.
- *Rejected: body and starting clothes in one layer.* It is less drawing, but a cap or a short kaftan would leave the starting hat or robe sticking out.
- *Rejected: the recipe gives every part its own place, and the script compares it with the torso's points.* The same place would be written twice, and the points would serve only the comparison.
- *If wrong:* a missing point is added as a number; a missing layer means drawing that layer for three mages.

### From `docs/task-cycles/wlasny-mag-i-wilk/spec.md:195-214` — 9. What phase 2 inherits; Foundation entries

### 9. What phase 2 inherits

Phase 2 gets a plan of its own after the human's answer. Bound now are the places and names of decision 4, the bounds of decision 6 and the rule that finished frames of the mage come only from the script. A movement added to the game in the meantime is made for the chosen mage from its parts, by the description the other cycle provides if it is merged, and drawn into the wolf's frames only where they lack the pose. The numbers *To do* 6 lists are compared with the chosen drawing then and changed only where it differs.

## Foundation entries

Phase 1, needed for the repository's checks:

- **Part map, `build-tools`:** claims the new test file and says that the part also joins the mage's parts into finished frames.

Phase 2, only for a figure whose own drawing enters the game, with new decisions numbered from D-640:

- **Decision, new:** the own mage is composed of parts that movement shifts, and clothing is drawn on them once, in a few arrangements; the own wolf has ready frames, and a pose they lack is drawn in. It also holds that a worn item takes the place of the starting clothes of its gear place and of no other, which is what the permanent case of decision 8 rests on.
- **Decision D-539, changed:** the directory of materials also holds the mage's parts and kaftan, and a second script joins them.
- **Decision D-271, changed:** the scene's pictures are the game's own drawings, in the words the task carries.
- **Decision D-415, changed:** a movement drawn for a figure the human has already chosen enters without asking again.
- **Styleguide:** the style of the chosen mage and of the chosen wolf.
- **When the last LPC Wolf picture goes:** the fact `lpc-wolf-licence`, the invariant `sprite-credits` and the partner's row in the part map stop naming the pack as used.

`README.md`, the node-script table in `guidelines/coding-node-script.md` and the list of integration tests in `guidelines/testing.md` name the new script and test in phase 1. They are no foundation entries.

## The other things your Read names (read them in the worktree)

- `foundations/decisions.md:5524-5660` D-271
- `foundations/decisions.md:6032-6047` D-539
- `foundations/decisions.md:14110-14125` D-415
- `foundations/decisions.md:13517-13557` D-315
- `foundations/decisions.md:456-471` D-550
- `foundations/decisions.md:13488-13490` Scene, the head of the section the new decision may stand in
- `foundations/decisions.md:5251-5253` Look of the browser view, the head of the section D-271 stands in
- `foundations/invariants.md:1337-1345` sprite-credits
- `foundations/invariants.md:1237-1245` sprite-file-content
- `foundations/environment_facts.md:1092-1096` lpc-wolf-licence
- `foundations/environment_facts.md:1333-1349` Withdrawn identifiers
- `foundations/environment_facts.md:948-952` pixel-crawler-terms
- `foundations/part_map.md:3-35` browser-view
- `foundations/part_map.md:79-128` build-tools
- `foundations/part_map.md:220-240` External context
- `tests/view/icons.test.mjs:676-684` the credit lines of the packs
- `tests/view/icons.test.mjs:805-850` the assignment of the files to packs
- `tests/view/camp-picture.test.mjs:90-98` the picture band
- `tests/view/character-screen.test.mjs:1108-1118` the figure on Postać
- `tests/craftsman-sprites.test.mjs:103-136` the colours and the feet of the craftsman
- `.the-way/elements/decisions/skill/SKILL.md`
- `.the-way/elements/invariants/skill/SKILL.md`
- `.the-way/elements/environment-facts/skill/SKILL.md`
- `.the-way/elements/part-map/skill/SKILL.md`
- `guidelines/coding.md`
- `guidelines/testing.md`
