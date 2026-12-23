# The OpenAPI and MCP designers

Create builds a specification inside the design step: the OpenAPI designer for APIs, the MCP designer for MCP servers. The result is listed under Imported Specs and selected for the design.

## A small API from scratch

1. In API Design, slide the switch to Create.
2. Give the API a title and version.
3. Add a path such as /orders with a GET operation and a 200 response.
4. Choose Save & Continue; the specification is added to Imported Specs and selected.
5. Choose Next to validate it.

## An MCP server

In Step 2 choose New MCP Definition, then use the MCP designer to define tools, resources and prompts and how each one runs. The MCP design guide in ForgeSphere has the full walkthrough.

## On each specification card

- View opens it read only.
- Edit opens it in the designer.
- Promote sends it to the Spec Library for an administrator to review and publish.

**In ForgeSphere:** documentation at `/docs/resources/mcp/design`; the page itself opens from there with Open in platform.

**Related topics:** Bringing in or building a specification (`spec-sources`), Step 3: API design (`step-design`), Specification library and data models (`spec-library`)