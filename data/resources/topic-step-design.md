# Step 3: API design

Choose the contract the resource will keep: an OpenAPI specification for a microservice or gateway resource, an MCP Server Definition for an MCP server. The selected contract feeds validation, the mock and development.

## What to do

1. In the specifications card, choose Import from Local, Import from URL, Create or, for APIs, Generate with AI.
2. Under Select API Spec (or Select MCP Spec) choose the contract from Imported Specs, Spec Library, SwaggerHub (APIs only) or ForgeCatalog.
3. Inspect operations, parameters, request bodies, responses and security definitions, and resolve differences with the requirements.
4. Continue to validation.

## Contract review checklist

- Operations: present and named consistently.
- Requests: required inputs, types and constraints explicit.
- Responses: success and failure responses documented.
- Security: declarations match the intended access model.
- Compatibility: whether existing consumers must change.

## When the design changes

Validation, mock and approval must be redone for the new contract; earlier results do not carry over.

**In ForgeSphere:** documentation at `/docs/lifecycle/design`; the page itself opens from there with Open in platform.

**Related topics:** Bringing in or building a specification (`spec-sources`), The OpenAPI and MCP designers (`designers`), Step 4: Design validation (`step-validation`)