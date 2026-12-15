import { copyFile } from "node:fs/promises";

await copyFile("workshop/fixtures/ratings-failing.ts", "src/lib/ratings.ts");
console.log("Seeded the CI failure: exactly half-star ratings no longer display a half star.");
