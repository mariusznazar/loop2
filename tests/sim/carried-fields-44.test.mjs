import { test } from "node:test";
import { DOCUMENT_OF_44 } from "./carried-document-44.mjs";
import { checkFieldsOfVersion } from "./carried-fields-fixture.mjs";

test("every field of the document of version 44 is carried or listed as skipped", () => {
  // invariant: saved-game-reader
  checkFieldsOfVersion(DOCUMENT_OF_44, import.meta.url);
});
