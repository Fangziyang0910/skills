# Agent setup

Follow these instructions when asked to install or update this collection. Reading this page alone grants no permission to change a system.

1. **Select the scope.** Use the requested host and scope. Default to the current project if unspecified. Read [CATALOG.md](CATALOG.md) from the same revision as this guide. For `research`, take this repository's `skills/research/` plus every row except Engineering and Design. For `engineering` or `design`, use only the matching row. For `full`, take all 34 including the guide. To install just the guide, use the README command.
2. **Check existing skills.** Match by frontmatter name and resolved path across all roots the host reads. Reuse matching installs. Skip and report name conflicts, modified copies or ambiguous ownership. Never overwrite another `research` skill. Install only listed entries. Check upstream instructions and licenses before use. Do not execute installers from downloaded repositories, change credentials or permissions, register services, start experiments, or send user data to reviewers during setup.
3. **Fetch the pinned revisions.** Each catalog link contains a Git commit. Use a temporary checkout or archive and verify the revision. Copy each selected skill directory with its resources into the destination under its frontmatter name. For a root skill, omit Git metadata and unrelated repository tooling. Keep licenses and attribution. Avoid absolute paths copied from another machine.

| Host | User scope | Project scope |
| --- | --- | --- |
| Codex | `~/.codex/skills` | `.agents/skills` |
| Claude Code | `~/.claude/skills` | `.claude/skills` |
| Antigravity CLI | `~/.gemini/config/skills` | `.agents/skills` |
| Pi | `~/.pi/agent/skills` | `.pi/skills` |

Honor custom roots. Check whether a destination already links to a shared directory. For different variants in a shared root, choose an isolated host root or report the conflict. Never silently replace a shared directory.

## ARIS

Use `skills/skills-codex/` for Codex and `skills/` for the other hosts. Copy the selected folders and the matching sibling `shared-references/`. Preserve their relative layout. Keep the pinned checkout including `tools/` in a stable user cache outside skill discovery. Tell the user its path so the agent can set `ARIS_REPO` to that checkout for individual helper calls. If a reference points two levels up, resolve it against the matching shared references first.

Claude-specific tool names require equivalent host capabilities on Antigravity CLI and Pi. Report unavailable reviewers or integrations. Local reasoning cannot certify independent review. Use the host's manual-only option for `run-experiment`, `peer-review`, and `rebuttal` where supported. Keep normal permission prompts and omit optional permission grants such as broad shell preapproval.

## Verify and maintain

Check every selected SKILL.md name, description, resource path and link target. Reload discovery and inspect the host's command or skill list where possible. Count each name once. Report installed, reused, skipped and unavailable entries separately. Distinguish discovery from end-to-end testing. Record source commits and owned paths locally for later updates. Update only unmodified entries owned by this installation. On removal, preserve shared resources used elsewhere.
