# Step 9: Code analysis

Runs static analysis and the governance scan on the resource’s code and records the findings, before code review.

## What to do

1. Confirm the repository, branch and the code to analyse.
2. Review the analysis configuration and start the run.
3. Inspect findings in the files and fix them, or follow your team’s exception process.
4. Run again after changes and check the latest result.

## When it cannot complete

| Symptom | Check |
| --- | --- |
| Source unavailable | Repository access, selected branch, connector configuration. |
| Run fails | The returned error and execution details. |
| Unexpected findings | The scanned revision and analysis scope. |
| No result | Whether the run is still in progress or the request failed. |

**In ForgeSphere:** documentation at `/docs/lifecycle/analysis`; the page itself opens from there with Open in platform.

**Related topics:** Step 10: Code review (`step-review`), Governance, monitoring and tracing (`governance-monitoring-tracing`)