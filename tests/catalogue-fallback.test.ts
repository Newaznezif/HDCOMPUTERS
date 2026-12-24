import test from "node:test";
import assert from "node:assert/strict";
import {developmentCatalogue} from "../lib/catalogue-fallback";

test("sample catalogue is limited to local development",()=>{
  assert.equal(developmentCatalogue("development").length,10);
  for(const env of ["production","test",undefined])assert.deepEqual(developmentCatalogue(env),[]);
});
