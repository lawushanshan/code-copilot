#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const TARGET = process.cwd();

// ── Platform adapters ──────────────────────────────────────────────
const PLATFORM_FILES = {
  claude: [
    { src: "AGENTS.md", dst: "AGENTS.md" },
    { src: "core/", dst: "core/" },
    { src: "adapters/claude-code/.claude/", dst: ".claude/" },
  ],
  openclaw: [
    { src: "AGENTS.md", dst: "AGENTS.md" },
    { src: "core/", dst: "core/" },
    { src: "adapters/openclaw/SOUL.md", dst: "SOUL.md" },
    { src: "adapters/openclaw/IDENTITY.md", dst: "IDENTITY.md" },
  ],
  copaw: [
    { src: "AGENTS.md", dst: "AGENTS.md" },
    { src: "core/", dst: "core/" },
    { src: "adapters/copaw/skills/", dst: "skills/" },
    { src: "adapters/copaw/config.yaml", dst: "config.yaml" },
  ],
  cursor: [
    { src: "AGENTS.md", dst: "AGENTS.md" },
    { src: "core/", dst: "core/" },
    { src: "adapters/cursor/.cursorrules", dst: ".cursorrules" },
  ],
  cline: [
    { src: "AGENTS.md", dst: "AGENTS.md" },
    { src: "core/", dst: "core/" },
    { src: "adapters/cline/.clinerules", dst: ".clinerules" },
  ],
  windsurf: [
    { src: "AGENTS.md", dst: "AGENTS.md" },
    { src: "core/", dst: "core/" },
    { src: "adapters/windsurf/.windsurfrules", dst: ".windsurfrules" },
  ],
  opencode: [
    { src: "AGENTS.md", dst: "AGENTS.md" },
    { src: "core/", dst: "core/" },
    { src: "adapters/opencode/opencode.json", dst: "opencode.json" },
  ],
  aider: [
    { src: "AGENTS.md", dst: "AGENTS.md" },
    { src: "core/", dst: "core/" },
    { src: "adapters/aider/.aider.conf.yml", dst: ".aider.conf.yml" },
  ],
};

// ── Helpers ────────────────────────────────────────────────────────
function copyRecursive(srcDir, dstDir) {
  if (!fs.existsSync(dstDir)) fs.mkdirSync(dstDir, { recursive: true });
  for (const entry of fs.readdirSync(srcDir)) {
    const src = path.join(srcDir, entry);
    const dst = path.join(dstDir, entry);
    if (fs.statSync(src).isDirectory()) {
      copyRecursive(src, dst);
    } else {
      fs.copyFileSync(src, dst);
    }
  }
}

function copyFile(src, dst) {
  const fullSrc = path.join(ROOT, src);
  const fullDst = path.join(TARGET, dst);
  if (!fs.existsSync(fullSrc)) {
    console.error(`  [SKIP] ${src} not found`);
    return;
  }
  if (fs.existsSync(fullDst)) {
    console.log(`  [SKIP] ${dst} already exists`);
    return;
  }
  const parent = path.dirname(fullDst);
  if (!fs.existsSync(parent)) fs.mkdirSync(parent, { recursive: true });
  if (src.endsWith("/")) {
    copyRecursive(fullSrc, fullDst);
    console.log(`  [OK] ${dst}`);
  } else {
    fs.copyFileSync(fullSrc, fullDst);
    console.log(`  [OK] ${dst}`);
  }
}

// ── CLI ────────────────────────────────────────────────────────────
const args = process.argv.slice(2);
const cmd = args[0];

if (!cmd || cmd === "help" || cmd === "--help" || cmd === "-h") {
  console.log(`
Code Copilot — Progressive Spec Coding Framework

Usage:
  npx code-copilot init [platform]   Install in current project
  npx code-copilot help               Show this help

Platforms:
  claude      Claude Code (slash commands)    — default
  openclaw    OpenClaw
  copaw       CoPaw
  cursor      Cursor
  cline       Cline
  windsurf    Windsurf
  opencode    OpenCode
  aider       Aider
  all         Install all adapters

Examples:
  npx code-copilot init              Install for Claude Code
  npx code-copilot init cursor       Install for Cursor
  npx code-copilot init all          Install all adapters
`);
  process.exit(0);
}

if (cmd !== "init") {
  console.error(`Unknown command: ${cmd}. Run "npx code-copilot help" for usage.`);
  process.exit(1);
}

const platform = (args[1] || "claude").toLowerCase();

console.log(`\nCode Copilot — Installing for ${platform}...\n`);

if (platform === "all") {
  for (const [name, files] of Object.entries(PLATFORM_FILES)) {
    console.log(`  [${name}]`);
    for (const f of files) copyFile(f.src, f.dst);
    console.log();
  }
} else {
  const files = PLATFORM_FILES[platform];
  if (!files) {
    console.error(
      `Unknown platform: ${platform}\nAvailable: ${Object.keys(PLATFORM_FILES).join(", ")}, all`
    );
    process.exit(1);
  }
  for (const f of files) copyFile(f.src, f.dst);
}

console.log("Done! Next step: run /init (Claude Code) or ask AI to initialize project context.\n");
