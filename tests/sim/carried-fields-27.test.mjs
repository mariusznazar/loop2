import { test } from "node:test";
import { DOCUMENT_OF_27 } from "./carried-documents.mjs";
import { checkFieldsOfVersion } from "./carried-fields-fixture.mjs";

test("every field of the document of version 27 is carried or listed as skipped", () => {
  // invariant: saved-game-reader
  checkFieldsOfVersion(DOCUMENT_OF_27, import.meta.url);
});
