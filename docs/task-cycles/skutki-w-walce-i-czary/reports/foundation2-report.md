# Foundation entries, stage 2 — report

Commit `2a27f4a0` in the side worktree `.runs/worktrees/skutki-w-walce-i-czary-wpisy`; only `foundations/decisions.md` changed. Rows 4 and 8 to 20 written.

Check: `foundation_check.py --skip-test-citations` gives 16 errors, all quotations of D-143 and D-290 in tests (below). No limit, citation-coverage or relation error. `craftsman-first-maps` does not show with the switch. Tests were not run.

## Entries

| Row (Foundation entries, row) | Entry | Mark | Meaning (en) | Meaning (pl) |
|---|---|---|---|---|
| 4 | D-582 (new, in "Combat") | the cycle's (Settlements row 2; D-144 cannot hold it in 600 words) | „Żar” burns 3 a turn for 4 turns and „Szron” slows for 4; neither is cast while its effect lasts, „Zawierucha” refreshes. | „Żar” podpala na 4 tury po 3 obrażenia, „Szron” spowalnia na 4; żadnego nie rzuca się w czasie jego skutku, „Zawierucha” odświeża. |
| 8 | D-309 | row 3 | A spell whose effect lasts shows „trwa walka” in a later turn; the signs do not show it. | Czar, którego skutek trwa, ma w dalszej turze powód „trwa walka”; znaki przy regułach tego nie pokazują. |
| 9 | D-150 | row 7 | „Żar” and „Szron” each grow their own tree among the mage's predispositions. | „Żar” i „Szron” rozwijają własne drzewa w predyspozycjach maga. |
| 10 | D-495 | row 8 | Both new trees have thresholds 5, 15, 30, 55, 90. | Oba nowe drzewa mają progi 5, 15, 30, 55, 90. |
| 11 | D-496 | row 8 | The six new branches open at levels 1, 2 and 5 in each tree. | Sześć nowych gałęzi otwiera się na poziomach 1, 2 i 5 w każdym drzewie. |
| 12 | D-497 | row 8 | „Tańszy szron” takes 5 energy off „Szron” a rank, prices 1, 1. | „Tańszy szron” zdejmuje 5 energii ze „Szronu” za stopień, ceny 1, 1. |
| 13 | D-581 (new, in "Character skills and nature energy") | rows 8 and 9 | What the other five branches give and cost. | Co dają i ile kosztują pozostałe pięć gałęzi. |
| 14 | D-379 (title only) | the cycle's | The title names D-581 among the decisions it leaves out. | Tytuł wymienia D-581 obok pozostałych wpisów. |
| 15 | D-199 (*Verification* alone) | the cycle's | „Podsycenie” and „Kruchy lód” show a price alone. | „Podsycenie” i „Kruchy lód” pokazują samą cenę. |
| 16 | D-143 (question changed) | row 11 | The first attack of any creature brings the set of combat, and each creature comes at its own first attack. | Pierwsza napaść dowolnego stworzenia daje zestaw walki, a każde stworzenie odkrywa siebie. |
| 17 | D-128 | row 12 | An attack of any creature is a kind of revealing event. | Napaść dowolnego stworzenia jest rodzajem zdarzenia odkrywającego. |
| 18 | D-121 | row 5 | The first attack of the bear brings the bear, „Żar” and „Szron”. | Pierwsza napaść niedźwiedzia daje niedźwiedzia, „Żar” i „Szron”. |
| 19 | D-548 | the cycle's | On carrying, any held creature proves an attack of any creature. | Przy przenoszeniu zapisu każde znane stworzenie dowodzi napaści dowolnego stworzenia. |
| 20 | D-290 | row 6 | „Żar” and „Szron” stand after „Zawierucha” in „Żywność i walka”. | „Żar” i „Szron” stoją za „Zawieruchą” w grupie „Żywność i walka”. |

Pairs of examples were added for the parts no test holds yet (D-121, D-143, D-150, D-199, D-290, D-309, D-495, D-496, D-497, D-548, D-581, D-582). They are kept until the slices' tests hold the sentences; the return step removes what a test then holds.

## Quotations in tests that no longer follow a sentence (slices' work)

