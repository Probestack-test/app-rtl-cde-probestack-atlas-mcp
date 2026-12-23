# Create a version

*ForgeSphere documentation · Lifecycle · `/docs/lifecycle/version`*

Start a versioning operation from an existing resource while retaining its source relationship.

## Shared purpose

Start a versioning operation from an existing resource while retaining its source relationship.

Read this topic once, then choose a resource below for its applicable controls and implementation details. Only resource types with this documented operation are included.

## The same for every resource type

### Microservice, Apigee Proxy, Shared Flow, Kong, Gateway API, Function, MCP (Microservice, Apigee Proxy, Shared Flow, Kong, Gateway API, Function, MCP)

#### Create a version

Start a versioning operation from an existing resource while retaining its source relationship.

Start from an existing resource so the application can load the correct context. If you opened this guide from that resource, Open in platform returns to its concrete route.

#### Step-by-step guide

1. Choose Version from the source resource’s available actions.
2. Review the source resource and the new version configuration.
3. Provide the required values and submit the versioning operation.
4. Inspect the result and verify the new version before continuing its lifecycle.

#### Verify the outcome

- Confirm that the operation refers to the intended application, resource, and version.
- Read the returned state or error before assuming the operation completed.
- Check downstream testing, review, and delivery evidence when an operation changes source or configuration.