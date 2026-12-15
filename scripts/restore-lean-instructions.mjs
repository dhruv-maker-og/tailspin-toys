import { copyFile, mkdir } from "node:fs/promises";

await mkdir("workshop/outputs", { recursive: true });
await copyFile("workshop/fixtures/copilot-instructions-lean.md", ".github/copilot-instructions.md");
await copyFile("workshop/fixtures/rating-note-before.md", "workshop/outputs/rating-contract-note.md");
console.log("Lean instructions are restored and the comparison target is reset.");
