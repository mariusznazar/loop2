// A reading of the game's stylesheets for a case that needs the rules of a media block apart from the
// plain ones, which jsdom's computed style leaves out. It imports no jsdom and is no test file.

/**
 * The declarations of `property` that the rules matching `element` write, in the order the sheet
 * holds them, each with the media block it stands in (`null` outside any block), its value with
 * each run of white space as one space. A custom property or a shorthand that holds `var()` is read
 * as the rule writes it, since jsdom resolves neither.
 */
export function declarationsOf(sheet, element, property) {
  const found = [];
  const read = (rule, media) => {
    if (rule.selectorText === undefined || !element.matches(rule.selectorText))
      return;
    const value = rule.style.getPropertyValue(property);
    if (value !== "") found.push({ media, value: value.replace(/\s+/g, " ") });
  };
  for (const rule of sheet.cssRules) {
    if (rule.media === undefined) read(rule, null);
    else for (const inner of rule.cssRules) read(inner, rule.media.mediaText);
  }
  return found;
}
