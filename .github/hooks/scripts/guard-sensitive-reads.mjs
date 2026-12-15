import process from "node:process";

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

function isSensitive(value) {
  const normalized = value.replaceAll("\\", "/").trim().toLowerCase();
  const envMatches = normalized.match(/(?:^|[\s"'`=:/])\.env(?:\.[a-z0-9_-]+)?(?=$|[\s"'`;|&])/g) ?? [];
  if (envMatches.some((match) => !/\.env\.(?:example|sample)$/.test(match.trim()))) {
    return true;
  }

  return (
    /(?:^|[\s"'`=:/])\.ssh\/(?:id_[^/\s"'`;|&]+|known_hosts)(?=$|[\s"'`;|&])/.test(normalized) ||
    /(?:^|[\s"'`=:/])(?:id_rsa|id_ed25519|\.git-credentials|credentials\.json|secrets\.json)(?=$|[\s"'`;|&])/.test(normalized)
  );
}

async function main() {
  let input;
  try {
    input = JSON.parse(await readStdin());
  } catch (error) {
    console.log(JSON.stringify({
      permissionDecision: "deny",
      permissionDecisionReason: `Sensitive-read guard received invalid input: ${error instanceof Error ? error.message : "unknown error"}`
    }));
    return;
  }

  const strings = collectStrings(input.toolArgs ?? input.tool_input ?? {});
  const sensitive = strings.find(isSensitive);
  if (sensitive) {
    console.log(JSON.stringify({
      permissionDecision: "deny",
      permissionDecisionReason: "Blocked by workshop policy: tool input references a .env, SSH, credential, or secret file."
    }));
    return;
  }

  console.log("{}");
}

async function readStdin() {
  let content = "";
  process.stdin.setEncoding("utf8");
  for await (const chunk of process.stdin) {
    content += chunk;
  }
  return content;
}

await main();
