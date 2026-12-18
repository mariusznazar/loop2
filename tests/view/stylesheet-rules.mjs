// The rules of the game's stylesheet as a case reads them for one element under one media block
// (D-264, D-268): jsdom lays nothing out, so a case asks the stylesheet's own rules what they declare
// for the element it drew. It imports no jsdom and is no test file; the document is the one the case
// draws in, with the game's stylesheet as the first of its sheets.

/**
 * The rules of the game's stylesheet that hold under `media`, in the order the cascade reads them:
 * those outside any `@media` of a feature (null), or those outside it followed by those inside the
 * block `media` names, which come later in the sheet and so override.
 */
export function rulesUnder(document, media) {
  const held = [];
  const inside = [];
  for (const rule of document.styleSheets[0].cssRules) {
    if (rule.selectorText !== undefined) held.push(rule);
    else if (rule.media?.mediaText === media) inside.push(...rule.cssRules);
  }
  return media === null ? held : [...held, ...inside];
}

/**
 * The value the last rule that matches `element` and declares `property` gives it under `media`, with
 * its white space collapsed, or null where no rule does. A rule later in the sheet overrides one
 * before it, which a case relies on only where the sheet is written so.
 */
export function declared(element, property, media = null) {
  let value = null;
  for (const rule of rulesUnder(element.ownerDocument, media)) {
    if (rule.selectorText === undefined || !element.matches(rule.selectorText))
      continue;
    const text = rule.style.getPropertyValue(property);
    if (text !== "") value = text.replace(/\s+/g, " ").trim();
  }
  return value;
}
