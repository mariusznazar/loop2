// Extraction, „Odłup” and „Rozłup” (D-953, D-954): why one cannot start, and what its end changes. The
// material, the tool and the map are read from the data by their marks, so the code names none of them.
import { backpackRoom, itemName } from "./character.js";
import { WIELDING_SLOT } from "./data/gear.js";
import { ITEMS, type ItemId } from "./data/items.js";
import type { SkillId } from "./data/skills.js";
import { RESOURCES } from "./data/resources.js";
import { tileAt } from "./hex.js";
import { madeOnOrder } from "./made-here.js";
import { handRefusal } from "./mending.js";
import { wearLimit, type Piece } from "./pieces.js";
import { piecesFitting } from "./places.js";
import { nextRandom } from "./random.js";
import { skillBonus } from "./skills.js";
import { suppressedHere } from "./surroundings.js";
import type { Action, CharacterSkills, MapRun, RunCharacter } from "./types.js";
import { wornOnce } from "./wear.js";

/** An action that takes a material by extraction. */
export type ExtractionAction = Extract<Action, { kind: "chip" | "split" }>;

/** What the end of an extraction changes. */
export type Extraction = Pick<
  MapRun,
  "mapId" | "tiles" | "character" | "madeHereCounts" | "extractionRandom"
>;

/**
 * The end of an extraction: the state after it, the kind of the tool it broke, or null where none
 * broke, and whether it succeeded. The success stands apart from the state, which a miss changes too.
 */
export type ExtractionEnd = {
  state: Omit<Extraction, "mapId">;
  broken: ItemId | null;
  succeeded: boolean;
};

/**
 * The tool of extraction the main hand holds; null for an empty hand and for a weapon. The main hand
 * takes weapons and the tools of extraction alone (D-456, D-953), so a tool there is one of those.
 */
function toolInHand(character: Pick<RunCharacter, "gearPieces">): Piece | null {
  const piece = character.gearPieces[WIELDING_SLOT];
  return piece !== null && ITEMS[piece.kind].tool !== undefined ? piece : null;
}

/**
 * Why an extraction cannot start (D-380), in the words of the player: null where it can. `stock` is
 * what the character's tile holds of the material. „Rozłup” asks also for the uses, the pieces and the
 * room that keep a tool from breaking for less than a whole split (D-954).
 */
export function extractionRefusal(
  character: Pick<
    RunCharacter,
    "gear" | "gearPieces" | "traits" | "skills" | "backpack"
  >,
  suppressed: readonly SkillId[],
  stock: number,
  { kind, resource }: ExtractionAction,
): string | null {
  const { splitPieces, splitUsesLeft } = ITEMS[resource].extraction!;
  const split = kind === "split";
  const tool = toolInHand(character);
  if (tool === null) return handRefusal(character);
  const usesLeft = wearLimit(tool) - tool.wear;
  if (split && usesLeft < splitUsesLeft)
    return `za mało użyć: ${usesLeft} z ${splitUsesLeft}`;
  if (stock <= 0) return `tu nie leży ${itemName(resource)}`;
  if (split && stock < splitPieces)
    return `za mało ${RESOURCES[resource].genitive}`;
  const room = piecesFitting(resource, backpackRoom(character, suppressed));
  if (room <= 0) return "plecak pełny";
  if (split && room < splitPieces)
    return `za mało miejsca w plecaku: ${room} z ${splitPieces}`;
  return null;
}

/**
 * How many pieces a successful extraction takes at once, before the tile's stock and the room of the
 * backpack cap it: one and the bought ranks for „Odłup”, the number of the material for „Rozłup”, which
 * no branch changes (D-954).
 */
export function extractionAmount(
  { kind, resource }: ExtractionAction,
  skills: CharacterSkills,
): number {
  return kind === "split"
    ? ITEMS[resource].extraction!.splitPieces
    : 1 + skillBonus(skills, "extractionAmount");
}

/** The tool `uses` uses more worn, one use after another, or null where one of them breaks it. */
function wornBy(tool: Piece, uses: number): Piece | null {
  let worn: Piece | null = tool;
  for (let use = 0; use < uses && worn !== null; use += 1)
    worn = wornOnce(worn);
  return worn;
}

/**
 * The end of „Odłup” or „Rozłup” of a map run, with the skills the place lets act (D-120). „Odłup”
 * draws once, from the generator of extraction, and wears the tool hit or miss, also where the tile
 * or the backpack no longer lets a piece move. „Rozłup” draws nothing and breaks its tool, so where
 * something it asks for is gone by its end it changes nothing, and no tool breaks for less than a
 * whole split (D-954). With no tool in the main hand neither changes anything. The pieces that
 * enter the backpack count as extracted here where `asked`, the items the map asks for, holds the
 * material (D-136).
 */
export function finishExtraction(
  state: Extraction,
  action: ExtractionAction,
  skills: CharacterSkills,
  asked: readonly ItemId[],
): ExtractionEnd {
  const { character } = state;
  const { resource } = action;
  const split = action.kind === "split";
  const suppressed = suppressedHere(state);
  const tool = toolInHand(character);
  const here = tileAt(state.tiles, character.at);
  const stock = here?.revealed ? (here.stock[resource] ?? 0) : 0;
  if (
    tool === null ||
    (split && extractionRefusal(character, suppressed, stock, action) !== null)
  )
    return { state, broken: null, succeeded: false };
  const { chance, uses } = ITEMS[resource].extraction!;
  const draw = split ? null : nextRandom(state.extractionRandom);
  const hit =
    draw === null ||
    draw.value < chance + skillBonus(skills, "extractionChance");
  const taken = hit
    ? Math.min(
        stock,
        piecesFitting(resource, backpackRoom(character, suppressed)),
        extractionAmount(action, skills),
      )
    : 0;
  const worn = split
    ? null
    : wornBy(tool, uses - skillBonus(skills, "extractionUses"));
  let counted = {
    backpackPieces: character.backpackPieces,
    madeHereCounts: state.madeHereCounts,
  };
  for (let piece = 0; piece < taken; piece += 1)
    counted = madeOnOrder(
      counted.backpackPieces,
      counted.madeHereCounts,
      resource,
      asked,
    );
  return {
    state: {
      tiles: state.tiles.map((tile) =>
        tile === here && taken > 0
          ? { ...tile, stock: { ...tile.stock, [resource]: stock - taken } }
          : tile,
      ),
      character: {
        ...character,
        backpack: {
          ...character.backpack,
          [resource]: character.backpack[resource] + taken,
        },
        backpackPieces: counted.backpackPieces,
        gear: {
          ...character.gear,
          [WIELDING_SLOT]: worn === null ? null : tool.kind,
        },
        gearPieces: { ...character.gearPieces, [WIELDING_SLOT]: worn },
      },
      madeHereCounts: counted.madeHereCounts,
      extractionRandom: draw?.state ?? state.extractionRandom,
    },
    broken: worn === null ? tool.kind : null,
    succeeded: taken > 0,
  };
}
