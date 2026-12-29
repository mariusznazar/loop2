import { test } from "node:test";
import { DOCUMENT_OF_40 } from "./carried-document-40.mjs";
import { checkFieldsOfVersion } from "./carried-fields-fixture.mjs";

test("every field of the document of version 40 is carried or listed as skipped", () => {
  // invariant: saved-game-reader
  checkFieldsOfVersion(DOCUMENT_OF_40, import.meta.url);
});
