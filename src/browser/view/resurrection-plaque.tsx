/**
 * The plaque of the resurrection (D-217, D-44, D-40): the explanation button of the shared controls
 * with the text „♥ Wskrzeszenia {u} z {c}”, in `danger` at zero uses, and beside it, over the screen, its
 * explanation in the window beside an anchor of the block over the screen (`over-screen.tsx`). A click
 * on the plaque opens the explanation, a second click on it closes it; the block closes by a click
 * outside and by Escape, and has no „✕”. The words come from `resurrectionPlaque` in `team-lines.ts`.
 * The screen places the plaque: it is no part of a card, and it draws the team's resurrection at the
 * moment it is given. Nothing runs when the module is imported.
 */
import { useRef, useState } from "react";
import { ReactButton } from "./controls/react-button.js";
import { OverScreen } from "./over-screen.js";
import type { ResurrectionExplanation } from "./team-lines.js";
import { resurrectionPlaque } from "./team-lines.js";
import type { Team } from "../sim/types.js";

/** The explanation in one paragraph: the lead and the time to the next return in `text-secondary`, the sentence of a death in `danger`. */
function Explanation({
  explanation,
}: {
  explanation: ResurrectionExplanation;
}) {
  const { lead, next, death } = explanation;
  return (
    <p className="resurrection-explanation">
      {lead}
      {next === null ? null : ` ${next}`}
      {death === null ? null : (
        <>
          {" "}
          <span className="resurrection-explanation-danger">{death}</span>
        </>
      )}
    </p>
  );
}

/** The plaque of the team's resurrection at the real moment `nowMs`, and its explanation while it stands open. */
export function ResurrectionPlaque({
  team,
  nowMs,
}: {
  team: Team;
  nowMs: number;
}) {
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const plaque = resurrectionPlaque(team, nowMs);
  return (
    <>
      <ReactButton
        kind="explain"
        text={plaque.text}
        danger={plaque.danger}
        expanded={open}
        buttonRef={opener}
        onClick={() => setOpen((now) => !now)}
      />
      {open ? (
        <OverScreen
          opener={opener}
          label="Wskrzeszenia drużyny"
          onClose={() => setOpen(false)}
        >
          <Explanation explanation={plaque.explanation} />
        </OverScreen>
      ) : null}
    </>
  );
}
