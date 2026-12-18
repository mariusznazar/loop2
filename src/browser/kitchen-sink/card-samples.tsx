/**
 * The group of the kitchen-sink page that shows the card of a section (D-45, D-499): one card on
 * `panel` with the heading of a section at its top and, inside it, a group with its heading, from texts
 * made up here, and the name of a part of a screen over a part, the third kind of heading, drawn with the
 * shared classes of `styles.css` (`card`, `section-heading`, `group-heading`, `group-heading-count`
 * and `part-name`) as the screens draw them. Like every module of the page,
 * it stands in `src/browser/kitchen-sink/`, so nothing of it is compiled into what `npm run build`
 * writes.
 */
import { Section } from "./sample-parts.js";

/** A card with its section heading, and a group in it with its heading and its count. */
export function CardsSection() {
  return (
    <Section title="Karta sekcji">
      <section className="card card-sample">
        <h3 className="section-heading">Nagłówek sekcji</h3>
        <h4 className="group-heading">
          Nagłówek grupy
          <span className="group-heading-count">{" · 3"}</span>
        </h4>
        <p>Tekst grupy, zmyślony na tej stronie.</p>
        <h4 className="part-name">Nazwa części ekranu</h4>
        <p>Tekst części, zmyślony na tej stronie.</p>
      </section>
    </Section>
  );
}
