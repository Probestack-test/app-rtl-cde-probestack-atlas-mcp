# Microservice: API Design Validation

*ForgeSphere documentation · Microservice · `/docs/resources/microservice/validation`*

Specification readiness and linting outcome.

## Validate design readiness

API Design Validation checks the selected specification and presents the linting outcome. Use the findings to resolve contract issues before asking consumers to rely on the design.

## Run and review validation

1. Confirm that API Design contains the intended saved specification.
2. Run the available validation action.
3. Review the run state and findings, including the affected locations and rule information when provided.
4. Correct the specification or resolve the rule concern with the responsible team.
5. Run validation again and inspect the latest outcome before continuing.

## Interpret the evidence

- A failed request is not a successful validation with zero findings.
- Check that the result belongs to the current specification.
- Review unresolved findings before moving to contract approval.

> **A passing check has a defined scope:** Design validation is evidence about the specification and configured rules. It does not prove that a deployed implementation behaves correctly or that every security requirement has been met.

## Continue the lifecycle

- Onboarding (`/docs/resources/microservice/onboarding`): Application context, consumers, and connector readiness.
- Requirement (`/docs/resources/microservice/requirements`): Business behavior, quality targets, and access controls.
- API Design (`/docs/resources/microservice/design`): Selected API contract and protocol settings.
- Mock Service (`/docs/resources/microservice/mock`): Mock service identity and generation state.
- Contract Testing & Approval (`/docs/resources/microservice/contract`): Architect and consumer contract approvals.
- API Development (`/docs/resources/microservice/development`): Framework, source control, infrastructure, and pipeline setup.
- Test Cases (`/docs/resources/microservice/testing`): Generated test assets and execution readiness.
- Code Analysis (`/docs/resources/microservice/analysis`): Static analysis target, run state, and findings.
- Code Review (`/docs/resources/microservice/review`): Branching strategy and code review readiness.
- Complete (`/docs/resources/microservice/completion`): Final delivery summary across the lifecycle.