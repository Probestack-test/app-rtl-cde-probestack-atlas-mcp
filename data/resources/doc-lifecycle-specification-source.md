# Bring in or build a specification

*ForgeSphere documentation · Lifecycle · `/docs/lifecycle/specification-source`*

Already have a spec? Upload it or import it from a link and carry on. Don’t have one? Build it right here in ForgeSphere, step by step, and move on.

## Overview

Already have a spec? Upload it or import it from a link and carry on. Don’t have one? Build it right here in ForgeSphere, step by step, and move on.

Every resource is built from a contract: an OpenAPI specification for a microservice or gateway, and an MCP Server Definition for an MCP server. Teams arrive with very different starting points, so the design step offers one card with a way in for each of them, and remembers which one you used.

## Four ways in, one selected specification

*Figure: Four ways in, one selected specification*
- Import from Local: Drop a YAML or JSON file of up to 10 MB.
- Import from URL: Give a link to the file.
- Create: Build it in the designer, step by step.
- Generate with AI: Microservice and gateway designs only.
- Selected for the design: The result is listed under Select API Spec or Select MCP Spec and used by the next steps.

## The ways in

| Option | Purpose and usage |
| --- | --- |
| Import from Local | Drop a specification file or click to browse. YAML or JSON, at most 10 MB. For an MCP server the file must be a ForgeSphere MCP Server Definition, not an OpenAPI document. |
| Import from URL | A link to the file. An API design accepts an http or https link; an MCP design accepts a public https link only. |
| Create | Opens the designer in the card. For an API, the OpenAPI designer, saved with Save & Continue. For an MCP server, the MCP designer. |
| Generate with AI | API designs only. Give the API name, domain, version, output format and the functional and non-functional requirements; ForgeSphere drafts the specification from them and the requirements saved in Step 2, and opens an editable preview. Confirm it to use it, or discard it. MCP designs do not offer it. |
| Coming back later | The card opens on the way the specification came in: Local, URL or Create. |

## Step-by-step guide

1. Open the design step of your resource.
2. In the card at the top, slide the switch to the way you want: Import from Local, Import from URL, Create or, for an API, Generate with AI.
3. Import the file or link, build the specification in the designer, or confirm the generated draft.
4. Under the card, check that the specification is selected in Select API Spec or Select MCP Spec.
5. Go on to the next step.

## Select API Spec and Select MCP Spec

Under the card, every specification you can use is listed by where it comes from. Choosing one makes it the design’s specification. On each card, View opens it read only, Edit opens it in the designer, and Promote sends it to the Spec Library for an administrator to review and publish.

| List | What it holds |
| --- | --- |
| Imported Specs | Specifications imported or created for this resource. |
| Spec Library | Reusable specifications your organization published. Using one keeps a link to its library version; an update can be applied later and needs validation and approval again. |
| SwaggerHub | API designs only: specifications from a connected SwaggerHub. |
| ForgeCatalog | Specifications of the application in ForgeCatalog. In an MCP design, the format choice starts on MCP and only MCP entries can be imported. |

## Walkthrough: a small API from scratch

1. In API Design, slide the switch to Create.
2. Give the API a title and version.
3. Add one path, such as /orders, with a GET operation and a 200 response.
4. Choose Save & Continue. The specification is added to Imported Specs and selected for the design.
5. Choose Next to validate it.

## Walkthrough: an MCP server with two tools

In Step 2, choose New MCP Definition as the source. Then follow the MCP design guide, which has the full walkthrough for the MCP designer.

- MCP design: walkthrough (`/docs/resources/mcp/design#walkthrough`)

## Checks and troubleshooting

- If an import fails, check the file type, the size and that the link can be reached without signing in.
- Replacing the selected specification means validation, mock and approval have to be done again for the new contract.
- A specification already used by another resource of the same application cannot be chosen again.

## Related guides

- Microservice: API Design (`/docs/resources/microservice/design`)
- MCP: specification designer (`/docs/resources/mcp/design`)
- Specification library (`/docs/specs/library`)