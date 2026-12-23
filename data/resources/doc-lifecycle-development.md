# API Development

*ForgeSphere documentation · Lifecycle · `/docs/lifecycle/development`*

Framework, source control, infrastructure, and pipeline setup.

## Shared purpose

Framework, source control, infrastructure, and pipeline setup.

Read this topic once, then choose a resource below for its applicable controls and implementation details. Only resource types with this documented operation are included.

## Resource-specific guide

### Microservice (Microservice)

#### Configure the implementation

API Development turns the selected contract and implementation settings into development artifacts. Work through the six sections, then review generation and delivery results before moving to test preparation.

#### Development sections

| Section | What to review |
| --- | --- |
| Metadata | Contract and project identity, naming, and the implementation configuration offered by the page. |
| Infrastructure | Runtime, persistence, source-control context, and the available cloud configuration. |
| Runtime quality | Resilience and observability options for the service. |
| Security & logging | Protection controls and audit output. |
| Integrations & tests | Client integrations and generated test configuration. |
| Providers & consumers | Ownership, consumer context, and delivery configuration. |

#### Generate and inspect development output

1. Confirm the contract and the resource identity in Metadata.
2. Complete the runtime and infrastructure configuration.
3. Review resilience, observability, security, logging, and test choices with the responsible team.
4. Confirm providers, consumers, source control, and delivery settings.
5. Save the configuration and start the available generation action.
6. Monitor generation progress, inspect the artifact summary, and confirm the repository and delivery results.

#### Link to a development section

Development uses the developmentSection query parameter to select its internal section. When documentation is opened from a resource page, the return link retains the resource and its query context.

| Section | Query value |
| --- | --- |
| Metadata | metadata |
| Infrastructure | infrastructure |
| Runtime quality | runtime |
| Security & logging | securityLogging |
| Integrations & tests | integrationsTesting |
| Providers & consumers | parties |

#### Resolve generation or delivery issues

- If saving fails, resolve the reported field or service error before starting another run.
- If source control is unavailable, verify the selected connector and branch.
- If generation succeeds but delivery fails, inspect the delivery error separately; generated artifacts do not prove deployment success.
- After changing the contract or runtime options, review whether the generated output needs to be refreshed.

### Apigee Proxy (Apigee Proxy)

#### Build an Apigee proxy

Proxy Development brings together the proxy bundle, policies, target configuration, source control, and delivery. Review how the selected API contract is represented in the proxy before deploying it.

| Area | Review focus |
| --- | --- |
| Proxy bundle | Proxy identity and generated artifacts. |
| Policies | Request and response processing and the intended security behavior. |
| Targets | The upstream endpoint and target configuration. |
| Source control | Repository and branch for the proxy artifacts. |
| Delivery | The intended Apigee runtime and deployment result. |

#### Review generated output and delivery

1. Confirm the application and gateway context.
2. Review the resource-specific configuration before generation or submission.
3. Inspect the generated bundle or manifest and its source-control destination.
4. Review the delivery status and any reported error.
5. Continue through the available review steps and inspect deployment history for the runtime outcome.

> **Gateway configuration is environment-specific:** Verify the selected organization, environment, profile, or runtime before a delivery action. A successful generation is not proof that the target gateway accepted the deployment.

### Apigee Shared Flow (Apigee Shared Flow)

#### Develop reusable gateway behavior

Shared Flow Development prepares reusable policies for an Apigee runtime. Shared flows have a shorter lifecycle: Onboarding, Shared Flow Development, Code Review, and Complete. They do not expose the full API-contract workflow of a proxy.

- Review the reusable policies and their intended execution context.
- Confirm the target Apigee runtime and delivery settings.
- Inspect source-control changes before completing the code review.

#### Review generated output and delivery

1. Confirm the application and gateway context.
2. Review the resource-specific configuration before generation or submission.
3. Inspect the generated bundle or manifest and its source-control destination.
4. Review the delivery status and any reported error.
5. Continue through the available review steps and inspect deployment history for the runtime outcome.

> **Gateway configuration is environment-specific:** Verify the selected organization, environment, profile, or runtime before a delivery action. A successful generation is not proof that the target gateway accepted the deployment.

### Kong Gateway Service (Kong Gateway Service)

#### Configure a Kong gateway service

Gateway Development manages Kong services, routes, plugins, source control, and delivery. The service identifies the upstream, routes describe how traffic reaches it, and plugins provide the configured gateway behavior.

| Element | Review focus |
| --- | --- |
| Service | Upstream address and connection configuration. |
| Routes | Request matching and intended entry points. |
| Plugins | Configured behavior and its scope. |
| Delivery | The selected Kong connection and deployment outcome. |

#### Review generated output and delivery

1. Confirm the application and gateway context.
2. Review the resource-specific configuration before generation or submission.
3. Inspect the generated bundle or manifest and its source-control destination.
4. Review the delivery status and any reported error.
5. Continue through the available review steps and inspect deployment history for the runtime outcome.

> **Gateway configuration is environment-specific:** Verify the selected organization, environment, profile, or runtime before a delivery action. A successful generation is not proof that the target gateway accepted the deployment.

