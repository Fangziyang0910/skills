# GitHub Issues

Use [Fangziyang0910/skills](https://github.com/Fangziyang0910/skills/issues) for issues, specs and implementation tickets. Pass `--repo Fangziyang0910/skills` to `gh issue` and `gh pr` commands. Before publishing, check the destination and the requested action.

**PRs as a request surface: no.** For an explicit number, check whether it refers to a pull request before treating it as an issue. Read the full body, comments and labels.

## Working with issues

```sh
gh issue list --repo Fangziyang0910/skills --state open --json number,title,labels
gh issue view NUMBER --repo Fangziyang0910/skills --json number,title,body,labels,comments
gh issue create --repo Fangziyang0910/skills --title "TITLE" --body-file BODY_FILE
gh issue comment NUMBER --repo Fangziyang0910/skills --body-file BODY_FILE
gh issue edit NUMBER --repo Fangziyang0910/skills --remove-label OLD_STATE --add-label NEW_STATE
gh issue close NUMBER --repo Fangziyang0910/skills
```

Replace placeholders with actual values. For a closure, post the explanation before closing. Follow the [triage rules](triage-labels.md) for incoming requests. An agreed spec can go straight to `ready-for-agent`.

## Tickets and dependencies

Link each ticket to its spec as a sub-issue. Record blockers with GitHub issue dependencies. When using the REST API, supply the related issue's numeric database ID. If the tracker cannot represent these links, write `Part of #N` and `Blocked by: #N, #M` in the body and keep a task list in the parent.

For `wayfinder`, use one map issue and one child per decision. Use the skill's map and ticket labels only for that workflow. Pick the first open, unassigned child whose blockers have closed. Link the resolution back to the map.
