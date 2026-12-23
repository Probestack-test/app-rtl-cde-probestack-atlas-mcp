# API Design Validation

*ForgeSphere documentation · Lifecycle · `/docs/lifecycle/validation`*

Specification readiness and linting outcome.

## Shared purpose

Specification readiness and linting outcome.

Read this topic once, then choose a resource below for its applicable controls and implementation details. Only resource types with this documented operation are included.

## The same for every resource type

### Microservice, Apigee Proxy, Kong, Gateway API, MCP (Microservice, Apigee Proxy, Kong, Gateway API, MCP)

#### Validate design readiness

API Design Validation checks the selected specification and presents the linting outcome. Use the findings to resolve contract issues before asking consumers to rely on the design.

#### Run and review validation

1. Confirm that API Design contains the intended saved specification.
2. Run the available validation action.
3. Review the run state and findings, including the affected locations and rule information when provided.
4. Correct the specification or resolve the rule concern with the responsible team.
5. Run validation again and inspect the latest outcome before continuing.

#### Interpret the evidence

- A failed request is not a successful validation with zero findings.
- Check that the result belongs to the current specification.
- Review unresolved findings before moving to contract approval.

> **A passing check has a defined scope:** Design validation is evidence about the specification and configured rules. It does not prove that a deployed implementation behaves correctly or that every security requirement has been met.