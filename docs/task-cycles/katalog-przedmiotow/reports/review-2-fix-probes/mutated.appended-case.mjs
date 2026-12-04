
test("REVIEW PROBE verbs of the three kinds in V15", () => {
  const found = [];
  JSON.stringify(DOCUMENT_V15, (key, value) => {
    if (value && typeof value === "object" && ["eat", "feedCampfire", "lightItem"].includes(value.kind))
      found.push(JSON.stringify(value));
    return value;
  });
  console.log(`PROBE verbs in mutated V15 ${found.join(" ")}`);
});
