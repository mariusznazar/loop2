import { test } from "node:test";
import { DOCUMENT_OF_38 } from "./carried-document-38.mjs";
import { checkFieldsOfVersion } from "./carried-fields-fixture.mjs";

test("every field of the document of version 38 is carried or listed as skipped", () => {
  // invariant: saved-game-reader
  checkFieldsOfVersion(DOCUMENT_OF_38, import.meta.url);
});
