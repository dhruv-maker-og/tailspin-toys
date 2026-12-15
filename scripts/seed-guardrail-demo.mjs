import { mkdir, writeFile } from "node:fs/promises";

await mkdir("workshop/lab-sandbox", { recursive: true });
await writeFile("workshop/lab-sandbox/.env", "LAB_VALUE=fictional-non-secret\n", "utf8");
console.log("Created the synthetic .env used by the guardrail lab.");
