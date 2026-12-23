# Apigee Shared Flow: Shared Flow Development

*ForgeSphere documentation · Proxy · `/docs/resources/apigee-shared-flow/development`*

Reusable policies, Apigee runtime, source control, and delivery.

## Develop reusable gateway behavior

Shared Flow Development prepares reusable policies for an Apigee runtime. Shared flows have a shorter lifecycle: Onboarding, Shared Flow Development, Code Review, and Complete. They do not expose the full API-contract workflow of a proxy.

- Review the reusable policies and their intended execution context.
- Confirm the target Apigee runtime and delivery settings.
- Inspect source-control changes before completing the code review.

## Review generated output and delivery

1. Confirm the application and gateway context.
2. Review the resource-specific configuration before generation or submission.
3. Inspect the generated bundle or manifest and its source-control destination.
4. Review the delivery status and any reported error.
5. Continue through the available review steps and inspect deployment history for the runtime outcome.

> **Gateway configuration is environment-specific:** Verify the selected organization, environment, profile, or runtime before a delivery action. A successful generation is not proof that the target gateway accepted the deployment.

## Continue the lifecycle

- Onboarding (`/docs/resources/apigee-shared-flow/onboarding`): Application context, consumers, and connector readiness.
- Code Review (`/docs/resources/apigee-shared-flow/review`): Branching strategy and shared flow review readiness.
- Complete (`/docs/resources/apigee-shared-flow/completion`): Final delivery summary for the shared flow lifecycle.