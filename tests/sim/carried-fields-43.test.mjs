import { test } from "node:test";
import { DOCUMENT_OF_43 } from "./carried-document-43.mjs";
import { checkFieldsOfVersion } from "./carried-fields-fixture.mjs";

test("every field of the document of version 43 is carried or listed as skipped", () => {
  // invariant: saved-game-reader
  checkFieldsOfVersion(DOCUMENT_OF_43, import.meta.url);
});