### ForgeSphere Gateway API (ForgeSphere Gateway API)

#### Develop a ForgeSphere gateway API

Gateway Development prepares gateway manifests and policies for the ForgeSphere runtime, with source-control and delivery configuration. Review the generated API representation against the selected contract.

- Verify the gateway manifest and resource identity.
- Review policy behavior and upstream configuration.
- Confirm the source-control and delivery destination.

#### Review generated output and delivery

1. Confirm the application and gateway context.
2. Review the resource-specific configuration before generation or submission.
3. Inspect the generated bundle or manifest and its source-control destination.
4. Review the delivery status and any reported error.
5. Continue through the available review steps and inspect deployment history for the runtime outcome.

> **Gateway configuration is environment-specific:** Verify the selected organization, environment, profile, or runtime before a delivery action. A successful generation is not proof that the target gateway accepted the deployment.

### ForgeSphere Function (ForgeSphere Function)

#### Develop a ForgeSphere function

Function Development prepares reusable handlers for the ForgeSphere runtime. Its lifecycle consists of Onboarding, Function Development, Code Review, and Complete.

- Review the handler implementation and expected inputs and outputs.
- Confirm the ForgeSphere runtime configuration.
- Inspect the source-control changes and delivery result.

#### Review generated output and delivery

1. Confirm the application and gateway context.
2. Review the resource-specific configuration before generation or submission.
3. Inspect the generated bundle or manifest and its source-control destination.
4. Review the delivery status and any reported error.
5. Continue through the available review steps and inspect deployment history for the runtime outcome.

> **Gateway configuration is environment-specific:** Verify the selected organization, environment, profile, or runtime before a delivery action. A successful generation is not proof that the target gateway accepted the deployment.

### MCP Server (MCP Server)

#### Generate and deploy the server

Generation & Deployment configures the server built from the saved MCP definition, then generates the bundle, or generates it, pushes it to the repository and follows the development deployment pipeline. Settings are grouped in six sections: Server metadata, Infrastructure, Runtime and target API, Security & logging, Tools & tests, and Providers & consumers.

#### Server metadata and language

| Option | Available choices |
| --- | --- |
| Language | TypeScript (Node.js 22 or 20), Python (3.12 or 3.11) or Java (21 or 17). |
| Transport | Streamable HTTP, stdio, or HTTP + stdio. Java runs over Streamable HTTP only. |
| MCP protocol version | 2026-07-28 (recommended) or 2025-06-18 (legacy HTTP). Keys and credentials made in ForgeSphere need 2026-07-28. |
| Identity | Server name (also the repository and package name), display name, version, MCP path and description. |

> **From a template:** A server made from a development template shows the template’s values: fixed ones are locked and approved options offer only the allowed values.

#### Infrastructure and target API

Infrastructure shows source control and cloud context, with Cloud Run or GKE as the deployment target. Runtime and target API points the server at the API its tools call: leave the Target API URL empty to use the server URL from the specification.

| Setting | Behaviour |
| --- | --- |
| Authentication to the target API | None, API key, or OAuth client credentials. Credential from ForgeSphere gives the server the Apigee app or microservice client at runtime; off, the deployment supplies it from secret references. |
| Secret reference | A reference only, such as a secret-manager path. The CI/CD profile resolves the value at deployment; no key is stored in the design or bundle. |
| Extra headers | A secret from the environment, a fixed value, or a correlation id per call. |
| Resiliency and observability | Timeouts, retry, circuit breaker, health checks, metrics, a Prometheus endpoint and distributed tracing; central exception handling. |

#### Security and logging

| Server authentication | Behaviour |
| --- | --- |
| OAuth 2.0 resource server | Leave the JWKS URL empty for self-issued OAuth, or set it, or choose an identity provider connection, to validate tokens from your own authorization server. Resource URL, issuer, audience, scopes and introspection URL can be set. |
| API key | Clients send the key in the configured header. Keys made in ForgeSphere are managed on the server’s Credentials page, per environment; off, the deployment supplies them from a secret reference. |
| None (development/stdio) | Allowed for stdio, or for explicitly non-production HTTP development. Deploying needs a repository variable set first. |

> **Protect credentials:** No key or secret value is stored in the design. Share connection details through your team’s approved credential process, not in documentation or tickets.

#### Tools, tests and delivery

1. Choose the tools and capabilities the client can use.
2. Choose the test assets: unit tests, MCP protocol tests, and the Positive, Negative and Performance categories. Performance tests are generated only for protocol 2025-06-18.
3. Confirm the providers and consumers.
4. Save every section, then generate. The pipeline generates the server, commits and pushes it, starts GitHub Actions, builds, runs tests and checks, publishes the container image and deploys it.
5. Inspect the generated summary: repository, branch, version, files, and the build and delivery profile. Download the server archive or the server.json manifest.

#### Not possible yet

- Publishing the package to npm, PyPI or Maven Central.
- Submitting to the official MCP Registry from ForgeSphere: the manifest can be downloaded, but submission needs the official publisher CLI.

#### Open a specific development section

The developmentSection query values are metadata, infrastructure, runtime, securityLogging, integrationsTesting and parties. Contextual documentation links preserve them.