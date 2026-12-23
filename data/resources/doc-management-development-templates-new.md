# Development templates: create a template

*ForgeSphere documentation · Workflows · `/docs/management/development-templates/new`*

Create a template as a draft, preview it, and publish its first version.

## Overview

Create a template as a draft, preview it, and publish its first version.

Saving a draft first lets you work on a template over several sessions; Preview checks it before anyone can use it.

## Sections of the editor

| Option | Purpose and usage |
| --- | --- |
| Template information | The template name and description. |
| API specification, or Server source for an MCP server | The OpenAPI document new resources start with. An MCP template chooses OpenAPI or MCP definition, and the MCP definition opens a designer for the template’s own tools. |
| Settings sections | One section for each group of Step 7 settings of the resource type. Each setting has a rule: Fixed, Approved options, Derived or Constrained. Infrastructure is not set here: the application’s CI/CD profile supplies it. |
| Plugins | Kong service only: the plugins and their configuration as JSON, without credentials. |

## Step-by-step guide

1. On Development templates, choose the resource type tab, then Create template.
2. Name the template and describe it under Template information.
3. Give the API specification, or for an MCP server choose the Server source.
4. Go through each settings section and choose the rule and values for each setting.
5. Choose Save draft. The draft is saved and you stay in the editor.
6. Choose Preview. ForgeSphere validates the draft and shows the settings and endpoints as developers will see them.
7. Choose Publish version and confirm. The version is published in the application’s catalog.

## Rules

| Rule | Meaning |
| --- | --- |
| Fixed | The template sets the value. A resource made from it cannot change it. |
| Approved options | The template lists the values allowed. The developer picks one of them in Step 7; nothing else is offered. |
| Derived | The value comes from the resource itself, such as its name, or from the application’s CI/CD profile and connector, such as the repository, the DEV database and the deployment target. |
| Constrained | The value is checked against a rule, such as a naming pattern, rather than set. |
| Secret references | Where a setting needs a key or client secret, the template holds only the name of the secret, such as a secret-manager path. The CI/CD profile resolves it at deployment. Templates never hold secret values. |

## Checks and troubleshooting

- Preview is offered only for a saved draft with no unsaved changes.
- If Preview fails, the message names the setting to fix.
- Enter key and secret settings as references only; the value is resolved by the CI/CD profile at deployment.

## Related guides

- Development templates (`/docs/management/development-templates`)