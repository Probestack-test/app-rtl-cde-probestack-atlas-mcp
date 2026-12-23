# Linting

*ForgeSphere documentation · Specifications · `/docs/specs/linting`*

Linting shows the rules every design validation checks, how much each finding costs, and the score a run has to reach to pass.

## Overview

Linting shows the rules every design validation checks, how much each finding costs, and the score a run has to reach to pass.

Teams need one, visible standard for what a good contract is. Linting keeps the rules, their weight and the pass mark in one place for the whole organization, so every design validation is scored the same way.

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Rules decide what is checked | System rules are the same for every organization. Custom rules are built here from templates the platform implements and belong to your organization only. |
| Every finding costs points | The severity of a rule sets how many points one finding takes off a score of 100. |
| Pass threshold | The score a validation run has to reach to pass. The grade bands are fixed; scores, grades and findings do not change with the threshold. |
| Minimum rules per run | A run is blocked if fewer rules than this are enabled. |
| Rules catalog | Search and filter rules by category, severity, source (system or custom) and state; turn rules on or off. |
| Custom rule | Name, what it checks, category, severity, the template it is built from, why it matters, how to fix a finding, and whether it is active. |

## Step-by-step guide

1. Open Specifications, then Linting.
2. Read How linting works and the current pass threshold and minimum rules per run.
3. Change the pass threshold or the minimum, if you may.
4. Turn rules on or off in the catalog, or choose Add custom rule.
5. Run design validation on a resource to see the new settings applied.

## Checks and troubleshooting

- Organization administrators, and people with the governance write permission, can change rules and settings; everyone else can read them.
- In Step 4 a team can switch off rules for one resource, but mandatory rules always run and a run needs at least the minimum number of rules.
- Deleting a custom rule stops new runs checking it; past runs keep their results.

## Related guides

- Validate specifications (`/docs/specs/validation`)