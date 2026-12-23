# Microservices

A microservice in ForgeSphere is a REST service built from its OpenAPI contract: designed, validated, mocked and approved first, then generated with its tests and pipeline, reviewed and deployed.

## How it works

You bring or build the contract, consumers agree it, and ForgeSphere generates the service project from it, pushes it to the application’s repository and runs the delivery pipeline. The generated project follows the settings chosen in development, or those of a development template.

## Good for

- New REST services whose contract should be agreed before code.
- Teams that want the same structure, resilience, observability and security choices in every service.
- Existing services in repositories, through microservice migration.

**In ForgeSphere:** documentation at `/docs/resources/microservice`; the page itself opens from there with Open in platform.

**Related topics:** Resource types (`resource-types`), The API lifecycle in ForgeSphere (`api-lifecycle`), Bringing in or building a specification (`spec-sources`), Development templates (`development-templates-overview`)