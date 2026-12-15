# Lab 01: One Project, two repositories

**Time:** 12 minutes  
**Format:** core, pairs  
**Surface:** Copilot Projects in the GitHub Copilot app  
**Status:** public preview; use the recorded fallback if Projects access is unavailable

## Objective

Give Copilot one goal that spans the fictional application repository and a separate documentation repository. Review how the Project creates and coordinates workstreams instead of manually steering every session.

## Prerequisites

- Copilot app with Projects preview and access to both facilitator-provided repositories.
- The facilitator has published `workshop/companion-repo/` as a separate repository.
- Both participants can read the Project evidence even if only one partner can create it.

## Steps

1. Start a new Copilot Project. Add the primary workshop repository and the companion repository.
2. Paste the goal from `workshop/companion-repo/project-goal.md`.
3. Confirm the Project identifies two workstreams:
   - verify the half-star behavior in the primary repository;
   - update the rating display contract in the companion repository.
4. Let the Project start or plan the sessions. Do not manually create a session for each task.
5. Inspect the Project-level evidence: changed files, session states, checks, and any blockers.
6. Ask for one concise handoff that says what changed, what passed, and what still needs a human decision.

## Expected result

The primary app remains behaviorally unchanged and its checks pass. The companion repository contains exact 3.5 and 4.75 rating examples. The Project, not the participant, coordinates the two workstreams and gathers their evidence.

## Validate it worked

- [ ] Exactly two repositories are attached.
- [ ] The Project created or proposed at least two coordinated workstreams.
- [ ] The evidence references `npm run check`.
- [ ] The final handoff leaves review/merge to a person.
- [ ] No production data, secret, or customer repository is involved.

## Catch-up branch

Open `workshop/evidence/projects-fallback.md`. Compare `src/lib/ratings.ts`, the companion contract, and the recorded expected Project evidence. Run `npm run check` locally, then write a two-sentence review decision. This completes the same evidence-review objective without Projects access.

## Troubleshooting

- **Projects is not visible:** use the catch-up branch; do not spend the lab enrolling preview access.
- **Only one repository can be attached:** ask the facilitator for the companion repository; otherwise use the recorded two-repository evidence.
- **A session blocks on permissions:** record the blocker, do not grant broad access, and continue from the Project summary.
- **The Project proposes unrelated work:** restate the acceptance criteria from `project-goal.md`; do not broaden scope.
