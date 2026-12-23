# Microservice migration: Discovery

*ForgeSphere documentation · Migration · `/docs/migration/microservice/discovery`*

Discover candidate services from a connected source repository.

## Step-by-step guide

1. Choose the source connection on the migration landing page.
2. Open Microservice migration and run the available discovery action.
3. Inspect the discovered repositories, branches, and detected stack information.
4. Select one or more services and choose the assessment action.

## Verify before continuing

> **Operational check:** If no services are found, verify the provider, selected connection, repository access, and discovery scope. An empty result is not confirmation that the source contains no services.

## Other migration phases

- Assessment (`/docs/migration/microservice/assessment`): Assess selected services against the available enterprise and compliance checks.
- Enhancements / Modifications (`/docs/migration/microservice/enhance`): Review and apply the changes selected after assessment.
- ForgeSphere IDE (`/docs/migration/microservice/ide`): Inspect the migration source and resulting changes in the code workspace.
- Migrate (`/docs/migration/microservice/deploy`): Register selected microservices under the intended ForgeSphere application and monitor migration jobs.