# Data access

*ForgeSphere documentation · CI/CD · `/docs/management/data-access`*

Browse database connections and work with databases, collections, tables, and records according to your assigned role.

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Connection | Choose a database connection available to your role. |
| Database | Select an exposed database. |
| Collection or table | Inspect records, structure, and indexes where available. |
| Per-user Atlas access | A configured Atlas API key gives each person a temporary database user with role-limited privileges. Without it, MongoDB is read-only under ForgeSphere checks. |

## Step-by-step guide

1. Choose a connection.
2. Select a database and then a collection or table.
3. Inspect its records and structure.
4. Use a write action only if the database session and your role permit it.

## Checks and troubleshooting

- A visible connector does not imply permission to change data.
- If MongoDB is read-only, check the connector’s Atlas configuration and your role.

## Related guides

- Database connectors (`/docs/management/connectors?kind=database`)