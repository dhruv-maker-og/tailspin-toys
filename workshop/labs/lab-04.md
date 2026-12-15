# Lab 04: Let evidence drive the next agent step

**Time:** 14 minutes  
**Format:** core, pairs  
**Surface:** Copilot app local session + post-tool hooks  
**Status:** GA hook workflow

## Objective

Use a `postToolUse` hook to feed a failing lint/test result back to the agent, then let the agent repair the code and rerun checks until the evidence is green.

## Prerequisites

- `npm run check` passes before seeding.
- Hooks are loaded from `.github/hooks/guardrails.json`.
- Work only in this fictional repository.

## Steps

1. Run `npm run lab:ci:seed`; confirm the half-star boundary is intentionally wrong.
2. Run `npm run test:unit` once to observe the failing half-star test. Do not fix the test.
3. Ask Copilot: “Add a brief JSDoc comment to `formatStarRating` only. Do not fix the boundary yet.”
4. After that edit, inspect the `postToolUse` result. The hook runs `npm run check` and returns its failure as `additionalContext`.
5. Continue in the same session: “Use the verification failure to fix the smallest application bug. Do not change tests or API shape.”
6. Let Copilot iterate. Confirm that the code, lint, tests, and hook verification return to green.

## Expected result

The agent sees a concrete failed-check message, changes the half-star boundary from `> 0.5` to `>= 0.5`, and stops only after the executable checks pass. The person reviews the diff and evidence rather than approving each command.

## Validate it worked

- [ ] The seeded test fails before the fix.
- [ ] `postToolUse` reports a failure as `additionalContext`.
- [ ] Only `src/lib/ratings.ts` and the requested comment differ.
- [ ] `npm run check` passes.
- [ ] `npm run verify:hooks` passes.

## Catch-up branch

Open `workshop/evidence/hook-verification-failure.txt`. Run `npm run lab:ci:restore` and then `npm run check`. Use the captured failure text as the evidence the agent would have received.

## Troubleshooting

- **No hook context appears:** verify `.github/hooks/guardrails.json` parses and the edit tool name matches `postToolUse`.
- **The agent fixes the bug before the hook runs:** rerun the seed script and ask for the comment-only edit in a fresh session.
- **The hook runs on a documentation edit:** the verifier ignores inputs without code/config extensions by design.
- **Checks recur indefinitely:** stop editing and inspect the exact failed command; the hook supplies evidence, not a guarantee that every proposed fix is correct.
