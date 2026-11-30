() => {
  const main = document.querySelector("main").innerText.split("\n").map((l) => l.trim()).filter(Boolean);
  const pick = (re) => main.filter((l) => re.test(l));
  const rows = [...document.querySelectorAll(".rule-list-row")].map((e) => {
    const bar = [...e.classList].find((c) => c.startsWith("bar-")) ?? "";
    const body = e.querySelector(".rule-list-body")?.innerText ?? e.innerText;
    return bar + " :: " + body.replace(/\s*\n+\s*/g, " | ").replace(/\| ↑.*$/, "").replace(/⋮⋮ \| /, "");
  });
  return {
    minute: pick(/^Minuta/)[0],
    now: main.slice(main.findIndex((l) => /^Zakończ$/.test(l)) + 1, main.findIndex((l) => /^Temperatura$/.test(l))),
    plecak: pick(/^Plecak/)[0],
    gear: pick(/^Wyposażenie/)[0],
    rows,
  };
}
