# Microservice: Requirement

*ForgeSphere documentation · Microservice · `/docs/resources/microservice/requirements`*

Business behavior, quality targets, and access controls.

## Define the intended behavior

Capture what the API or tool must do, the quality expectations it must meet, and the access controls required by its consumers. These requirements provide the context for the contract and implementation that follow.

## Capture requirements

1. Open the resource and select Requirement.
2. Review the business context and capture the expected behavior and quality targets.
3. Review the access-control expectations for the intended consumers.
4. Use the specification source options available in the panel: Spec Library, ForgeCatalog, or SwaggerHub.
5. Save the requirements and proceed to API Design.

> **Make requirements testable:** Prefer observable outcomes, such as the expected response for a missing field, over statements such as “handle errors correctly.” Record assumptions that reviewers need to validate.

## Review before continuing

- Each consumer use case has a clear expected outcome.
- Quality and access requirements can be verified during testing.
- The selected specification source represents the intended API.

## Continue the lifecycle

- Onboarding (`/docs/resources/microservice/onboarding`): Application context, consumers, and connector readiness.
- API Design (`/docs/resources/microservice/design`): Selected API contract and protocol settings.
- API Design Validation (`/docs/resources/microservice/validation`): Specification readiness and linting outcome.
- Mock Service (`/docs/resources/microservice/mock`): Mock service identity and generation state.
- Contract Testing & Approval (`/docs/resources/microservice/contract`): Architect and consumer contract approvals.
- API Development (`/docs/resources/microservice/development`): Framework, source control, infrastructure, and pipeline setup.
- Test Cases (`/docs/resources/microservice/testing`): Generated test assets and execution readiness.
- Code Analysis (`/docs/resources/microservice/analysis`): Static analysis target, run state, and findings.
- Code Review (`/docs/resources/microservice/review`): Branching strategy and code review readiness.
- Complete (`/docs/resources/microservice/completion`): Final delivery summary across the lifecycle.