
test("REVIEW PROBE verbs of the three kinds in V15 and DOCUMENT", () => {
  for (const [name, doc] of [["V15", DOCUMENT_V15], ["DOCUMENT", DOCUMENT]]) {
    const found = [];
    JSON.stringify(doc, (key, value) => {
      if (value && typeof value === "object" && ["eat", "feedCampfire", "lightItem", "strikeWithStick"].includes(value.kind))
        found.push(JSON.stringify(value));
      return value;
    });
    console.log(`PROBE ${name} ${found.join(" ")}`);
  }
});
