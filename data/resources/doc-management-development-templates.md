# Development templates

*ForgeSphere documentation · Workflows · `/docs/management/development-templates`*

Development templates are published, versioned starting points for new resources of one application: a microservice, an Apigee proxy, a Kong service or an MCP server. Each holds an API specification or server source and the development settings a new resource starts with.

## Overview

Development templates are published, versioned starting points for new resources of one application: a microservice, an Apigee proxy, a Kong service or an MCP server. Each holds an API specification or server source and the development settings a new resource starts with.

Teams building many similar services keep repeating the same Step 7 settings and the same contract shape. A template lets the application owner decide them once, with the choices developers may still make, so a new resource can reach its first DEV deployment in minutes.

## How a template reaches a resource

*Figure: How a template reaches a resource*
- Template owner → ForgeSphere: Save a draft
- Template owner → ForgeSphere: Preview: validate the draft
- Template owner → ForgeSphere: Publish a version
- Developer → ForgeSphere: Step 1: choose Template and a version
- ForgeSphere → Developer: Pin it, fill Step 7 and go to DEV
- Developer → ForgeSphere: Finish the deferred steps before promotion

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Resource type tabs | Microservice, Apigee proxy, Kong service and MCP server. Each has its own templates; the address keeps the tab as ?resourceType=. |
| Published, Drafts, Archived | The template groups. A badge shows the latest version and whether a draft is open. |
| Search templates | Searches names and descriptions. |
| Create template | Shown to people who can manage the application’s templates. |
| Legacy assignments | Microservice only: the older single-template assignment and upgrades of existing services. |

## Step-by-step guide

1. Select the application in the workspace, then open Management, Development templates.
2. Choose the resource type tab.
3. Open a template to see its versions, or choose Create template.

## Who can do what

- A template belongs to one application. Only resources of that application can use it.
- The application owner, an owner of its project or business unit, or an organization administrator can create, edit, publish and archive templates. Everyone else who can read the application can read its templates.
- Publishing a version leaves existing resources unchanged: each resource keeps the version it was made from.

## What a template holds, by resource type

| Resource type | Contents |
| --- | --- |
| Microservice | An OpenAPI specification and Spring Boot settings. Onboarding replaces the title, version and server base path for each API. |
| Apigee proxy | An OpenAPI specification, routing (host, port, path, SSL, target server), security policies (direction, inbound, outbound, standard and custom policies) and test assets. |
| Kong service | An OpenAPI specification, routing (host, port, path, SSL, upstream), runtime and revision, and Plugins with their configuration. Plugin configurations never contain credentials. |
| MCP server | A Server source, either an OpenAPI document whose operations become tools, or an MCP definition with its own tools, resources and prompts; and the Step 7 settings: language and runtime, transport, protocol version, authentication and the target API. |

## Rules

| Rule | Meaning |
| --- | --- |
| Fixed | The template sets the value. A resource made from it cannot change it. |
| Approved options | The template lists the values allowed. The developer picks one of them in Step 7; nothing else is offered. |
| Derived | The value comes from the resource itself, such as its name, or from the application’s CI/CD profile and connector, such as the repository, the DEV database and the deployment target. |
| Constrained | The value is checked against a rule, such as a naming pattern, rather than set. |
| Secret references | Where a setting needs a key or client secret, the template holds only the name of the secret, such as a secret-manager path. The CI/CD profile resolves it at deployment. Templates never hold secret values. |

## Checks and troubleshooting

- If the page asks you to select an application, choose one in the workspace first.
- An archived template keeps its published versions but cannot be edited or chosen for new resources.

## Related guides

- Create a template (`/docs/management/development-templates/new`)
- Create a resource from a template (`/docs/lifecycle/create-from-template`)