import test from "node:test";
import assert from "node:assert/strict";
import {resolveSiteUrl} from "../lib/site-url";

test("production links use the stable public hostname", () => {
  assert.equal(resolveSiteUrl({VERCEL_ENV:"production",VERCEL_URL:"deployment.vercel.app"}),"https://hd-computers.vercel.app");
});
test("explicit site URL takes precedence and drops the trailing slash", () => {
  assert.equal(resolveSiteUrl({NEXT_PUBLIC_SITE_URL:"https://example.com/",VERCEL_ENV:"production"}),"https://example.com");
});
test("preview and local links use their respective origins", () => {
  assert.equal(resolveSiteUrl({VERCEL_ENV:"preview",VERCEL_URL:"preview.vercel.app"}),"https://preview.vercel.app");
  assert.equal(resolveSiteUrl({}),"http://localhost:3000");
});
