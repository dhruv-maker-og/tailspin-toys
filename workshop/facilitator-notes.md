# Facilitator notes

## Before delivery

1. Install Node 22 and run `npm ci`, `npm run check`, and `npm run verify:hooks`.
2. Run `npm run verify:workshop`; resolve every failure rather than verbally waiving it.
3. Publish `workshop/companion-repo/` as a separate, fictional GitHub repository. Keep the primary repository and companion private/public according to customer preference; use test data only.
4. Create a Copilot Project and confirm that both repositories are selectable.
5. Create `workshop/lab05-failure` from the current default branch. On it, run `npm run lab:ci:seed`, commit, push, and wait for the workflow to fail. Capture the Actions URL.
6. Create the `.github/ISSUE_TEMPLATE/copilot-ci-lab.md` issue and add the failing branch/Actions URL. If the tenant cannot support issue-to-cloud work, prepare the fallback evidence before participants arrive.
7. Confirm local sandbox behavior, Projects preview, cloud sessions, Actions permissions, and any enterprise hook restrictions. Do not assume preview enrollment from one account applies to every attendee.
8. Confirm the branch/repository has a required human review. Do not enable auto-merge.
9. If presenting Fusion, confirm Standard/High choices and usage display with the delivery account. Do not spend customer credits during setup.
10. Run `npm run lab:guardrail:seed` before Lab 03. The synthetic `.env` is intentionally ignored by Git and must never contain a real value.

## Talk track by segment

### 0-6: framing

Say: **“Autonomy is not the absence of review. It is moving review from each intermediate command to the final evidence.”**

Use the four layers:

1. instructions provide project context;
2. hooks and sandboxes constrain capabilities;
3. tests, lint, build, and CI generate evidence;
4. a person reviews risk and the diff.

### 6-12: session modes

Show one harmless task in the app. Explain Interactive, Plan, and Autopilot in plain language. Do not claim Autopilot is a substitute for protected branches, reviews, or least privilege.

### 12-24: Lab 01

Timing cues:

- minute 2: both repositories attached;
- minute 4: one Project goal pasted;
- minute 7: workstreams visible;
- minute 10: inspect checks and request handoff;
- minute 12: state the human decision.

If Projects is unavailable, switch immediately to `workshop/evidence/projects-fallback.md`.

### 24-36: Lab 02

Use the same prompt. The point is not “less context is always better”; the point is to keep durable facts and remove obsolete emphasis, contradictory prohibitions, and instructions that the current model can infer from the executable harness.

Ask: “What behavior was observable? What would you keep, remove, or move into a check?”

### 36-50: Lab 03

Demonstrate both denied paths: direct `view` and a PowerShell read. Mention that command-hook errors fail closed, but Copilot hook timeouts fail open. That distinction is why reliability belongs in the design, not a slogan.

Fallback: show `workshop/evidence/hook-denial.json` and run `npm run verify:hooks`.

### 50-64: Lab 04

The comment-only edit deliberately gives `postToolUse` a chance to observe the seeded half-star test failure and feed it back. If the agent fixes the comparison operator before the hook fires, seed and repeat.

Fallback: use `workshop/evidence/hook-verification-failure.txt`, restore, and rerun checks.

### 64-72: debrief

Ask participants to classify each control:

| Need | Control |
|---|---|
| Tell the agent project facts | `.github/copilot-instructions.md` + scoped instructions |
| Block a sensitive file read | `preToolUse` + sandbox |
| Tell the agent a test failed | `postToolUse`, `additionalContext` |
| Validate before merge | GitHub Actions + required review |
| Coordinate across repositories | Copilot Projects |

### 72-87: Lab 05

At minute 3, participants should have the prepared branch and failing Actions URL. At minute 8, the agent should be repairing. At minute 13, open the PR evidence. If the run is delayed, use `workshop/evidence/ci-fallback.md`.

Clarify: continuing the existing cloud session and Agent Merge are different. The core lab uses the existing session. Agent Merge can be shown afterward as an optional policy-driven watcher for failed workflows/merge conflicts.

### 87-94: human review

Use this review order:

1. Scope: did it touch only the intended code?
2. Acceptance criteria: does the half-star behavior match the component contract?
3. Evidence: tests, lint, build, hooks, and Actions.
4. Risk: tests weakened, secret added, or unrelated permissions/config changed?
5. Decision: approve or request changes.

`/security-review` is experimental and facilitator-only in this workshop. If it is unavailable, say “TO VALIDATE for this tenant” and continue with the normal PR review. Do not claim local CLI review parity.

### 94-100: rollout

Have participants name one recurring blocked step in their own team and decide whether it belongs in:

- repository setup/environment script;
- hook or sandbox policy;
- automated check/CI;
- Copilot Project/automation;
- human review.

## Fallback policy

Do not let access setup consume lab time.

| Unavailable capability | Immediate action |
|---|---|
| Copilot Projects | Use `workshop/evidence/projects-fallback.md` |
| Local sandbox | Inspect the hook and run `npm run verify:hooks` |
| Cloud session | Use `workshop/evidence/ci-fallback.md` |
| Actions UI | Use the local commands and saved failure sequence |
| Fusion effort/usage | Use `workshop/evidence/fusion-fallback.md` as an exercise, not a benchmark |
| Security review | Mark `TO VALIDATE`; review diff and checks manually |

## Reset after delivery

```powershell
npm run lab:instructions:restore
npm run lab:ci:restore
npm run verify:workshop
git status --short
```

Do not delete participant or customer evidence. Archive only the fictional workshop artifacts.
