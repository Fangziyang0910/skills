# Fang's Skills

[中文](README.zh-CN.md) · [Catalog](CATALOG.md) · [Agent setup](INSTALL.md)

A collection for AI and optimization research, from finding a question to checking what the results support. It also includes five software engineering picks and one design skill.

**Start with `research`.** Give it a decision you need to make, such as “Our search stalls after 50 evaluations. What would distinguish a weak generator from a poor selection rule?” It works on its own and uses specialist skills when available.

## Install

For the research guide alone, run this in your project with Node.js installed.

```sh
npx skills add Fangziyang0910/skills --skill research
```

For the full collection, paste this into your agent.

> Read https://github.com/Fangziyang0910/skills/blob/main/INSTALL.md and install the full collection for this agent at user scope. Preserve my existing skills and verify discovery.

Choose `research` (28 including the guide), `engineering` (5), `design` (1), or `full` (34). The [catalog](CATALOG.md) links to pinned upstream revisions. The CLI command installs only the guide.

## Use

| Codex | Claude Code | Antigravity CLI | Pi |
| --- | --- | --- | --- |
| `$research` | `/research` | `/research` | `/skill:research` |

Try “Which part of our mechanism could we remove without changing the prediction?” or “Which claim in this abstract goes beyond our evidence?”

Review external skills before enabling them. Some workflows need additional tools or reviewers. [Setup notes](INSTALL.md) cover dependencies, conflicts, and updates.
