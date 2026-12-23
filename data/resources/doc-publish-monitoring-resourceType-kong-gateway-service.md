# Kong monitoring

*ForgeSphere documentation · Monitoring · `/docs/publish/monitoring?resourceType=kong-gateway-service`*

Inspect Kong service and route analytics for a selected profile and control plane.

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Profile and control plane | Choose the connected Kong runtime scope. |
| Service | Filter to one service or All services. |
| Time range | 15 minutes, 1, 6, 12, or 24 hours, or 7 days. |
| Metrics | Requests, errors, error rate, average latency, p95 latency, and top services/routes. |

## Step-by-step guide

1. Select the Kong profile and control plane.
2. Choose the optional service filter.
3. Set the time range.
4. Review the summary and service/route breakdown.

## Checks and troubleshooting

- Use the same scope when comparing traffic and latency.
- Inspect request-level logs in Tracing when aggregate metrics need investigation.