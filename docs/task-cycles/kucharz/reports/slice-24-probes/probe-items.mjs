import { writeFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { CreditsSection } from "../../dist/browser/view/credits-section.js";
const markup = renderToStaticMarkup(createElement(CreditsSection));
const items = [...markup.matchAll(/<li>(.*?)<\/li>/g)].map((m) => m[1].replace(/<[^>]*>/g, ""));
writeFileSync(new URL("./probe-items.out.txt", import.meta.url), items.map((t, i) => `${i} ${t}`).join("\n") + "\n", "utf8");
