# Use a data model in a specification

*ForgeSphere documentation · Specifications · `/docs/specs/modeling/model/use`*

Add a named component or map a model to an endpoint request or response, then review the resulting contract changes.

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Target | Choose the target specification and operation when mapping an endpoint. |
| Configuration | Set the component name, dependencies, and overwrite behavior, or choose request/response and response status. |
| Review | Inspect the contract diff before saving a version or downloading. |

## Step-by-step guide

1. Select the target specification.
2. Choose a named component or endpoint mapping and configure the required fields.
3. Review the preview diff, then save through the specification version dialog or download the result.

## Checks and troubleshooting

- Review dependencies and naming collisions before reusing a schema.
- Unsaved notes or editor changes are not a durable revision.
- Deprecate, Restore, and Delete depend on the selected model and your permissions.