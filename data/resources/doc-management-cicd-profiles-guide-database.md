# Delivery profile: Database

*ForgeSphere documentation · CI/CD · `/docs/management/cicd/profiles/guide/database`*

Select the database kind and saved connection used by each environment.

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Database kind | Choose the persistence technology required by the resource. |
| Environment connection | Map each environment to its saved database connection. |

## Step-by-step guide

1. Choose the database kind.
2. Review the available saved connections.
3. Map the required environments and save the configuration.

## Checks and troubleshooting

- Keep development and production database contexts distinct.
- Resolve missing or unverified connections in the connector catalog.

## Related guides

- Profile catalog (`/docs/management/cicd/profiles`)
- Connectors (`/docs/management/connectors`)