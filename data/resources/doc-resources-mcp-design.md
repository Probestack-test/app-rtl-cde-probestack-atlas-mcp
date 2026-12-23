# MCP Server: MCP Specification Designer

*ForgeSphere documentation · MCP · `/docs/resources/mcp/design`*

Selected source contract and protocol settings.

## Bring in or build the MCP definition

Already have an MCP Server Definition? Import it from a file or a link and carry on. Don’t have one? Build it here in the MCP designer, step by step, and move on.

The MCP Design Specifications card offers Import from Local (YAML or JSON, up to 10 MB), Import from URL (a public https link) and Create. Generate with AI is not offered for MCP. A server made from a template keeps its template’s source, so only Create, editing that definition, is offered. When you come back, the card opens on the way the definition came in.

- Bring in or build a specification (`/docs/lifecycle/specification-source`)

## Select MCP Spec

Under the card, Select MCP Spec lists Imported Specs, Spec Library and ForgeCatalog. In ForgeCatalog the format starts on MCP and only MCP entries can be imported. Choose one to open it in the designer. View opens the current draft read only, View OpenAPI shows the document a server built from an API is made from, and Promote to Spec Library sends the definition for review or publishes it.

## The MCP designer

Edit, View, or clicking a specification opens the designer full screen; View is read only. Inline in Create, Full screen enlarges it.

| Part | What it does |
| --- | --- |
| Left list | Server, Tools, Resources, Resource templates and Prompts, with a search. The + beside Tools adds a blank tool to fill in by hand. |
| Form in the middle | The chosen item. Server details: display name, server name, version, description, transport (Streamable HTTP, stdio, HTTP + stdio) and protocol target (2026-07-28 current, 2025-06-18 legacy). A tool: name, title, description, input parameters, how it runs, structured output and behaviour. |
| Source on the right | The definition as YAML or JSON, editable, and JSON-RPC: read only, what an MCP client receives from the server. Choosing an item highlights it in Source. Hide source or Show source; drag the edges to resize the panels. |
| Review changes | A summary of changes and a line-by-line comparison with the saved definition. |
| Reset and Save changes | Reset brings back the last saved definition; Save changes saves it. |

## Add a tool and Browse ready-made tools

Browse ready-made tools opens Add a tool, which searches every kind of tool at once. Each kind says what it needs before you add it, and you can change everything later.

| Kind | How the tool runs |
| --- | --- |
| HTTP call | Calls one operation of the source API, or of a REST API; method, path, query, headers and body. The base URL is set in Step 7. |
| Built-in | The current time, a fixed text, a template with {{argument}} placeholders, or an echo of one argument. |
| Your own code | A handler file in the server’s language, written into the generated project as it is. Say whether it only reads. |
| Database | One SQL statement on a PostgreSQL connection named where the server runs, such as ORDERS_DB. It starts read-only; the login is never in the design. |
| Connector | A ready-made call to a well-known service, by provider and operation. |
| Ready-made | Tools from the Gallery that run inside the server you build; their keys are given where the server runs. Vendor-hosted servers are not built in: they are added from the Gallery instead. |

## Tool classes

Under Behaviour, a tool says whether it Only reads, Deletes or overwrites, is Safe to repeat and Reaches outside systems. Where nothing is said, ForgeSphere works it out from how the tool runs: a built-in only reads; a database statement reads when it is read-only; an HTTP call reads on GET or HEAD and deletes on DELETE; your own code says nothing until you do. A ready-made tool’s behaviour is set by the Gallery.

MCP Access classifies each tool from this as Read, Change, or Delete or overwrite; the server’s owner can set High risk there. An agent limited to read tools can use only tools classified as Read, and a tool nobody classified counts as a change.

## Walkthrough: a server with two tools from scratch

1. In Step 2, choose New MCP Definition and save.
2. In Step 3, slide the card to Create.
3. Under Server, give a display name, a server name in lowercase letters, digits and hyphens, and a version such as 1.0.0.
4. Choose + beside Tools. Name it get_time, describe it, and under how the tool runs choose Built-in, the current time.
5. Choose + again. Name it greet, add an input parameter name, and choose Built-in, a template such as Hello {{name}}, welcome.
6. Check the JSON-RPC view to see what a client receives, then Save changes.
7. Choose Next to validate the definition.

## Checks

- If no Step 2 source is selected, go back to Step 2 and choose one.
- Leaving or opening another definition with unsaved changes asks you first; unsaved changes are lost.
- A tool that calls a path not in the source contract blocks generation until it is changed in Design.

## Continue the lifecycle

- Onboarding (`/docs/resources/mcp/onboarding`): Application context, consumers, and connector readiness.
- MCP Behavior & Access (`/docs/resources/mcp/requirements`): Tool behavior, quality targets, and access controls.
- MCP Design Validation (`/docs/resources/mcp/validation`): Contract readiness and linting outcome.
- Mock Service (`/docs/resources/mcp/mock`): Mock provider identity and generation state.
- Contract Testing & Approval (`/docs/resources/mcp/contract`): Architect and consumer contract approvals.
- Generation & Deployment (`/docs/resources/mcp/development`): Generate the MCP bundle or generate/push it and follow the development deployment pipeline.
- Testing (`/docs/resources/mcp/testing`): MCP readiness, generated executable tests, execution results, and test coverage.
- Code Analysis (`/docs/resources/mcp/analysis`): Static analysis target, run state, and findings.
- Code Review & Release (`/docs/resources/mcp/review`): Raise and review the release pull request, then follow the release pipeline.
- Complete (`/docs/resources/mcp/completion`): Final lifecycle summary; connect, register consumers, and publish from MCP Catalog actions.