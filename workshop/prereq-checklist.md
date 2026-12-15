# Participant and customer prerequisite checklist

Send this before the workshop.

## Participant laptop

- [ ] Windows laptop with a supported Git client.
- [ ] Node.js 22 or later and npm.
- [ ] GitHub Copilot app installed and signed in.
- [ ] Browser access to the delivery GitHub organization.
- [ ] A paired-participant option if someone cannot access a preview or cloud feature.

Validate on the laptop:

```powershell
node --version
npm --version
git --version
git clone <facilitator-provided-test-repository-url>
npm ci
npm run verify:workshop
```

## GitHub and Copilot access

Core:

- [ ] Read/write access to the fictional primary repository.
- [ ] Read/write or review access to the separate fictional companion repository.
- [ ] GitHub Actions enabled for the workshop repository.
- [ ] Permission to open issues and pull requests.
- [ ] Local Copilot sessions enabled.
- [ ] Repository hooks allowed by managed policy, or a facilitator fallback account/evidence packet available.
- [ ] Local sandbox supported or a facilitated inspection path available.

Entitlement-dependent:

- [ ] Copilot Projects preview enabled for at least the facilitator; participant access is preferred.
- [ ] Copilot cloud sessions enabled for at least the facilitator and one participant per pair.
- [ ] AI-credit usage visible for the optional Fusion lab.
- [ ] `/security-review` availability confirmed and labeled experimental if shown.

## Enterprise policy confirmation

The customer owner should confirm:

- [ ] The workshop repositories are test-scoped and contain no production code.
- [ ] Organization policy allows repository `.github/hooks/*.json` files, or the fallback is accepted.
- [ ] Network, MCP, connector, and browser/computer-use policies are not needed for completion.
- [ ] Participants can use only synthetic workshop values; they must not paste secrets or customer data.
- [ ] Cloud sessions write only to the fictional workshop branches and PRs.
- [ ] Required review remains enabled; auto-merge is disabled for the workshop.

## Facilitator preparation

- [ ] Publish the companion template as a second repository.
- [ ] Add both repositories to the Copilot Project.
- [ ] Pre-stage the failing branch, workflow run, and issue.
- [ ] Capture Projects, hook, CI, and Fusion fallback evidence.
- [ ] Confirm `npm run verify:workshop` exits 0 on the delivery branch.
- [ ] Test the Windows PowerShell commands below in the delivery environment.

```powershell
npm run lab:instructions:seed
npm run lab:instructions:restore
npm run lab:guardrail:seed
npm run lab:ci:seed
npm run test:unit
npm run lab:ci:restore
npm run check
npm run verify:hooks
```
