# Application workflows

*ForgeSphere documentation · Workflows · `/docs/management/workflows`*

Manage reusable lifecycle templates and assign the appropriate workflow to an application and resource type.

## How a workflow reaches a resource

*Figure: How a workflow reaches a resource*
- Admin → ForgeSphere: Create a template and its versions
- Admin → ForgeSphere: Assign it to an application and resource type
- Developer → ForgeSphere: Create a resource in that application
- ForgeSphere → Developer: The resource follows the assigned workflow
- Admin → ForgeSphere: Change the assignment later
- ForgeSphere → Developer: Existing resources keep their snapshot

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Resource type | Each supported resource type has a row showing its current workflow and version. |
| Workspace application | Use the workspace selector in the header to change which application you manage. |
| Workflow assignment | Use Change workflow on a row to select a template for that resource type or restore System default. |
| Templates | Inspect template details and available versions before assigning them. |

## Step-by-step guide

1. Select the application in the workspace header.
2. Review the current workflows and find the resource type you want to change.
3. Open the proposed template and review its required stages.
4. Select the intended workflow where your role permits assignment and confirm the saved result.

## Checks and troubleshooting

- Template management and application assignment are permission-controlled operations.
- Confirm the template resource type matches the resource being created.
- Do not assume existing resource snapshots change when an application assignment changes.

## Related guides

- Create a workflow template (`/docs/management/workflows/new`)