# Workshop agenda

## Theme

**From human-in-the-loop to verified, agent-driven outcomes**

Participants replace command-by-command approval with bounded autonomy. Hooks, sandboxing, tests, lint, builds, and CI produce evidence for the agent to use and for a person to review.

## Core agenda: 100 minutes

| Minutes | Segment | Objective | Demo or lab | Copilot surface | Owner | Status |
|---|---|---|---|---|---|---|
| 0-6 | Why the loop changes | Define the human role as guardrail setter and evidence reviewer | Facilitation | Copilot app | Facilitator | GA concepts |
| 6-12 | Session modes | Contrast Interactive, Plan, and Autopilot without implying that autonomy removes review | Demo | Copilot app sessions | Facilitator | GA; access varies |
| 12-24 | Lab 01 | Coordinate one goal across two repositories | Hands-on | Copilot Projects | Pairs | Public preview |
| 24-36 | Lab 02 | Compare bloated and lean instructions with the same prompt | Hands-on | Local session + `.github/copilot-instructions.md` | Pairs | GA |
| 36-50 | Lab 03 | Block fake secret reads and enable local sandbox | Hands-on | Hooks + sandbox | Pairs | Access/policy may vary |
| 50-64 | Lab 04 | Feed failed checks back to the agent until tests pass | Hands-on | `postToolUse` + npm checks | Pairs | GA hook workflow |
| 64-72 | Evidence debrief | Separate steering, constraints, verification, and human review | Discussion + evidence | Captured session output | Facilitator | GA concepts |
| 72-87 | Lab 05 | Continue a cloud session through a failing CI run to a reviewable PR | Hands-on | Issue + cloud session + Actions | Pairs | Cloud entitlement required |
| 87-94 | Review the evidence | Decide approve/request changes from diff, checks, hooks, and test output | Hands-on review | PR + Actions | Pairs | GA |
| 94-100 | Rollout and close | Capture where teams should replace prompts with setup and executable checks | Discussion | Copilot app | Facilitator | GA concepts |

**Hands-on total:** 74 minutes, or 74% of the core workshop.

## Optional 20-minute buffer

| Minutes | Segment | Purpose | Surface | Status |
|---|---|---|---|---|
| +0-10 | Projects/automation stretch | Extend the Project goal, inspect an additional session, or discuss a governed recurring task | Projects/Automations | Preview/access-dependent |
| +10-20 | Lab 06 | Compare Fusion Standard and High using actual task evidence and AI credits | Fusion picker/usage | GA; costs and UI availability vary |

## Operating-model close

1. Start with a larger, testable goal.
2. Put environment setup and durable constraints in the repository or platform.
3. Give the agent executable evidence: lint, test, build, hooks, and CI.
4. Let the agent iterate inside bounded permissions.
5. Ask a person to review diff, risk, and evidence.

Every preview, experimental, or entitlement-dependent segment has a catch-up branch. If a feature is not verifiable on the delivery tenant, the facilitator says so and uses the supplied evidence packet.
