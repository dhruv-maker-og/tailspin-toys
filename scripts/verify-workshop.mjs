import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

const requiredFiles = [
  ".github/copilot-instructions.md",
  "package.json",
  "tsconfig.json",
  ".github/hooks/guardrails.json",
  ".github/workflows/run-tests.yml",
  "workshop/agenda.md",
  "workshop/facilitator-notes.md",
  "workshop/prereq-checklist.md",
  "workshop/sources.md",
  "workshop/validation.md",
  "workshop/companion-repo/README.md",
  "workshop/companion-repo/project-goal.md",
  "workshop/companion-repo/docs/rating-contract.md",
  "workshop/evidence/projects-fallback.md",
  "workshop/evidence/ci-fallback.md",
  "workshop/evidence/hook-denial.json",
  "workshop/evidence/fusion-fallback.md"
];

const gates = [];

async function gate(name, action) {
  try {
    await action();
    gates.push({ name, ok: true });
    console.log(`PASS ${name}`);
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    gates.push({ name, ok: false });
    console.error(`FAIL ${name}\n${detail}`);
  }
}

function run(command, args, options = {}) {
  let executable = command;
  let commandArgs = args;
  if (command === "npm" && process.env.npm_execpath) {
    executable = process.execPath;
    commandArgs = [process.env.npm_execpath, ...args];
  }
  const result = spawnSync(executable, commandArgs, {
    cwd: process.cwd(),
    encoding: "utf8",
    shell: false,
    ...options
  });
  return result;
}

function requireSuccess(label, result) {
  assert.equal(
    result.status,
    0,
    `${label} failed with exit ${result.status}\n${result.stdout ?? ""}${result.stderr ?? ""}`
  );
}

await gate("required workshop assets", async () => {
  for (const file of requiredFiles) {
    assert(existsSync(file), `Missing required file: ${file}`);
  }
  assert.equal((await readdir("workshop/labs")).filter((name) => name.endsWith(".md")).length, 6);
});

await gate("lab structure and duration", async () => {
  const requiredSections = [
    "## Objective",
    "## Prerequisites",
    "## Steps",
    "## Expected result",
    "## Validate it worked",
    "## Catch-up branch",
    "## Troubleshooting"
  ];
  for (let index = 1; index <= 6; index += 1) {
    const file = `workshop/labs/lab-0${index}.md`;
    const content = await readFile(file, "utf8");
    const duration = Number(/\*\*Time:\*\* (\d+) minutes/.exec(content)?.[1]);
    assert(duration >= 10 && duration <= 15, `${file} must be 10-15 minutes`);
    for (const section of requiredSections) {
      assert(content.includes(section), `${file} is missing ${section}`);
    }
  }
});

await gate("agenda timing and hands-on ratio", async () => {
  const agenda = await readFile("workshop/agenda.md", "utf8");
  assert.match(agenda, /100 minutes/);
  const handsOn = Number(/Hands-on total:\*\* (\d+) minutes/.exec(agenda)?.[1]);
  assert(handsOn >= 50, "Hands-on time must be at least 50% of the core workshop");
  assert.match(agenda, /public preview/i);
  assert.match(agenda, /Lab 01/);
  assert.match(agenda, /Lab 05/);
});

await gate("comparative instructions fixtures", async () => {
  const prompt = await readFile("workshop/fixtures/comparison-prompt.txt", "utf8");
  const rubric = await readFile("workshop/fixtures/comparison-rubric.md", "utf8");
  const bloated = await readFile("workshop/fixtures/copilot-instructions-bloated.md", "utf8");
  const lean = await readFile("workshop/fixtures/copilot-instructions-lean.md", "utf8");
  assert.match(prompt, /3\.5|4\.75/i);
  assert.match(rubric, /same prompt/i);
  assert(bloated.length > lean.length * 2, "The bloated fixture must be meaningfully larger than lean guidance");
});

