import { copyFile } from "node:fs/promises";

await copyFile("workshop/fixtures/ratings-healthy.ts", "src/lib/ratings.ts");
console.log("Restored the expected fix: ratings at exactly x.5 display a half star.");
