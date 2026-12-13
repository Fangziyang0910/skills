# Installation

Run this from a terminal with Node.js 20+ and Git 2.34+.

```sh
npx --yes --allow-git=root github:Fangziyang0910/skills
```

This installs all 34 skills at user scope. The command runs the [installer](install.mjs) from GitHub. It fetches the [pinned sources](sources.json) over HTTPS. It does not run third-party setup scripts, change provider settings or start experiments.

The installer looks for existing configuration directories before choosing destinations.

| Agent | Default destination |
| --- | --- |
| Codex | `~/.codex/skills` |
| Claude Code | `~/.claude/skills` |
| Antigravity CLI | `~/.gemini/config/skills` |
| Pi | `~/.pi/agent/skills` |

Custom roots set via `CODEX_HOME`, `CLAUDE_CONFIG_DIR` or `PI_CODING_AGENT_DIR` are respected. If no agent directory exists, the destination is `~/.agents/skills`. Open the desired agent once and rerun the command if necessary.

Existing directories and links are preserved. Repeating the command fills gaps and leaves existing versions alone. If another skill already occupies `research`, check its source before using it. Restart the agent after setup.

ARIS uses its Codex variant in a dedicated Codex directory. Other hosts use the general variant. The installer includes shared reference material and places helper tools under `~/.local/share/fang-skills/<commit>/tools`. It removes tool preapprovals and marks experiment launches, peer reviews and rebuttals for explicit invocation on hosts that support it. External reviewers, provider access, runtime dependencies and credentials are separate from skill discovery.
