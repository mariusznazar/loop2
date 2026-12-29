import { ICON_CREDITS, ICON_LICENCE, INTERFACE_ICONS } from "./credits.js";

const SOURCE_SITE = "game-icons.net";

/** One line of the section of credits: the credit of an icon of the interface. */
export type CreditLine = {
  /** What the icon stands for in the interface. */
  name: string;
  /** Title of the icon, as its page on game-icons.net gives it. */
  title: string;
  author: string;
  /** The site of the source page, as the line's text names it. */
  sourceSite: string;
  sourceUrl: string;
  licenceName: string;
  licenceUrl: string;
  /** How the file was changed from its source. */
  changes: string;
};

/** The credits, one per icon from game-icons.net the interface shows, in the order of INTERFACE_ICONS. Pure. */
export function creditLines(): CreditLine[] {
  return INTERFACE_ICONS.map((named): CreditLine => {
    const credit = ICON_CREDITS[named.icon];
    if (!credit)
      throw new Error(`credit-lines: no credit for the icon ${named.icon}`);
    return {
      name: named.name,
      title: named.iconTitle,
      author: credit.author,
      sourceSite: SOURCE_SITE,
      sourceUrl: credit.sourceUrl,
      licenceName: ICON_LICENCE.name,
      licenceUrl: ICON_LICENCE.url,
      changes: credit.changes,
    };
  });
}
