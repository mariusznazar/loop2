/**
 * The group of the kitchen-sink page that shows the roles (D-45): every role of the styleguide's
 * table Roles, in its order, with a sample of its kind: a background with the text that stands on
 * it, a text on each of the backgrounds, or a swatch. Like every module of the page, it stands in
 * `src/browser/kitchen-sink/`, so nothing of it is compiled into what `npm run build` writes.
 */
import { ICONS, Section } from "./sample-parts.js";
import { GameIcon } from "../view/controls/react-game-icon.js";

/** The kinds of the table Roles, by their names on the page. */
type Kind = "tło" | "tekst" | "inne";

/** The 48 roles of the styleguide's table Roles, in its order, with their kinds. */
const ROLES: readonly (readonly [string, Kind])[] = [
  ["page", "tło"],
  ["panel", "tło"],
  ["highlight", "tło"],
  ["rule-winning", "tło"],
  ["rule-running", "tło"],
  ["bracket", "tło"],
  ["variable-field", "tło"],
  ["divider", "inne"],
  ["control-border", "inne"],
  ["bracket-border", "inne"],
  ["variable-place", "inne"],
  ["accent", "inne"],
  ["on-accent", "inne"],
  ["selected", "inne"],
  ["condition-unmet", "inne"],
  ["text-strong", "tekst"],
  ["text", "tekst"],
  ["text-secondary", "tekst"],
  ["text-label", "tekst"],
  ["text-disabled", "tekst"],
  ["positive", "tekst"],
  ["warning", "tekst"],
  ["danger", "tekst"],
  ["discovery", "tekst"],
  ["player-change", "tekst"],
  ["running", "tekst"],
  ["character", "inne"],
  ["tile-hidden", "inne"],
  ["tile-revealed", "inne"],
  ["tile-forest", "inne"],
  ["tile-wasteland", "inne"],
  ["tile-dead-zone", "inne"],
  ["tile-edge", "inne"],
  ["link-highlight", "inne"],
  ["depleted", "inne"],
  ["focus", "inne"],
  ["satiety-fill", "inne"],
  ["chill-zone", "inne"],
  ["safe-zone", "inne"],
  ["scale-marker", "inne"],
  ["warming-frame", "inne"],
  ["plate-move", "inne"],
  ["plate-fire", "inne"],
  ["plate-combat", "inne"],
  ["plate-crafting", "inne"],
  ["plate-spells", "inne"],
  ["plate-unavailable", "inne"],
  ["plate-function", "inne"],
];

/** The backgrounds that carry one text role alone, with that role. */
const OWN_TEXT: Readonly<Record<string, string>> = {
  "variable-field": "text-strong",
};

/** The other six backgrounds, on which every role of the kind text stands. */
const SURFACES = ROLES.filter(
  ([name, kind]) => kind === "tło" && !(name in OWN_TEXT),
).map(([name]) => name);

function RoleSample({ name, kind }: { name: string; kind: Kind }) {
  if (kind === "tło") {
    // A background with the text that stands on it (styleguide: "Every background with its text").
    return (
      <span className="role-sample">
        <span
          className="role-surface"
          style={{
            backgroundColor: `var(--${name})`,
            color: `var(--${OWN_TEXT[name] ?? "text"})`,
          }}
        >
          Treść na tym tle
        </span>
      </span>
    );
  }
  if (kind === "tekst") {
    return (
      <span className="role-sample">
        {SURFACES.map((surface) => (
          <span
            key={surface}
            className="role-surface"
            style={{
              backgroundColor: `var(--${surface})`,
              color: `var(--${name})`,
            }}
          >
            {`Tekst na ${surface}`}
          </span>
        ))}
      </span>
    );
  }
  if (name === "depleted") {
    // The role holds an opacity, not a colour: an icon as it stands and dimmed by the
    // role, as the drawing of the map dims it.
    return (
      <span className="role-sample">
        <GameIcon icon={ICONS[0]} large />
        <GameIcon icon={ICONS[0]} large className="sample-depleted" />
      </span>
    );
  }
  return (
    <span className="role-sample">
      <span
        className="role-swatch"
        style={{ backgroundColor: `var(--${name})` }}
      />
    </span>
  );
}

export function RolesSection() {
  return (
    <Section title="Role">
      <table className="sample-table">
        <thead>
          <tr>
            <th>Rola</th>
            <th>Rodzaj</th>
            <th>Próbka</th>
          </tr>
        </thead>
        <tbody>
          {ROLES.map(([name, kind]) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              <td>{kind}</td>
              <td>
                <RoleSample name={name} kind={kind} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
  );
}
