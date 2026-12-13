import { test } from "node:test";
import { readFileSync } from "node:fs";
test("amstack gate", () => {
  if (readFileSync(new URL("../amstack/gate.txt", import.meta.url), "utf8").trim() !== "open") throw new Error("amstack gate closed");
});
