/**
 * The content of the tab „Umiejętności” of the screen Postać (D-199, D-200, D-287, D-513): the trees the
 * player knows that the character's archetype grows, in the order of the data, each a row in columns — the
 * collapser, the name with „+{n} pkt czeka w pętli” after it where the practice waiting in the earning
 * loop gives new points, „poziom {p}”, the bar of practice, „{wprawa} / {próg}” or „najwyższy”, and
 * „{k} pkt” where points wait. The tab's name is the heading of the section, so no heading of a section
 * stands here and no card: the screen stands the content directly under the bar of tabs (D-287, D-276). The
 * trees stand folded at each building of the screen; a click on a
 * tree's row, or the keyboard on its collapser, the shared control that says whether the tree stands
 * open (D-500), opens it to the tiles of its branches in tiers, each tier under its heading „od
 * poziomu {n}”, each tile with its words, „Kup” and „Cofnij”. Which trees stand open is this
 * section's own state, and it stays through a change of tab, where the screen keeps this content in the
 * page.
 * At the character of a manual map run that waits or has ended, a sentence at the top of the tab says
 * that a rank bought acts, and a rank taken back stops acting, from the character's next map run and
 * not from „Restart” (D-287, D-200); at the character of a journey that goes on, paused or not, the
 * sentence says that a rank bought acts at once and a rank taken back only after the journey (D-287,
 * D-492), and once the journey has ended no sentence stands. The counter under the name of the tab is `skillsCounter` (D-199).
 * Nothing runs when the module is imported.
 */
import { useRef, useState, type CSSProperties, type RefObject } from "react";
import { MAPS } from "../sim/data/maps.js";
import type { BranchId, SkillId } from "../sim/data/skills.js";
import { skillProgress } from "../sim/skills.js";
import type { Character, MapRun, Practice } from "../sim/types.js";
import { branchTiers, treeRow, type BranchCard } from "./character-skills.js";
import { countedName } from "./counted-name.js";
import { ReactButton, type TabCounter } from "./controls/react-button.js";

export type CharacterTreesProps = {
  character: Character;
  /** The known trees the character's archetype grows, in the order of the data. */
  trees: readonly SkillId[];
  /** The practice waiting in the character's earning loop, `{}` for a character in none. */
  waiting: Practice;
  /**
   * The manual map run of the game state where it is this character's, null otherwise: at its
   * character alone the section says when a rank bought acts (D-287).
   */
  run: MapRun | null;
  /** Whether the character is on a journey that goes on, whose own sentence then stands (D-287). */
  onJourney: boolean;
  /** Whether the game takes a purchase now; a manual map run that goes on stops it (D-200). */
  purchaseOpen: boolean;
  /** Whether the game takes a take-back of this character now; its journey that goes on stops it (D-492). */
  takeBackOpen: boolean;
  onBuy: (branch: BranchId) => void;
  /** Takes back the last bought rank of a branch (D-492); the page refuses it where the game does. */
  onTakeBack: (branch: BranchId) => void;
};

/**
 * The tile of a branch (D-199): its name, the dots of its ranks, which a reader of the screen reads as
 * the count, its description, „teraz → po kupnie” at a branch with a number, its price until it is
 * fully bought, „Kup”, the action of its section (D-274), and „Cofnij”, a plain button. „Kup” stays
 * inactive where no point, a full branch, a tier the level does not reach or a manual map run going on
 * stops it; „Cofnij” stays inactive at a branch with
 * no bought rank and where the take-back is closed, a journey that goes on included (D-199, D-492). A
 * button that held the focus and disables itself by its own act hands the focus to the other button of
 * the tile, and where that one is disabled too, as „Cofnij” on a journey going on, to the collapser of
 * the tree.
 */
function BranchTile({
  card,
  points,
  purchaseOpen,
  takeBackOpen,
  onBuy,
  onTakeBack,
}: {
  card: BranchCard;
  /** The points of the tree left to spend. */
  points: number;
  purchaseOpen: boolean;
  takeBackOpen: boolean;
  onBuy: () => void;
  onTakeBack: () => void;
}) {
  const unaffordable = card.price === null || points < card.price;
  const buy = useRef<HTMLButtonElement>(null);
  const takeBack = useRef<HTMLButtonElement>(null);
  // The act draws the screen anew before it returns, so the pressed button then shows whether it stands.
  const act = (
    pressed: HTMLButtonElement,
    other: RefObject<HTMLButtonElement | null>,
    send: () => void,
  ) => {
    const held = pressed.ownerDocument.activeElement === pressed;
    send();
    if (!held || !pressed.disabled) return;
    const next =
      other.current?.disabled === false
        ? other.current
        : pressed
            .closest(".character-screen-tree")
            ?.querySelector<HTMLButtonElement>(".character-tree-row button");
    next?.focus();
  };
  return (
    <div className="character-screen-branch">
      <div className="character-branch-head">
        <span className="character-branch-name">{card.name}</span>
        <span
          className="character-branch-dots"
          role="img"
          aria-label={`stopnie ${card.rank} z ${card.maxRank}`}
        >
          {card.dots}
        </span>
      </div>
      <p className="character-branch-description">{card.description}</p>
      {card.value === null ? null : (
        <p className="character-branch-value">{card.value}</p>
      )}
      {card.price === null ? null : (
        <p className="character-branch-price">{`cena ${card.price}`}</p>
      )}
      <div className="character-branch-acts">
        <ReactButton
          text="Kup"
          kind="action"
          label={`Kup: ${card.name}`}
          disabled={!purchaseOpen || !card.tierReached || unaffordable}
          buttonRef={buy}
          onClick={(event) => act(event.currentTarget, takeBack, onBuy)}
        />
        <ReactButton
          text="Cofnij"
          label={`Cofnij: ${card.name}`}
          disabled={!takeBackOpen || card.rank === 0}
          buttonRef={takeBack}
          onClick={(event) => act(event.currentTarget, buy, onTakeBack)}
        />
      </div>
    </div>
  );
}

