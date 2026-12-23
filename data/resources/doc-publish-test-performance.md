# Load testing

*ForgeSphere documentation · Testing · `/docs/publish/test/performance`*

Configure a performance test for the selected resource and inspect throughput, errors, and latency.

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Test configuration | Review the workload inputs offered for the selected target. |
| Target and authorization | Verify the environment and required credentials. |
| Metrics | Total requests, requests per second, error rate, average latency, p95, and p99 latency. |

## Step-by-step guide

1. Choose the target resource and environment.
2. Set the workload parameters within the agreed capacity for that environment.
3. Start the test and monitor its execution.
4. Inspect error rate and tail latency alongside throughput.
5. Compare results using the same target and workload configuration.

## Checks and troubleshooting

- Confirm authorization to generate load on the selected environment.
- Do not interpret zero or unavailable metrics as a successful run.
- Latency percentiles are meaningful only with the associated workload and errors.