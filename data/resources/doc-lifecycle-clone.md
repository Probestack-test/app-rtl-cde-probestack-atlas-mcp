# Clone a resource

*ForgeSphere documentation · Lifecycle · `/docs/lifecycle/clone`*

Create a separate resource using an existing resource as the starting point.

## Shared purpose

Create a separate resource using an existing resource as the starting point.

Read this topic once, then choose a resource below for its applicable controls and implementation details. Only resource types with this documented operation are included.

## The same for every resource type

### Microservice, Apigee Proxy, Shared Flow, Kong, Gateway API, Function, MCP (Microservice, Apigee Proxy, Shared Flow, Kong, Gateway API, Function, MCP)

#### Clone a resource

Create a separate resource using an existing resource as the starting point.

Start from an existing resource so the application can load the correct context. If you opened this guide from that resource, Open in platform returns to its concrete route.

#### Step-by-step guide

1. Choose Clone from the source resource’s available actions.
2. Verify the source identity and review the clone configuration.
3. Provide the required destination values and review the operation before submitting.
4. Monitor progress and inspect the resulting resource. Confirm its context before starting delivery.

#### Verify the outcome

- Confirm that the operation refers to the intended application, resource, and version.
- Read the returned state or error before assuming the operation completed.
- Check downstream testing, review, and delivery evidence when an operation changes source or configuration.