# Report — spec designer

Status: done. Spec: `.runs/task-cycles/wydobycie-rzemieslnika/spec.md`

## Questions sent and answers

None sent. Every choice had a source, a precedent in the foundation or a smallest reversible reading. Readings picked that no source words, for the orchestrator to see:

- A map condition with made and extracted pieces at once is refused until a task needs it (spec, decision 6).
- The hit of „Odłup” is drawn from a generator of its own (decision 2), after the rationale of D-561 („A chance is a kind of draw of its own”). It costs a field in the saved map run.
- The pick shows the uses of the pickaxe as the price of „Odłup” (decision 8); D-363 shows the flint's use and hides the hatchet's, so both ways have a precedent.
- An old saved game learns the pickaxe only at the next gathered stone (decision 7); to be told to the human in the merge request.
- In the comparison with the opener, things of ore are removed on both sides where either map carries the mark (decision 4).

## Ways weighed

1. **Mage's stock from an ore map.** (a) The ore alone, brought out as a part of its own and joined — chosen: today's lists ask for the same runs, so the mage's results stay. (b) The whole map as a candidate — lost: berries and sticks of the craftsman's map would count for the mage, against D-438. (c) The ore map as a candidate supplied by a map of the mage — lost: rewrites the fed attempt of D-477 for every map. (d) Ore given with no runs — lost: no proof it can be had. Supply by another craftsman-only map: allowed, because the gully lays no stone and a craftsman with an empty chest has no pickaxe, so without a supplier it gives no ore. This was reasoned from the code and the data, not measured; the first measurement of the gully has to confirm that its fed attempt brings ore.
2. **Rule panel.** An own sentence — chosen. A wider „order map” lost: the screen says „Wydobyte tutaj” and names no order. One neutral sentence lost: changes known texts for no gain.
3. **Count.** One record, an own requirement with own words — chosen. A second record lost: the rules of reset, leaving and reading would stand twice. Ore inside the made-pieces requirement lost: the words differ.
4. **Discovery.** The task's starting point — chosen. All from the start, pickaxe with the ore, pickaxe with the opened gully, and a held hatchet proving a gathered stone lost, reasons in the spec.
5. **Data marks.** One property with numbers at the item's row — chosen, over numbers at the action, at the map's resource, or a flag beside them. Whetstone with a mark of its own and a fixed number — chosen, over the flint's relation and an interval of width zero.

Reasons for the shape of rebuilt code: `0212ecef` (who gives stock to whom), `f200aad6` and `7669b61e` (count of made pieces), quoted in the spec.

## The four checks

1. Placeholders or empty sections: none.
2. Contradictions: none left. Three found and fixed while writing: a draw shared with gathering, against the reason in D-561; „Przywołaj” needs no exclusion, since D-775 brings food alone; the task's condition „Na tym kafelku poniżej” is named „Tu leży mniej niż” in the foundation, and the spec says so.
3. Scope: one change. It is large (material, tool, tree, whetstone, condition, maps, instrument), but the parts need each other to be measured. The change of the instrument for the mage (decisions 3 and 4) could stand alone, since nothing uses it yet; the task keeps it here, so it is a good slice of its own and not a separate task.
4. Two readings: fixed by picking one — the archetype the mark holds for, the comparison with the opener, the order of reasons of „Odłup”, and when wear and draw happen in an interrupted action.

## Reaches beyond the dispatch

- Commits `0212ecef`, `f200aad6`, `7669b61e`, `1757d6a1` (their messages) — the reason of code the choices rebuild.
- `balance/`: `craftwork.mjs`, `character.mjs`, `program-needs.mjs`, `counted-programs.mjs`, `fingerprint.mjs`, `overlay.mjs`, `SKILL.md` of `loop2-balance` by searches — how a stock is made and shared.
- `src/browser/sim/` and view files not named by the handoff (`run.ts`, `landing.ts`, `gathering.ts`, `mending.ts`, `wear.ts`, `pieces.ts`, `understanding.ts`, `completed-understanding.ts`, `action-targets.ts`, `status-row.ts`, `catalog-lines.ts`, `rule-panel.tsx`, `rule-editing.tsx`) — the present mechanics and words.
- Decisions D-18, D-22, D-23, D-25, D-66, D-121, D-188, D-195, D-289, D-290, D-310, D-325, D-363, D-425, D-440, D-443, D-461, D-471, D-472, D-479, D-495, D-548, D-560, D-720, D-773, D-775, D-794, D-952, D-980, D-981 — discovery, draws, prices, stock.
- `.runs/pomiary/full/progression-238c6ce5.txt`, its first and last lines — how many stock runs a map takes today.
- `tests/sim/reference-programs.mjs` and `src/browser/sim/data/maps.ts`, by parts — the craftsman's programs and the row of Zbocze.

**Unread material:** `foundations/glossary.md` read with lines cut at 900 characters, none seen cut. Of the decisions the handoff lists, D-131, D-133, D-327 and D-448 were read with the rationale and the rejected ways in part; the others whole. The decisions beyond the list were read without rationale and rejected ways, save D-548. `balance/fingerprint.mjs` lines 1–80 and `balance/overlay.mjs` lines 1–60. `src/browser/sim/run.ts` lines 330–836, `data/actions.ts` lines 1–560, `pieces.ts` from line 90, and `data/maps.ts`, `data/skills.ts`, `types.ts` and `saved-game.ts` by the parts that concern counts, pieces and rungs.

**Searches not found or unclear:** no decision D-846 in the log. No condition named „Na tym kafelku poniżej” in the foundation; read as „Tu leży mniej niż”. Nothing else.

## Checks

`.the-way` stood on the commit the gitlink records. No test, build or measurement was run.

## Working copies

No copy of the repository was made. Working notes stood in `.runs/spec-designer/` and were removed before the return.
