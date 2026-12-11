// The parts of a branch's tile on the screen Postać (D-199), as the view computes them, joined into one
// line so that a case writes them in one literal: its name, rank and maximum rank, description, value and
// price. The screen draws no such line: its tile gives each part on its own, the ranks as dots, which the
// cases of the drawn tiles read.
import { branchCard } from "../../dist/browser/view/character-skills.js";

export function branchWords(character, id) {
  const card = branchCard(character, id);
  const parts = [
    `${card.name} ${card.rank}/${card.maxRank} — ${card.description}`,
  ];
  if (card.value !== null) parts.push(card.value);
  if (card.price !== null) parts.push(`cena ${card.price}`);
  return parts.join(" · ");
}
