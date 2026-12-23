# Development templates

A development template is a published, versioned starting point for new resources of one application: a microservice, an Apigee proxy, a Kong service or an MCP server. It supplies the specification or server source and the development settings, so a first DEV deployment needs only a name and the CI/CD setup.

## Why they exist

Teams building many similar services repeat the same development settings and contract shape. A template lets the application owner decide them once, with the choices developers may still make.

## The template route

1. Choose Template in the first step of a new resource and pick a published template and version.
2. Name the resource.
3. Generate and deploy to DEV with the template’s settings.
4. Finish the deferred steps: requirements, design, validation, mock and contract.
5. Promote beyond DEV.

**In ForgeSphere:** documentation at `/docs/management/development-templates`; the page itself opens from there with Open in platform.

**Related topics:** Using and managing development templates (`development-templates`), From onboarding to deployment (`resource-journey`), Getting started with ForgeSphere (`getting-started`)