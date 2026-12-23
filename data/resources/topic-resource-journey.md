# From onboarding to deployment

How one resource moves through ForgeSphere: establish ownership, define the contract, agree and implement it, verify and deliver it, then run it.

## Four phases

| Phase | Steps | Outcome |
| --- | --- | --- |
| Establish ownership | Onboarding | The application, owners and consumers are known. |
| Define the contract | Requirement, design, validation, mock | A linted specification consumers can try. |
| Agree and implement | Contract approval, development | An approved contract and generated, built code. |
| Verify and deliver | Tests, code analysis, code review, complete, deployment | Evidence that it works, and a release in development, then higher environments. |

## What makes it reliable

- Each step’s state is read with its evidence: a validation run, an approval decision, a pipeline result. Visiting a step is not completing it.
- Changing the contract means validation, mock and approval are done again for the new contract.
- A resource started from a development template can reach DEV first; its deferred steps and the contract approval must be finished before it is promoted beyond DEV.

**In ForgeSphere:** documentation at `/docs/lifecycle`; the page itself opens from there with Open in platform.

**Related topics:** The API lifecycle in ForgeSphere (`api-lifecycle`), Development templates (`development-templates-overview`), Delivery: CI/CD, connectors and deployment (`delivery-overview`)