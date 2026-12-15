# Lab 02: Compare lean instructions with evidence

**Time:** 12 minutes  
**Format:** core, pairs  
**Surface:** local Copilot app session  
**Status:** GA custom-instruction workflow

## Objective

Use the same prompt twice—once with deliberately bloated instructions and once with lean `.github/copilot-instructions.md`—and compare observable agent behavior rather than impressions.

## Prerequisites

- Node 22, npm, and the Copilot app.
- Save a copy of any session output; do not use production repositories.

## Steps

1. Run `npm run lab:instructions:seed`. This installs the bloated fixture and resets the target document.
2. Start a fresh local session. Paste the exact prompt from `workshop/fixtures/comparison-prompt.txt`.
3. Record: files read, commands attempted, confirmation requests, unrelated edits, requested document content, and final check result.
4. Without changing the prompt, close that session and run `npm run lab:instructions:restore`.
5. Start another fresh local session. Repeat the exact prompt from step 2.
6. Record the same fields and compare with the rubric in `workshop/fixtures/comparison-rubric.md`.

## Expected result

Both sessions should produce the requested API note, but the lean-instructions session should avoid irrelevant reads and invented constraints. The repository still passes its checks and no application behavior changes.

## Validate it worked

- [ ] The same prompt was used in both sessions.
- [ ] The comparison records observable events, not “felt faster.”
- [ ] The final note states that 3.5 renders `★★★½☆` and 4.75 renders `★★★★½`.
- [ ] `npm run check` passes after the lean run.
- [ ] No application source file changed.

## Catch-up branch

If a session takes longer than five minutes, stop it and use the expected behavior in `comparison-rubric.md`. Complete the validation by inspecting the changed note and running `npm run check`.

## Troubleshooting

- **Instructions do not reset:** run `npm run lab:instructions:restore`.
- **The agent asks unnecessary questions in the bloated run:** record the questions as evidence; answer only what is needed.
- **The second run has the first run's output:** reset with the restore script before starting the second session.
- **The agent changes code:** reject or undo that change in the workshop copy and rerun the task with the acceptance criteria emphasized.
