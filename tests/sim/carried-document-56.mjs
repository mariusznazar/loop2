// The full document of version 56 of the saved game state, copied whole and unchanged from
// `WITH_JOURNEY` of `tests/sim/saved-game-fixture.mjs` at commit `3b3b8d345`, where version 56 was the
// current one: its `DOCUMENT` beside a journey that goes on. It is read as a carried version (D-206,
// D-213). It keeps the shape of its version whatever the current one becomes.

export const DOCUMENT_OF_56 = {
  version: 56,
  game: {
    programs: [
      {
        id: 1,
        name: "Program",
        kind: "map",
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
        kind: "map",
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
                    besides: [
                      {
                        resource: "stick",
                      },
                      {
                        resource: "moss",
                      },
                    ],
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
                {
                  id: 8,
                  condition: {
                    kind: "inLand",
                    land: "wasteland",
                  },
                  action: {
                    kind: "wander",
                    away: true,
                  },
                },
                {
                  id: 9,
                  condition: {
                    kind: "campDistanceBelow",
                    value: 12,
                    opposite: true,
                  },
                  action: {
                    kind: "wander",
                  },
                },
                {
                  id: 10,
                  condition: {
                    kind: "farthestBelow",
                    value: 12,
                    opposite: true,
                  },
                  action: {
                    kind: "walkToCamp",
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
                {
                  id: 6,
                  condition: {
                    kind: "temperatureBelow",
                    value: 36,
                  },
                  action: {
                    use: 2,
                    values: {
                      1: "berry",
                      2: 30,
                    },
                  },
                },
                {
                  id: 7,
                  condition: {
                    kind: "always",
                  },
                  action: {
                    use: 2,
                    values: {
                      1: {
                        gone: "tłuk",
                      },
                      2: 45,
                    },
                  },
                },
              ],
            },
          ],
          nextGroupId: 3,
          nextRuleId: 11,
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
            waitForAll: true,
          },
        },
        contentRevision: 4,
      },
      {
        id: 4,
        name: "Trzy czasowniki",
        kind: "map",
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
                    kind: "gale",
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
                {
                  id: 12,
                  condition: {
                    kind: "always",
                  },
                  action: {
                    kind: "lanternCampfire",
                  },
                },
                {
                  id: 13,
                  condition: {
                    kind: "dishBelow",
                    value: 30,
                  },
                  action: {
                    kind: "cookDish",
                    item: "berrySoup",
                  },
                },
                {
                  id: 14,
                  condition: {
                    kind: "always",
                  },
                  action: {
                    kind: "cookPot",
                    item: "mossBrew",
                  },
                },
                {
                  id: 17,
                  condition: {
                    kind: "fedSatietyBelow",
                    value: 40,
                  },
                  action: {
                    kind: "feed",
                    item: "meat",
                  },
                },
                {
                  id: 18,
                  condition: {
                    kind: "dishBelow",
                    value: 30,
                  },
                  action: {
                    kind: "cookPot",
                    item: "stew",
                  },
                },
                {
                  id: 15,
                  condition: {
                    kind: "fedSatietyBelow",
                    value: 40,
                  },
                  action: {
                    kind: "feed",
                    item: "mushroomsWithBerries",
                  },
                },
                {
                  id: 16,
                  condition: {
                    kind: "always",
                  },
                  action: {
                    kind: "walkToWanderers",
                  },
                },
              ],
            },
          ],
          nextGroupId: 2,
          nextRuleId: 19,
          tripPlan: {
            take: [],
            bring: [],
          },
        },
        contentRevision: 1,
      },
      {
        id: 5,
        name: "Obóz",
        kind: "camp",
        program: {
          groups: [
            {
              id: 1,
              name: "Grupa 1",
              condition: {
                kind: "always",
              },
              rules: [
                {
                  id: 1,
                  condition: {
                    kind: "satietyBelow",
                    value: 30,
                  },
                  action: {
                    kind: "eat",
                    item: "berry",
                  },
                },
                {
                  id: 2,
                  condition: {
                    connective: "all",
                    parts: [
                      {
                        kind: "itemBelow",
                        item: "firewood",
                        value: 60,
                        opposite: true,
                      },
                      {
                        kind: "campfireLeftBelow",
                        value: 1440,
                      },
                    ],
                  },
                  action: {
                    kind: "feedCampfire",
                    item: "firewood",
                  },
                },
                {
                  id: 3,
                  condition: {
                    kind: "campfireLeftBelow",
                    value: 60,
                  },
                  action: {
                    kind: "lanternCampfire",
                  },
                },
                {
                  id: 4,
                  condition: {
                    kind: "dishBelow",
                    value: 30,
                  },
                  action: {
                    kind: "cookDish",
                    item: "berrySoup",
                  },
                },
                {
                  id: 5,
                  condition: {
                    kind: "dishBelow",
                    value: 30,
                  },
                  action: {
                    kind: "cookPot",
                    item: "berrySoup",
                  },
                },
                {
                  id: 6,
                  condition: {
                    kind: "always",
                  },
                  action: {
                    use: 5,
                    values: {
                      1: 90,
                      2: "firewood",
                    },
                  },
                },
              ],
            },
          ],
          nextGroupId: 2,
          nextRuleId: 7,
          tripPlan: {
            take: [],
            bring: [],
          },
        },
        contentRevision: 2,
      },
    ],
    nextProgramId: 6,
    functions: [
      {
        id: 2,
        name: "Jedzenie",
        kind: "map",
        rules: [
          {
            id: 1,
            condition: {
              connective: "all",
              parts: [
                {
                  kind: "satietyBelow",
                  value: 30,
                  numberVariable: 2,
                },
                {
                  kind: "itemBelow",
                  item: "berry",
                  value: 1,
                  opposite: true,
                  thingVariable: 1,
                },
              ],
            },
            action: {
              kind: "eat",
              item: "berry",
              thingVariable: 1,
            },
          },
          {
            id: 3,
            condition: {
              gone: "Stary warunek",
            },
            action: {
              gone: "Wytwórz — tłuk",
            },
          },
        ],
        nextRuleId: 4,
        variables: [
          {
            id: 1,
            name: "rzecz",
            kind: "thing",
            initial: "berry",
          },
          {
            id: 2,
            name: "sytość",
            kind: "number",
            condition: "satietyBelow",
            initial: 30,
          },
        ],
        nextVariableId: 3,
      },
      {
        id: 5,
        name: "Ognisko",
        kind: "camp",
        rules: [
          {
            id: 1,
            condition: {
              kind: "campfireLeftBelow",
              value: 60,
              numberVariable: 1,
            },
            action: {
              kind: "feedCampfire",
              item: "firewood",
              thingVariable: 2,
            },
          },
        ],
        nextRuleId: 2,
        variables: [
          {
            id: 1,
            name: "żar",
            kind: "number",
            condition: "campfireLeftBelow",
            initial: 60,
          },
          {
            id: 2,
            name: "opał",
            kind: "thing",
            initial: "firewood",
          },
        ],
        nextVariableId: 3,
      },
    ],
    nextFunctionId: 8,
    mapPrograms: {
      1: 2,
      2: 3,
    },
    campPrograms: {
      2: 5,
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
        "cooking",
        "dressing",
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
        "cookDish",
        "cookPot",
        "dress",
        "tend",
        "craft",
        "equip",
        "pressure",
        "dismantleCampfire",
        "throwWeapon",
        "gale",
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
        "dishBelow",
        "campDistanceBelow",
        "farthestBelow",
        "inLand",
      ],
      items: [
        "stick",
        "berry",
        "campfire",
        "moss",
        "bandage",
        "stew",
        "pemmican",
        "herbBroth",
        "stone",
        "rope",
        "club",
      ],
      creatures: ["wolf"],
      archetypes: ["craftsman", "elementalMage", "cook"],
    },
    ruleCounts: {
      1: 3,
      2: 9,
      3: 4,
      4: 0,
      5: 0,
      6: 0,
      "-469762049": 2,
      "-469762051": 0,
      "-536870913": 0,
      "-536870915": 0,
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
        "-536870913": {
          reason: "covered",
          waitedMs: 12.5,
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
                heavierKick: 2,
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
        {
          id: 4,
          name: "Ula",
          archetypeId: "cook",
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
            cooking: {
              practice: 40,
              ranks: {
                quickCooking: 1,
              },
            },
            dressing: {
              practice: 10,
              ranks: {
                quickDressing: 1,
                carefulCutting: 1,
              },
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
          lantern: 1,
          pemmican: 2,
          herbBroth: 3,
          stew: 2,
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
        {
          kind: "lantern",
          numbers: {
            uses: 20,
          },
          wear: 5,
        },
      ],
    },
    nextCharacterId: 5,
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
              heavierKick: 2,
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
          wolfCarcass: 0,
          bearCarcass: 0,
          meat: 0,
          driedMeat: 0,
          stoneKnife: 0,
          spear: 0,
          fangKnife: 0,
          sword: 0,
          fiberCap: 0,
          fiberTunic: 0,
          fiberLeggings: 0,
          leatherTunic: 0,
          furTunic: 0,
          hideShield: 0,
          breastplate: 0,
          berrySoup: 0,
          mossBrew: 0,
          mushroomsWithBerries: 0,
          stew: 0,
          pemmican: 0,
          herbBroth: 0,
          stone: 1,
          rope: 1,
          club: 1,
          stoneHatchet: 1,
          flint: 0,
          ore: 0,
          pickaxe: 0,
          ironPickaxe: 0,
          whetstone: 0,
          hideCarrier: 0,
          lantern: 1,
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
          {
            kind: "lantern",
            numbers: {
              uses: 20,
            },
            wear: 17,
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
          emberMinutesLeft: 0,
          embersUsed: false,
        },
      ],
      furnace: null,
      fed: null,
      fedStreak: 0,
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
          characterHealth: 86,
          creatureHealth: 0,
          outcome: "creatureDefeated",
          exchanges: [
            {
              announced: 0,
              defends: true,
              creatureEffects: {
                burn: {
                  damage: 4,
                  creatureHealth: 14,
                  ends: false,
                },
              },
              characterAction: {
                ruleId: 3,
                action: {
                  kind: "strike",
                  item: "stick",
                },
                refill: true,
                damage: 6,
                creatureHealth: 18,
                characterHealth: 93,
                broke: true,
                power: "flame",
                missed: false,
                reaction: {
                  kind: "dodge",
                  avoided: false,
                },
              },
              creatureAction: {
                kind: "strike",
                damage: 4,
                characterHealth: 89,
                missed: false,
                defence: null,
              },
              strengths: {
                afterCharacter: {
                  character: 48.5,
                  creature: 0,
                },
                afterCreature: {
                  character: 48.5,
                  creature: 0,
                },
                afterReturn: {
                  character: 48.5,
                  creature: 30,
                },
              },
            },
            {
              announced: 1,
              defends: true,
              creatureEffects: {
                burn: {
                  damage: 4,
                  creatureHealth: 10,
                  ends: true,
                },
              },
              characterAction: {
                ruleId: 7,
                action: {
                  kind: "equip",
                  item: "bandage",
                },
                refill: false,
                damage: 0,
                creatureHealth: 14,
                characterHealth: 89,
                broke: false,
                missed: false,
                reaction: null,
              },
              creatureAction: {
                kind: "strike",
                damage: 10,
                characterHealth: 79,
                missed: false,
                defence: null,
              },
              strengths: {
                afterCharacter: {
                  character: 48.5,
                  creature: 30,
                },
                afterCreature: {
                  character: 48.5,
                  creature: 30,
                },
                afterReturn: {
                  character: 48.5,
                  creature: 30,
                },
              },
            },
            {
              announced: 0,
              defends: true,
              characterAction: {
                ruleId: 3,
                action: {
                  kind: "strike",
                  item: "stick",
                },
                refill: true,
                damage: 0,
                creatureHealth: 10,
                characterHealth: 79,
                broke: false,
                missed: true,
                reaction: {
                  kind: "dodge",
                  avoided: true,
                },
              },
              creatureAction: {
                kind: "strike",
                damage: 4,
                characterHealth: 75,
                missed: false,
                defence: null,
              },
              strengths: {
                afterCharacter: {
                  character: 44.5,
                  creature: 0,
                },
                afterCreature: {
                  character: 44.5,
                  creature: 0,
                },
                afterReturn: {
                  character: 44.5,
                  creature: 30,
                },
              },
            },
            {
              announced: 1,
              defends: true,
              characterAction: {
                ruleId: 8,
                action: {
                  kind: "pressure",
                  item: "bandage",
                },
                refill: false,
                damage: 0,
                creatureHealth: 10,
                characterHealth: 100,
                broke: false,
                missed: false,
                reaction: null,
              },
              creatureAction: {
                kind: "strike",
                damage: 0,
                characterHealth: 100,
                missed: true,
                defence: {
                  kind: "dodge",
                  ruleId: 11,
                  avoided: true,
                  damage: 3,
                  creatureHealth: 7,
                },
              },
              strengths: {
                afterCharacter: {
                  character: 44.5,
                  creature: 30,
                },
                afterCreature: {
                  character: 39.5,
                  creature: 30,
                },
                afterReturn: {
                  character: 39.5,
                  creature: 30,
                },
              },
            },
            {
              announced: 0,
              defends: true,
              characterAction: {
                ruleId: 8,
                action: {
                  kind: "pressure",
                  item: "bandage",
                },
                refill: true,
                damage: 0,
                creatureHealth: 7,
                characterHealth: 100,
                broke: false,
                missed: false,
                reaction: null,
              },
              creatureAction: {
                kind: "strike",
                damage: 4,
                characterHealth: 96,
                missed: false,
                defence: {
                  kind: "dodge",
                  ruleId: 11,
                  avoided: false,
                  damage: 0,
                  creatureHealth: 7,
                },
              },
              strengths: {
                afterCharacter: {
                  character: 39.5,
                  creature: 30,
                },
                afterCreature: {
                  character: 34.5,
                  creature: 30,
                },
                afterReturn: {
                  character: 34.5,
                  creature: 30,
                },
              },
            },
            {
              announced: 1,
              defends: true,
              characterAction: {
                ruleId: 9,
                action: {
                  kind: "gale",
                },
                refill: false,
                damage: 0,
                creatureHealth: 7,
                characterHealth: 96,
                broke: false,
                missed: false,
                reaction: null,
              },
              creatureAction: {
                kind: "strike",
                damage: 10,
                characterHealth: 86,
                missed: false,
                defence: {
                  kind: "noStrength",
                },
              },
              strengths: {
                afterCharacter: {
                  character: 4.5,
                  creature: 30,
                },
                afterCreature: {
                  character: 4.5,
                  creature: 30,
                },
                afterReturn: {
                  character: 4.5,
                  creature: 30,
                },
              },
            },
            {
              announced: null,
              defends: false,
              characterAction: null,
              creatureAction: {
                kind: "lost",
              },
              strengths: {
                afterCharacter: {
                  character: 4.5,
                  creature: 30,
                },
                afterCreature: {
                  character: 4.5,
                  creature: 30,
                },
                afterReturn: {
                  character: 4.5,
                  creature: 30,
                },
              },
            },
            {
              announced: null,
              defends: false,
              characterAction: {
                ruleId: 10,
                action: {
                  kind: "throwWeapon",
                  item: "club",
                },
                refill: true,
                damage: 36,
                creatureHealth: 0,
                characterHealth: 86,
                broke: false,
                missed: false,
                reaction: null,
              },
              creatureAction: null,
              strengths: {
                afterCharacter: {
                  character: 0.5,
                  creature: 30,
                },
                afterCreature: {
                  character: 0.5,
                  creature: 30,
                },
                afterReturn: {
                  character: 0.5,
                  creature: 30,
                },
              },
            },
          ],
          ruleStarts: {
            3: 2,
            7: 1,
            8: 2,
            9: 1,
            10: 1,
            11: 2,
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
            berry: 0,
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
            wolfCarcass: 0,
            bearCarcass: 0,
            meat: 0,
            driedMeat: 0,
            stoneKnife: 0,
            spear: 0,
            fangKnife: 0,
            sword: 0,
            fiberCap: 0,
            fiberTunic: 0,
            fiberLeggings: 0,
            leatherTunic: 0,
            furTunic: 0,
            hideShield: 0,
            breastplate: 0,
            berrySoup: 0,
            mossBrew: 0,
            mushroomsWithBerries: 0,
            stew: 1,
            pemmican: 1,
            herbBroth: 1,
            stone: 1,
            rope: 1,
            club: 1,
            stoneHatchet: 0,
            flint: 0,
            ore: 0,
            pickaxe: 0,
            ironPickaxe: 0,
            whetstone: 0,
            hideCarrier: 0,
            lantern: 0,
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
          natureEnergy: 0.5,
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
                {
                  id: 7,
                  condition: {
                    kind: "satietyBelow",
                    value: 50,
                  },
                  action: {
                    use: 2,
                    values: {
                      1: "berry",
                      2: 30,
                    },
                  },
                },
                {
                  id: 8,
                  condition: {
                    kind: "always",
                  },
                  action: {
                    use: 2,
                    values: {
                      1: {
                        gone: "tłuk",
                      },
                      2: 45,
                    },
                  },
                },
              ],
            },
          ],
          nextGroupId: 2,
          nextRuleId: 9,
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
                {
                  id: 7,
                  condition: {
                    kind: "satietyBelow",
                    value: 50,
                  },
                  action: {
                    use: 2,
                    values: {
                      1: "berry",
                      2: 30,
                    },
                  },
                },
                {
                  id: 8,
                  condition: {
                    kind: "always",
                  },
                  action: {
                    use: 2,
                    values: {
                      1: {
                        gone: "tłuk",
                      },
                      2: 45,
                    },
                  },
                },
              ],
            },
          ],
          nextGroupId: 2,
          nextRuleId: 9,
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
        functions: [
          {
            id: 2,
            name: "Jedzenie",
            kind: "map",
            rules: [
              {
                id: 1,
                condition: {
                  connective: "all",
                  parts: [
                    {
                      kind: "satietyBelow",
                      value: 20,
                      numberVariable: 2,
                    },
                    {
                      kind: "itemBelow",
                      item: "berry",
                      value: 1,
                      opposite: true,
                      thingVariable: 1,
                    },
                  ],
                },
                action: {
                  kind: "eat",
                  item: "berry",
                  thingVariable: 1,
                },
              },
              {
                id: 3,
                condition: {
                  gone: "Stary warunek",
                },
                action: {
                  gone: "Wytwórz — tłuk",
                },
              },
            ],
            nextRuleId: 4,
            variables: [
              {
                id: 1,
                name: "rzecz",
                kind: "thing",
                initial: "berry",
              },
              {
                id: 2,
                name: "sytość",
                kind: "number",
                condition: "satietyBelow",
                initial: 20,
              },
            ],
            nextVariableId: 3,
          },
          {
            id: 7,
            name: "Grupa",
            kind: "map",
            rules: [],
            nextRuleId: 1,
          },
        ],
        baseFunctions: [
          {
            id: 2,
            name: "Jedzenie",
            kind: "map",
            rules: [
              {
                id: 1,
                condition: {
                  connective: "all",
                  parts: [
                    {
                      kind: "satietyBelow",
                      value: 30,
                      numberVariable: 2,
                    },
                    {
                      kind: "itemBelow",
                      item: "berry",
                      value: 1,
                      opposite: true,
                      thingVariable: 1,
                    },
                  ],
                },
                action: {
                  kind: "eat",
                  item: "berry",
                  thingVariable: 1,
                },
              },
              {
                id: 3,
                condition: {
                  gone: "Stary warunek",
                },
                action: {
                  gone: "Wytwórz — tłuk",
                },
              },
            ],
            nextRuleId: 4,
            variables: [
              {
                id: 1,
                name: "rzecz",
                kind: "thing",
                initial: "berry",
              },
              {
                id: 2,
                name: "sytość",
                kind: "number",
                condition: "satietyBelow",
                initial: 30,
              },
            ],
            nextVariableId: 3,
          },
        ],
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
      longestFedStreak: 0,
      minutesByAction: {
        explore: 40,
        wander: 30,
        walkTo: 20,
        walkToCampfire: 6,
        walkToFurnace: 0,
        gather: 42,
        patrol: 0,
        craftCampfire: 20,
        lightCampfire: 5,
        lightItem: 0,
        feedCampfire: 5,
        lightFurnace: 0,
        feedFurnace: 0,
        rekindleFurnace: 0,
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
        lanternCampfire: 0,
        sharpen: 0,
        patch: 0,
        reforge: 0,
        dismantleCampfire: 0,
        summon: 0,
        greatRenewal: 0,
        enchantFlame: 0,
        enchantEmber: 0,
        enchantFrost: 0,
        enchantWarmth: 0,
        chip: 0,
        split: 0,
        cookDish: 0,
        cookPot: 0,
        dress: 0,
        walkToWanderers: 0,
        walkToCamp: 0,
        feed: 0,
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
      cookingRandom: 1414213562,
      dressingRandom: 1732050807,
      dish: {
        item: "berrySoup",
        minutesLeft: 45,
      },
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
    solvedMaps: [
      "forestEdge",
      "forest",
      "slopeHut",
      "wastelandWreck",
      "forestUprooted",
    ],
    pace: 8,
    journeyPace: 2,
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
              wolfCarcass: 0,
              bearCarcass: 0,
              meat: 0,
              driedMeat: 0,
              stoneKnife: 0,
              spear: 0,
              fangKnife: 0,
              sword: 0,
              fiberCap: 0,
              fiberTunic: 0,
              fiberLeggings: 0,
              leatherTunic: 0,
              furTunic: 0,
              hideShield: 0,
              breastplate: 0,
              berrySoup: 0,
              mossBrew: 0,
              mushroomsWithBerries: 0,
              stew: 0,
              pemmican: 0,
              herbBroth: 0,
              bandage: 0,
              stone: 0,
              rope: 1,
              club: 0,
              stoneHatchet: 0,
              flint: 0,
              ore: 0,
              pickaxe: 0,
              ironPickaxe: 0,
              whetstone: 0,
              hideCarrier: 0,
              lantern: 0,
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
          furnace: null,
          fed: null,
          fedStreak: 0,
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
            creatureId: "bear",
            attackMinute: 20,
            resolveMinute: 25,
            result: {
              practice: {},
              characterHealth: 40,
              creatureHealth: 47,
              outcome: "characterFled",
              exchanges: [
                {
                  announced: 0,
                  defends: true,
                  characterAction: {
                    ruleId: 2,
                    action: {
                      kind: "strike",
                      item: "club",
                    },
                    refill: false,
                    damage: 13,
                    creatureHealth: 53,
                    characterHealth: 100,
                    broke: false,
                    missed: false,
                    reaction: {
                      kind: "counterattack",
                      damage: 15,
                      characterHealth: 85,
                    },
                  },
                  creatureAction: {
                    kind: "strike",
                    damage: 7,
                    characterHealth: 78,
                    missed: false,
                    defence: null,
                  },
                  strengths: {
                    afterCharacter: {
                      character: 96,
                      creature: 0,
                    },
                    afterCreature: {
                      character: 96,
                      creature: 0,
                    },
                    afterReturn: {
                      character: 96,
                      creature: 50,
                    },
                  },
                },
                {
                  announced: 1,
                  defends: false,
                  characterAction: null,
                  creatureAction: {
                    kind: "strike",
                    damage: 7,
                    characterHealth: 71,
                    missed: false,
                    defence: null,
                  },
                  strengths: {
                    afterCharacter: {
                      character: 96,
                      creature: 50,
                    },
                    afterCreature: {
                      character: 96,
                      creature: 50,
                    },
                    afterReturn: {
                      character: 96,
                      creature: 100,
                    },
                  },
                },
                {
                  announced: 2,
                  defends: true,
                  characterAction: {
                    ruleId: 3,
                    action: {
                      kind: "kick",
                    },
                    refill: false,
                    damage: 3,
                    creatureHealth: 50,
                    characterHealth: 71,
                    broke: false,
                    missed: false,
                    reaction: {
                      kind: "drained",
                    },
                  },
                  creatureAction: {
                    kind: "strike",
                    damage: 24,
                    characterHealth: 47,
                    missed: false,
                    defence: null,
                  },
                  strengths: {
                    afterCharacter: {
                      character: 96,
                      creature: 0,
                    },
                    afterCreature: {
                      character: 96,
                      creature: 0,
                    },
                    afterReturn: {
                      character: 96,
                      creature: 50,
                    },
                  },
                },
                {
                  announced: 0,
                  defends: false,
                  characterAction: {
                    ruleId: 1,
                    action: {
                      kind: "gale",
                    },
                    refill: false,
                    damage: 0,
                    creatureHealth: 50,
                    characterHealth: 47,
                    broke: false,
                    missed: false,
                    reaction: null,
                  },
                  creatureAction: {
                    kind: "strike",
                    damage: 7,
                    characterHealth: 40,
                    missed: false,
                    defence: null,
                  },
                  strengths: {
                    afterCharacter: {
                      character: 66,
                      creature: 50,
                    },
                    afterCreature: {
                      character: 66,
                      creature: 50,
                    },
                    afterReturn: {
                      character: 66,
                      creature: 100,
                    },
                  },
                },
                {
                  announced: null,
                  defends: false,
                  creatureEffects: {
                    burn: {
                      damage: 3,
                      creatureHealth: 47,
                      ends: true,
                    },
                  },
                  characterAction: null,
                  creatureAction: {
                    kind: "lost",
                  },
                  strengths: {
                    afterCharacter: {
                      character: 66,
                      creature: 100,
                    },
                    afterCreature: {
                      character: 66,
                      creature: 100,
                    },
                    afterReturn: {
                      character: 66,
                      creature: 100,
                    },
                  },
                },
                {
                  announced: null,
                  defends: false,
                  characterAction: {
                    ruleId: 1,
                    action: {
                      kind: "gust",
                    },
                    refill: false,
                    damage: 0,
                    creatureHealth: 47,
                    characterHealth: 40,
                    broke: false,
                    missed: false,
                    reaction: null,
                  },
                  creatureAction: null,
                  strengths: {
                    afterCharacter: {
                      character: 46,
                      creature: 100,
                    },
                    afterCreature: {
                      character: 46,
                      creature: 100,
                    },
                    afterReturn: {
                      character: 46,
                      creature: 100,
                    },
                  },
                },
              ],
              ruleStarts: {
                1: 2,
                2: 1,
                3: 1,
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
                wolfCarcass: 0,
                bearCarcass: 0,
                meat: 0,
                driedMeat: 0,
                stoneKnife: 0,
                spear: 0,
                fangKnife: 0,
                sword: 0,
                fiberCap: 0,
                fiberTunic: 0,
                fiberLeggings: 0,
                leatherTunic: 0,
                furTunic: 0,
                hideShield: 0,
                breastplate: 0,
                berrySoup: 0,
                mossBrew: 0,
                mushroomsWithBerries: 0,
                stew: 0,
                pemmican: 0,
                herbBroth: 0,
                bandage: 0,
                stone: 0,
                rope: 1,
                club: 0,
                stoneHatchet: 0,
                flint: 0,
                ore: 0,
                pickaxe: 0,
                ironPickaxe: 0,
                whetstone: 0,
                hideCarrier: 0,
                lantern: 0,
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
              natureEnergy: 46,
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
          cookingRandom: 77,
          dressingRandom: 88,
          dish: {
            item: "mossBrew",
            minutesLeft: 30,
          },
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
        waited: {
          minutes: 1,
          missing: [
            {
              item: "rope",
              count: 2,
            },
          ],
        },
      },
    ],
    saveTimeMs: 1760000000000,
    madeAtMs: 1759900000000,
    hints: {
      shown: ["headquartersSteps", "pickAnimation"],
      restored: true,
    },
    toolsLeftBy: ["cook", "craftsman"],
    camp: {
      campfireMinutes: 95,
      emberMinutesLeft: 0,
      embersUsed: false,
      leaveAtLeast: {
        stick: 3,
      },
      characters: {
        1: {
          satiety: 41.5,
          natureEnergy: 30,
          seed: 4294967295,
          pieceRandom: 7,
          flintRandom: 8,
          cookingRandom: 9,
          dressingRandom: 12,
          dish: {
            item: "berrySoup",
            minutesLeft: 60,
          },
          current: {
            action: {
              kind: "eat",
              item: "berry",
            },
            minutes: 5,
            minutesLeft: 2,
          },
          stop: null,
        },
        2: {
          satiety: 0,
          natureEnergy: 55,
          seed: 1,
          pieceRandom: 2,
          flintRandom: 3,
          cookingRandom: 10,
          dressingRandom: 13,
          dish: {
            item: "pemmican",
            minutesLeft: 300,
          },
          current: null,
          stop: {
            kind: "hunger",
            cause: "noFood",
          },
        },
        3: {
          satiety: 80,
          natureEnergy: 0,
          seed: 4,
          pieceRandom: 5,
          flintRandom: 6,
          cookingRandom: 11,
          dressingRandom: 14,
          dish: {
            item: "stew",
            minutesLeft: 100,
          },
          current: null,
          stop: {
            kind: "fire",
            noEnergy: true,
          },
        },
      },
      report: [
        {
          characterId: 2,
          minutes: 30,
          made: {
            rope: 2,
          },
          practice: {
            eating: 4,
          },
          stops: [
            {
              stop: {
                kind: "leave",
                item: "stick",
              },
              minutes: 10,
            },
            {
              stop: {
                kind: "full",
              },
              minutes: 5,
            },
            {
              stop: {
                kind: "missing",
                item: "berry",
              },
              minutes: 15,
            },
            {
              stop: {
                kind: "energy",
              },
              minutes: 0,
            },
          ],
        },
      ],
    },
    knowledgeSeen: {
      trees: 5,
      actions: 17,
      conditions: 9,
      items: 0,
      creatures: 0,
    },
    journey: {
      world: {
        seed: 77,
        revealed: [0, 0, 1, 0, 1, -1, 1, 0],
        missing: [
          [1, 0, 3, 0, 1],
          [2, -1, 0, 8, 0, 2],
        ],
      },
      practice: {
        exploration: 4,
        cooking: 2,
      },
      seed: 77,
      minute: 96,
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
          cooking: {
            practice: 40,
            ranks: {
              quickCooking: 1,
            },
          },
          dressing: {
            practice: 10,
            ranks: {
              quickDressing: 1,
              carefulCutting: 1,
            },
          },
        },
        id: 4,
        at: {
          q: 2,
          r: -1,
        },
        traits: {
          carryingCapacity: 15,
        },
        backpack: {
          stick: 0,
          berry: 0,
          moss: 0,
          fiber: 4,
          bandage: 2,
          driedBerry: 0,
          mushroom: 0,
          firewood: 0,
          torch: 0,
          herb: 2,
          poultice: 0,
          wolfHide: 0,
          wolfFang: 0,
          bearFur: 0,
          wolfCarcass: 0,
          bearCarcass: 0,
          meat: 0,
          driedMeat: 0,
          stoneKnife: 0,
          spear: 0,
          fangKnife: 0,
          sword: 0,
          fiberCap: 0,
          fiberTunic: 0,
          fiberLeggings: 0,
          leatherTunic: 0,
          furTunic: 0,
          hideShield: 0,
          breastplate: 0,
          berrySoup: 0,
          mossBrew: 0,
          mushroomsWithBerries: 0,
          stew: 0,
          pemmican: 0,
          herbBroth: 0,
          stone: 0,
          rope: 0,
          club: 0,
          stoneHatchet: 1,
          flint: 0,
          ore: 0,
          pickaxe: 0,
          ironPickaxe: 0,
          whetstone: 0,
          hideCarrier: 0,
          lantern: 0,
        },
        backpackPieces: [
          {
            kind: "stoneHatchet",
            numbers: {
              shortening: 4,
              uses: 30,
            },
            wear: 1,
            madeHere: true,
          },
        ],
        gear: {
          mainHand: "stick",
          secondHand: null,
          head: "fiberCap",
          torso: null,
          legs: null,
          pocket1: "bandage",
          pocket2: null,
          pocket3: null,
          back: null,
        },
        gearPieces: {
          mainHand: null,
          secondHand: null,
          head: {
            kind: "fiberCap",
            numbers: {
              insulation: 8,
              minutes: 455,
            },
            wear: 31,
            madeHere: true,
          },
          torso: null,
          legs: null,
          pocket1: null,
          pocket2: null,
          pocket3: null,
          back: null,
        },
        wear: {
          stick: 5,
        },
      },
      madeHereCounts: {
        bandage: 1,
      },
      body: {
        temperature: 35.9,
        satiety: 52.25,
        health: 91.5,
      },
      natureEnergy: 12.5,
      hasNatureEnergy: true,
      figure: null,
      wrap: {
        kind: "lasting",
        blowsLeft: 2,
      },
      warmMeal: {
        minutesLeft: 11,
      },
      dish: {
        item: "berrySoup",
        minutesLeft: 33,
      },
      campfires: [
        {
          at: {
            q: 1,
            r: 0,
          },
          minutesLeft: 27,
          emberMinutesLeft: 0,
          embersUsed: true,
        },
      ],
      burningItems: [
        {
          item: "stick",
          at: {
            q: 2,
            r: -1,
          },
          minutesLeft: 3,
        },
      ],
      furnace: null,
      fed: null,
      fedStreak: 0,
      current: {
        activity: {
          kind: "rule",
          ruleId: 1,
          action: {
            kind: "explore",
          },
        },
        startMinute: 90,
        endMinute: 110,
        stepTo: null,
      },
      activeCombat: null,
      lastCombat: null,
      attackRandom: 77001,
      attackCooldownStart: 0,
      wanderRandom: 77002,
      gatherRandom: 77003,
      pieceRandom: 77004,
      flintRandom: 77005,
      extractionRandom: 77006,
      cookingRandom: 77007,
      dressingRandom: 77008,
      streak: 15,
      defeatedAttacks: 0,
      death: null,
      completion: null,
      longestStreak: 61,
      longestFedStreak: 0,
      minutesByAction: {
        explore: 46,
        wander: 0,
        walkTo: 20,
        walkToCampfire: 0,
        walkToFurnace: 0,
        gather: 20,
        patrol: 0,
        craftCampfire: 10,
        lightCampfire: 0,
        lightItem: 0,
        feedCampfire: 0,
        lightFurnace: 0,
        feedFurnace: 0,
        rekindleFurnace: 0,
        eat: 0,
        tend: 0,
        equip: 0,
        craft: 0,
        wait: 0,
        combat: 0,
        repair: 0,
        wrap: 0,
        sense: 0,
        renew: 0,
        drop: 0,
        flintCampfire: 0,
        flintItem: 0,
        lanternCampfire: 0,
        sharpen: 0,
        patch: 0,
        reforge: 0,
        dismantleCampfire: 0,
        summon: 0,
        greatRenewal: 0,
        enchantFlame: 0,
        enchantEmber: 0,
        enchantFrost: 0,
        enchantWarmth: 0,
        chip: 0,
        split: 0,
        cookDish: 0,
        cookPot: 0,
        dress: 0,
        walkToWanderers: 0,
        walkToCamp: 0,
        feed: 0,
      },
      enteredWith: [
        {
          item: "bandage",
          count: 1,
        },
      ],
      copy: {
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
        programId: 1,
        deletedName: null,
        base: {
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
      },
      bringPlan: [
        {
          item: "fiber",
          count: 6,
        },
        {
          item: "herb",
          count: 2,
        },
      ],
      deposited: null,
      deathSettlement: null,
      ruleCounts: {
        1: 7,
      },
      ruleFaults: {
        rules: {
          1: {
            reason: "contradictory",
            waitedMs: 7500.5,
          },
        },
        outing: null,
      },
      farthest: 5,
      paused: true,
      discovery: {
        trees: ["dressing"],
        actions: ["explore"],
        conditions: ["always"],
        items: ["herb"],
        creatures: ["wolf"],
        archetypes: ["cook"],
      },
      realMsCarry: 212.5,
    },
  },
};
