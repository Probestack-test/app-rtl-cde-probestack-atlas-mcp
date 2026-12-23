# Create a resource from a template

*ForgeSphere documentation · Lifecycle · `/docs/lifecycle/create-from-template`*

A microservice, Apigee proxy, Kong service or MCP server can start from a published development template of its application. The template supplies the specification or server source and the Step 7 settings, so the first DEV deployment needs only a name and the CI/CD setup.

## Overview

A microservice, Apigee proxy, Kong service or MCP server can start from a published development template of its application. The template supplies the specification or server source and the Step 7 settings, so the first DEV deployment needs only a name and the CI/CD setup.

Requirements, design, validation, mock and contract work take time. With a template they can wait: the resource goes to DEV first, and the skipped steps are completed before it is promoted beyond DEV.

## The template route

*Figure: The template route*
- Step 1: choose Template: Pick a published template and its version; preview it first.
- Name it: API name, base path and version, or server name and version for MCP.
- Step 7: generate and deploy to DEV: Settings are filled from the template; approved options are chosen here.
- Finish the deferred steps: Requirements, design, validation, mock and contract.
- Promote beyond DEV: Only after the deferred steps and the contract approval.

## Before you start

- Templates are offered only for a new draft during onboarding, by someone with write access, in an application that has published templates.
- They are not offered for migrated resources, or for a ForgeSphere Gateway API, an Apigee shared flow or a function.

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Template list | The published templates of the application for this resource type, with their name, version, description and short facts. A fact marked DEV only reads: “DEV only. Complete the deferred workflow and contract before promotion.” |
| Preview | Everything the template holds: its version, what a new resource starts with, the promotion rule, and its OpenAPI specification or, for an MCP definition, its tools, resources and prompts. Use it from the preview to choose it. |
| API name, Base path, API version | Microservice and gateway kinds. The API name is also the resource name; use a unique name and base path in the application. |
| Server name, Server version | MCP server. The server name also names its repository and package; clients connect on the template’s MCP path. |

## Step-by-step guide

1. Start onboarding a new resource from its catalog and select the application.
2. In Step 1 choose Template. A dialog shows the route, Onboarding to Generation & Deployment, DEV only, and the steps skipped for the first DEV deployment. Choose Choose template.
3. Pick a template, using Preview to read it first.
4. Enter the name, base path and version, or the server name and version.
5. Set the CI/CD context and continue. The template and the resource identity are locked from now on.
6. Go to Generation & Deployment. Its settings are filled from the template: fixed values are locked, approved options offer only the allowed values, and derived values come from the CI/CD profile and connector.
7. Generate and deploy to DEV.
8. Use Continue deferred steps in the DEV only banner to complete the skipped steps and get the contract approved before promotion.

## What the template locks or fills

- The template, its version and the application are locked to the resource.
- The API name, base path and version, or the MCP server name and version, are locked when you continue.
- The specification or server source comes from the template. An MCP server made from a template keeps its template’s source; in Step 3 only Create, editing that definition, is offered.
- Step 7 settings are saved for you: server metadata, runtime, security and logging, and tools and tests. Infrastructure comes from the DEV profile of the CI/CD setup.
- For a microservice, the framework and language come from the template.

## Deferred steps and the release gate

- Requirements, design, validation, mock and contract are deferred. They can be opened at any time, and the workflow lets you reach Step 7 before them.
- From Step 7 on, a banner reads “DEV only. Complete the deferred steps and contract approval before promotion.” with Continue deferred steps.
- Until every deferred step is completed or skipped, the last step of the workflow stays out of reach.
- Contract approval cannot be skipped for a resource made from a template.

## How each resource type differs

| Resource type | What the template gives |
| --- | --- |
| Microservice | Offered beside the frameworks in Technology Framework. Gives the OpenAPI specification and the Spring Boot Step 7 settings. The DEV deployment target must be a DEV target, and the DEV database comes from the CI/CD profile. |
| Apigee proxy | Gives the specification, the proxy name from the API name, routing with the target server, the security policies and the test assets. |
| Kong service | Gives the specification, the bundle name from the API name, runtime and revision, routing with the upstream, and the plugins. The control plane comes from the connector and the DEV environment from the CI/CD profile. |
| MCP server | Gives an OpenAPI source or its own MCP definition, and the language, runtime, transport, protocol version and authentication. If the template names an identity provider connection, that connection must be tested under Connectors. |

## Checks and troubleshooting

- If Template is disabled, the reason is shown beside it, such as no write access or a resource that is not a new draft.
- If the template list cannot be loaded, use Retry; if it is empty, the application has no published template of this type.
- An MCP template that names an identity provider connection fails to apply until that connection is available; ask its owner to test it under Connectors, or choose another template.

## Related guides

- Development templates (`/docs/management/development-templates`)
- Microservice onboarding (`/docs/resources/microservice/onboarding`)
- MCP onboarding (`/docs/resources/mcp/onboarding`)