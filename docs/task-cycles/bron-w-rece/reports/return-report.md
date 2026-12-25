# Return step — bron-w-rece

Head before: `44483edd`; commit of this step: `65655e91`. No product code changed; five entries and four test files did (comment lines `decision:` alone).

## Return step

**Foundation compared with code**

- Written or changed by the change: D-311, D-445, D-457, D-540, D-711, D-720, D-832, D-930, invariant scene-picture-coverage, part map (build-tools).
- Named by the task: D-190, D-389, D-415, D-446, D-467, D-550, D-554, D-600, D-710, D-774, D-830, D-831, invariant content-identifiers.
- Found by the search of the foundation and by this step's own search (names and words the code adds: weapon hand, held thing, ready frame, empty hand, what it wears, the gear and its badges): D-271, D-272, D-315, D-316, D-322, D-451, D-455, D-552, D-834, D-186, D-640, invariant browser-view-token-values, glossary terms "gear" and "badge of an item".
- Part map of browser-view, simulation and build-tools: matches.

What no longer matched, and its correction:

1. D-311, D-540, D-711, D-832 and D-930 described their tests in *Verification* (clause `tests:`). `elements/decisions/template.md`, "Verification", has a change that touches an entry remove the description; my first commit had even written a new one into D-540 and D-930. Removed in all five. The task's words for D-832 and D-711 reword that very clause, so they go with it; no binding sentence changes.
2. Comparing D-311's description with its tests showed one part no test holds: that the editing of a rule stands again as it was, with its pick open, once the end-of-run window closes. It is now among the unchecked parts. This gap is older than this change.
3. D-832's pair of examples spoke of a weapon over the mage's beard, which the tests of this change now hold. The pair stands for the hands and the other held things alone. New pair, word for word:
   - complies: a bandage held clear of the mage's beard
   - violates: a bandage in the hand that stands over the mage's beard
4. D-930's pair and its words on the width of the badges are gone: no sentence of D-930 speaks of the width, and D-311 keeps both the unchecked part and its pair. *Verification* is `none`.
5. Five tests held a sentence with no line `decision:`, so it read as unchecked. Lines added: D-540 (a shield that breaks), D-832 (still picture of a throw, two tests), D-930 (hatchet of a pocket), D-720 (the weapon is no prop).

Compared and left: D-710 lists what the description of a movement gives and does not name the weapon's hand; the list does not say it is whole, and D-540 says "as the game's data say of each movement". D-446 and D-550 say "what it wears", which D-540 takes to hold the weapon. D-457 changed in its *Rationale* alone, which is no touch that removes a description of tests; D-186, D-455, D-467 and D-640 keep theirs, since neither what their tests check nor their lines changed.

- **Decisions written or changed:** in this step D-311, D-540, D-711, D-832, D-930, in *Verification* alone; in the whole change also D-445, D-457, D-720.
- **Invariants written or changed:** none in this step; in the whole change scene-picture-coverage (rule set by the approved definition).
- **Environment facts:** none; the change rests on no source outside the product.
- **Glossary terms:** none.
- **Part-map changes:** none in this step; in the whole change build-tools (`tests/ready-hands.test.mjs`).
- **Projected entries written whole or in part:** D-540, D-720, D-445, scene-picture-coverage, all whole; none missed. The template took D-540's clause `tests:` away, no meaning with it.
- **Rows of *Settlements to record* written:** row 1 — D-832; row 2 — D-930 (D-311 points at it); row 3 — D-832; row 4 — the doc of `WeaponHand` in `src/browser/sim/data/movements.ts`.

## Entries, meaning and mark

