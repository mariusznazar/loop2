async (page) => page.evaluate(() => [...document.querySelectorAll(".rule-list-header, .rule-list-row")].map((row) => {
  const bar = row.querySelector("[class*='bar'], [class*='state']");
  return `${row.className} | ${row.innerText.replace(/\s+/g, " ").slice(0, 160)}`;
}).concat([document.body.innerText.match(/(Czeka|Teraz)[^\n]*/)?.[0] ?? ""]))