await gate("Copilot hook schema and behavior", async () => {
  const config = JSON.parse(await readFile(".github/hooks/guardrails.json", "utf8"));
  assert.equal(config.version, 1);
  assert(Array.isArray(config.hooks.preToolUse));
  assert(Array.isArray(config.hooks.postToolUse));
  assert(Array.isArray(config.hooks.postToolUseFailure));
  for (const event of Object.keys(config.hooks)) {
    assert(["preToolUse", "postToolUse", "postToolUseFailure"].includes(event), `Unexpected hook event: ${event}`);
  }
  requireSuccess("npm run verify:hooks", run("npm", ["run", "verify:hooks"]));
});

await gate("normal lint build and tests", async () => {
  requireSuccess("npm run check", run("npm", ["run", "check"]));
  requireSuccess("npm run build", run("npm", ["run", "build"]));
});

await gate("seeded CI failure and restoration", async () => {
  const seed = run("npm", ["run", "lab:ci:seed"]);
  requireSuccess("npm run lab:ci:seed", seed);
  try {
    const failure = run("npm", ["run", "test:unit"]);
    assert.notEqual(failure.status, 0, "The seeded failure unexpectedly passed");
    assert.match(
      `${failure.stdout ?? ""}${failure.stderr ?? ""}`,
      /renders a half star|expected|actual|3\.5/i,
      "The seeded test did not fail for the expected half-star boundary behavior"
    );
  } finally {
    const restore = run("npm", ["run", "lab:ci:restore"]);
    requireSuccess("npm run lab:ci:restore", restore);
  }
  requireSuccess("npm run test:unit after restore", run("npm", ["run", "test:unit"]));
});

await gate("Projects and CI evidence fallbacks", async () => {
  const projects = await readFile("workshop/evidence/projects-fallback.md", "utf8");
  const ci = await readFile("workshop/evidence/ci-fallback.md", "utf8");
  assert.match(projects, /Two repositories|two repositories/i);
  assert.match(projects, /Local catch-up/i);
  assert.match(ci, /first `npm run test:unit` must fail/i);
  assert.match(ci, /passing checks/i);
});

await gate("official sources and TO VALIDATE labels", async () => {
  const sources = await readFile("workshop/sources.md", "utf8");
  for (const term of [
    "Copilot Projects",
    "hooks reference",
    "Local sandbox",
    "Cloud sessions",
    "Fusion",
    "AI-credit",
    "Automations",
    "computer use",
    "Agent Merge"
  ]) {
    assert(sources.toLowerCase().includes(term.toLowerCase()), `sources.md does not cover ${term}`);
  }
  assert.match(sources, /https:\/\/docs\.github\.com/);
  assert.match(sources, /TO VALIDATE/);
  assert.match(sources, /local CLI code-review equivalent/i);
});

await gate("secret hygiene and protected directories", async () => {
  const candidates = [
    ".github",
    "src",
    "scripts",
    "workshop",
    "db",
    "e2e-tests"
  ];
  const suspicious = [];
  for (const root of candidates) {
    const entries = await readdir(root, { recursive: true, withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isFile()) {
        continue;
      }
      const full = path.join(entry.parentPath, entry.name);
      if (/\.(?:png|jpg|jpeg|gif|zip|pdf)$/i.test(full)) {
        continue;
      }
      const content = await readFile(full, "utf8");
      const match = content.match(/\b(?:ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|AKIA[0-9A-Z]{16})\b/);
      if (match) {
        suspicious.push(full);
      }
    }
  }
  assert.deepEqual(suspicious, [], `Potential credential material: ${suspicious.join(", ")}`);
  for (const protectedPath of ["harness", "golden", "reports"]) {
    assert(!requiredFiles.some((file) => file.startsWith(`${protectedPath}/`)), `Required assets must not target ${protectedPath}/`);
  }
});

const failures = gates.filter((result) => !result.ok);
if (failures.length > 0) {
  console.error(`\n${failures.length} workshop verification gate(s) failed: ${failures.map((result) => result.name).join(", ")}`);
  process.exitCode = 1;
} else {
  console.log(`\nAll ${gates.length} workshop verification gates passed.`);
}
