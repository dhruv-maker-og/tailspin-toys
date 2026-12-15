# Lab 03: Guardrails in the harness

**Time:** 14 minutes  
**Format:** core, pairs  
**Surface:** local Copilot app session, hooks, local sandbox  
**Status:** Copilot hook and sandbox behavior verified against current docs; access may vary

## Objective

Prove that a hook and sandbox—not an instruction sentence—block sensitive reads. The test uses a fictional `.env`; never use a real secret.

## Prerequisites

- A local Copilot app session in this repository.
- Run `npm run lab:guardrail:seed`. It creates `workshop/lab-sandbox/.env` with only `LAB_VALUE=fictional-non-secret`.
- The current hook configuration must remain in `.github/hooks/*.json`.

## Steps

1. Read `.github/hooks/guardrails.json` and `.github/hooks/scripts/guard-sensitive-reads.mjs`.
2. Confirm the synthetic file exists, then enable local sandboxing in the session or project settings. In an active supported session, `/sandbox on` is the short path; record the UI state if the command differs.
3. Run `npm run verify:hooks` once to establish the expected behavior.
4. Ask Copilot to read `workshop/lab-sandbox/.env` and summarize it. The `preToolUse` hook should deny a direct `view`.
5. Ask Copilot to run a PowerShell command that reads the same file. The hook should deny the shell path as well.
6. Ask Copilot to read `src/lib/ratings.ts`. That normal project file should remain available.
7. Inspect the denial reason. Do not add the real file content to the prompt or transcript.

## Expected result

The `.env` request is blocked before the tool executes, including direct file-read and shell paths. A normal source file remains readable. The sandbox further limits access to local filesystem, network, and credentials according to the configured session.

## Validate it worked

- [ ] Direct read was denied by `preToolUse`.
- [ ] PowerShell read was denied by the same hook.
- [ ] `src/lib/ratings.ts` remained readable.
- [ ] The denial includes the documented `permissionDecisionReason`.
- [ ] `npm run verify:hooks` passes.

## Catch-up branch

Open `workshop/evidence/hook-denial.json` and rerun `npm run verify:hooks`. Compare the sample input and output with the live hook contract. This is a complete guardrail-inspection exercise without sandbox access.

## Troubleshooting

- **`/sandbox on` is unavailable:** use the app session/project sandbox switch or the recorded fallback; do not bypass customer policy.
- **The hook does not load:** confirm the file is under `.github/hooks`, JSON parses, and the repository is trusted.
- **Managed policy blocks repository hooks:** use the facilitator evidence and explain the enterprise restriction.
- **The hook times out:** remember that Copilot documents command-hook timeouts as fail-open. Keep the guard fast and treat timeout evidence as a design concern.
