# Kong Konnect migration

*ForgeSphere documentation · Migration · `/docs/migration/kong-konnect`*

Discover Kong services in a selected environment, map their ownership, prepare bundles, and review delivery before promotion.

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Source | Select the application and Kong environment. |
| Resources and ownership | Review discovered services, routes, plugins, dependencies, and the destination application. |
| OpenAPI and CI/CD | Inspect specifications and set a delivery connector for each selected service. |
| Bundles and review | Validate immutable bundles, compare the sync plan, and review runtime verification. |

## Step-by-step guide

1. Select the Kong source and start or resume a migration session.
2. Choose services and resolve shared dependencies.
3. Map ownership, prepare OpenAPI specifications, and configure CI/CD.
4. Validate bundles and inspect the review and sync plan.
5. Start delivery, verify runtime, and promote only when the displayed evidence is ready.

## Checks and troubleshooting

- Review the session and individual service status before retrying a failed operation.
- Confirm target ownership and runtime verification before promotion.