# Fang's Skills

[English](README.md) · [上游来源](CATALOG.md)

我常用的 34 个 Agent 技能，覆盖科研、软件开发和设计。遇到科研问题时，先用 `research`，它会按需选择专项技能。

## 一条命令安装全部技能

```sh
npx --yes --allow-git=root github:Fangziyang0910/skills
```

需要 Node.js 20+ 和 Git。安装到本机已识别的 Codex、Claude Code、Antigravity CLI 和 Pi 用户目录，保留已有同名技能。安装后重新打开 Agent。详见[安装说明](INSTALL.md)。

| Codex | Claude Code | Antigravity CLI | Pi |
| --- | --- | --- | --- |
| `$research` | `/research` | `/research` | `/skill:research` |

> 试试看：搜索在第 50 次评估后停滞。怎样区分生成能力不足和选择策略失效？先用现有日志分析。

## 技能列表

### 科研总控

| 技能 | 用途 |
| --- | --- |
| [`research`](skills/research/SKILL.md) | 从当前科学问题出发，选择合适的专项技能，串联想法、实验和论文。 |

### 文献与创新

| 技能 | 用途 |
| --- | --- |
| [`paper-lookup`](https://github.com/K-Dense-AI/scientific-agent-skills/tree/06ce43d059369d7e1d7c3dad9f9df57c120f9368/skills/paper-lookup) | 根据标题、DOI 或作者定位论文、原文和引用信息。 |
| [`research-lit`](https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep/tree/ae2e4ae49d12ed8cce01f4927c43c7ade97271df/skills/research-lit) | 梳理相关工作，比较不同方法解决问题的思路。 |
| [`brainstorming-research-ideas`](https://github.com/Orchestra-Research/AI-Research-SKILLs/tree/773a52944ba4747a18bd4ae9ade53fff041adcbc/21-research-ideation/brainstorming-research-ideas) | 从现有工作的局限中寻找值得研究的问题。 |
| [`creative-thinking-for-research`](https://github.com/Orchestra-Research/AI-Research-SKILLs/tree/773a52944ba4747a18bd4ae9ade53fff041adcbc/21-research-ideation/creative-thinking-for-research) | 通过重构问题、逆向假设和跨领域类比寻找新思路。 |
| [`idea-creator`](https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep/tree/ae2e4ae49d12ed8cce01f4927c43c7ade97271df/skills/idea-creator) | 提出多个研究方向，比较价值和可行性。 |
| [`novelty-check`](https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep/tree/ae2e4ae49d12ed8cce01f4927c43c7ade97271df/skills/novelty-check) | 查找最接近的先例，判断创新点是否成立。 |

### 机制与实验设计

| 技能 | 用途 |
| --- | --- |
| [`research-refine`](https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep/tree/ae2e4ae49d12ed8cce01f4927c43c7ade97271df/skills/research-refine) | 从现有方法的失效原因推导最小可行机制。 |
| [`scientific-critical-thinking`](https://github.com/K-Dense-AI/scientific-agent-skills/tree/06ce43d059369d7e1d7c3dad9f9df57c120f9368/skills/scientific-critical-thinking) | 检查因果推理，识别混杂因素和替代解释。 |
| [`experiment-plan`](https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep/tree/ae2e4ae49d12ed8cce01f4927c43c7ade97271df/skills/experiment-plan) | 把每条科研主张对应到基线、消融、预算和验证顺序。 |
| [`experimental-design`](https://github.com/K-Dense-AI/scientific-agent-skills/tree/06ce43d059369d7e1d7c3dad9f9df57c120f9368/skills/experimental-design) | 设计对照、随机化、区组和多因素实验。 |

### 实验执行与分析

| 技能 | 用途 |
| --- | --- |
| [`run-experiment`](https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep/tree/ae2e4ae49d12ed8cce01f4927c43c7ade97271df/skills/run-experiment) | 按明确要求部署和运行本地或远程实验。 |
| [`autoresearch`](https://github.com/Orchestra-Research/AI-Research-SKILLs/tree/773a52944ba4747a18bd4ae9ade53fff041adcbc/0-autoresearch-skill) | 在指定预算和停止条件下迭代实验和研究假说。 |
| [`analyze-results`](https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep/tree/ae2e4ae49d12ed8cce01f4927c43c7ade97271df/skills/analyze-results) | 汇总结果，比较方法，找出异常与趋势。 |
| [`statistical-analysis`](https://github.com/K-Dense-AI/scientific-agent-skills/tree/06ce43d059369d7e1d7c3dad9f9df57c120f9368/skills/statistical-analysis) | 选择统计检验，估计效应量和不确定性。 |
| [`experiment-audit`](https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep/tree/ae2e4ae49d12ed8cce01f4927c43c7ade97271df/skills/experiment-audit) | 排查数据泄漏、预算不一致和评测偏差。 |
| [`result-to-claim`](https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep/tree/ae2e4ae49d12ed8cce01f4927c43c7ade97271df/skills/result-to-claim) | 判断实验能支持哪些结论，还缺哪些证据。 |

### 写作、绘图与报告

| 技能 | 用途 |
| --- | --- |
| [`ml-paper-writing`](https://github.com/Orchestra-Research/AI-Research-SKILLs/tree/773a52944ba4747a18bd4ae9ade53fff041adcbc/20-ml-paper-writing/ml-paper-writing) | 组织机器学习论文的动机、贡献与实验论证。 |
| [`systems-paper-writing`](https://github.com/Orchestra-Research/AI-Research-SKILLs/tree/773a52944ba4747a18bd4ae9ade53fff041adcbc/20-ml-paper-writing/systems-paper-writing) | 围绕系统设计、权衡和性能评估组织论文。 |
| [`academic-humanizer`](https://github.com/AIScientists-Dev/academic-humanizer/tree/4055cde3ef36c60e2deffde5eb73a50bc0d27c64) | 修改生硬、重复的学术表达。 |
| [`anti-defensive-writing`](https://github.com/Kiterlin/anti-defensive-writing/tree/f516147d017a3fe43ae99192cb89d8261b0c8679) | 删去多余辩解，保留必要的适用条件。 |
| [`academic-plotting`](https://github.com/Orchestra-Research/AI-Research-SKILLs/tree/773a52944ba4747a18bd4ae9ade53fff041adcbc/20-ml-paper-writing/academic-plotting) | 绘制适合论文排版的实验对比图。 |
| [`scientific-visualization`](https://github.com/K-Dense-AI/scientific-agent-skills/tree/06ce43d059369d7e1d7c3dad9f9df57c120f9368/skills/scientific-visualization) | 检查视觉编码、误差表达、可读性与导出质量。 |
| [`presenting-conference-talks`](https://github.com/Orchestra-Research/AI-Research-SKILLs/tree/773a52944ba4747a18bd4ae9ade53fff041adcbc/20-ml-paper-writing/presenting-conference-talks) | 将论文整理为有主线的会议报告。 |

### 核验与审稿

| 技能 | 用途 |
| --- | --- |
| [`paper-claim-audit`](https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep/tree/ae2e4ae49d12ed8cce01f4927c43c7ade97271df/skills/paper-claim-audit) | 逐项对照原始结果，核验论文数字和比较结论。 |
| [`citation-audit`](https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep/tree/ae2e4ae49d12ed8cce01f4927c43c7ade97271df/skills/citation-audit) | 核对文献条目以及引用能否支撑对应表述。 |
| [`peer-review`](https://github.com/K-Dense-AI/scientific-agent-skills/tree/06ce43d059369d7e1d7c3dad9f9df57c120f9368/skills/peer-review) | 评估研究方法、证据和局限，整理审稿意见。 |
| [`rebuttal`](https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep/tree/ae2e4ae49d12ed8cce01f4927c43c7ade97271df/skills/rebuttal) | 拆解审稿意见，组织逐条回复与补充证据。 |

### 软件开发

| 技能 | 用途 |
| --- | --- |
| [`codebase-design`](https://github.com/mattpocock/skills/tree/7dd7987c1ed67ba8703b93955830fc755546ec21/skills/engineering/codebase-design) | 划分模块边界，简化接口与依赖。 |
| [`code-review`](https://github.com/mattpocock/skills/tree/7dd7987c1ed67ba8703b93955830fc755546ec21/skills/engineering/code-review) | 对照需求和仓库规范审查代码变更。 |
| [`diagnosing-bugs`](https://github.com/mattpocock/skills/tree/7dd7987c1ed67ba8703b93955830fc755546ec21/skills/engineering/diagnosing-bugs) | 复现故障，用可检验的假设定位根因。 |
| [`domain-modeling`](https://github.com/mattpocock/skills/tree/7dd7987c1ed67ba8703b93955830fc755546ec21/skills/engineering/domain-modeling) | 统一领域术语，澄清实体关系和业务规则。 |
| [`tdd`](https://github.com/mattpocock/skills/tree/7dd7987c1ed67ba8703b93955830fc755546ec21/skills/engineering/tdd) | 用失败测试引导实现，再重构代码。 |

### 设计

| 技能 | 用途 |
| --- | --- |
| [`huashu-design`](https://github.com/alchaincyf/huashu-design/tree/43dc901889c24750a5661fd8defdd98695c57155) | 为网页、演示和视觉内容选择布局、字体与配色。 |

感谢[所有上游作者](CATALOG.md)。各技能遵循原项目的许可条款。
