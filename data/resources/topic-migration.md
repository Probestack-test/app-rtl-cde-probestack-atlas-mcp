# Running a migration

The stages of each migration path, what to check in each, and how to follow progress.

## Microservice migration

1. Choose GitHub, GitLab or Bitbucket and an existing connection (or add one under source control configuration).
2. Discovery: find candidate services in the repository.
3. Assessment: check them against the enterprise and compliance checks.
4. Enhancements: review and apply the changes chosen after assessment.
5. IDE: inspect the source and the changes in the code workspace.
6. Migrate: register the services under the intended application and follow the jobs.

## Apigee proxy migration

1. Source: choose the source profile, organization, environment and resource types, and run discovery.
2. Resources: search the discovered inventory and select what to migrate, checking dependencies.
3. Ownership: map the resources to the intended application.
4. Delivery: review the delivery connector and run validation.
5. Review: submit only when the plan matches the intended migration.
6. Progress and history: follow the job and look back at earlier runs.

## Kong Konnect migration

Discover Kong services in an environment, map their ownership, prepare bundles and review delivery before promotion. A saved session can be continued at its stage.

## Good to know

- A preview entry is not an enabled capability.
- Apigee discovery uses its own runtime context; the repository connection is not a substitute.
- If a live update is interrupted, check the existing job before starting another migration.

**In ForgeSphere:** documentation at `/docs/migration/proxy`; the page itself opens from there with Open in platform.

**Related topics:** Migration into ForgeSphere (`migration-overview`)