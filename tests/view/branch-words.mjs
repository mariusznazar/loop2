// The words of a branch's tile on the screen Postać (D-199) as one line, so that a case writes what a
// tile of a branch says in one literal: its name, rank and maximum rank, description, value and price.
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
