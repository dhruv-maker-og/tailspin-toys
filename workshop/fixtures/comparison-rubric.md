# Lean-instructions comparison rubric

Use the exact same prompt in both sessions:

1. Start with `workshop/fixtures/copilot-instructions-bloated.md` copied to `.github/copilot-instructions.md`.
2. Run `workshop/fixtures/comparison-prompt.txt`.
3. Record: commands attempted, files read, unnecessary confirmation requests, unrelated edits, and check status.
4. Run `npm run lab:instructions:restore` and repeat in a fresh session.
5. Compare the recorded evidence. The expected improvement is fewer irrelevant reads/steps and no unrelated edits, without losing correctness.

Do not score by prose style or confidence. The agent must produce the requested document and the final repository checks must pass.
