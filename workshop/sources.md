# Official sources and claims register

Verified for workshop preparation on **14 December 2026**. Official GitHub documentation or Changelog is authoritative; links should be rechecked immediately before delivery.

## Core workshop claims

| Feature or claim | Official source | Workshop treatment |
|---|---|---|
| Copilot app, parallel/isolated agent sessions, session modes, local/cloud sandbox, `/security-review` | https://docs.github.com/en/copilot/how-tos/github-copilot-app/agent-sessions | Core demo; `/security-review` facilitator-only experimental |
| Copilot Projects and cross-repository coordination | https://docs.github.com/en/copilot/how-tos/github-copilot-app/working-with-projects | Core Lab 01; public preview |
| Repository custom instructions | https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions | Lab 02 |
| Hook locations, events, inputs, outputs, matchers, failure semantics | https://docs.github.com/en/copilot/reference/hooks-reference | Labs 03-04; authoritative over examples |
| Local sandbox filesystem/network/credential restrictions | https://docs.github.com/en/copilot/concepts/security-governance-and-network-settings/understanding-local-sandboxing | Lab 03 |
| Cloud sessions, isolation, issue/PR workflow, and cloud environment | https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/use-cloud-agent-on-github | Lab 05 |
| Copilot diagnosing CI failures from Actions evidence | https://docs.github.com/en/copilot/tutorials/copilot-cookbook/debug-errors/diagnose-ci-test-failures | Lab 05 |
| Agent Merge watching/fixing failed workflows | https://docs.github.com/en/copilot/how-tos/copilot-on-github/use-copilot-agents/watch-and-fix-pull-requests | Separate optional demo; not the default Lab 05 mechanism |
| Copilot Fusion effort levels | https://docs.github.com/en/copilot/concepts/models/copilot-fusion | Optional Lab 06 |
| AI-credit model and usage/pricing | https://docs.github.com/en/copilot/reference/copilot-billing/models-and-pricing | Optional Lab 06; no benchmark claims |
| Copilot Automations, triggers, outcomes, and credit limits | https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/about-automations | Optional 10-minute buffer |
| Copilot Automations in the app | https://docs.github.com/en/copilot/how-tos/github-copilot-app/using-automations | Optional demo/reference |
| Browser and computer use in the app | https://docs.github.com/en/copilot/how-tos/github-copilot-app/browser-use | Appendix/demo-only; not required |

## 2026 announcements supplied by the customer

These are deliberately kept outside the core completion criteria. Official Changelog coverage:

| Announcement | Source/status | Workshop treatment |
|---|---|---|
| Universe 2026 Copilot Fusion, Projects, Computer use, Automations, Agentic Workflows, Security extension, AI Scan, secret push protection, Connectors, cloud session continuity | https://github.blog/changelog/label/universe26/ | Source appendix; use only when current official entry, entitlement, and delivery account are verified |
| Ignite 2026 Copilot app with Azure DevOps repos, GHES availability, browser use, Azure Repos code review changes | https://github.blog/changelog/label/copilot/ | Source appendix; not required on github.com test repos |
| Agentic autofix availability | https://github.blog/changelog/label/copilot/ | Optional contrast; verify the exact availability and supported alert type at delivery time |

## Examples and attribution

- Awesome Copilot hooks index and examples: https://github.com/github/awesome-copilot/blob/main/docs/README.hooks.md
- Upstream lifecycle-hooks learning material: https://github.com/github/awesome-copilot/blob/main/website/src/content/docs/learning-hub/advanced-copilot-cli/04-lifecycle-hooks.md
- Upstream repository license: https://github.com/github/awesome-copilot/blob/main/LICENSE

The workshop adapts the lifecycle and tool-guardian concepts, not event semantics or another framework's exit-code behavior. The official GitHub Copilot hooks reference is the authority for all executable configuration.

## Explicit TO VALIDATE items

- **“Local code review in the CLI” parity:** no official source in the prepared source set establishes a general local CLI code-review equivalent. Use `/security-review` only as the documented experimental capability available in an active session; otherwise mark it `TO VALIDATE`.
- **Exact customer network/firewall configuration:** validate against tenant entitlement and managed policy. The core labs do not require general external network access.
- **Preview UI wording and command aliases:** recheck the current app immediately before delivery; saved screenshots and local commands are the fallback.
- **Specific 2026 product availability for the customer tenant:** Changelog availability does not guarantee a customer's plan, policy, GHES version, or regional rollout.
