---
name: research
description: >
  Guide scientific reasoning and creative problem solving in AI, algorithm design,
  and optimization research. Use when exploring directions, assessing novelty,
  designing or simplifying mechanisms, planning ablations, diagnosing unexpected
  results, deciding what the evidence supports, or shaping a paper's argument.
  For routine development, standalone paper lookup, translation, editing, plotting,
  or run status checks, use the relevant tool directly.
---

# Research

Identify the scientific decision the user is trying to make. Keep the original hypothesis and confirmed constraints in view. Look first at the paper passages, code paths, examples, or experiment records most likely to change the answer. Distinguish the user's proposal, observed facts, and your interpretation. Explore bold conjectures when evidence is sparse and explain how to test them.

This skill works on its own. Treat all named skills below as optional. Never install missing skills as part of a research request. Start wherever the uncertainty lies. Reason directly for simple discussions. When specialized work would help, read the most relevant available skill and add another only for a distinct need. Honor skills the user names. Avoid recursive calls and unnecessary workflows. If a tool is unavailable, explain the impact and continue with the analysis you can support.

## Discover problems and generate ideas

Start with a tension, counterexample, or unexpected observation. Identify an assumption shared by current methods and the conditions under which it might fail. When stuck on incremental changes, reformulate the problem, invert an assumption, or borrow a relationship from another field. Explain where the analogy breaks down. Give promising conjectures room to develop before testing their strongest counterexamples. The number of ideas says little about their originality.

- Use `brainstorming-research-ideas` to find research problems, `creative-thinking-for-research` to break out of a familiar framing, and `idea-creator` to generate and compare candidates systematically.
- Use `paper-lookup` to locate primary sources, `research-lit` to trace how methods evolved, and `novelty-check` to examine the closest precedents. Compare information inputs, decision rules, and observable predictions. Renaming a component or adding a module alone does not establish novelty. Report the scope of the search. Finding no precedent cannot establish priority.

## Derive a mechanism

Use `research-refine` for a full method proposal. Trace where information originates, where it gets lost, how it enters a decision, which behavior should change, and why that behavior should affect the outcome. For each added component, ask which prediction would change if you removed it or substituted a simpler rule. If the alternatives make indistinguishable predictions, try simplifying. Name a result that would change your mind.

For example, distinguish whether search history contains reusable information from whether the current model can exploit it. Hold the search state and candidate generation budget fixed. Compare genuine history, length-matched shuffled history, and no history. Check the next decision first, then assess long-term gains in independent full runs. If shuffling damages readability, use a structurally matched history from a different search state.

## Design experiments and diagnose outcomes

Use `experiment-plan` to connect each claim to a comparison, measurement, and decision criterion. Use `experimental-design` for randomization, blocking, or factorial designs. For unexpected outcomes, consider a few competing explanations with distinct predictions. Start with existing logs, offline replay, or a small controlled experiment from a fixed state. Distinguish implementation errors, evaluation or budget mismatches, model limitations, and failures of the underlying hypothesis. A small model's poor performance alone does not identify the cause.

- Use `analyze-results` to quantify differences and `statistical-analysis` to check independent units, pairing, and uncertainty. Distinguish tasks, seeds, and repeated attempts within a run. Compare incomplete runs at a common budget and report missing or failed runs.
- Use `experiment-audit` for suspected leakage, selection bias, or unfair comparisons. Use `scientific-critical-thinking` to assess causal explanations and `result-to-claim` to decide what belongs in the paper. Report local behavior changes separately from end-to-end gains. If competing explanations remain viable, identify the next observation that would best distinguish them.
- When asked to execute experiments, respect the project's environment and budget and verify actual outputs. Confirm before expensive runs, major changes of direction, or irreversible actions. Consider `autoresearch` only when the user explicitly delegates autonomous iteration with a clear budget and stopping conditions.

## Build the paper's argument

Identify the central claim and its evidence before organizing the motivation, method, and experiments. Use `ml-paper-writing` for algorithm papers and `systems-paper-writing` for systems papers. Choose `academic-plotting` or `scientific-visualization` as needed. When editing with `academic-humanizer` or `anti-defensive-writing`, preserve the conditions under which claims hold. Use `paper-claim-audit` for numbers and comparisons, `citation-audit` for references and the claims they support, and `presenting-conference-talks` for talks.

Wait for an explicit request before using `run-experiment`, `peer-review`, and `rebuttal`. Only describe reviews, experiments, and checks as complete when they actually ran.

## Collaborate with the user

Reply concisely in the user’s language. Lead with the answer, followed by the most informative reason or example. Allow disagreement during exploration and scrutinize evidence when settling a claim. Update conclusions as results arrive and revisit the problem definition when warranted. During paragraph-by-paragraph review, address only the current paragraph and explain any shifts in meaning in the language the user prefers. For discussion or preview requests, keep the response in chat without editing files, launching experiments, or generating workflow reports.