- D-143 "The first wolf attack brings the wolf, „Uderz”, „Kopnij”, „Odskocz”, „Zdrowie poniżej” and „Przeciwnik ma poniżej” into the Understanding, with the game paused after the attack minute and before the first combat turn"
  at tests/sim/data.test.mjs:726, tests/sim/data.test.mjs:765, tests/sim/data.test.mjs:919, tests/sim/data.test.mjs:2019, tests/sim/encounters.test.mjs:495, tests/sim/encounters.test.mjs:520, tests/sim/encounters.test.mjs:559, tests/sim/encounters.test.mjs:626, tests/sim/encounters.test.mjs:873
- D-143 "The first wolf attack brings the wolf, „Uderz”"
  at tests/sim/spells-data.test.mjs:61
- D-143 "The first wolf attack brings the spells „Iskra” and „Podmuch” into the Understanding as well."
  at tests/sim/spells-discovery.test.mjs:137
- D-290 "The pick of an action sets the actions in six named groups: Ruch — „Eksploruj”, „Wędruj”, „Idź”, „Idź — ognisko”; Zbieranie — „Zbierz”, „Obchód”, „Wyrzuć”; Ogień — „Wytwórz — ognisko”, „Zapal — ognisko”, „Zapal”, „Skrzesaj — ognisko”, „Skrzesaj”, „Zasil”; Żywność i walka — „Zjedz”, „Opatrz”, „Uderz”, „Kopnij”, „Odskocz”, „Iskra”, „Podmuch”, „Zawierucha”, „Ucisk”, „Załóż”; Wytwarzanie — „Wytwórz”, „Napraw”, „Naostrz”, „Załataj”; and Czary — „Otul”, „Wyczuj”, „Odnów”"
  at tests/view/pressure-pick.test.mjs:74, tests/view/repair-pick.test.mjs:75, tests/view/repair-pick.test.mjs:139, tests/view/spells-pick.test.mjs:83, tests/view/spells-pick.test.mjs:104

New sentences: D-143 "The first attack of any creature brings „Uderz”, „Kopnij”, „Odskocz”, „Zdrowie poniżej” and „Przeciwnik ma poniżej” into the Understanding, and each creature comes into it at its own first attack, with the game paused after the attack minute and before the first combat turn." and "The first attack of any creature brings the spells „Iskra” and „Podmuch” into the Understanding as well." D-290: the same first sentence with „Żar”, „Szron” after „Zawierucha”.

## Places outside my rows that state what was altered (not changed)

- D-145, *Rationale* (`foundations/decisions.md`, about line 7896): "the condition „Zdrowie poniżej” … is known to the player only from the first wolf attack (D-143)". No longer true: any creature's first attack brings it. Needs a *Rationale* edit.
- D-580, *Rationale*: "of today's combat actions only „Zawierucha” leaves an effect over the creature's next turns" — stops being true with „Żar” and „Szron”. Approved words, kept as the handoff says.
- `AGENTS.md:19` and `.claude/skills/loop2-balance/SKILL.md:446`: the list of decisions whose change needs a full measurement names D-379, D-495 to D-498 and D-562, not D-581, which now holds branch prices.
- D-497, *Verification*: "each of the five branches" (six branches now); D-497 is not in the list of row 24, which should take it. The counts „eighteen” (D-495) and „five spell trees” (D-495 *Rationale*, D-379) stand for row 24.
- D-144, *Verification*: "the three spells of combat" — true of D-144's own list; five spells exist with D-582.

## Unread material

The task document outside *Description*, *Questions to settle*, *Decisions in play* and *Settlements to record*; the plan outside *Foundation entries* and slices 1 to 9; the decision log outside the entries changed, D-120, D-140, D-144, D-147, D-177, D-249, D-195, D-310, D-416, D-479, D-487, D-493, D-498, D-562, D-580 (some of them in part); invariants beyond those deriving from D-121; the glossary; the element's `examples.md`, `read.md`, `rules.md`. No index of decisions was generated. The code was not read.

## Searches not found or unclear

- The search of the foundation was by text for „wolf attack” in `foundations`, `guidelines`, `.claude/skills` and for D-121, D-128, D-143 in invariants and guidelines, not a full reading.
- Whether the 3 damage of „Kruchy lód” and the one turn of „Podsycenie” stand in the data files, as D-581 says ("These numbers stand in the data of the character skills (D-18)"), is for slice 7 to keep.

Working copies: `.runs/foundation2/` of the side worktree (scripts and lists only), removed.