- **D-540** (`projected`) — EN: the figure wears and wields what the character has on, and the weapon is in the hand in every movement that leaves that hand free. PL: postać nosi i trzyma to, co ma w wyposażeniu, a broń jest w ręce w każdym ruchu, który zostawia tę rękę wolną.
- **D-720** (`projected`) — EN: the wielded weapon is no prop of an action. PL: noszona broń nie jest rekwizytem czynności.
- **D-445** (`projected`) — EN: the figure on Postać shows all the scene shows, the weapon too. PL: postać na ekranie Postać pokazuje to, co scena, także broń.
- **scene-picture-coverage** (`projected`) — EN: every weapon has a picture in the hand of its own. PL: każda broń ma w ręce własny obrazek.
- **D-832** (`row 1`, `row 3`; the pair of examples above: `the cycle's`) — EN: a casting hand keeps the weapon, and after a break or a throw the hand is empty until another weapon comes into it. PL: ręka rzucająca czar trzyma broń, a po pęknięciu albo rzucie ręka jest pusta, dopóki nie trafi do niej następna.
- **D-930** (`row 2`; that it is an entry of its own, and its second sentence, moved from D-311 and extended to a tool of a pocket as D-467 gives: `the cycle's`) — EN: the gear card names the weapon, the pockets and then what is worn, the worn things by name and place alone. PL: karta wyposażenia wymienia broń, kieszenie, a potem rzeczy noszone, te ostatnie samą nazwą i miejscem.
- **D-311** (`the cycle's`) — EN: the layout points at D-930 for the gear. PL: układ ekranu odsyła po wyposażenie do D-930.
- **D-711** (`the cycle's`, words of the task) — EN: the pictures of the weapons load with the layers of the figure. PL: obrazki broni ładują się razem z warstwami postaci.
- **D-457** (`the cycle's`, words of the task) — EN: before the first strike the card names no weapon, and says „nic” only with nothing else on. PL: do pierwszego ciosu karta nie wymienia broni, a „nic” pisze tylko wtedy, gdy postać nie ma na sobie nic innego.
- **Part map, build-tools** (`the cycle's`) — EN: the part holds the new test file. PL: część obejmuje nowy plik testów.

**Parts and their checks:**

- D-540, the figure wears its gear, the weapon too, in the scene and in each picture but the tutorial's — tests/view: scene-clothes, camp-picture, character-screen, headquarters-screen, send-card, tutorial-picture, worn-layers, standing-figure.
- D-540, from the moment it is put on until it is taken off or worn out — scene-clothes, scene-fight-clothes, character-screen.
- D-540, the weapon in every movement that leaves the hand free and in no other — weapon-hand, scene-figure, scene-fight-clothes; tests/ready-hands.
- D-540, the starting clothes take no slot and give no warmth; what holds for the mage holds for every archetype — unchecked, named in *Verification*.
- D-720, the weapon is no prop — weapon-hand. „Idź” with no prop — doing-movements.
- D-445, the figure wears the gear as in the scene and changes at once — character-screen, standing-figure, weapon-hand.
- D-832, a casting hand keeps the weapon — scene-fight-clothes.
- D-832, the hand empty until another weapon comes, after a break and after a throw — scene-fight-clothes, scene-fight-frame.
- D-832, nothing over the face: skin, eyes, the craftsman's beard — fight-movements; a weapon and the mage's beard — weapon-hand; the hands and other things and the mage's beard — unchecked, named.
- D-711, which pictures load — scene-pictures.
- D-930, order, names, places, „nic” — item-badges, world-goods. Damage of the weapon and uses of the tool — hand-piece-words, item-badges. No wear and no enchantment of what is worn — item-badges.
- D-311, the backpack as badges, the lines under the gear — item-badges, world-goods.
- scene-picture-coverage, a picture of its own for each weapon — fight-coverage.

## Other places that state what holds

Searched in `src`, `tests`, `guidelines`, `.claude`, `docs` and `README.md`: empty hand, nothing in the hands, end of the turn, no weapon, what it wears, „Wyposażenie”, D-311 beside the gear. Nothing stale found.

## Checks

- foundation_check: 0 errors. check_instructions: 0 errors, 0 warnings.
- The four changed test files: 66 of 66 pass. Prettier check on them passes. test_function_and_file_size: ok
- Not run: the full gate (`npm test`); the CI run of the request is the gate.

**Defects left uncorrected:** none known.

**Unread material:** `cycle.md` and the other files of the record directory that are not mine; the project definition, of which I read only the parts task.md quotes. For D-311 I compared the description with the titles and lines of its tests, and opened the bodies only where a title left doubt.

**Searches not found or unclear:** none found of a test for D-311's editing standing again after the end-of-run window (see 2).

**Working copies:** none made in this step.
