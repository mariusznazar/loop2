// The gear sets a hut program may name, in the form of the printed starts.
const P = (kind, numbers, enchantment) => ({ kind, numbers, wear: 0, ...(enchantment ? { enchantment } : {}) });
const cap = P("fiberCap", { insulation: 8, minutes: 480 }), legs = P("fiberLeggings", { insulation: 12, minutes: 600 });
const fiber = P("fiberTunic", { insulation: 16, minutes: 600 }), leather = P("leatherTunic", { insulation: 26, minutes: 900 });
const warm = { kind: "warmth", value: 60 };
const empty = { mainHand: null, secondHand: null, head: null, torso: null, legs: null, pocket1: null, pocket2: null, pocket3: null, back: null };
const set = (torso, back) => ({ gear: { ...empty, head: "fiberCap", torso: torso.kind, legs: "fiberLeggings", back: back ? "hideCarrier" : null }, gearPieces: { ...empty, head: cap, torso, legs } });
export const SETS = { fiber: set(fiber), leather: set(leather), warm: set({ ...leather, enchantment: warm }), carrier: set(leather, true), warmCarrier: set({ ...leather, enchantment: warm }, true), fiberCarrier: set(fiber, true) };
