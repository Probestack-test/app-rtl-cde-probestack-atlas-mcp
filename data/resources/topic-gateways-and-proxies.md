# Gateways and proxies

ForgeSphere manages API gateway resources on Apigee, Kong and its own gateway with the same contract-first lifecycle as services: Apigee proxies and shared flows, Kong gateway services, ForgeSphere gateway APIs and functions.

## The gateway resource types

| Type | Use it for |
| --- | --- |
| Apigee Proxy | Putting an Apigee proxy in front of a back end, with routing, security policies and tests. |
| Apigee Shared Flow | Policies many Apigee proxies reuse. |
| Kong Gateway Service | A Kong service with its routes and plugins, on a Kong Konnect control plane. |
| ForgeSphere Gateway API | An API on ForgeSphere’s own gateway, with contract, policies and delivery. |
| ForgeSphere Function | A reusable handler for the ForgeSphere gateway. |

## Around them

- Gateway configuration pages for Apigee, the Kong builder and ForgeSphere gateway configuration.
- Gateway monitoring for Apigee and Kong traffic, and request tracing for Kong.
- Migration of existing Apigee proxies and Kong Konnect services into ForgeSphere.

**In ForgeSphere:** documentation at `/docs/resources/apigee-proxy`; the page itself opens from there with Open in platform.

**Related topics:** Resource types (`resource-types`), Apigee proxy or Kong service (`compare-apigee-kong`), Migration into ForgeSphere (`migration-overview`)