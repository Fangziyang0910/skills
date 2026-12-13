# Fang's Skills

[English](README.md) · [技能清单与来源](CATALOG.md) · [Agent 安装指南](INSTALL.md)

我在 AI、算法和优化研究中使用的技能选集，覆盖选题、机制设计、实验分析、论文写作和审稿，也包含常用的开发与设计技能。

**建议先用 `research`。** 直接告诉它你正在做的判断，例如「搜索在第 50 次评估后停滞，怎样区分生成能力不足和选择策略失效？」它可以独立使用，也会按需选择已安装的专项技能。

## 安装

只装科研总控，先安装 Node.js，然后在项目目录运行

```sh
npx skills add Fangziyang0910/skills --skill research
```

想装整套，复制下面这句话给你的 Agent 即可。

> 请阅读 https://github.com/Fangziyang0910/skills/blob/main/INSTALL.md ，为当前 Agent 在用户范围安装 full 集合，保留已有技能，完成后验证实际加载情况。

也可以将 `full` 换成 `research`（含总控共 28 个）、`engineering`（5 个）或 `design`（1 个）。全套共 34 个。第三方技能按[清单](CATALOG.md)从各自的上游仓库获取，安装前请检查来源和权限。

## 使用

| Codex | Claude Code | Antigravity CLI | Pi |
| --- | --- | --- | --- |
| `$research` | `/research` | `/research` | `/skill:research` |

可以试试「删掉哪个模块不会改变我们的预测？」或者「摘要里的哪条结论超出了实验证据？」

部分技能需要额外工具或独立评审。安装和更新时如何处理依赖、同名冲突与验证，见[安装指南](INSTALL.md)。
