/**
 * The rows of the three actions of the furnace, in the place `actions.ts` spreads them into the actions'
 * data, beside the actions of the campfire they resemble (D-290). They stand apart from the other rows for
 * the size of one file (D-425), and `actions.ts` alone reads them: it checks them as it checks its own rows.
 * „Dołóż do pieca” takes the targets of the items that are fuel, as „Zasil” does, and takes its minutes.
 */
export const FURNACE_ACTION_ROWS = {
  lightFurnace: {
    label: "Rozpal — piec",
    group: "fire",
    status: "Rozpala piec",
    minutes: 5,
    addsToBackpack: "none",
    revealedBy: { kind: "furnaceEntered" },
    icon: "flint-item",
    plate: "fire",
    description:
      "Rozpala krzesiwem piec na kafelku postaci; gałęzie „Krzesania ognia” i „Wytwarzania ogniska” przy nim nie działają.",
  },
  feedFurnace: {
    label: "Dołóż do pieca",
    question: "Co dołożyć?",
    group: "fire",
    status: "Dokłada do pieca",
    minutes: 5,
    addsToBackpack: "none",
    itemTargets: { property: "fuel" },
    revealedBy: { kind: "furnaceLit" },
    icon: "feed-campfire",
    plate: "fire",
    description:
      "Dokłada do płonącego pieca paliwo, które przedłuża jego palenie; gałęzie „Krzesania ognia” i „Wytwarzania ogniska” przy nim nie działają.",
  },
  rekindleFurnace: {
    label: "Rozdmuchaj — piec",
    group: "fire",
    status: "Rozdmuchuje piec",
    minutes: 5,
    addsToBackpack: "none",
    revealedBy: { kind: "treeDiscovered", skill: "furnaceWork" },
    icon: "rekindle-furnace",
    plate: "fire",
    description:
      "Rozpala bez krzesiwa piec, który po wygaśnięciu trzyma jeszcze żar.",
  },
} as const;
