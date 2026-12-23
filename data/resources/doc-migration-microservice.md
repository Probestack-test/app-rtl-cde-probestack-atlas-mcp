# Microservice migration

*ForgeSphere documentation · Migration · `/docs/migration/microservice`*

Move from repository discovery to a registered, application-owned microservice through five guided phases.

## Prepare the source and destination

- A configured repository connection with access to the selected source.
- An understanding of the service, branch, and technology stack.
- An application context for the destination resource.
- Access to the migration feature and the actions required by your workflow.

## Explore the migration workflow

- Discovery (`/docs/migration/microservice/discovery`): Discover candidate services from a connected source repository.
- Assessment (`/docs/migration/microservice/assessment`): Assess selected services against the available enterprise and compliance checks.
- Enhancements / Modifications (`/docs/migration/microservice/enhance`): Review and apply the changes selected after assessment.
- ForgeSphere IDE (`/docs/migration/microservice/ide`): Inspect the migration source and resulting changes in the code workspace.
- Migrate (`/docs/migration/microservice/deploy`): Register selected microservices under the intended ForgeSphere application and monitor migration jobs.

## Resume work carefully

The wizard keeps selected service and phase context for the current workspace in the browser session. Verify the connection and selected services when returning to a saved workflow.

The phase bar allows direct navigation. A phase shown as skipped or visited is not proof that its backend work completed; inspect the actual results.

## Confirm the migration outcome

- Check the final job state for every selected service.
- Inspect the registered resource and its application association.
- Investigate failed or already-registered entries before attempting new work.
- Review runtime deployment separately from migration registration.