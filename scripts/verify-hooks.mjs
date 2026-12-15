import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFile } from "node:fs/promises";

const config = JSON.parse(await readFile(".github/hooks/guardrails.json", "utf8"));
assert.equal(config.version, 1);
assert(config.hooks.preToolUse?.length > 0);
assert(config.hooks.postToolUse?.length > 0);

function runHook(script, input, env = {}) {
  const result = spawnSync(process.execPath, [script], {
    cwd: process.cwd(),
    encoding: "utf8",
    input: JSON.stringify(input),
    env: { ...process.env, ...env }
  });
  assert.equal(result.status, 0, result.stderr);
  return JSON.parse(result.stdout.trim());
}

const base = { sessionId: "verification", timestamp: Date.now(), cwd: process.cwd() };
const guard = ".github/hooks/scripts/guard-sensitive-reads.mjs";

for (const tool of [
  { toolName: "view", toolArgs: { path: ".env" } },
  { toolName: "powershell", toolArgs: { command: "Get-Content .env.local" } },
  { toolName: "edit", toolArgs: { path: "C:\\Users\\student\\.ssh\\id_ed25519" } }
]) {
  const output = runHook(guard, { ...base, ...tool });
  assert.equal(output.permissionDecision, "deny");
  assert.match(output.permissionDecisionReason, /Blocked by workshop policy/);
}

const allowed = runHook(guard, {
  ...base,
  toolName: "view",
  toolArgs: { path: "src/lib/ratings.ts" }
});
assert.deepEqual(allowed, {});

const verifier = ".github/hooks/scripts/verify-after-edit.mjs";
const failure = runHook(
  verifier,
  {
    ...base,
    toolName: "edit",
    toolArgs: { path: "src/lib/ratings.ts" },
    toolResult: { resultType: "success", textResultForLlm: "edited" }
  },
  { WORKSHOP_HOOK_FORCE_FAILURE: "1" }
);
assert.match(failure.additionalContext, /Automatic workshop verification failed/);
console.log("Hook schema and policy checks passed.");
