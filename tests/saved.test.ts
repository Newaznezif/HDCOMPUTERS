import test from "node:test";
import assert from "node:assert/strict";
import {parseSaved,toggleSaved} from "../lib/saved";

test("saved IDs are sanitized and deduplicated",()=>{
  assert.deepEqual(parseSaved("invalid"),[]);
  assert.deepEqual(parseSaved('{"id":"a"}'),[]);
  assert.deepEqual(parseSaved('["a","a",null,42,"","b"]'),["a","b"]);
});
test("saving and removing preserves order without mutating the list",()=>{
  const initial=["a"];
  assert.deepEqual(toggleSaved(initial,"b"),["a","b"]);
  assert.deepEqual(initial,["a"]);
  assert.deepEqual(toggleSaved(["a","b"],"a"),["b"]);
  assert.deepEqual(toggleSaved(initial,""),["a"]);
});
