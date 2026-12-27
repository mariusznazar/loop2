// The full document of version 34 of the saved game state, copied whole and unchanged from `DOCUMENT`
// of `tests/sim/saved-game-fixture.mjs` at commit `db66b5da`, where version 34 was the current one,
// before the kinds of programs, the two assignments of a character and version 35. It is read as a
// carried version (D-206, D-213). It keeps the shape of its version whatever the current one becomes.

export const DOCUMENT_OF_34 = {
  version: 34,
  game: {
    programs: [
      {
        id: 1,
        name: "Program",
        program: {
          groups: [
            {
              id: 1,
              name: "Program",
              condition: {
                kind: "always",
              },
              rules: [
                {
                  id: 1,
                  condition: {
                    kind: "always",
                  },
                  action: {
                    kind: "explore",
                  },
                },
              ],
            },
          ],
          nextGroupId: 2,
          nextRuleId: 2,
          tripPlan: {
            take: [],
            bring: [],
          },
        },
        contentRevision: 0,
      },
      {
        id: 3,
        name: "Las nocą",
        program: {
          groups: [
            {
              id: 1,
              name: "Program",
              condition: {
                kind: "always",
              },
              rules: [
                {
                  id: 1,
                  condition: {
                    connective: "all",
                    parts: [
                      {
                        kind: "hereBelow",
                        resource: "berry",
                        value: 1,
                      },
                      {
                        kind: "itemBelow",
                        item: "berry",
                        value: 1,
                        opposite: true,
                      },
                    ],
                  },
                  action: {
                    kind: "walkTo",
                    resource: "berry",
                  },
                },
                {
                  id: 3,
                  condition: {
                    connective: "any",
                    parts: [
                      {
                        kind: "itemBelow",
                        item: "berry",
                        value: 12,
                      },
                      {
                        kind: "itemBelow",
                        item: "stick",
                        value: 4,
                        opposite: true,
                      },
                    ],
                  },
                  action: {
                    kind: "patrol",
                    resource: "berry",
                  },
                },
                {
                  id: 4,
                  condition: {
                    kind: "itemBelow",
                    item: "bandage",
                    value: 2,
                    opposite: true,
                  },
                  action: {
                    kind: "craft",
                    item: "bandage",
                  },
                },
                {
                  id: 5,
                  condition: {
                    kind: "healthBelow",
                    value: 40,
                  },
                  action: {
                    kind: "tend",
                    item: "bandage",
                  },
                },
              ],
            },
            {
              id: 2,
              name: "Noc",
              condition: {
                connective: "any",
                parts: [
                  {
                    kind: "temperatureBelow",
                    value: 35.5,
                    opposite: true,
                  },
                  {
                    connective: "all",
                    parts: [
                      {
                        kind: "awayFromCampfire",
                        opposite: true,
                      },
                      {
                        kind: "itemBelow",
                        item: "stick",
                        value: 2,
                        opposite: true,
                      },
                    ],
                  },
                ],
              },
              rules: [
                {
                  id: 2,
                  condition: {
                    kind: "awayFromCampfire",
                  },
                  action: {
                    kind: "walkToCampfire",
                  },
                },
              ],
            },
          ],
          nextGroupId: 3,
          nextRuleId: 6,
          tripPlan: {
            take: [
              {
                item: "berry",
                count: 2,
              },
              {
                item: "bandage",
                count: 1,
              },
              {
                gone: "tłuk",
                count: 2,
              },
            ],
            bring: [
              {
                item: "stick",
                count: 12,
              },
              {
                gone: "tłuk",
                count: 1,
              },
            ],
          },
        },
        contentRevision: 4,
      },
      {
        id: 4,
        name: "Trzy czasowniki",
        program: {
          groups: [
            {
              id: 1,
              name: "Program",
              condition: {
                kind: "always",
              },
              rules: [
                {
                  id: 1,
                  condition: {
                    kind: "always",
                  },
                  action: {
                    kind: "eat",
                    item: "berry",
                  },
                },
                {
                  id: 2,
                  condition: {
                    kind: "always",
                  },
                  action: {
                    kind: "feedCampfire",
                    item: "stick",
                  },
                },
                {
                  id: 3,
                  condition: {
                    kind: "always",
                  },
                  action: {
                    kind: "lightItem",
                    item: "stick",
                  },
                },
                {
                  id: 4,
                  condition: {
                    gone: "Zapas poniżej 8 szt. · tłuk",
                  },
                  action: {
                    gone: "Wytwórz — tłuk",
                  },
                },
                {
                  id: 5,
                  condition: {
                    kind: "always",
                  },
                  action: {
                    kind: "ember",
                  },
                },
                {
                  id: 6,
                  condition: {
                    kind: "always",
                  },
                  action: {
                    kind: "frost",
                  },
                },
                {
                  id: 7,
                  condition: {
                    kind: "attackPossibleWithin",
                    value: 40,
                  },
                  action: {
                    kind: "dismantleCampfire",
                  },
                },
                {
                  id: 8,
                  condition: {
                    kind: "always",
                  },
                  action: {
                    kind: "kickPaw",
                  },
                },
                {
                  id: 9,
                  condition: {
                    kind: "always",
                  },
                  action: {
                    kind: "throwWeapon",
                    item: "club",
                  },
                },
                {
                  id: 10,
                  condition: {
                    kind: "always",
                  },
                  action: {
                    kind: "summon",
                    resource: "berry",
                  },
                },
                {
                  id: 11,
                  condition: {
                    kind: "always",
                  },
                  action: {
                    kind: "greatRenewal",
                  },
                },
              ],
            },
          ],
          nextGroupId: 2,
          nextRuleId: 12,
          tripPlan: {
            take: [],
            bring: [],
          },
        },
        contentRevision: 1,
      },
    ],
    nextProgramId: 5,
    pickedPrograms: {
      2: 3,
    },
    lastUsedPrograms: {
      1: 2,
    },
    lastEnteredProgram: 2,
    understanding: {
      trees: [
        "exploration",
        "smallItemGathering",
        "campfireCrafting",
        "flameSpell",
        "emberSpell",
        "frostSpell",
        "oneHandedCombat",
        "kicking",
        "dodging",
        "eating",
        "senseSpell",
        "renewSpell",
        "tending",
        "weaponCrafting",
        "toolCrafting",
        "clothingCrafting",
        "wrapSpell",
        "sparkSpell",
        "gustSpell",
      ],
      actions: [
        "explore",
        "wander",
        "walkTo",
        "gather",
        "patrol",
        "craftCampfire",
        "lightCampfire",
        "lightItem",
        "strike",
        "kick",
        "dodge",
        "feedCampfire",
        "tend",
        "craft",
        "equip",
        "pressure",
        "dismantleCampfire",
        "throwWeapon",
        "kickPaw",
        "summon",
        "greatRenewal",
        "repair",
        "wrap",
      ],
      conditions: [
        "always",
        "temperatureBelow",
        "hereBelow",
        "itemBelow",
        "satietyBelow",
        "healthBelow",
        "opponentHealthBelow",
        "natureEnergyBelow",
        "emptyPlace",
        "attackPossibleWithin",
      ],
      items: [
        "stick",
        "berry",
        "campfire",
        "moss",
        "bandage",
        "stone",
        "rope",
        "club",
      ],
      creatures: ["wolf"],
      archetypes: ["craftsman", "elementalMage"],
    },
    ruleCounts: {
      1: 3,
      2: 9,
      3: 4,
      4: 0,
      5: 0,
      6: 0,
    },
    countsProgram: null,
    ruleFaults: {
      rules: {
        1: {
          reason: "contradictory",
          waitedMs: 15000,
        },
        2: {
          reason: "covered",
          waitedMs: 15000,
        },
        3: {
          reason: "threshold",
          waitedMs: 7500.5,
        },
      },
      outing: null,
    },
    team: {
      characters: [
        {
          id: 1,
          name: "Ala",
          archetypeId: "elementalMage",
          traits: {
            carryingCapacity: 15,
          },
          skills: {
            exploration: {
              practice: 50,
              ranks: {
                practicedStep: 2,
              },
            },
            smallItemGathering: {
              practice: 85,
              ranks: {
                keenEye: 1,
              },
            },
            campfireCrafting: {
              practice: 110,
              ranks: {
                dismantling: 1,
              },
            },
            eating: {
              practice: 80,
              ranks: {
                warmMeal: 1,
              },
            },
            flameSpell: {
              practice: 6,
              ranks: {
                quickHand: 1,
              },
            },
            emberSpell: {
              practice: 130,
              ranks: {
                strongerEmber: 1,
                emberFeeding: 1,
              },
            },
            frostSpell: {
              practice: 130,
              ranks: {
                longerFrost: 1,
                brittleIce: 1,
              },
            },
            enchanting: {
              practice: 0,
              ranks: {},
            },
            oneHandedCombat: {
              practice: 100,
              ranks: {
                weaponThrow: 1,
              },
            },
            kicking: {
              practice: 60,
              ranks: {
                pawKick: 1,
              },
            },
            dodging: {
              practice: 35,
              ranks: {
                vigilance: 1,
              },
            },
            senseSpell: {
              practice: 70,
              ranks: {
                summoning: 1,
              },
            },
            renewSpell: {
              practice: 35,
              ranks: {
                greatRenewing: 1,
              },
            },
            tending: {
              practice: 110,
              ranks: {
                strongerRoll: 1,
                pressure: 1,
              },
            },
          },
          generation: 2,
          gear: {
            mainHand: "stick",
            secondHand: "hideShield",
            head: null,
            torso: "leatherTunic",
            legs: null,
            pocket1: null,
            pocket2: "bandage",
            pocket3: null,
            back: "hideCarrier",
          },
          changedSlots: [],
          wear: {
            stick: 7,
          },
          gearPieces: {
            mainHand: null,
            secondHand: {
              kind: "hideShield",
              numbers: {
                reduction: 3,
                blows: 21,
              },
              wear: 20,
            },
            head: null,
            torso: {
              kind: "leatherTunic",
              numbers: {
                insulation: 27,
                minutes: 910,
              },
              wear: 45,
              enchantment: {
                kind: "warmth",
                value: 60,
              },
            },
            legs: null,
            pocket1: null,
            pocket2: null,
            pocket3: null,
            back: null,
          },
          completedMaps: ["forestEdge", "forest"],
          judgingResets: 3,
        },
        {
          id: 2,
          name: "Ola",
          archetypeId: "elementalMage",
          traits: {
            carryingCapacity: 15,
          },
          skills: {
            exploration: {
              practice: 0,
              ranks: {},
            },
            smallItemGathering: {
              practice: 0,
              ranks: {},
            },
            campfireCrafting: {
              practice: 0,
              ranks: {},
            },
            eating: {
              practice: 0,
              ranks: {},
            },
            flameSpell: {
              practice: 0,
              ranks: {},
            },
            emberSpell: {
              practice: 0,
              ranks: {},
            },
            frostSpell: {
              practice: 0,
              ranks: {},
            },
            enchanting: {
              practice: 0,
              ranks: {},
            },
            oneHandedCombat: {
              practice: 0,
              ranks: {},
            },
            kicking: {
              practice: 0,
              ranks: {},
            },
            dodging: {
              practice: 0,
              ranks: {},
            },
            tending: {
              practice: 0,
              ranks: {},
            },
          },
          generation: 1,
          gear: {
            mainHand: "stick",
            secondHand: null,
            head: null,
            torso: null,
            legs: null,
            pocket1: null,
            pocket2: null,
            pocket3: null,
            back: null,
          },
          changedSlots: ["mainHand"],
          wear: {
            stick: 2,
          },
          gearPieces: {
            mainHand: null,
            secondHand: null,
            head: null,
            torso: null,
            legs: null,
            pocket1: null,
            pocket2: null,
            pocket3: null,
            back: null,
          },
          completedMaps: ["forest"],
          judgingResets: 1,
        },
        {
          id: 3,
          name: "Ewa",
          archetypeId: "craftsman",
          traits: {
            carryingCapacity: 15,
          },
          skills: {
            exploration: {
              practice: 0,
              ranks: {},
            },
            smallItemGathering: {
              practice: 0,
              ranks: {},
            },
            campfireCrafting: {
              practice: 0,
              ranks: {},
            },
            eating: {
              practice: 0,
              ranks: {},
            },
            oneHandedCombat: {
              practice: 0,
              ranks: {},
            },
            kicking: {
              practice: 0,
              ranks: {},
            },
            dodging: {
              practice: 0,
              ranks: {},
            },
            tending: {
              practice: 0,
              ranks: {},
            },
            weaponCrafting: {
              practice: 5,
              ranks: {
                strongBinding: 1,
              },
            },
            toolCrafting: {
              practice: 0,
              ranks: {},
            },
            clothingCrafting: {
              practice: 0,
              ranks: {},
            },
            fireStriking: {
              practice: 0,
              ranks: {},
            },
          },
          generation: 3,
          gear: {
            mainHand: null,
            secondHand: null,
            head: null,
            torso: null,
            legs: null,
            pocket1: null,
            pocket2: null,
            pocket3: null,
            back: null,
          },
          changedSlots: [],
          wear: {
            stick: 0,
          },
          gearPieces: {
            mainHand: null,
            secondHand: null,
            head: null,
            torso: null,
            legs: null,
            pocket1: null,
            pocket2: null,
            pocket3: null,
            back: null,
          },
          completedMaps: [],
          judgingResets: 0,
        },
      ],
      chest: {
        pieces: {
          stick: 2,
          berry: 0,
          bandage: 1,
          stone: 3,
          rope: 2,
          club: 1,
          fiberCap: 1,
          hideShield: 1,
          stoneHatchet: 0,
          flint: 1,
          ore: 0,
          pickaxe: 0,
          whetstone: 0,
          hideCarrier: 1,
        },
      },
      resurrectionUsesSpent: 2,
      resurrectionNextReturnAtMs: 1760000028800000,
      chestPieces: [
        {
          kind: "club",
          numbers: {
            damage: 11,
            blows: 19,
          },
          wear: 4,
          enchantment: {
            kind: "flame",
            value: 4,
          },
        },
        {
          kind: "fiberCap",
          numbers: {
            insulation: 9,
            minutes: 470,
          },
          wear: 12,
        },
        {
          kind: "hideShield",
          numbers: {
            reduction: 2,
            blows: 22,
          },
          wear: 0,
        },
        {
          kind: "flint",
          numbers: {
            shortening: 0,
            uses: 18,
          },
          wear: 6,
        },
      ],
    },
    nextCharacterId: 4,
    run: {
      practice: {
        exploration: 3,
        smallItemGathering: 5,
        oneHandedCombat: 2,
        tending: 3,
      },
      mapId: "forestDeep",
      seed: 204219582,
      minute: 212,
      tiles: [
        {
          col: 0,
          row: 0,
          at: {
            q: 0,
            r: 0,
          },
          revealed: false,
          stepMinutes: 5,
          stock: {
            stick: 12,
          },
        },
        {
          col: 1,
          row: 0,
          at: {
            q: 1,
            r: 0,
          },
          revealed: true,
          stepMinutes: 5,
          stock: {
            stick: 12,
            berry: 8,
          },
        },
        {
          col: 2,
          row: 0,
          at: {
            q: 2,
            r: 0,
          },
          revealed: false,
          stepMinutes: 5,
          stock: {},
        },
        {
          col: 3,
          row: 0,
          at: {
            q: 3,
            r: 0,
          },
          revealed: false,
          stepMinutes: 5,
          stock: {
            moss: 6,
          },
        },
        {
          col: 4,
          row: 0,
          at: {
            q: 4,
            r: 0,
          },
          revealed: false,
          stepMinutes: 5,
          stock: {
            stick: 12,
            fiber: 6,
          },
        },
        {
          col: 0,
          row: 1,
          at: {
            q: 0,
            r: 1,
          },
          revealed: true,
          stepMinutes: 5,
          stock: {
            berry: 3,
          },
        },
        {
          col: 1,
          row: 1,
          at: {
            q: 1,
            r: 1,
          },
          revealed: true,
          stepMinutes: 5,
          stock: {
            stick: 0,
            moss: 6,
          },
        },
        {
          col: 2,
          row: 1,
          at: {
            q: 2,
            r: 1,
          },
          revealed: true,
          stepMinutes: 5,
          stock: {
            stick: 11,
          },
        },
        {
          col: 3,
          row: 1,
          at: {
            q: 3,
            r: 1,
          },
          revealed: false,
          stepMinutes: 5,
          stock: {
            berry: 8,
          },
        },
        {
          col: 4,
          row: 1,
          at: {
            q: 4,
            r: 1,
          },
          revealed: false,
          stepMinutes: 5,
          stock: {},
        },
        {
          col: 0,
          row: 2,
          at: {
            q: -1,
            r: 2,
          },
          revealed: false,
          stepMinutes: 5,
          stock: {
            fiber: 6,
          },
        },
        {
          col: 1,
          row: 2,
          at: {
            q: 0,
            r: 2,
          },
          revealed: true,
          stepMinutes: 5,
          stock: {},
        },
        {
          col: 2,
          row: 2,
          at: {
            q: 1,
            r: 2,
          },
          revealed: false,
          stepMinutes: 5,
          stock: {
            stick: 12,
          },
        },
        {
          col: 3,
          row: 2,
          at: {
            q: 2,
            r: 2,
          },
          revealed: false,
          stepMinutes: 5,
          stock: {
            stick: 12,
            berry: 8,
          },
        },
        {
          col: 4,
          row: 2,
          at: {
            q: 3,
            r: 2,
          },
          revealed: false,
          stepMinutes: 5,
          stock: {},
        },
        {
          col: 0,
          row: 3,
          at: {
            q: -1,
            r: 3,
          },
          revealed: false,
          stepMinutes: 5,
          stock: {
            stick: 12,
          },
        },
        {
          col: 1,
          row: 3,
          at: {
            q: 0,
            r: 3,
          },
          revealed: false,
          stepMinutes: 5,
          stock: {
            berry: 8,
            moss: 6,
          },
        },
        {
          col: 2,
          row: 3,
          at: {
            q: 1,
            r: 3,
          },
          revealed: false,
          stepMinutes: 5,
          stock: {},
        },
        {
          col: 3,
          row: 3,
          at: {
            q: 2,
            r: 3,
          },
          revealed: false,
          stepMinutes: 5,
          stock: {
            stick: 12,
          },
        },
        {
          col: 4,
          row: 3,
          at: {
            q: 3,
            r: 3,
          },
          revealed: false,
          stepMinutes: 5,
          stock: {
            fiber: 6,
          },
        },
        {
          col: 0,
          row: 4,
          at: {
            q: -2,
            r: 4,
          },
          revealed: false,
          stepMinutes: 5,
          stock: {},
        },
        {
          col: 1,
          row: 4,
          at: {
            q: -1,
            r: 4,
          },
          revealed: false,
          stepMinutes: 5,
          stock: {
            stick: 12,
          },
        },
        {
          col: 2,
          row: 4,
          at: {
            q: 0,
            r: 4,
          },
          revealed: false,
          stepMinutes: 5,
          stock: {
            berry: 8,
          },
        },
        {
          col: 3,
          row: 4,
          at: {
            q: 1,
            r: 4,
          },
          revealed: false,
          stepMinutes: 5,
          stock: {},
        },
        {
          col: 4,
          row: 4,
          at: {
            q: 2,
            r: 4,
          },
          revealed: false,
          stepMinutes: 5,
          stock: {
            stick: 12,
            moss: 6,
          },
        },
      ],
      character: {
        skills: {
          exploration: {
            practice: 50,
            ranks: {
              practicedStep: 2,
            },
          },
          smallItemGathering: {
            practice: 85,
            ranks: {
              keenEye: 1,
            },
          },
          campfireCrafting: {
            practice: 110,
            ranks: {
              dismantling: 1,
            },
          },
          eating: {
            practice: 80,
            ranks: {
              warmMeal: 1,
            },
          },
          flameSpell: {
            practice: 6,
            ranks: {
              quickHand: 1,
            },
          },
          emberSpell: {
            practice: 130,
            ranks: {
              strongerEmber: 1,
              emberFeeding: 1,
            },
          },
          frostSpell: {
            practice: 130,
            ranks: {
              longerFrost: 1,
              brittleIce: 1,
            },
          },
          enchanting: {
            practice: 0,
            ranks: {},
          },
          oneHandedCombat: {
            practice: 100,
            ranks: {
              weaponThrow: 1,
            },
          },
          kicking: {
            practice: 60,
            ranks: {
              pawKick: 1,
            },
          },
          dodging: {
            practice: 35,
            ranks: {
              vigilance: 1,
            },
          },
          senseSpell: {
            practice: 70,
            ranks: {
              summoning: 1,
            },
          },
          renewSpell: {
            practice: 35,
            ranks: {
              greatRenewing: 1,
            },
          },
          tending: {
            practice: 110,
            ranks: {
              strongerRoll: 1,
              pressure: 1,
            },
          },
        },
        id: 1,
        at: {
          q: 1,
          r: 1,
        },
        traits: {
          carryingCapacity: 15,
        },
        backpack: {
          stick: 10,
          berry: 2,
          moss: 1,
          fiber: 0,
          bandage: 1,
          driedBerry: 0,
          mushroom: 0,
          firewood: 0,
          torch: 0,
          herb: 0,
          poultice: 0,
          wolfHide: 0,
          wolfFang: 0,
          bearFur: 0,
          stoneKnife: 0,
          spear: 0,
          fangKnife: 0,
          fiberCap: 0,
          fiberTunic: 0,
          fiberLeggings: 0,
          leatherTunic: 0,
          furTunic: 0,
          hideShield: 0,
          stone: 1,
          rope: 1,
          club: 1,
          stoneHatchet: 1,
          flint: 0,
          ore: 0,
          pickaxe: 0,
          whetstone: 0,
          hideCarrier: 0,
        },
        gear: {
          mainHand: "stick",
          secondHand: null,
          head: null,
          torso: null,
          legs: null,
          pocket1: "bandage",
          pocket2: "bandage",
          pocket3: null,
          back: "hideCarrier",
        },
        wear: {
          stick: 1,
        },
        backpackPieces: [
          {
            kind: "club",
            numbers: {
              damage: 13,
              blows: 24,
            },
            wear: 0,
            enchantment: {
              kind: "ember",
              value: 5,
            },
            madeHere: true,
          },
          {
            kind: "stoneHatchet",
            numbers: {
              shortening: 4,
              uses: 30,
            },
            wear: 9,
          },
        ],
        gearPieces: {
          mainHand: null,
          secondHand: null,
          head: null,
          torso: null,
          legs: null,
          pocket1: null,
          pocket2: null,
          pocket3: null,
          back: null,
        },
      },
      madeHereCounts: {
        rope: 1,
      },
      body: {
        temperature: 36.4,
        satiety: 71.2,
        health: 65.85,
      },
      natureEnergy: 80.5,
      hasNatureEnergy: true,
      figure: {
        archetype: "craftsman",
        at: {
          q: 1,
          r: 1,
        },
      },
      campfires: [
        {
          at: {
            q: 1,
            r: 1,
          },
          minutesLeft: 41,
        },
      ],
      burningItems: [
        {
          item: "stick",
          at: {
            q: 1,
            r: 1,
          },
          minutesLeft: 2,
        },
      ],
      current: {
        activity: {
          kind: "rule",
          ruleId: 4,
          action: {
            kind: "craft",
            item: "bandage",
          },
        },
        startMinute: 210,
        endMinute: 220,
        stepTo: null,
      },
      activeCombat: null,
      lastCombat: {
        creatureId: "wolf",
        attackMinute: 190,
        resolveMinute: 195,
        result: {
          practice: {
            oneHandedCombat: 3,
            tending: 2,
            kicking: 1,
          },
          characterHealth: 88,
          creatureHealth: 0,
          outcome: "creatureDefeated",
          exchanges: [
            {
              creatureEffects: {
                burn: {
                  damage: 4,
                  creatureHealth: 18,
                  ends: false,
                },
              },
              creatureAction: {
                kind: "strike",
                damage: 7,
                characterHealth: 86,
              },
              characterAction: {
                ruleId: 3,
                action: {
                  kind: "strike",
                  item: "stick",
                },
                damage: 6,
                creatureHealth: 18,
                characterHealth: 86,
                refill: true,
                broke: true,
                power: "flame",
              },
            },
            {
              creatureEffects: {
                burn: {
                  damage: 4,
                  creatureHealth: 14,
                  ends: true,
                },
                slow: {
                  takesTurn: false,
                  ends: false,
                },
              },
              creatureAction: {
                kind: "strike",
                damage: 7,
                characterHealth: 79,
              },
              characterAction: {
                ruleId: 7,
                action: {
                  kind: "equip",
                  item: "bandage",
                },
                refill: false,
                damage: 0,
                creatureHealth: 18,
                characterHealth: 79,
                broke: false,
              },
            },
            {
              creatureEffects: {
                slow: {
                  takesTurn: false,
                  ends: true,
                },
              },
              creatureAction: {
                kind: "strike",
                damage: 7,
                characterHealth: 72,
              },
              characterAction: {
                ruleId: 3,
                action: {
                  kind: "strike",
                  item: "stick",
                },
                damage: 6,
                creatureHealth: 12,
                characterHealth: 72,
                refill: true,
                broke: true,
              },
            },
            {
              creatureAction: {
                kind: "strike",
                damage: 7,
                characterHealth: 65,
              },
              characterAction: {
                ruleId: 8,
                action: {
                  kind: "pressure",
                  item: "bandage",
                },
                refill: false,
                damage: 0,
                creatureHealth: 12,
                characterHealth: 95,
                broke: false,
              },
            },
            {
              creatureAction: {
                kind: "strike",
                damage: 7,
                characterHealth: 88,
              },
              characterAction: {
                ruleId: 8,
                action: {
                  kind: "pressure",
                  item: "bandage",
                },
                refill: true,
                damage: 0,
                creatureHealth: 12,
                characterHealth: 100,
                broke: false,
              },
            },
            {
              creatureAction: {
                kind: "strike",
                damage: 7,
                characterHealth: 93,
              },
              characterAction: {
                ruleId: 9,
                action: {
                  kind: "kickPaw",
                },
                refill: false,
                damage: 0,
                creatureHealth: 12,
                characterHealth: 93,
                broke: false,
              },
            },
            {
              creatureAction: {
                kind: "strike",
                damage: 5,
                characterHealth: 88,
              },
              characterAction: {
                ruleId: 10,
                action: {
                  kind: "throwWeapon",
                  item: "club",
                },
                refill: true,
                damage: 36,
                creatureHealth: 0,
                characterHealth: 88,
                broke: false,
              },
            },
          ],
          ruleStarts: {
            3: 2,
            7: 1,
            8: 2,
            9: 1,
            10: 1,
          },
          gear: {
            mainHand: null,
            secondHand: null,
            head: null,
            torso: null,
            legs: null,
            pocket1: null,
            pocket2: null,
            pocket3: null,
            back: "hideCarrier",
          },
          backpack: {
            stick: 2,
            berry: 2,
            moss: 1,
            fiber: 0,
            bandage: 1,
            driedBerry: 0,
            mushroom: 0,
            firewood: 0,
            torch: 0,
            herb: 0,
            poultice: 0,
            wolfHide: 0,
            wolfFang: 0,
            bearFur: 0,
            stoneKnife: 0,
            spear: 0,
            fangKnife: 0,
            fiberCap: 0,
            fiberTunic: 0,
            fiberLeggings: 0,
            leatherTunic: 0,
            furTunic: 0,
            hideShield: 0,
            stone: 1,
            rope: 1,
            club: 1,
            stoneHatchet: 0,
            flint: 0,
            ore: 0,
            pickaxe: 0,
            whetstone: 0,
            hideCarrier: 0,
          },
          wear: {
            stick: 0,
          },
          backpackPieces: [
            {
              kind: "club",
              numbers: {
                damage: 13,
                blows: 24,
              },
              wear: 0,
              madeHere: true,
            },
          ],
          gearPieces: {
            mainHand: null,
            secondHand: null,
            head: null,
            torso: null,
            legs: null,
            pocket1: null,
            pocket2: null,
            pocket3: null,
            back: null,
          },
          characterFirst: false,
          natureEnergy: 72,
          wrap: {
            kind: "timed",
            minutesLeft: 57,
          },
        },
      },
      attackRandom: 2654435769,
      attackCooldownStart: 195,
      wanderRandom: 1013904223,
      gatherRandom: 3141592653,
      streak: 16,
      defeatedAttacks: 0,
      death: null,
      completion: null,
      copy: {
        program: {
          groups: [
            {
              id: 1,
              name: "Program",
              condition: {
                connective: "any",
                parts: [
                  {
                    kind: "always",
                  },
                  {
                    connective: "all",
                    parts: [
                      {
                        kind: "awayFromCampfire",
                      },
                      {
                        kind: "itemBelow",
                        item: "stick",
                        value: 2,
                        opposite: true,
                      },
                    ],
                  },
                  {
                    gone: "Stary warunek",
                  },
                ],
              },
              rules: [
                {
                  id: 1,
                  condition: {
                    connective: "all",
                    parts: [
                      {
                        kind: "always",
                      },
                      {
                        kind: "itemBelow",
                        item: "berry",
                        value: 1,
                        opposite: true,
                      },
                    ],
                  },
                  action: {
                    kind: "explore",
                  },
                },
                {
                  id: 2,
                  condition: {
                    kind: "itemBelow",
                    item: "stick",
                    value: 8,
                  },
                  action: {
                    kind: "gather",
                    resource: "stick",
                  },
                },
                {
                  id: 3,
                  condition: {
                    connective: "any",
                    parts: [
                      {
                        kind: "opponentHealthBelow",
                        value: 30,
                      },
                      {
                        kind: "itemBelow",
                        item: "stick",
                        value: 4,
                        opposite: true,
                      },
                    ],
                  },
                  action: {
                    kind: "strike",
                    item: "stick",
                  },
                },
                {
                  id: 4,
                  condition: {
                    kind: "itemBelow",
                    item: "bandage",
                    value: 2,
                  },
                  action: {
                    kind: "craft",
                    item: "bandage",
                  },
                },
                {
                  id: 5,
                  condition: {
                    kind: "healthBelow",
                    value: 40,
                  },
                  action: {
                    kind: "tend",
                    item: "bandage",
                  },
                },
                {
                  id: 6,
                  condition: {
                    kind: "temperatureBelow",
                    value: 36.5,
                  },
                  action: {
                    gone: "Wytwórz — tłuk",
                  },
                },
              ],
            },
          ],
          nextGroupId: 2,
          nextRuleId: 7,
          tripPlan: {
            take: [
              {
                item: "stick",
                count: 4,
              },
              {
                gone: "tłuk",
                count: 3,
              },
            ],
            bring: [
              {
                item: "berry",
                count: 5,
              },
              {
                item: "stick",
                count: 20,
              },
            ],
          },
        },
        programId: null,
        deletedName: "Program 2",
        base: {
          groups: [
            {
              id: 1,
              name: "Program",
              condition: {
                connective: "any",
                parts: [
                  {
                    kind: "always",
                  },
                  {
                    connective: "all",
                    parts: [
                      {
                        kind: "awayFromCampfire",
                      },
                      {
                        kind: "itemBelow",
                        item: "stick",
                        value: 2,
                        opposite: true,
                      },
                    ],
                  },
                  {
                    gone: "Stary warunek",
                  },
                ],
              },
              rules: [
                {
                  id: 1,
                  condition: {
                    connective: "all",
                    parts: [
                      {
                        kind: "always",
                      },
                      {
                        kind: "itemBelow",
                        item: "berry",
                        value: 1,
                        opposite: true,
                      },
                    ],
                  },
                  action: {
                    kind: "explore",
                  },
                },
                {
                  id: 2,
                  condition: {
                    kind: "itemBelow",
                    item: "stick",
                    value: 8,
                  },
                  action: {
                    kind: "gather",
                    resource: "stick",
                  },
                },
                {
                  id: 3,
                  condition: {
                    connective: "any",
                    parts: [
                      {
                        kind: "opponentHealthBelow",
                        value: 30,
                      },
                      {
                        kind: "itemBelow",
                        item: "stick",
                        value: 4,
                        opposite: true,
                      },
                    ],
                  },
                  action: {
                    kind: "strike",
                    item: "stick",
                  },
                },
                {
                  id: 4,
                  condition: {
                    kind: "itemBelow",
                    item: "bandage",
                    value: 2,
                  },
                  action: {
                    kind: "craft",
                    item: "bandage",
                  },
                },
                {
                  id: 5,
                  condition: {
                    kind: "healthBelow",
                    value: 40,
                  },
                  action: {
                    kind: "tend",
                    item: "bandage",
                  },
                },
              ],
            },
          ],
          nextGroupId: 2,
          nextRuleId: 6,
          tripPlan: {
            take: [
              {
                item: "stick",
                count: 4,
              },
              {
                gone: "tłuk",
                count: 3,
              },
            ],
            bring: [
              {
                item: "berry",
                count: 5,
              },
              {
                item: "stick",
                count: 20,
              },
            ],
          },
        },
      },
      bringPlan: [
        {
          item: "berry",
          count: 5,
        },
        {
          item: "stick",
          count: 20,
        },
      ],
      deposited: null,
      solvedMapRun: false,
      deathSettlement: null,
      longestStreak: 40,
      minutesByAction: {
        explore: 40,
        wander: 30,
        walkTo: 20,
        walkToCampfire: 6,
        gather: 42,
        patrol: 0,
        craftCampfire: 20,
        lightCampfire: 5,
        lightItem: 0,
        feedCampfire: 5,
        eat: 5,
        tend: 10,
        equip: 4,
        craft: 10,
        wait: 2,
        combat: 5,
        repair: 0,
        wrap: 5,
        sense: 0,
        renew: 0,
        drop: 3,
        flintCampfire: 0,
        flintItem: 0,
        sharpen: 0,
        patch: 0,
        dismantleCampfire: 0,
        summon: 0,
        greatRenewal: 0,
        enchantFlame: 0,
        enchantEmber: 0,
        enchantFrost: 0,
        enchantWarmth: 0,
        chip: 0,
        split: 0,
      },
      enteredWith: [
        {
          item: "stick",
          count: 4,
        },
        {
          item: "rope",
          count: 1,
        },
      ],
      completionSettlement: null,
      pieceRandom: 2718281828,
      flintRandom: 1618033988,
      extractionRandom: 3141592653,
      wrap: {
        kind: "timed",
        minutesLeft: 40,
      },
      warmMeal: {
        minutesLeft: 37,
      },
      characterCompletedMap: false,
      pausedForTutorial: false,
    },
    lastSeed: 204219582,
    paused: true,
    solvedMaps: ["forestEdge", "forest"],
    pace: 8,
    discovery: {
      trees: [],
      actions: ["feedCampfire"],
      conditions: ["natureEnergyBelow"],
      items: [],
      creatures: [],
      archetypes: ["craftsman"],
    },
    realMsCarry: 437.5,
    loops: {
      2: {
        program: {
          groups: [
            {
              id: 1,
              name: "Program",
              condition: {
                kind: "always",
              },
              rules: [
                {
                  id: 1,
                  condition: {
                    connective: "all",
                    parts: [
                      {
                        kind: "hereBelow",
                        resource: "berry",
                        value: 1,
                      },
                      {
                        kind: "itemBelow",
                        item: "berry",
                        value: 1,
                        opposite: true,
                      },
                    ],
                  },
                  action: {
                    kind: "walkTo",
                    resource: "berry",
                  },
                },
                {
                  id: 3,
                  condition: {
                    connective: "any",
                    parts: [
                      {
                        kind: "itemBelow",
                        item: "berry",
                        value: 12,
                      },
                      {
                        kind: "itemBelow",
                        item: "stick",
                        value: 4,
                        opposite: true,
                      },
                    ],
                  },
                  action: {
                    kind: "patrol",
                    resource: "berry",
                  },
                },
                {
                  id: 4,
                  condition: {
                    kind: "itemBelow",
                    item: "bandage",
                    value: 2,
                  },
                  action: {
                    kind: "craft",
                    item: "bandage",
                  },
                },
                {
                  id: 5,
                  condition: {
                    kind: "healthBelow",
                    value: 40,
                  },
                  action: {
                    kind: "tend",
                    item: "bandage",
                  },
                },
              ],
            },
            {
              id: 2,
              name: "Noc",
              condition: {
                connective: "any",
                parts: [
                  {
                    kind: "temperatureBelow",
                    value: 35.5,
                  },
                  {
                    connective: "all",
                    parts: [
                      {
                        kind: "awayFromCampfire",
                      },
                      {
                        kind: "itemBelow",
                        item: "stick",
                        value: 2,
                        opposite: true,
                      },
                    ],
                  },
                ],
              },
              rules: [
                {
                  id: 2,
                  condition: {
                    kind: "awayFromCampfire",
                  },
                  action: {
                    kind: "walkToCampfire",
                  },
                },
                {
                  id: 6,
                  condition: {
                    gone: "Stary warunek",
                  },
                  action: {
                    gone: "Wytwórz — tłuk",
                  },
                },
              ],
            },
          ],
          nextGroupId: 3,
          nextRuleId: 7,
          tripPlan: {
            take: [
              {
                item: "berry",
                count: 2,
              },
              {
                item: "bandage",
                count: 1,
              },
              {
                gone: "tłuk",
                count: 2,
              },
            ],
            bring: [
              {
                item: "stick",
                count: 12,
              },
              {
                gone: "tłuk",
                count: 1,
              },
            ],
          },
        },
        run: {
          practice: {
            exploration: 2,
          },
          mapId: "forest",
          seed: 77,
          minute: 42,
          tiles: [
            {
              col: 0,
              row: 0,
              at: {
                q: 0,
                r: 0,
              },
              revealed: false,
              stepMinutes: 5,
              stock: {
                stick: 12,
              },
            },
            {
              col: 1,
              row: 0,
              at: {
                q: 1,
                r: 0,
              },
              revealed: true,
              stepMinutes: 5,
              stock: {
                berry: 8,
              },
            },
            {
              col: 2,
              row: 0,
              at: {
                q: 2,
                r: 0,
              },
              revealed: false,
              stepMinutes: 5,
              stock: {},
            },
            {
              col: 3,
              row: 0,
              at: {
                q: 3,
                r: 0,
              },
              revealed: false,
              stepMinutes: 5,
              stock: {
                moss: 6,
              },
            },
            {
              col: 0,
              row: 1,
              at: {
                q: 0,
                r: 1,
              },
              revealed: true,
              stepMinutes: 5,
              stock: {},
            },
            {
              col: 1,
              row: 1,
              at: {
                q: 1,
                r: 1,
              },
              revealed: true,
              stepMinutes: 5,
              stock: {
                stick: 3,
              },
            },
            {
              col: 2,
              row: 1,
              at: {
                q: 2,
                r: 1,
              },
              revealed: true,
              stepMinutes: 5,
              stock: {
                fiber: 6,
              },
            },
            {
              col: 3,
              row: 1,
              at: {
                q: 3,
                r: 1,
              },
              revealed: false,
              stepMinutes: 5,
              stock: {},
            },
            {
              col: 0,
              row: 2,
              at: {
                q: -1,
                r: 2,
              },
              revealed: false,
              stepMinutes: 5,
              stock: {
                stick: 12,
              },
            },
            {
              col: 1,
              row: 2,
              at: {
                q: 0,
                r: 2,
              },
              revealed: true,
              stepMinutes: 5,
              stock: {},
            },
            {
              col: 2,
              row: 2,
              at: {
                q: 1,
                r: 2,
              },
              revealed: false,
              stepMinutes: 5,
              stock: {
                berry: 8,
              },
            },
            {
              col: 3,
              row: 2,
              at: {
                q: 2,
                r: 2,
              },
              revealed: false,
              stepMinutes: 5,
              stock: {},
            },
            {
              col: 0,
              row: 3,
              at: {
                q: -1,
                r: 3,
              },
              revealed: false,
              stepMinutes: 5,
              stock: {},
            },
            {
              col: 1,
              row: 3,
              at: {
                q: 0,
                r: 3,
              },
              revealed: false,
              stepMinutes: 5,
              stock: {
                moss: 6,
              },
            },
            {
              col: 2,
              row: 3,
              at: {
                q: 1,
                r: 3,
              },
              revealed: false,
              stepMinutes: 5,
              stock: {},
            },
            {
              col: 3,
              row: 3,
              at: {
                q: 2,
                r: 3,
              },
              revealed: false,
              stepMinutes: 5,
              stock: {
                stick: 12,
              },
            },
          ],
          character: {
            skills: {
              exploration: {
                practice: 0,
                ranks: {},
              },
              smallItemGathering: {
                practice: 0,
                ranks: {},
              },
              campfireCrafting: {
                practice: 0,
                ranks: {},
              },
              eating: {
                practice: 0,
                ranks: {},
              },
              flameSpell: {
                practice: 0,
                ranks: {},
              },
              emberSpell: {
                practice: 0,
                ranks: {},
              },
              frostSpell: {
                practice: 0,
                ranks: {},
              },
              enchanting: {
                practice: 0,
                ranks: {},
              },
              oneHandedCombat: {
                practice: 0,
                ranks: {},
              },
              kicking: {
                practice: 0,
                ranks: {},
              },
              dodging: {
                practice: 0,
                ranks: {},
              },
              tending: {
                practice: 0,
                ranks: {},
              },
              sparkSpell: {
                practice: 130,
                ranks: {
                  firstBlow: 1,
                },
              },
              gustSpell: {
                practice: 55,
                ranks: {
                  galeOpening: 1,
                },
              },
              wrapSpell: {
                practice: 35,
                ranks: {
                  secondSkin: 1,
                },
              },
            },
            id: 2,
            at: {
              q: 1,
              r: 1,
            },
            traits: {
              carryingCapacity: 15,
            },
            backpack: {
              stick: 3,
              berry: 0,
              moss: 0,
              fiber: 0,
              driedBerry: 0,
              mushroom: 0,
              firewood: 0,
              torch: 0,
              herb: 0,
              poultice: 0,
              wolfHide: 0,
              wolfFang: 0,
              bearFur: 0,
              stoneKnife: 0,
              spear: 0,
              fangKnife: 0,
              fiberCap: 0,
              fiberTunic: 0,
              fiberLeggings: 0,
              leatherTunic: 0,
              furTunic: 0,
              hideShield: 0,
              bandage: 0,
              stone: 0,
              rope: 1,
              club: 0,
              stoneHatchet: 0,
              flint: 0,
              ore: 0,
              pickaxe: 0,
              whetstone: 0,
              hideCarrier: 0,
            },
            gear: {
              mainHand: "club",
              secondHand: null,
              head: null,
              torso: null,
              legs: null,
              pocket1: null,
              pocket2: null,
              pocket3: null,
              back: null,
            },
            wear: {
              stick: 3,
            },
            backpackPieces: [],
            gearPieces: {
              mainHand: {
                kind: "club",
                numbers: {
                  damage: 14,
                  blows: 23,
                },
                wear: 9,
                madeHere: true,
              },
              secondHand: null,
              head: null,
              torso: null,
              legs: null,
              pocket1: null,
              pocket2: null,
              pocket3: null,
              back: null,
            },
          },
          madeHereCounts: {
            rope: 1,
          },
          body: {
            temperature: 36.6,
            satiety: 90.5,
            health: 100,
          },
          natureEnergy: 100,
          hasNatureEnergy: true,
          figure: null,
          campfires: [],
          burningItems: [],
          current: {
            activity: {
              kind: "rule",
              ruleId: 5,
              action: {
                kind: "tend",
                item: "bandage",
              },
            },
            startMinute: 40,
            endMinute: 50,
            stepTo: null,
          },
          activeCombat: null,
          lastCombat: {
            creatureId: "wolf",
            attackMinute: 20,
            resolveMinute: 25,
            result: {
              practice: {},
              characterHealth: 93,
              creatureHealth: 24,
              outcome: "characterFled",
              characterFirst: true,
              exchanges: [
                {
                  creatureAction: {
                    kind: "strike",
                    damage: 7,
                    characterHealth: 93,
                  },
                  characterAction: null,
                },
                {
                  creatureEffects: {
                    burn: {
                      damage: 3,
                      creatureHealth: 21,
                      ends: true,
                    },
                    slow: {
                      takesTurn: true,
                      ends: false,
                    },
                  },
                  creatureAction: {
                    kind: "lost",
                  },
                  characterAction: {
                    ruleId: 1,
                    action: {
                      kind: "gale",
                    },
                    refill: false,
                    damage: 0,
                    creatureHealth: 24,
                    characterHealth: 93,
                    broke: false,
                  },
                },
                {
                  creatureAction: null,
                  characterAction: {
                    ruleId: 1,
                    action: {
                      kind: "gust",
                    },
                    refill: false,
                    damage: 0,
                    creatureHealth: 24,
                    characterHealth: 93,
                    broke: false,
                  },
                },
              ],
              ruleStarts: {
                1: 1,
              },
              gear: {
                mainHand: "club",
                secondHand: null,
                head: null,
                torso: null,
                legs: null,
                pocket1: null,
                pocket2: null,
                pocket3: null,
                back: null,
              },
              backpack: {
                stick: 3,
                berry: 0,
                moss: 0,
                fiber: 0,
                driedBerry: 0,
                mushroom: 0,
                firewood: 0,
                torch: 0,
                herb: 0,
                poultice: 0,
                wolfHide: 0,
                wolfFang: 0,
                bearFur: 0,
                stoneKnife: 0,
                spear: 0,
                fangKnife: 0,
                fiberCap: 0,
                fiberTunic: 0,
                fiberLeggings: 0,
                leatherTunic: 0,
                furTunic: 0,
                hideShield: 0,
                bandage: 0,
                stone: 0,
                rope: 1,
                club: 0,
                stoneHatchet: 0,
                flint: 0,
                ore: 0,
                pickaxe: 0,
                whetstone: 0,
                hideCarrier: 0,
              },
              backpackPieces: [],
              gearPieces: {
                mainHand: {
                  kind: "club",
                  numbers: {
                    damage: 14,
                    blows: 23,
                  },
                  wear: 9,
                  madeHere: true,
                },
                secondHand: null,
                head: null,
                torso: null,
                legs: null,
                pocket1: null,
                pocket2: null,
                pocket3: null,
                back: null,
              },
              wear: {
                stick: 3,
              },
              natureEnergy: 70,
              wrap: {
                kind: "lasting",
                blowsLeft: 2,
              },
            },
          },
          attackRandom: 11,
          attackCooldownStart: 25,
          wanderRandom: 22,
          gatherRandom: 33,
          streak: 42,
          defeatedAttacks: 0,
          death: null,
          completion: null,
          pieceRandom: 44,
          flintRandom: 55,
          extractionRandom: 66,
          wrap: {
            kind: "lasting",
            blowsLeft: 2,
          },
          warmMeal: {
            minutesLeft: 12,
          },
        },
        runNumber: 4,
        completed: 3,
        practice: {
          exploration: 12,
          smallItemGathering: 30,
        },
        inARow: 2,
        loopRecord: 3,
      },
    },
    stoppedLoops: {
      3: {
        exploration: 9,
        smallItemGathering: 1,
      },
    },
    awayReport: [
      {
        characterId: 3,
        minutes: 57,
        chest: {},
        resurrectionUsed: false,
        stop: {
          generation: 3,
          away: true,
        },
      },
      {
        characterId: 1,
        minutes: 0,
        chest: {},
        resurrectionUsed: false,
        stop: {
          generation: 2,
          away: false,
        },
      },
      {
        characterId: 2,
        minutes: 120,
        chest: {
          stick: 7,
          berry: -2,
          bandage: 2,
        },
        resurrectionUsed: true,
        stop: null,
      },
    ],
    saveTimeMs: 1760000000000,
    madeAtMs: 1759900000000,
    hints: {
      shown: ["headquartersSteps", "pickAnimation"],
      restored: true,
    },
    knowledgeSeen: {
      trees: 5,
      actions: 17,
      conditions: 9,
      items: 0,
      creatures: 0,
    },
  },
};
