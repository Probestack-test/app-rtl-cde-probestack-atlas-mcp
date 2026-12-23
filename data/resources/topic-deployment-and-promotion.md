# Deployment and promotion

The deployment workspace follows a resource through Prepare, Dispatch and Deploy, with the evidence of each stage; deployment history keeps every attempt for investigation.

## Deploying

1. Open API deployment and choose the resource.
2. Review its deployment context before dispatching work.
3. Follow Prepare, Dispatch and Deploy, checking the evidence at each stage.
4. Use deployment history to verify a release or investigate a failure.

## Promotion rules

- The first release goes to DEV; promotion moves it to higher environments once approved there.
- A resource made from a template stays DEV only until its deferred steps and contract approval are complete.

**In ForgeSphere:** documentation at `/docs/publish/deploy`; the page itself opens from there with Open in platform.

**Related topics:** Delivery: CI/CD, connectors and deployment (`delivery-overview`), Governance, monitoring and tracing (`governance-monitoring-tracing`), Step 11: Complete (`step-completion`)