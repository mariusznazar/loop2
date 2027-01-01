import { test } from "node:test";
import { DOCUMENT_OF_56 } from "./carried-document-56.mjs";
import { checkFieldsOfVersion } from "./carried-fields-fixture.mjs";

test("every field of the document of version 56 is carried or listed as skipped", () => {
  // invariant: saved-game-reader
  checkFieldsOfVersion(DOCUMENT_OF_56, import.meta.url);
});