/**
 * The branches of an open tree as tiles in tiers, from the lowest, a tier the level of the skill does
 * not reach greyed under its heading (D-199, D-494, D-496).
 */
function Branches({
  character,
  tree,
  purchaseOpen,
  takeBackOpen,
  onBuy,
  onTakeBack,
}: {
  character: Character;
  tree: SkillId;
  purchaseOpen: boolean;
  takeBackOpen: boolean;
  onBuy: (branch: BranchId) => void;
  onTakeBack: (branch: BranchId) => void;
}) {
  const { points } = skillProgress(character.skills, tree);
  return (
    <div className="character-branches">
      {branchTiers(character, tree).map((tier) => (
        <div
          key={tier.heading}
          className={
            tier.reached ? "character-tier" : "character-tier unreached"
          }
        >
          <h4 className="character-tier-heading group-heading">
            {tier.heading}
          </h4>
          <div className="character-tier-tiles">
            {tier.tiles.map(({ id, card }) => (
              <BranchTile
                key={id}
                card={card}
                points={points}
                purchaseOpen={purchaseOpen}
                takeBackOpen={takeBackOpen}
                onBuy={() => onBuy(id)}
                onTakeBack={() => onTakeBack(id)}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * The counter under the name of the tab „Umiejętności” (D-199): „{k} pkt do wydania”, which invites the
 * player to act, while the known trees hold {k} points to spend, and otherwise the number of the known
 * trees in the form the number takes, „1 drzewo”, „4 drzewa”, „5 drzew”. Pure.
 */
export function skillsCounter(
  character: Character,
  trees: readonly SkillId[],
): TabCounter {
  const points = trees.reduce(
    (sum, id) => sum + skillProgress(character.skills, id).points,
    0,
  );
  if (points > 0) return { text: `${points} pkt do wydania`, invites: true };
  const noun = countedName(trees.length, {
    one: "drzewo",
    few: "drzewa",
    many: "drzew",
  });
  return { text: `${trees.length} ${noun}` };
}

/** The content of the tab „Umiejętności”, its trees folded until the player opens them. */
export function CharacterTrees({
  character,
  trees,
  waiting,
  run,
  onJourney,
  purchaseOpen,
  takeBackOpen,
  onBuy,
  onTakeBack,
}: CharacterTreesProps) {
  const [open, setOpen] = useState<readonly SkillId[]>([]);
  const toggle = (id: SkillId) =>
    setOpen((now) =>
      now.includes(id) ? now.filter((each) => each !== id) : [...now, id],
    );
  return (
    <div className="character-screen-skills">
      {run === null ? null : (
        <p className="character-screen-skills-note">
          {`Przejście na mapie ${MAPS[run.mapId].name} jest niezakończone. Kupiony stopień działa, a cofnięty przestaje działać od następnego przejścia tej postaci, także w pętli; „Restart” zaczyna bez tych zmian.`}
        </p>
      )}
      {onJourney ? (
        <p className="character-screen-skills-note">
          {
            "Postać jest w podróży. Kupiony stopień działa od razu, a cofnąć go można dopiero po podróży."
          }
        </p>
      ) : null}
      <ul className="character-trees">
        {trees.map((id) => {
          const row = treeRow(character, id, waiting);
          const isOpen = open.includes(id);
          return (
            <li key={id} className="character-screen-tree">
              {/* The collapser is the row's one control; a click anywhere on the row reaches the same
                  toggle, the collapser's own click included, which bubbles to it. */}
              <div
                className="character-tree-row collapser-row"
                onClick={() => toggle(id)}
              >
                <ReactButton
                  kind="collapser"
                  label={row.name}
                  expanded={isOpen}
                />
                <span className="character-tree-name">
                  {row.name}
                  {row.waiting === null ? null : (
                    <span className="character-tree-waiting">
                      {row.waiting}
                    </span>
                  )}
                </span>
                <span className="character-tree-level">{row.level}</span>
                <span className="character-tree-bar">
                  <span
                    className="character-tree-fill"
                    style={{ "--share": row.share } as CSSProperties}
                  />
                </span>
                <span className="character-tree-amount">{row.amount}</span>
                <span className="character-tree-points">
                  {row.points ?? ""}
                </span>
              </div>
              {isOpen ? (
                <Branches
                  character={character}
                  tree={id}
                  purchaseOpen={purchaseOpen}
                  takeBackOpen={takeBackOpen}
                  onBuy={onBuy}
                  onTakeBack={onTakeBack}
                />
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
