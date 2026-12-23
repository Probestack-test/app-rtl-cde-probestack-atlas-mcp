# Trace execution

*ForgeSphere documentation · Tracing · `/docs/publish/tracing/sessions/session/traces/trace`*

Inspect a trace captured within a debug session and follow the span waterfall.

## Where the time went in one request

*Figure: Where the time went in one request*
- Kong gateway | Request received: The gateway accepts the request
- Kong gateway | Authentication: The credentials are checked
- Kong gateway | Rate limiting: The caller is checked against its limit
- Kong gateway | Upstream service: The gateway waits for the service to answer
- Kong gateway | Response transform: The response is shaped before it is returned
- Kong gateway | Response sent: The answer goes back to the client
- Microservice | Request received: The service accepts the request
- Microservice | Validation: The input is validated
- Microservice | Business logic: The handler runs
- Microservice | Database query: The service waits for the data
- Microservice | Serialization: The response body is built
- Microservice | Response sent: The answer goes back to the client
- Apigee proxy | Verify API key: The key is checked
- Apigee proxy | Quota check: The caller is checked against its quota
- Apigee proxy | Target endpoint: The proxy waits for the backend
- Apigee proxy | Response policies: The response is shaped before it is returned
- MCP server | Tool call received: The server accepts the call
- MCP server | Input validation: The arguments are checked against the tool schema
- MCP server | Downstream API call: The server waits for the API behind the tool
- MCP server | Result formatting: The API response becomes a tool result
- MCP server | Result sent: The result goes back to the client

## Step-by-step guide

1. Open a captured trace from its session.
2. Verify the session and trace context.
3. Review the span waterfall and individual execution details.
4. Correlate the longest or failed spans with the original request.

## Checks and troubleshooting

- A trace describes the captured execution, not all traffic to the service.
- Check capture-session scope if expected requests are absent.