# API test workspace

*ForgeSphere documentation · Testing · `/docs/publish/test`*

Select a resource and endpoint, configure a request, and inspect its response in the API request workbench.

## One request in the workbench

*Figure: One request in the workbench*
- You → Test workspace: Choose resource, endpoint and inputs
- Test workspace → Resource: Send the request
- Resource → Test workspace: Respond
- Test workspace → You: Status, headers and body
- Test workspace → You: Execution kept in History

## Where the time of a request goes

*Figure: Where the time of a request goes*
- Prepare request: The URL, headers, authorization and body are put together
- DNS lookup: The host name is resolved to an address
- TCP connect: A connection to the host is opened
- TLS handshake: The connection is secured. It takes no time when the URL is plain HTTP
- Send request: The request goes out to the host
- Wait for first byte: The service works on the request and starts to answer
- Download response: The rest of the response is received
- Test script: Your assertions run against the response

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Resource type and navigator | Choose the resource and available operation. |
| HTTP method and request URL | Confirm the destination and operation before sending. |
| Parameters, headers, authorization, and body | Supply the inputs required by the selected request. |
| Response | Inspect status, headers, and body; use the response-copy action when needed. |

## Step-by-step guide

1. Choose a resource type and resource.
2. Select an endpoint or operation.
3. Review its method, URL, inputs, and authorization.
4. Send the request and inspect the returned response.
5. Use History to inspect previous executions.

## Checks and troubleshooting

- A successful HTTP transport response does not prove the business result is correct.
- Check the selected environment and credentials before troubleshooting an unexpected response.

## Related guides

- Collection runs (`/docs/publish/test/collection-run`)
- Load testing (`/docs/publish/test/performance`)