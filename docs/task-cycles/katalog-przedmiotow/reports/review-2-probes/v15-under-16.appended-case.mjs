});

test("REVIEW PROBE v15 game under the current version", () => {
  const result = loadSavedGame({
    ...structuredClone(DOCUMENT_V15),
    version: SAVED_GAME_VERSION,
  });
  const found = [];
  JSON.stringify(DOCUMENT_V15, (key, value) => {
    if (value && typeof value === "object" && ["eat", "feedCampfire", "lightItem"].includes(value.kind))
      found.push(JSON.stringify(value));
    return value;
  });
  console.log(`PROBE result ${JSON.stringify(result.ok ? { ok: true } : result)}`);
  console.log(`PROBE verbs in V15 ${found.join(" ")}`);
});
