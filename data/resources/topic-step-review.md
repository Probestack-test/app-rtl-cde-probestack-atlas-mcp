# Step 10: Code review

A merge request is raised for the resource’s code and a reviewer decides, with the diff, tests and analysis evidence side by side. A rejected merge request goes back to development.

## What to do

1. Confirm the repository and the source and target branches.
2. Open the review workspace and inspect the changed files.
3. Review the test and analysis evidence for this revision.
4. Resolve comments and conflicts.
5. Confirm the final review state before Complete.

## Remember

- Reviewers are assigned per application under CI/CD, Code reviewers.
- A completed review is not a successful deployment; check deployment history for that.
- For MCP servers this step is Code Review & Release and follows the release pipeline.

**In ForgeSphere:** documentation at `/docs/lifecycle/review`; the page itself opens from there with Open in platform.

**Related topics:** The approvals hub (`approvals-hub`), Step 11: Complete (`step-completion`)