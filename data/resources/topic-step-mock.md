# Step 5: Mock service

Generates a mock service from the contract so reviewers and consumers can try the API, or an MCP server’s tools, before the real implementation exists.

## What to do

1. Confirm the current design and its validation result.
2. Review the mock identity and configuration.
3. Start generation and wait for a final result.
4. Inspect the service details and the endpoints or tools it offers.
5. Use it for contract testing and share it with consumers.

## Before sharing it

- It was generated from the intended contract revision.
- Reviewers can reach it in their environment.
- Representative requests, including failures, behave as expected.
- A mock shows the contract, not production behaviour: the real resource is still tested later.

**In ForgeSphere:** documentation at `/docs/lifecycle/mock`; the page itself opens from there with Open in platform.

**Related topics:** Step 6: Contract testing and approval (`step-contract`), Quality checks across the lifecycle (`quality-overview`)