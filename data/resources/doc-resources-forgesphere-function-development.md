# ForgeSphere Function: Function Development

*ForgeSphere documentation · Proxy · `/docs/resources/forgesphere-function/development`*

Reusable handlers, ForgeSphere runtime, source control, and delivery.

## Develop a ForgeSphere function

Function Development prepares reusable handlers for the ForgeSphere runtime. Its lifecycle consists of Onboarding, Function Development, Code Review, and Complete.

- Review the handler implementation and expected inputs and outputs.
- Confirm the ForgeSphere runtime configuration.
- Inspect the source-control changes and delivery result.

## Review generated output and delivery

1. Confirm the application and gateway context.
2. Review the resource-specific configuration before generation or submission.
3. Inspect the generated bundle or manifest and its source-control destination.
4. Review the delivery status and any reported error.
5. Continue through the available review steps and inspect deployment history for the runtime outcome.

> **Gateway configuration is environment-specific:** Verify the selected organization, environment, profile, or runtime before a delivery action. A successful generation is not proof that the target gateway accepted the deployment.

## Continue the lifecycle

- Onboarding (`/docs/resources/forgesphere-function/onboarding`): Application context, consumers, and connector readiness.
- Code Review (`/docs/resources/forgesphere-function/review`): Branching strategy and function review readiness.
- Complete (`/docs/resources/forgesphere-function/completion`): Final delivery summary for the function lifecycle.