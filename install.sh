#!/usr/bin/env bash
# Code Copilot — One-click install script
# Usage: curl -fsSL https://raw.githubusercontent.com/lawushanshan/code-copilot/main/install.sh | bash -s -- [platform]
#
# Platforms: claude (default), openclaw, copaw, cursor, cline, windsurf, opencode, aider, all

set -euo pipefail

PLATFORM="${1:-claude}"
REPO="lawushanshan/code-copilot"
BRANCH="main"
TMPDIR=$(mktemp -d)

cleanup() { rm -rf "$TMPDIR"; }
trap cleanup EXIT

echo ""
echo "Code Copilot — Installing for ${PLATFORM}..."
echo ""

# Download repo archive
echo "  Downloading..."
curl -fsSL "https://github.com/${REPO}/archive/refs/heads/${BRANCH}.tar.gz" | tar xz -C "$TMPDIR" --strip-components=1

# Copy files based on platform
copy() {
  local src="$TMPDIR/$1"
  local dst="$2"
  if [ ! -e "$src" ]; then
    echo "  [SKIP] $1 not found"
    return
  fi
  if [ -e "$dst" ]; then
    echo "  [SKIP] $(basename "$dst") already exists"
    return
  fi
  mkdir -p "$(dirname "$dst")"
  cp -r "$src" "$dst"
  echo "  [OK] ${dst}"
}

install_platform() {
  local p="$1"
  case "$p" in
    claude)
      copy "AGENTS.md" "AGENTS.md"
      copy "core" "core"
      copy "adapters/claude-code/.claude" ".claude"
      ;;
    openclaw)
      copy "AGENTS.md" "AGENTS.md"
      copy "core" "core"
      copy "adapters/openclaw/SOUL.md" "SOUL.md"
      copy "adapters/openclaw/IDENTITY.md" "IDENTITY.md"
      ;;
    copaw)
      copy "AGENTS.md" "AGENTS.md"
      copy "core" "core"
      copy "adapters/copaw/skills" "skills"
      copy "adapters/copaw/config.yaml" "config.yaml"
      ;;
    cursor)
      copy "AGENTS.md" "AGENTS.md"
      copy "core" "core"
      copy "adapters/cursor/.cursorrules" ".cursorrules"
      ;;
    cline)
      copy "AGENTS.md" "AGENTS.md"
      copy "core" "core"
      copy "adapters/cline/.clinerules" ".clinerules"
      ;;
    windsurf)
      copy "AGENTS.md" "AGENTS.md"
      copy "core" "core"
      copy "adapters/windsurf/.windsurfrules" ".windsurfrules"
      ;;
    opencode)
      copy "AGENTS.md" "AGENTS.md"
      copy "core" "core"
      copy "adapters/opencode/opencode.json" "opencode.json"
      ;;
    aider)
      copy "AGENTS.md" "AGENTS.md"
      copy "core" "core"
      copy "adapters/aider/.aider.conf.yml" ".aider.conf.yml"
      ;;
    all)
      for name in claude openclaw copaw cursor cline windsurf opencode aider; do
        echo "  [${name}]"
        install_platform "$name"
        echo ""
      done
      return
      ;;
    *)
      echo "Unknown platform: $p"
      echo "Available: claude, openclaw, copaw, cursor, cline, windsurf, opencode, aider, all"
      exit 1
      ;;
  esac
}

install_platform "$PLATFORM"

echo ""
echo "Done! Next step: run /init (Claude Code) or ask AI to initialize project context."
echo ""
