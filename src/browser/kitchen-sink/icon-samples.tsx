/**
 * The icons of the kitchen-sink page (D-45, D-291): the icon of a thing with no plate and, for each kind
 * of action, the icon of its first action on its plate, at both sizes and in a cell that may not be
 * picked, where the drawing and the plate are grey. Nothing is named here: the icons come from the data.
 */
import type { ReactNode } from "react";
import { ACTION_PLATES, ACTIONS, type ActionDef } from "../sim/data/actions.js";
import { GameIcon } from "../view/controls/react-game-icon.js";
import { ReactPickCell } from "../view/controls/react-pick-cell.js";
import type { IconLook } from "../view/icon-look.js";
import { FormFigure, ICONS, Section } from "./sample-parts.js";

function LookSample({ name, look }: { name: string; look: IconLook }) {
  return (
    <FormFigure name={name}>
      <GameIcon {...look} />
      <GameIcon {...look} large />
      <ReactPickCell {...look} text={name} greyed reason="Przykładowy powód." />
    </FormFigure>
  );
}

export function IconsSection(): ReactNode {
  return (
    <Section title="Ikony i płytki czynności">
      <div className="sample-panel form-samples">
        <LookSample name="Rzecz, bez płytki" look={{ icon: ICONS[0] ?? "" }} />
        {ACTION_PLATES.map((plate) => {
          const first = Object.values<ActionDef>(ACTIONS).find(
            (action) => action.plate === plate,
          );
          return first === undefined ? null : (
            <LookSample key={plate} name={first.label} look={first} />
          );
        })}
      </div>
    </Section>
  );
}
