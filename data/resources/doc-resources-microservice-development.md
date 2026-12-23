# Microservice: API Development

*ForgeSphere documentation · Microservice · `/docs/resources/microservice/development`*

Framework, source control, infrastructure, and pipeline setup.

## Configure the implementation

API Development turns the selected contract and implementation settings into development artifacts. Work through the six sections, then review generation and delivery results before moving to test preparation.

## Development sections

| Section | What to review |
| --- | --- |
| Metadata | Contract and project identity, naming, and the implementation configuration offered by the page. |
| Infrastructure | Runtime, persistence, source-control context, and the available cloud configuration. |
| Runtime quality | Resilience and observability options for the service. |
| Security & logging | Protection controls and audit output. |
| Integrations & tests | Client integrations and generated test configuration. |
| Providers & consumers | Ownership, consumer context, and delivery configuration. |

## Generate and inspect development output

1. Confirm the contract and the resource identity in Metadata.
2. Complete the runtime and infrastructure configuration.
3. Review resilience, observability, security, logging, and test choices with the responsible team.
4. Confirm providers, consumers, source control, and delivery settings.
5. Save the configuration and start the available generation action.
6. Monitor generation progress, inspect the artifact summary, and confirm the repository and delivery results.

## Link to a development section

Development uses the developmentSection query parameter to select its internal section. When documentation is opened from a resource page, the return link retains the resource and its query context.

| Section | Query value |
| --- | --- |
| Metadata | metadata |
| Infrastructure | infrastructure |
| Runtime quality | runtime |
| Security & logging | securityLogging |
| Integrations & tests | integrationsTesting |
| Providers & consumers | parties |

## Resolve generation or delivery issues

- If saving fails, resolve the reported field or service error before starting another run.
- If source control is unavailable, verify the selected connector and branch.
- If generation succeeds but delivery fails, inspect the delivery error separately; generated artifacts do not prove deployment success.
- After changing the contract or runtime options, review whether the generated output needs to be refreshed.

## Continue the lifecycle

- Onboarding (`/docs/resources/microservice/onboarding`): Application context, consumers, and connector readiness.
- Requirement (`/docs/resources/microservice/requirements`): Business behavior, quality targets, and access controls.
- API Design (`/docs/resources/microservice/design`): Selected API contract and protocol settings.
- API Design Validation (`/docs/resources/microservice/validation`): Specification readiness and linting outcome.
- Mock Service (`/docs/resources/microservice/mock`): Mock service identity and generation state.
- Contract Testing & Approval (`/docs/resources/microservice/contract`): Architect and consumer contract approvals.
- Test Cases (`/docs/resources/microservice/testing`): Generated test assets and execution readiness.
- Code Analysis (`/docs/resources/microservice/analysis`): Static analysis target, run state, and findings.
- Code Review (`/docs/resources/microservice/review`): Branching strategy and code review readiness.
- Complete (`/docs/resources/microservice/completion`): Final delivery summary across the lifecycle.