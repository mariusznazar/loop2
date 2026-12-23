import io,sys
R=sys.argv[1]+'/src/browser/'
def rd(p): return io.open(R+p,encoding='utf-8',newline='').read()
def wr(p,t): io.open(R+p,'w',encoding='utf-8',newline='').write(t)
def sub(p,*prs):
    t=rd(p)
    for a,b in prs:
        assert a in t,(p,a)
        t=t.replace(a,b,1)
    wr(p,t)
sub('sim/types.ts',('  | { kind: "wrap" }','  | { kind: "flintCampfire" }\n  | { kind: "flintItem"; item: ItemId }\n  | { kind: "sharpen"; item: ItemId }\n  | { kind: "patch"; item: ItemId }\n  | { kind: "wrap" }'))
A='''  flintCampfire: {
    label: "Skrzesaj — ognisko",
    group: "fire",
    status: "Krzesze ogień pod ogniskiem",
    minutes: 5,
    revealedBy: { kind: "crafted", item: "flint" },
    icon: "flintstrike",
    iconTitle: "Flint spark icon",
    description: "Zapala ognisko na kafelku postaci krzesiwem.",
  },
  flintItem: {
    label: "Skrzesaj",
    question: "Co skrzesać?",
    group: "fire",
    status: "Krzesze",
    minutes: 5,
    itemTargets: { property: "lightable" },
    revealedBy: { kind: "crafted", item: "flint" },
    icon: "flintstrike",
    iconTitle: "Flint spark icon",
    description: "Zapala krzesiwem przedmiot, który potem pali się sam i grzeje postać.",
  },
'''
B='''  sharpen: {
    label: "Naostrz",
    question: "Co naostrzyć?",
    group: "crafting",
    status: "Ostrzy",
    minutes: 10,
    itemTargets: { property: "sharpening" },
    revealedBy: { kind: "treeDiscovered", skill: "toolcrafting" },
    icon: "sharpenx",
    iconTitle: "Sharpen icon",
    description: "Ostrzy toporek w kieszeni pasa, oddając mu część zużycia.",
  },
  patch: {
    label: "Załataj",
    question: "Co załatać?",
    group: "crafting",
    status: "Łata",
    minutes: 10,
    itemTargets: { property: "patching" },
    revealedBy: { kind: "treeDiscovered", skill: "clothmaking" },
    icon: "patchx",
    iconTitle: "Patch icon",
    description: "Łata noszone ubranie, oddając mu część zużycia.",
  },
'''
t=rd('sim/data/actions.ts')
i=t.index('  // „Zasil” takes the targets'); t=t[:i]+A+t[i:]
i=t.index('  // The ordinary spells of the group Czary'); t=t[:i]+B+t[i:]
wr('sim/data/actions.ts',t)
t=rd('sim/data/items.ts')
t=t.replace('  | "repair"\n','  | "repair"\n  | "sharpening"\n  | "patching"\n',1)
t=t.replace('  binding?: true;','  binding?: true;\n  sharpening?: { uses: { item: ItemId; count: number }; back: number };\n  patching?: { uses: { item: ItemId; count: number }; back: number };',1)
t=t.replace('type ItemRow = Omit<ItemDef, "revealedBy" | "recipe" | "repair" | "serves"> & {','type ItemRow = Omit<ItemDef, "revealedBy" | "recipe" | "repair" | "serves" | "sharpening" | "patching"> & {\n  sharpening?: { uses: { item: string; count: number }; back: number };\n  patching?: { uses: { item: string; count: number }; back: number };',1)
t=t.replace('    tool: { shortening: 4, uses: 30 },','    tool: { shortening: 4, uses: 30 },\n    sharpening: { uses: { item: "stone", count: 1 }, back: 10 },',1)
import re
for k in ['fiberCap','fiberTunic','fiberLeggings','leatherTunic','furTunic']:
    i=t.index('\n  %s: {'%k); j=t.index('    keeping:',i)
    t=t[:j]+'    patching: { uses: { item: "fiber", count: 2 }, back: 120 },\n'+t[j:]
