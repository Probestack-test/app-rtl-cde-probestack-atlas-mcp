# Microservice migration: Migrate

*ForgeSphere documentation · Migration · `/docs/migration/microservice/deploy`*

Register selected microservices under the intended ForgeSphere application and monitor migration jobs.

## Step-by-step guide

1. Confirm the selected services.
2. Choose the new or existing application path offered by the page and complete the application context.
3. Review which services remain eligible for registration.
4. Start migration and monitor the individual jobs.
5. Inspect terminal results and any activity details. Use the available retry action for a failed job after resolving its cause.

## Verify before continuing

> **Operational check:** The final microservice phase is labeled Migrate even though its URL ends in /deploy. Registration into ForgeSphere does not by itself prove that a new production deployment occurred.

## Other migration phases

- Discovery (`/docs/migration/microservice/discovery`): Discover candidate services from a connected source repository.
- Assessment (`/docs/migration/microservice/assessment`): Assess selected services against the available enterprise and compliance checks.
- Enhancements / Modifications (`/docs/migration/microservice/enhance`): Review and apply the changes selected after assessment.
- ForgeSphere IDE (`/docs/migration/microservice/ide`): Inspect the migration source and resulting changes in the code workspace.