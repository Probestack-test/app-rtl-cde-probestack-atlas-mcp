# The resource lifecycle

*ForgeSphere documentation · Lifecycle · `/docs/lifecycle`*

Understand how application ownership, API contracts, implementation, and delivery fit together across resource types.

## From application to delivery

ForgeSphere organizes work around application-owned resources. Each resource type has an explicit workflow so teams can review its context, implementation, and delivery evidence in one place.

Microservices, API proxies, gateway services, and MCP servers use a contract-oriented sequence. Shared flows and functions use shorter workflows focused on development and review.

## Choose the right resource

- Microservice (`/docs/resources/microservice`): An independently developed service with an API contract.
- Apigee Proxy (`/docs/resources/apigee-proxy`): An API proxy managed on Apigee.
- Apigee Shared Flow (`/docs/resources/apigee-shared-flow`): Reusable gateway policies.
- Kong Gateway Service (`/docs/resources/kong-gateway-service`): Services, routes, and plugins for Kong.
- ForgeSphere Gateway API (`/docs/resources/forgesphere-proxy`): Gateway APIs and policies for ForgeSphere.
- ForgeSphere Function (`/docs/resources/forgesphere-function`): Reusable handlers for the ForgeSphere runtime.
- MCP Server (`/docs/resources/mcp`): Tool capabilities derived from a source API contract.

## Follow the delivery journey

- Establish ownership (`/docs/onboard`): Application and consumers
- Define the contract (`/docs/lifecycle/design`): Design and validation
- Agree and implement (`/docs/lifecycle/contract`): Approval and development
- Verify and deliver (`/docs/lifecycle/review`): Tests, review, and delivery

## The whole process, step by step

A resource moves through eleven steps, and delivery carries on after them. Choose a step to see what happens in it and to open its guide. An arrow that runs back is a rejection: a rejected contract returns to the design, and a rejected merge request returns to development.

Drag the chart to move it, use the buttons at its corner to zoom in, zoom out or fit it to the box, or hold Ctrl (Cmd on a Mac) and scroll to zoom.

*Figure: From the first requirement to live traffic*
- Overview | Onboarding: The application that owns the resource. (leaves: Owners and consumers)
- Overview | Requirement: What the resource must do, and how well. (leaves: Linked requirement)
- Overview | API design: The API contract the resource will keep. (leaves: Specification)
- Overview | Validation: Is the specification ready to be agreed? (leaves: Lint findings)
- Overview | Mock service: A service made from the contract, before any code. (leaves: Mock service)
- Overview | Try the mock: Deploy it first, so consumers can call it. (leaves: Consumer feedback)
- Overview | Contract approval: Test the contract, then approve or reject it. (leaves: Approved contract)
- Overview | API development: Generate the service and build it in your IDE. (leaves: Generated service)
- Overview | Test cases: Generated tests, and whether you can run them. (leaves: Test results)
- Overview | Code analysis: Static analysis and the governance scan. (leaves: Findings)
- Overview | Code review: Raise the merge request; a reviewer decides. (leaves: Approved merge request)
- Overview | Complete: The summary of the whole lifecycle. (leaves: Delivery summary)
- Overview | Deploy to dev: The first release goes to the development environment. (leaves: Running in dev)
- Overview | Promote: Move it to a higher environment, once approved there. (leaves: Higher environment)
- Overview | Monitor and trace: Watch it run, and follow a request. (leaves: Metrics and traces)
- Detailed | Onboarding: The application that owns the resource. (leaves: Owners and consumers)
- Detailed | Requirement: What the resource must do, and how well. (leaves: Linked requirement)
- Detailed | API design: The API contract the resource will keep. (leaves: Specification)
- Detailed | Validation: Is the specification ready to be agreed? (leaves: Lint findings)
- Detailed | Mock service: A service made from the contract, before any code. (leaves: Mock service)
- Detailed | Try the mock: Deploy it first, so consumers can call it. (leaves: Consumer feedback)
- Detailed | Contract approval: Test the contract, then approve or reject it. (leaves: Approved contract)
- Detailed | API development: Generate the service and build it in your IDE. (leaves: Generated service)
- Detailed | Test cases: Generated tests, and whether you can run them. (leaves: Test results)
- Detailed | Code analysis: Static analysis and the governance scan. (leaves: Findings)
- Detailed | Code review: Raise the merge request; a reviewer decides. (leaves: Approved merge request)
- Detailed | Complete: The summary of the whole lifecycle. (leaves: Delivery summary)
- Detailed | Deploy to dev: The first release goes to the development environment. (leaves: Running in dev)
- Detailed | Promote: Move it to a higher environment, once approved there. (leaves: Higher environment)
- Detailed | Monitor and trace: Watch it run, and follow a request. (leaves: Metrics and traces)

## Interpret workflow state correctly

A lifecycle stage describes the work being performed. Its state should be read together with the associated run, review, or delivery result. Merely visiting a step does not demonstrate that the work succeeded.

| Evidence | What to verify |
| --- | --- |
| Validation | The selected contract and the latest linting outcome. |
| Approval | The reviewer decisions and the content they refer to. |
| Generation | The generated artifact and its source-control destination. |
| Testing and analysis | The target revision, run state, and findings. |
| Deployment | The intended environment and terminal delivery result. |

## Continue existing work

Use Edit to continue an existing resource, Clone to create a separate resource based on it, and Version to start a new version. For assets that already exist outside ForgeSphere, review the migration options first.

- Migration guide (`/docs/migration`)
- Dashboard guide (`/docs/dashboard`)