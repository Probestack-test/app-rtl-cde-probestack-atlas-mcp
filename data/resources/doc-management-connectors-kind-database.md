# Database connectors

*ForgeSphere documentation · Connectors · `/docs/management/connectors?kind=database`*

Saved database connections that delivery profiles map to environments.

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Search connections | Find a saved connection within the selected category. |
| View details | Inspect configuration, verified identity, and provider access. |
| Test | Verify the saved connection and review the outcome. |
| Edit / Delete | Change or remove the connection using the permitted actions. |
| Per-user data access (optional) | MongoDB Atlas only. An Atlas API key creates a temporary database user for each person opening the database, limited to that person’s role. Without the key, Data access reads under ForgeSphere checks and does not permit writes. |
| Atlas project ID | The Atlas project that owns the database cluster. Enter it with both API keys, or leave all three empty. |
| Cluster name (optional) | Identify the Atlas cluster explicitly; when empty, it is read from the database address. |
| API public key | The Atlas project API key public value. |
| API private key | The matching private value, stored as a secret. On edit, leave empty to retain the stored key. |

## Step-by-step guide

1. Select Database in the connector catalog.
2. Review connection state and dependent usage.
3. Open the detail or creation form for the intended provider.
4. Complete verification and inspect the result.

## Checks and troubleshooting

- Use the provider guide shown by the form for the required credentials and permissions.
- Do not place credentials in shared documentation or review comments.
- For MongoDB Atlas per-user access, create a Project API key under Access Manager > API Keys with Project Owner or Project Database Access Admin permission, and add this service’s address to its API access list. Test the connection after saving.