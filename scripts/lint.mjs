// Toy lint: fails if any src file contains "TODO-FAIL".
import { readdirSync, readFileSync } from "node:fs";
const bad = readdirSync("src").filter(f => readFileSync(`src/${f}`, "utf8").includes("TODO-FAIL"));
if (bad.length) { console.error("lint failed:", bad.join(", ")); process.exit(1); }
console.log("lint ok");
