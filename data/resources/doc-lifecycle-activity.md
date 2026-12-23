# Resource activity

*ForgeSphere documentation · Lifecycle · `/docs/lifecycle/activity`*

Inspect resource activity to trace the work performed on an existing resource.

## Shared purpose

Inspect resource activity to trace the work performed on an existing resource.

Read this topic once, then choose a resource below for its applicable controls and implementation details. Only resource types with this documented operation are included.

## The same for every resource type

### Microservice, Apigee Proxy, Shared Flow, Kong, Gateway API, Function, MCP (Microservice, Apigee Proxy, Shared Flow, Kong, Gateway API, Function, MCP)

#### Resource activity

Inspect resource activity to trace the work performed on an existing resource.

Start from an existing resource so the application can load the correct context. If you opened this guide from that resource, Open in platform returns to its concrete route.

#### Step-by-step guide

1. Open the resource activity page from the available resource actions.
2. Review events and their context to locate the operation you are investigating.
3. Correlate the activity with the source-control or deployment evidence where available.

#### Verify the outcome

- Confirm that the operation refers to the intended application, resource, and version.
- Read the returned state or error before assuming the operation completed.
- Check downstream testing, review, and delivery evidence when an operation changes source or configuration.