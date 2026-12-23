# Quality checks across the lifecycle

ForgeSphere checks a resource at every stage: linting of the contract, a mock to try it, contract testing and approval, generated tests, code analysis and code review. Each check leaves evidence that the next step relies on.

## The checks

| Check | When | What it shows |
| --- | --- | --- |
| Linting and validation | After design | Whether the specification meets the organisation’s rules, with a score and findings. |
| Mock service | Before code | How the contract behaves, for consumers to try. |
| Contract testing and approval | Before development | That architects and consumers agreed the contract. |
| Test cases | After development | Test readiness, runs and coverage. |
| Code analysis | Before review | Static analysis and governance findings. |
| Code review | Before delivery | A reviewer’s decision on the merge request. |

## Beyond the lifecycle

The API test workspace sends requests, runs collections and load tests, and opens ForgeFuzz for advanced testing.

**In ForgeSphere:** documentation at `/docs/specs/linting`; the page itself opens from there with Open in platform.

**Related topics:** The API lifecycle in ForgeSphere (`api-lifecycle`), Linting and validation rules (`linting-and-validation`), Contract reviews and approvals (`contract-testing-and-approval`), The API test workspace (`testing-workspace`)