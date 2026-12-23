# Apigee proxy or Kong service

Both are full contract-first lifecycles in ForgeSphere; the choice usually follows the gateway your organisation already runs.

## Choosing

- Use an Apigee proxy when your APIs run on Apigee X: ForgeSphere manages routing to the target server, security policies and test assets.
- Use a Kong gateway service when you run Kong Konnect: ForgeSphere manages the service bundle, routes, upstream and plugins.
- Use an Apigee shared flow for policies several Apigee proxies share.
- Use the compare tool for a side-by-side table.

**In ForgeSphere:** documentation at `/docs/resources/kong-gateway-service`; the page itself opens from there with Open in platform.

**Related topics:** Gateways and proxies (`gateways-and-proxies`)