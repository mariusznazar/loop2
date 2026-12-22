import re
def sub(p, pairs):
    s=open(p,encoding='utf-8',newline='').read()
    for a,b in pairs:
        assert a in s,(p,a)
        s=s.replace(a,b)
    open(p,'w',encoding='utf-8',newline='').write(s)
sub('src/browser/sim/data/archetypes.ts',[('  icon: string;','  noun: string;\n  natureEnergy: boolean;\n  startsKnown?: true;\n  icon: string;'),
 ('    icon: "cultist",','    noun: "mag",\n    natureEnergy: true,\n    startsKnown: true,\n    icon: "cultist",'),
 ('  },\n} as const','  },\n  craftsman: { name: "Rzemieślnik", noun: "rzemieślnik", natureEnergy: false, icon: "cultist", iconTitle: "Cultist icon", predispositions: ["exploration","smallItemGathering","campfireCrafting","eating","tending","oneHandedCombat","kicking","dodging"] },\n} as const')])
sub('src/browser/sim/data/scene.ts',[('    death: { file: "mage-death.png", width: 64, height: 64, frames: 6 },\n  },\n','    death: { file: "mage-death.png", width: 64, height: 64, frames: 6 },\n  },\n  craftsman: { idle: { file: "mage-idle.png", width: 64, height: 64, frames: 4 }, run: { file: "mage-run.png", width: 64, height: 64, frames: 6 }, bend: { file: "mage-bend.png", width: 64, height: 64, frames: 4 }, death: { file: "mage-death.png", width: 64, height: 64, frames: 6 } },\n')])
sub('src/browser/sim/types.ts',[('  creatures: CreatureId[];\n};','  creatures: CreatureId[];\n  archetypes: ArchetypeId[];\n};')])
sub('src/browser/sim/understanding.ts',[
 ('    creatures: [],\n    trees: [],','    creatures: [],\n    trees: [],\n    archetypes: ["elementalMage"],'),
 ('    trees: understanding.trees.filter((id) => open.includes(id)),','    trees: understanding.trees.filter((id) => open.includes(id)),\n    archetypes: [...understanding.archetypes],'),
 ('    items,\n    creatures,\n  };','    items,\n    creatures,\n    archetypes: [],\n  };'),
 ('      trees: [...understanding.trees, ...revealed.trees],','      trees: [...understanding.trees, ...revealed.trees],\n      archetypes: [...understanding.archetypes, ...revealed.archetypes],'),
 ('  const archetype = ARCHETYPES[runner?.archetypeId ?? CREATED_ARCHETYPE];\n','  const archetype = { predispositions: runner ? ARCHETYPES[runner.archetypeId].predispositions : [...new Set(state.understanding.archetypes.flatMap((id): SkillId[] => [...ARCHETYPES[id].predispositions]))] };\n'),
 ('import { ARCHETYPES, CREATED_ARCHETYPE }','import { ARCHETYPES }'),
])
sub('src/browser/sim/game.ts',[('createCharacter(state: GameState, name: string): GameResult {','createCharacter(state: GameState, name: string, archetypeId = CREATED_ARCHETYPE): GameResult {\n  if (!state.understanding.archetypes.includes(archetypeId)) throw new Error("createCharacter: unknown archetype");')])
s='src/browser/sim/saved-game.ts'
sub(s,[('    "creatures",\n  ]);\n  return {','    "creatures",\n    "archetypes",\n  ]);\n  return {'),('    creatures: uniqueOf(read.creatures, CREATURES),\n  };','    creatures: uniqueOf(read.creatures, CREATURES),\n    archetypes: uniqueOf(read.archetypes, ARCHETYPES),\n  };'),('SAVED_GAME_VERSION = 24','SAVED_GAME_VERSION = 25'),
 ('    !atStart.actions.every((kind) => known.actions.includes(kind))\n','    !atStart.actions.every((kind) => known.actions.includes(kind)) ||\n    known.archetypes.length === 0\n')])
sub('balance/engine.mjs',[('    creatures: Object.keys(CREATURES),\n  };','    creatures: Object.keys(CREATURES),\n    archetypes: Object.keys(ARCHETYPES),\n  };')])
sub('tests/sim/understanding-fixture.mjs',[('    creatures: Object.keys(CREATURES),\n  };','    creatures: Object.keys(CREATURES),\n    archetypes: Object.keys(ARCHETYPES),\n  };'),('import { CAMPFIRE }','import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";\nimport { CAMPFIRE }')])
