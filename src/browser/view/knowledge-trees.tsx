/**
 * The list of the skill trees the player knows on the screen Wiedza (D-416, D-199): the trees in the
 * order of the data, each a folded row across the area that a click anywhere on it opens to its
 * branches with their descriptions, the price of every rank and, for a branch whose data give a
 * number, the tiles of its steps. The screen keeps which trees stand open and passes them in with the
 * toggle; this module draws them and changes nothing.
 *
 * Classes the style rules read (`src/browser/knowledge-screen.css`): `knowledge-trees` the list, each
 * `knowledge-tree` holding its `knowledge-tree-row` — the collapser, `knowledge-tree-title` (the name and,
 * for a new tree, its plaque „nowe”) and `knowledge-tree-branches` — with `knowledge-branches` after it where it stands open, each branch a
 * `knowledge-branch` with `knowledge-branch-head` over `knowledge-branch-name` and
 * `knowledge-branch-steps`, `knowledge-branch-tier` (a branch of a tier above the first, a
 * `group-heading`),
 * `knowledge-branch-costs`, `knowledge-branch-description` and, where its
 * data give a number, `knowledge-steps`, each `knowledge-step` a tile of two lines: `knowledge-step-head`
 * with `knowledge-step-name` (the numeral, or „bez gałęzi”) and, but for the one with no step bought,
 * `knowledge-step-price`, over `knowledge-step-value`.
 */
import type { SkillId } from "../sim/data/skills.js";
import type { Understanding } from "../sim/types.js";
import { NEW_PLAQUE_WORD, ReactButton } from "./controls/react-button.js";
import {
  knownTrees,
  type KnownBranch,
  type KnownTree,
} from "./knowledge-lines.js";

/** What the screen gives the list; the trees it draws are those the Understanding knows. */
export type KnownTreesProps = {
  /** The Understanding the trees are read from. */
  understanding: Understanding;
  /** The trees gained since the player's last visit, each carrying the plaque „nowe” in its row (D-534). */
  fresh?: readonly SkillId[];
  /** The trees that stand open, the screen's own state; each is drawn with its branches. */
  open: readonly SkillId[];
  /** Opens the tree that stands folded, or folds the one that stands open, by its identifier. */
  onToggle: (id: SkillId) => void;
};

/** The list of the known trees, in the order of the data, each folded or open as `open` says. */
export function KnownTrees({
  understanding,
  open,
  onToggle,
  fresh = [],
}: KnownTreesProps) {
  const trees = knownTrees(understanding);
  return (
    <ul className="knowledge-trees">
      {trees.map((tree) => (
        <Tree
          key={tree.id}
          tree={tree}
          isOpen={open.includes(tree.id)}
          isNew={fresh.includes(tree.id)}
          onToggle={() => onToggle(tree.id)}
        />
      ))}
    </ul>
  );
}

/**
 * A known tree: its row across the area — the collapser, the name and „{n} gałęzi” — which a click
 * anywhere on it opens and folds, and under it, while it stands open, its branches.
 */
function Tree({
  tree,
  isOpen,
  isNew,
  onToggle,
}: {
  tree: KnownTree;
  isOpen: boolean;
  isNew: boolean;
  onToggle: () => void;
}) {
  return (
    <li className="knowledge-tree">
      {/* The collapser is the row's one control, the one the keyboard reaches; a click anywhere on
          the row reaches the same toggle, the collapser's own click included, which bubbles to it. */}
      <div className="knowledge-tree-row collapser-row" onClick={onToggle}>
        <ReactButton kind="collapser" label={tree.name} expanded={isOpen} />
        <span className="knowledge-tree-title">
          <span className="knowledge-tree-name">{tree.name}</span>
          {isNew ? <span className="plaque-new">{NEW_PLAQUE_WORD}</span> : null}
        </span>
        <span className="knowledge-tree-branches">{tree.branches}</span>
      </div>
      {isOpen ? (
        <ul className="knowledge-branches">
          {tree.branchList.map((branch) => (
            <Branch key={branch.id} branch={branch} />
          ))}
        </ul>
      ) : null}
    </li>
  );
}

/**
 * A branch of an open tree: „{nazwa} · {n} stopni” with, for a branch of a tier above the first,
 * „· od poziomu {n}” after it in the same line (D-416), the prices of its steps beside it, its
 * description under it and, for a branch whose data give a number, the tiles of its steps.
 */
function Branch({ branch }: { branch: KnownBranch }) {
  return (
    <li className="knowledge-branch">
      <div className="knowledge-branch-head">
        <span className="knowledge-branch-name">{branch.name}</span>
        {" · "}
        <span className="knowledge-branch-steps">{branch.steps}</span>
        {branch.tier === null ? null : (
          <>
            {" · "}
            <span className="knowledge-branch-tier group-heading">
              {branch.tier}
            </span>
          </>
        )}
      </div>
      <span className="knowledge-branch-costs">{branch.costs}</span>
      <div className="knowledge-branch-description">{branch.description}</div>
      {branch.values === null ? null : (
        <ul className="knowledge-steps">
          <li className="knowledge-step knowledge-step-without">
            <span className="knowledge-step-head">
              <span className="knowledge-step-name">bez gałęzi</span>
            </span>
            <span className="knowledge-step-value">
              {branch.values.without}
            </span>
          </li>
          {branch.values.steps.map((step) => (
            <li key={step.numeral} className="knowledge-step">
              <span className="knowledge-step-head">
                <span className="knowledge-step-name">{step.numeral}</span>
                {" · "}
                <span className="knowledge-step-price">{step.price}</span>
              </span>
              <span className="knowledge-step-value">{step.value}</span>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
