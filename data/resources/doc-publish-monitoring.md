# Gateway monitoring

*ForgeSphere documentation · Monitoring · `/docs/publish/monitoring`*

Inspect traffic, reliability, and latency for connected gateways, with separate Apigee and Kong monitoring contexts.

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Resource type | Select Apigee Proxy or Kong Gateway Service for the implemented monitoring integrations. |
| Scope | Choose the provider profile and runtime context. |
| Time range | Compare metrics within the same interval and scope. |

## Step-by-step guide

1. Select the resource type.
2. Choose its profile and runtime context.
3. Set the desired service or proxy filter and time range.
4. Review traffic, errors, and latency together.

## Checks and troubleshooting

- Other resource-type monitoring entries are planned placeholders until their data source is connected.
- Empty analytics can reflect scope, data availability, or an integration error.

## Related guides

- Apigee monitoring (`/docs/publish/monitoring?resourceType=apigee-proxy`)
- Kong monitoring (`/docs/publish/monitoring?resourceType=kong-gateway-service`)