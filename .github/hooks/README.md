# Workshop hooks

These repository hooks use the camelCase input and output formats documented by GitHub Copilot.

- `guardrails.json` is loaded from `.github/hooks`.
- `preToolUse` blocks direct or shell-based references to `.env`, common SSH key paths, and credential files. Command-hook errors are fail-closed; Copilot hook timeouts are fail-open, as documented by GitHub.
- `postToolUse` runs `npm run check` after code/config edits and returns failures as `additionalContext`, allowing the agent to repair the issue in the same session.
- Cloud agent runs command hooks in Linux and honors `command`/`bash`; Windows CLI uses the cross-platform Node command.

The lifecycle shape and tool-guardian concept were adapted from examples in `github/awesome-copilot` (`docs/README.hooks.md`, Tool Guardian, and the lifecycle-hooks learning page). The implementation is original and intentionally validated against the official hooks reference rather than copied from another agent framework. See `workshop/sources.md` and the upstream repository license for attribution and reuse terms.
