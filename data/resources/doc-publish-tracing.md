# Request tracing

*ForgeSphere documentation · Tracing · `/docs/publish/tracing`*

Investigate individual requests and captured execution traces in the implemented Kong tracing workspace.

## A request, from the entry point to its trace

*Figure: A request, from the entry point to its trace*
- Kong gateway | Client → Gateway: Send request
- Kong gateway | Gateway → Service: Forward to the service
- Kong gateway | Service → Gateway: Response
- Kong gateway | Gateway → Client: Return the response
- Kong gateway | Gateway → Trace: Request log and captured trace
- Kong gateway | You → Trace: Filter the logs, open the request
- Kong gateway | Trace → You: Details and span waterfall
- Microservice | Client → Service: Send request
- Microservice | Service → Database: Query the data
- Microservice | Database → Service: Rows returned
- Microservice | Service → Client: Return the response
- Microservice | Service → Trace: Spans for each step
- Microservice | You → Trace: Open the trace
- Microservice | Trace → You: Span waterfall
- Apigee proxy | Client → Apigee proxy: Send request
- Apigee proxy | Apigee proxy → Backend: Run policies, call the target
- Apigee proxy | Backend → Apigee proxy: Response
- Apigee proxy | Apigee proxy → Client: Return the response
- Apigee proxy | Apigee proxy → Trace: Debug session trace
- Apigee proxy | You → Trace: Open the session
- Apigee proxy | Trace → You: Policy and target timing
- MCP server | AI client → MCP server: Call a tool
- MCP server | MCP server → Tool API: Invoke the API
- MCP server | Tool API → MCP server: Result
- MCP server | MCP server → AI client: Return the tool result
- MCP server | MCP server → Trace: Log the call
- MCP server | You → Trace: Open the trace
- MCP server | Trace → You: Call timing

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Kong profile and control plane | Choose the source of request logs and traces. |
| Service and time range | Narrow the investigation. |
| Request logs | Find individual requests and inspect their details. |
| Debug captures | Start or inspect capture sessions and their traces. |

## Step-by-step guide

1. Select Kong Gateway Service and the runtime scope.
2. Filter request logs by the relevant request criteria.
3. Open a request or inspect a capture session.
4. Follow the trace execution and span waterfall to investigate latency or errors.

## Checks and troubleshooting

- Other resource-type tracing views currently display placeholders.
- Captured data can contain sensitive request information; share only the evidence appropriate to the investigation.

## Related guides

- Request details (`/docs/publish/tracing/requests/request`)
- Trace execution (`/docs/publish/tracing/sessions/session/traces/trace`)