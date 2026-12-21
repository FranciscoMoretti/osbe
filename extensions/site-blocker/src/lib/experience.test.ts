import assert from "node:assert/strict"
import test from "node:test"

import { parseExperience } from "./experience"

test("custom pages must be secure or local previews", () => {
  for (const url of [
    "invalid",
    "javascript:alert(1)",
    "data:text/html,test",
    "http://localhost.example",
    "https://me:pass@test.com",
    "file:///home",
    "chrome-extension://other/options.html"
  ]) {
    assert.equal(parseExperience({ url }), undefined)
  }
  assert.equal(parseExperience(undefined), undefined)
  for (const url of [
    "https://example.org/?test#ok",
    "http://localhost:3000/",
    "http://127.0.0.1/"
  ]) {
    assert.deepEqual(parseExperience({ url }), {
      url,
      waitForCompletion: false
    })
  }
})
