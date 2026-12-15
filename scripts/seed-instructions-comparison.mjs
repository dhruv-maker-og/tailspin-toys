import { copyFile, mkdir } from "node:fs/promises";

await mkdir("workshop/outputs", { recursive: true });
await copyFile("workshop/fixtures/copilot-instructions-bloated.md", ".github/copilot-instructions.md");
await copyFile("workshop/fixtures/rating-note-before.md", "workshop/outputs/rating-contract-note.md");
console.log("Bloated instructions and the comparison target are ready.");
