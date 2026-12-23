# Using and managing development templates

How templates are created, versioned and published, what each holds per resource type, what a resource made from one locks and fills, and the DEV-only release gate.

## Managing templates

- Open Management, Development templates with the application selected, and choose the resource type tab.
- Create a template as a draft, preview it and publish its first version; edit a draft to publish the next version.
- The application owner, an owner of its project or business unit, or an organization administrator can create, edit, publish and archive templates; anyone who can read the application can read them.
- Publishing a version leaves existing resources unchanged.

## What a template holds

| Type | Holds |
| --- | --- |
| Microservice | An OpenAPI specification and Spring Boot settings. |
| Apigee proxy | A specification, routing to the target server, security policies and test assets. |
| Kong service | A specification, routing to the upstream, runtime and revision, and plugins (never credentials). |
| MCP server | An OpenAPI source or its own MCP definition, and the generation settings: language, runtime, transport, protocol version and authentication. |

## On a resource made from a template

- The template, its version, the application and the resource identity are locked once you continue.
- Development settings are filled in; fixed values are locked and approved options offer only allowed values.
- Requirements, design, validation, mock and contract are deferred; a DEV only banner offers Continue deferred steps.
- The last step stays out of reach until every deferred step is done, and contract approval cannot be skipped.
- Templates are not offered for migrated resources, ForgeSphere gateway APIs, shared flows or functions.

**In ForgeSphere:** documentation at `/docs/lifecycle/create-from-template`; the page itself opens from there with Open in platform.

**Related topics:** Development templates (`development-templates-overview`), Step 1: Onboarding a resource (`step-onboarding`), Step 7: Development and generation (`step-development`)