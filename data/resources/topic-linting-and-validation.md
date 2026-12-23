# Linting and validation rules

Linting keeps the organisation’s rules, the weight of each finding and the score a run must reach in one place, so every design validation is scored the same way. Validation rule sets are versioned with their revision history.

## Pages

| Page | Use it to |
| --- | --- |
| Linting | See every rule design validation checks, what each finding costs and the pass mark. |
| Validate specifications | Run contract checks and work through the findings. |
| Validation rule sets | Create and edit reusable rule sets, and review their revisions. |

## Reading a result

- A finding has a location, a rule and a cost; the score is compared with the pass mark.
- Results belong to one specification revision; validate again after changes.
- Passing validation says nothing about the implementation.

**In ForgeSphere:** documentation at `/docs/specs/linting`; the page itself opens from there with Open in platform.

**Related topics:** Step 4: Design validation (`step-validation`), Quality checks across the lifecycle (`quality-overview`), Specification library and data models (`spec-library`)