F='''  flint: {
    name: "krzesiwo",
    gender: "neuter",
    accusative: "krzesiwo",
    instrumental: "krzesiwem",
    plural: { few: "krzesiwa", many: "krzesiw" },
    icon: "flintx",
    iconTitle: "Flint icon",
    description: "Krzesiwo, którym postać bez energii natury rozpala ogień.",
    revealedBy: { kind: "gathered", item: "stone" },
    keeping: "piece-by-piece",
    recipe: {
      uses: [
        { item: "stone", count: 1 },
        { item: "stick", count: 1 },
      ],
      minutes: 10,
    },
    tool: { shortening: 0, uses: 20 },
    drawn: {
      shortening: { width: 0, bonus: 0 },
      uses: { width: 6, bonus: 2 },
    },
  },
'''
i=t.index('  hideCarrier: {\n'); t=t[:i]+F+t[i:]
wr('sim/data/items.ts',t)
t=rd('sim/data/skills.ts')
i=t.index('  // The five spell trees')
t=t[:i]+'''  fireStriking: {
    name: "Krzesanie ognia",
    grownBy: [{ action: "flintCampfire" }, { action: "flintItem" }],
    thresholds: [2, 6, 14, 30, 60],
  },
'''+t[i:]
fi=t.index('  flameSpell: {\n    name'); fe=t.index('  fireStriking: {'); 
fl=t[fi:fe]; t=t[:fi]+t[fe:]; k=t.index('  // The five spell trees'); t=t[:k]+fl+t[k:]
t=t.replace('{ action: "craft", item: "hideCarrier" },','{ action: "craft", item: "hideCarrier" },\n      { action: "craft", item: "flint" },\n      { action: "sharpen", item: "stoneHatchet" },',1)
t=t.replace('{ action: "craft", item: "hideShield" },','{ action: "craft", item: "hideShield" },\n      { action: "patch" },',1)
i=t.index('  nimbleTools: {')
t=t[:i]+'''  sharpening: { skill: "toolcrafting", tier: 4, name: "Ostrzenie", description: "Kamień cofa 10 użyć zużycia toporka.", costs: [3], effect: { kind: "action", action: "sharpen" } },
  patching: { skill: "clothmaking", tier: 5, name: "Łatanie", description: "Włókno cofa 120 minut zużycia noszonego ubrania.", costs: [3], effect: { kind: "action", action: "patch" } },
  dryTinder: { skill: "fireStriking", tier: 5, name: "Sucha hubka", description: "Rozpala ognisko krzesiwem bez zużywania patyków", costs: [3], effect: { kind: "firstStrike" } },
  practisedStriking: { skill: "fireStriking", tier: 1, name: "Wprawne krzesanie", description: "Krótsze krzesanie ognia", costs: [1, 1, 1, 1, 1], effect: { kind: "duration", actions: ["flintCampfire", "flintItem"], amount: 1 }, preview: { base: 5, step: -1, unit: "min", minimum: 1 } },
'''+t[i:]
wr('sim/data/skills.ts',t)
sub('sim/data/archetypes.ts',('      "clothmaking",\n','      "clothmaking",\n      "fireStriking",\n'))
sub('sim/program-check.ts',('    case "lightItem":','    case "lightItem":\n    case "flintItem":\n    case "sharpen":\n    case "patch":'),('    case "lightCampfire":\n      return','    case "flintCampfire":\n      return { kind: "flintCampfire" };\n    case "lightCampfire":\n      return'))
sub('sim/run.ts',('      case "lightItem":','      case "lightItem":\n      case "flintCampfire":\n      case "flintItem":\n      case "sharpen":\n      case "patch":'))
sub('sim/program.ts',('    case "lightItem":\n    case "feed','    case "flintItem":\n    case "lightItem":\n    case "feed'),('    case "lightItem":\n      if (!reve','    case "flintCampfire":\n    case "flintItem":\n    case "sharpen":\n    case "patch":\n      return "brakuje 1 × krzesiwo";\n    case "lightItem":\n      if (!reve'))
sub('sim/saved-game.ts',('shortening: { least: 1','shortening: { least: 0'))
import shutil
for n in ['flintx','flintstrike','sharpenx','patchx']: shutil.copy(sys.argv[1]+'/assets/icons/hatchet.svg',sys.argv[1]+'/assets/icons/%s.svg'%n)
