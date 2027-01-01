import { test } from "node:test";
import { DOCUMENT_OF_55 } from "./carried-document-55.mjs";
import { checkFieldsOfVersion } from "./carried-fields-fixture.mjs";

test("every field of the document of version 55 is carried or listed as skipped", () => {
  // invariant: saved-game-reader
  checkFieldsOfVersion(DOCUMENT_OF_55, import.meta.url);
});
