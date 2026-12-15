import process from "node:process";
import { spawnSync } from "node:child_process";

async function readStdin() {
  let content = "";
  process.stdin.setEncoding("utf8");
  for await (const chunk of process.stdin) {
    content += chunk;
  }
  return content;
}

function collectStrings(value, result = []) {
  if (typeof value === "string") {
    result.push(value);
  } else if (Array.isArray(value)) {
    for (const item of value) {
      collectStrings(item, result);
    }
  } else if (value && typeof value === "object") {
    for (const item of Object.values(value)) {
      collectStrings(item, result);
    }
  }
  return result;
}

const input = JSON.parse(await readStdin());
if (input.error || input.tool_result?.result_type === "failure") {
  console.log(JSON.stringify({
    additionalContext: `A tool failed. Inspect the reported error and correct the smallest root cause before continuing:\n${input.error ?? "Tool execution failed."}`
  }));
  process.exit(0);
}

const text = collectStrings(input.toolArgs ?? input.tool_input ?? {}).join("\n");
if (!/\.(?:cjs|js|json|mjs|ts)(?:\b|$)/i.test(text)) {
  console.log("{}");
  process.exit(0);
}

const forceFailure = process.env.WORKSHOP_HOOK_FORCE_FAILURE === "1";
const npmExecutable = process.env.npm_execpath
  ? process.execPath
  : process.platform === "win32" ? process.env.ComSpec ?? "cmd.exe" : "npm";
const npmArgs = process.env.npm_execpath
  ? [process.env.npm_execpath, "run", "check", "--silent"]
  : process.platform === "win32"
    ? ["/d", "/s", "/c", "npm run check --silent"]
    : ["run", "check", "--silent"];
const check = forceFailure
  ? { status: 1, stdout: "seeded verification failure", stderr: "" }
  : spawnSync(npmExecutable, npmArgs, {
      cwd: process.cwd(),
      encoding: "utf8",
      shell: false,
      env: process.env
    });

if (check.status !== 0) {
  const evidence = `${check.stdout ?? ""}${check.stderr ?? ""}`.trim();
  console.log(JSON.stringify({
    additionalContext: `Automatic workshop verification failed after the tool call. Fix the reported issue, then rerun the relevant check:\n${evidence.slice(-6000)}`
  }));
  process.exit(0);
}

console.log("{}");
