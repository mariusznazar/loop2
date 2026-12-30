import { test } from "node:test";
import { DOCUMENT_OF_42 } from "./carried-document-42.mjs";
import { checkFieldsOfVersion } from "./carried-fields-fixture.mjs";

test("every field of the document of version 42 is carried or listed as skipped", () => {
  // invariant: saved-game-reader
  checkFieldsOfVersion(DOCUMENT_OF_42, import.meta.url);
});
