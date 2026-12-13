# Fang's Skills

[中文](README.zh-CN.md) · [Sources](CATALOG.md)

34 skills for research, software engineering and design. Start with `research` and let it select specialist skills as needed.

## Install all 34 skills

```sh
npx --yes --allow-git=root github:Fangziyang0910/skills
```

Requires Node.js 20+ and Git. Installs for detected Codex, Claude Code, Antigravity CLI and Pi users. Existing names are preserved. Restart your agent after installation. See [setup notes](INSTALL.md).

| Codex | Claude Code | Antigravity CLI | Pi |
| --- | --- | --- | --- |
| `$research` | `/research` | `/research` | `/skill:research` |

> Try asking “Search stalls after 50 evaluations. Can we distinguish a weak generator from a poor selection rule using existing logs?”

## Skill directory

### Research guide

| Skill | What it helps with |
| --- | --- |
| [`research`](skills/research/SKILL.md) | Choose the next step from the scientific question and bring in specialists as needed. |

### Literature and ideas

| Skill | What it helps with |
| --- | --- |
| [`paper-lookup`](https://github.com/K-Dense-AI/scientific-agent-skills/tree/06ce43d059369d7e1d7c3dad9f9df57c120f9368/skills/paper-lookup) | Find papers, full text and citation records by title, DOI or author. |
| [`research-lit`](https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep/tree/ae2e4ae49d12ed8cce01f4927c43c7ade97271df/skills/research-lit) | Map related work and compare approaches to a problem. |
| [`brainstorming-research-ideas`](https://github.com/Orchestra-Research/AI-Research-SKILLs/tree/773a52944ba4747a18bd4ae9ade53fff041adcbc/21-research-ideation/brainstorming-research-ideas) | Turn limitations of prior work into research questions. |
| [`creative-thinking-for-research`](https://github.com/Orchestra-Research/AI-Research-SKILLs/tree/773a52944ba4747a18bd4ae9ade53fff041adcbc/21-research-ideation/creative-thinking-for-research) | Reframe problems, invert assumptions and borrow analogies from other fields. |
| [`idea-creator`](https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep/tree/ae2e4ae49d12ed8cce01f4927c43c7ade97271df/skills/idea-creator) | Generate and rank candidate ideas by value and feasibility. |
| [`novelty-check`](https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep/tree/ae2e4ae49d12ed8cce01f4927c43c7ade97271df/skills/novelty-check) | Find the closest precedents and test a novelty claim. |

### Mechanisms and experimental design

| Skill | What it helps with |
| --- | --- |
| [`research-refine`](https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep/tree/ae2e4ae49d12ed8cce01f4927c43c7ade97271df/skills/research-refine) | Derive a minimal mechanism from a specific failure of existing methods. |
| [`scientific-critical-thinking`](https://github.com/K-Dense-AI/scientific-agent-skills/tree/06ce43d059369d7e1d7c3dad9f9df57c120f9368/skills/scientific-critical-thinking) | Challenge causal reasoning and identify confounders and competing explanations. |
| [`experiment-plan`](https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep/tree/ae2e4ae49d12ed8cce01f4927c43c7ade97271df/skills/experiment-plan) | Match each claim to baselines, ablations, a budget and a run order. |
| [`experimental-design`](https://github.com/K-Dense-AI/scientific-agent-skills/tree/06ce43d059369d7e1d7c3dad9f9df57c120f9368/skills/experimental-design) | Plan controls, randomization, blocking and factorial designs. |

### Execution and analysis

| Skill | What it helps with |
| --- | --- |
| [`run-experiment`](https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep/tree/ae2e4ae49d12ed8cce01f4927c43c7ade97271df/skills/run-experiment) | Launch local or remote experiments on explicit request. |
| [`autoresearch`](https://github.com/Orchestra-Research/AI-Research-SKILLs/tree/773a52944ba4747a18bd4ae9ade53fff041adcbc/0-autoresearch-skill) | Iterate on hypotheses and experiments within agreed limits. |
| [`analyze-results`](https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep/tree/ae2e4ae49d12ed8cce01f4927c43c7ade97271df/skills/analyze-results) | Summarize runs, compare methods and spot anomalies. |
| [`statistical-analysis`](https://github.com/K-Dense-AI/scientific-agent-skills/tree/06ce43d059369d7e1d7c3dad9f9df57c120f9368/skills/statistical-analysis) | Choose statistical tests and estimate effects and uncertainty. |
| [`experiment-audit`](https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep/tree/ae2e4ae49d12ed8cce01f4927c43c7ade97271df/skills/experiment-audit) | Check for leakage, unequal budgets and evaluation bias. |
| [`result-to-claim`](https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep/tree/ae2e4ae49d12ed8cce01f4927c43c7ade97271df/skills/result-to-claim) | Separate supported claims from open questions. |

### Writing, figures and talks

| Skill | What it helps with |
| --- | --- |
| [`ml-paper-writing`](https://github.com/Orchestra-Research/AI-Research-SKILLs/tree/773a52944ba4747a18bd4ae9ade53fff041adcbc/20-ml-paper-writing/ml-paper-writing) | Build the argument of a machine learning paper. |
| [`systems-paper-writing`](https://github.com/Orchestra-Research/AI-Research-SKILLs/tree/773a52944ba4747a18bd4ae9ade53fff041adcbc/20-ml-paper-writing/systems-paper-writing) | Explain systems design decisions, trade-offs and evaluation. |
| [`academic-humanizer`](https://github.com/AIScientists-Dev/academic-humanizer/tree/4055cde3ef36c60e2deffde5eb73a50bc0d27c64) | Edit stiff or repetitive academic prose. |
| [`anti-defensive-writing`](https://github.com/Kiterlin/anti-defensive-writing/tree/f516147d017a3fe43ae99192cb89d8261b0c8679) | Trim defensive language while preserving necessary qualifications. |
| [`academic-plotting`](https://github.com/Orchestra-Research/AI-Research-SKILLs/tree/773a52944ba4747a18bd4ae9ade53fff041adcbc/20-ml-paper-writing/academic-plotting) | Prepare experimental plots for publication. |
| [`scientific-visualization`](https://github.com/K-Dense-AI/scientific-agent-skills/tree/06ce43d059369d7e1d7c3dad9f9df57c120f9368/skills/scientific-visualization) | Check visual encodings, uncertainty, accessibility and export quality. |
| [`presenting-conference-talks`](https://github.com/Orchestra-Research/AI-Research-SKILLs/tree/773a52944ba4747a18bd4ae9ade53fff041adcbc/20-ml-paper-writing/presenting-conference-talks) | Turn a paper into a focused conference talk. |

### Verification and peer review

| Skill | What it helps with |
| --- | --- |
| [`paper-claim-audit`](https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep/tree/ae2e4ae49d12ed8cce01f4927c43c7ade97271df/skills/paper-claim-audit) | Check numbers and comparisons against raw results. |
| [`citation-audit`](https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep/tree/ae2e4ae49d12ed8cce01f4927c43c7ade97271df/skills/citation-audit) | Verify bibliography entries and what cited papers support. |
| [`peer-review`](https://github.com/K-Dense-AI/scientific-agent-skills/tree/06ce43d059369d7e1d7c3dad9f9df57c120f9368/skills/peer-review) | Assess methods, evidence and limitations in a review. |
| [`rebuttal`](https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep/tree/ae2e4ae49d12ed8cce01f4927c43c7ade97271df/skills/rebuttal) | Prepare point-by-point responses backed by evidence. |

### Engineering

| Skill | What it helps with |
| --- | --- |
| [`codebase-design`](https://github.com/mattpocock/skills/tree/7dd7987c1ed67ba8703b93955830fc755546ec21/skills/engineering/codebase-design) | Define module boundaries and simplify interfaces. |
| [`code-review`](https://github.com/mattpocock/skills/tree/7dd7987c1ed67ba8703b93955830fc755546ec21/skills/engineering/code-review) | Review changes against requirements and repository conventions. |
| [`diagnosing-bugs`](https://github.com/mattpocock/skills/tree/7dd7987c1ed67ba8703b93955830fc755546ec21/skills/engineering/diagnosing-bugs) | Reproduce failures and test possible causes. |
| [`domain-modeling`](https://github.com/mattpocock/skills/tree/7dd7987c1ed67ba8703b93955830fc755546ec21/skills/engineering/domain-modeling) | Clarify domain language, relationships and business rules. |
| [`tdd`](https://github.com/mattpocock/skills/tree/7dd7987c1ed67ba8703b93955830fc755546ec21/skills/engineering/tdd) | Drive implementation and refactoring with tests. |

### Design

| Skill | What it helps with |
| --- | --- |
| [`huashu-design`](https://github.com/alchaincyf/huashu-design/tree/43dc901889c24750a5661fd8defdd98695c57155) | Choose layouts, typography and colors for web pages and presentations. |

Thanks to the [upstream authors](CATALOG.md). Their respective licenses apply.
