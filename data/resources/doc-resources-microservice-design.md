# Microservice: API Design

*ForgeSphere documentation · Microservice · `/docs/resources/microservice/design`*

Selected API contract and protocol settings.

## Establish the API contract

API Design associates the resource with its selected API specification and protocol settings. The selected contract becomes the input for validation, mock generation, and later development activities.

Already have a spec? Upload it or import it from a link and carry on. Don’t have one? Build it right here in ForgeSphere with Create, or generate a draft with AI, and move on.

- Bring in or build a specification (`/docs/lifecycle/specification-source`)

## Review and select a specification

1. Open API Design. In the API Design Specifications card, choose Import from Local, Import from URL, Create or Generate with AI.
2. Under Select API Spec, choose the intended contract from Imported Specs, Spec Library, SwaggerHub or ForgeCatalog.
3. Inspect operations, parameters, request bodies, responses, and security definitions.
4. Resolve discrepancies with the requirements before saving.
5. Continue to API Design Validation to check the saved specification.

## Contract review checklist

| Area | Review question |
| --- | --- |
| Operations | Are the required operations present and named consistently? |
| Requests | Are required inputs, types, and constraints explicit? |
| Responses | Are success and failure responses documented? |
| Security | Do the security declarations match the intended access model? |
| Compatibility | Will existing consumers need to change? |

## If the contract is not ready

Confirm the selected specification and revision before diagnosing validation or generation problems. If the design changes, revisit dependent validation, mock, and approval evidence rather than assuming previous results apply to the new contract.

## Continue the lifecycle

- Onboarding (`/docs/resources/microservice/onboarding`): Application context, consumers, and connector readiness.
- Requirement (`/docs/resources/microservice/requirements`): Business behavior, quality targets, and access controls.
- API Design Validation (`/docs/resources/microservice/validation`): Specification readiness and linting outcome.
- Mock Service (`/docs/resources/microservice/mock`): Mock service identity and generation state.
- Contract Testing & Approval (`/docs/resources/microservice/contract`): Architect and consumer contract approvals.
- API Development (`/docs/resources/microservice/development`): Framework, source control, infrastructure, and pipeline setup.
- Test Cases (`/docs/resources/microservice/testing`): Generated test assets and execution readiness.
- Code Analysis (`/docs/resources/microservice/analysis`): Static analysis target, run state, and findings.
- Code Review (`/docs/resources/microservice/review`): Branching strategy and code review readiness.
- Complete (`/docs/resources/microservice/completion`): Final delivery summary across the lifecycle.