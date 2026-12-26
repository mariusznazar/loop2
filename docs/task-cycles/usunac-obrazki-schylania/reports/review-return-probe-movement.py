# M2: the blow is written once for the mage and once for the craftsman, against D-710.
def edit(p, pairs):
    s = open(p, encoding="utf-8", newline="").read()
    for a, b in pairs:
        assert s.count(a) == 1, a
        s = s.replace(a, b)
    open(p, "w", encoding="utf-8", newline="").write(s)
edit("head/src/browser/sim/data/movements-fight.ts", [
    ("  strike: STRIKES,\n", "  strike: STRIKES,\n  strikeCraftsman: { ...STRIKES, beatMs: STRIKES.beatMs + 10 },\n")])
edit("head/src/browser/view/scene-movement.ts", [
    ('import type { Figure, Things } from "../sim/data/figures.js";',
     'import type { Figure, Things } from "../sim/data/figures.js";\nimport { ARCHETYPE_FIGURES } from "../sim/data/figures.js";'),
    ("  return chooseMovement(movements, plays, doing, phase, lacks, things);\n}",
     '''  const choice = chooseMovement(movements, plays, doing, phase, lacks, things);
  if (
    figure === ARCHETYPE_FIGURES.craftsman &&
    choice.movement === movements.strike &&
    movements.strikeCraftsman
  )
    return { ...choice, movement: movements.strikeCraftsman };
  return choice;
}''')])
