# Lab 05: Cloud session, CI failure, evidence-based review

**Time:** 15 minutes  
**Format:** core, pairs  
**Surface:** Copilot app cloud session, GitHub issue, GitHub Actions, PR  
**Status:** cloud/access-dependent; use the exact local fallback if unavailable

## Objective

Continue a pre-staged cloud task, let GitHub Actions expose the seeded failure, have the existing agent session diagnose and repair it, and perform a human review against the resulting evidence.

## Prerequisites

- Facilitator has created the `copilot-ci-lab` issue, a workshop branch with the failing fixture, and a failing workflow run.
- The participant has repository read access and can open Copilot cloud sessions. One partner may drive if permissions differ.
- The human review gate remains enabled; do not enable auto-merge.

## Steps

1. Open the prepared issue in the Copilot app. Start or continue the associated cloud agent session.
2. Confirm the branch and failing Actions URL supplied by the facilitator. Do not assume the seed is healthy.
3. Ask the existing session to inspect the CI log, correlate it with `src/lib/ratings.ts`, make the smallest correct fix, and rerun the repository checks.
4. Let the session push its fix and trigger Actions. Do not intervene after every command; steer only if it reaches a blocker or violates an acceptance criterion.
5. Open the PR. Review the diff, Actions checks, `npm run check`, and hook verification.
6. Record an approve/request-changes decision with evidence. A person—not the agent—owns this decision.

## Expected result

The agent changes one comparison operator, does not weaken tests, CI reruns successfully, and the PR is ready for a narrowly scoped human review. If Agent Merge is demonstrated, it is explained as a separate watcher/fixer capability, not the same mechanism as continuing the current cloud session.

## Validate it worked

- [ ] The session used the supplied failing run or branch.
- [ ] The test was not changed to accept the bug.
- [ ] Actions changed from failing to passing.
- [ ] `npm run check` and `npm run verify:hooks` are green.
- [ ] The person recorded a review decision using evidence.

## Catch-up branch

Use `workshop/evidence/ci-fallback.md`:

```powershell
npm run lab:ci:seed
npm run test:unit
npm run lab:ci:restore
npm run check
npm run verify:hooks
```

The first unit-test command must fail; the final checks must pass. Review the one-operator diff as if it were the PR.

## Troubleshooting

- **Cloud access is blocked:** use the local catch-up branch and saved evidence.
- **The issue is not visible:** use the facilitator's prepared issue URL; do not create a duplicate.
- **The agent cannot read Actions logs:** copy the exact failing job excerpt from the facilitator and ask it to correlate the failure.
- **The agent rewrites tests:** request changes and restore the intended test; that is evidence of a guardrail gap.
- **The run is too slow:** review the saved failing and passing evidence rather than waiting past the time box.
