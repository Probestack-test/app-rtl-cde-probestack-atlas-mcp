# Kong Gateway Service: API Design

*ForgeSphere documentation · Proxy · `/docs/resources/kong-gateway-service/design`*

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

- Onboarding (`/docs/resources/kong-gateway-service/onboarding`): Application context, consumers, and connector readiness.
- Requirement (`/docs/resources/kong-gateway-service/requirements`): Business behavior, quality targets, and access controls.
- API Design Validation (`/docs/resources/kong-gateway-service/validation`): Specification readiness and linting outcome.
- Mock Service (`/docs/resources/kong-gateway-service/mock`): Mock service identity and generation state.
- Contract Testing & Approval (`/docs/resources/kong-gateway-service/contract`): Architect and consumer contract approvals.
- Gateway Development (`/docs/resources/kong-gateway-service/development`): Kong services, routes, plugins, source control, and delivery.
- Test Cases (`/docs/resources/kong-gateway-service/testing`): Generated test assets and execution readiness.
- Code Analysis (`/docs/resources/kong-gateway-service/analysis`): Static analysis target, run state, and findings.
- Code Review (`/docs/resources/kong-gateway-service/review`): Branching strategy and code review readiness.
- Complete (`/docs/resources/kong-gateway-service/completion`): Final delivery summary across the lifecycle.