import { test } from "node:test";
import assert from "node:assert/strict";
import { add, clamp } from "../src/math.js";
test("add", () => assert.equal(add(2, 3), 5));
test("clamp", () => assert.equal(clamp(9, 0, 5), 5));
test("live test: fails until fixed", () => assert.equal(add(1, 1), 3));
