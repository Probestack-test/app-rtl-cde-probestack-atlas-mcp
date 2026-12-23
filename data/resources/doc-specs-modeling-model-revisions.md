# Data model revisions

*ForgeSphere documentation · Specifications · `/docs/specs/modeling/model/revisions`*

Manage schema definitions, ownership metadata, and revision information.

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Metadata | Review the model name, domain, tags, and revision description. |
| Schema | Inspect or edit the structured schema definition. |

## Step-by-step guide

1. Open the model from the catalog.
2. Inspect the schema and available revision information.
3. Use Edit, Use, or lifecycle actions only after checking downstream usage.

## Checks and troubleshooting

- Review dependencies and naming collisions before reusing a schema.
- Unsaved notes or editor changes are not a durable revision.
- Deprecate, Restore, and Delete depend on the selected model and your permissions.