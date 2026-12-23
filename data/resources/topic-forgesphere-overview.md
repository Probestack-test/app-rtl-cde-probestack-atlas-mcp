# What ForgeSphere is

ForgeSphere is ProbeStack’s lifecycle product for APIs, MCP servers and the AI agents that use them. It takes each resource from application onboarding and an agreed contract through generated code, tests, review and deployment, and keeps the evidence of every step in one place.

## In one sentence

ForgeSphere is one control plane that takes an API or MCP server from its first requirement to live traffic, with the contract, code, approvals, tests and deployments of each resource kept together under the application that owns it.

## What it manages

- Microservices built from an OpenAPI contract.
- Gateway resources: Apigee proxies and shared flows, Kong gateway services, ForgeSphere gateway APIs and functions.
- MCP servers, built from an existing API or from their own MCP definition.
- The way agents reach MCP servers, through MCP Access: who may call what, with which keys and limits, and a record of every call.

## How work is organised

Everything belongs to an application, which brings its business unit, owners and consumers. Each resource type has an explicit workflow of steps, such as design, validation, mock, contract approval, development, tests, code analysis and code review, and each step leaves evidence the next one relies on.

Around the lifecycle sit shared services: a specification library and linting rules, development templates, delivery profiles and connectors for CI/CD, approvals inboxes, deployment, testing, monitoring and tracing workspaces, and audit.

## Who uses it

| Role | Uses ForgeSphere to |
| --- | --- |
| Developers | Design or import a contract, generate a service or MCP server, and work through tests and review. |
| Architects and consumers | Review and approve contracts before code is written. |
| Platform teams | Set up connectors, delivery profiles, templates and workflows once for many teams. |
| Security and governance | Enforce linting rules, review evidence, approve third-party MCP servers and audit agent access. |
| Managers | See the portfolio, what is blocked and what is waiting for approval. |

**In ForgeSphere:** documentation at `/docs`; the page itself opens from there with Open in platform.

**Related topics:** Why ForgeSphere exists (`forgesphere-why`), Problems ForgeSphere solves (`forgesphere-problems`), ForgeSphere modules (`forgesphere-modules`), The API lifecycle in ForgeSphere (`api-lifecycle`), MCP Access (`mcp-access-overview`), Getting started with ForgeSphere (`getting-started`), Who uses ProbeStack and what each of them gets (`who-uses-probestack`)