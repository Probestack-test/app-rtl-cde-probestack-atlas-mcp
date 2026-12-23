# Step 7: Development and generation

Turns the approved contract and the implementation settings into code: the service, proxy, gateway bundle or MCP server is generated, pushed to its repository and built by the delivery pipeline, with the first deployment to DEV.

## Microservice development sections

| Section | What you set |
| --- | --- |
| Metadata | Contract and project identity, naming and implementation choices. |
| Infrastructure | Runtime, persistence, source control and cloud context. |
| Runtime quality | Resilience and observability. |
| Security & logging | Protection controls and audit output. |
| Integrations & tests | Client integrations and generated tests. |
| Providers & consumers | Ownership, consumers and delivery settings. |

## MCP server generation and deployment

- Language: TypeScript, Python or Java; transport: Streamable HTTP, stdio, or both (Java runs over Streamable HTTP only).
- Target API and its authentication: none, an API key or OAuth client credentials, either from ForgeSphere or from secret references resolved at deployment. No key or secret is stored in the design.
- Security for clients: an OAuth 2.0 resource server, an API key managed on the server’s Credentials page, or none for development and stdio.
- Tools, test assets (unit, MCP protocol, positive, negative, performance) and providers and consumers; then generate. The pipeline commits, builds, tests, publishes the container image and deploys.

## Checks

- Resolve a reported field or service error before starting another run.
- Follow the generation progress and confirm the repository and delivery results.
- A resource from a template has its settings filled in: fixed values are locked and approved options offer only allowed values.

**In ForgeSphere:** documentation at `/docs/lifecycle/development`; the page itself opens from there with Open in platform.

**Related topics:** MCP Builder: generation, credentials, connecting and distribution (`mcp-builder`), CI/CD automation and connectors (`cicd-and-connectors`), Step 8: Test cases (`step-testing`)