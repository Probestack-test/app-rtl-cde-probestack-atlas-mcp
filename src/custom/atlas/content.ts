/**
 * What Atlas's tools, resources and prompts answer with, as plain MCP content. No SDK and no server: the generated
 * MCP server (see forgesphere/) turns these into its results, and the build turns resources into files.
 */

export type Content =
  | { type: 'text'; text: string }
  | { type: 'image'; data: string; mimeType: string }
  | { type: 'resource'; resource: { uri: string; mimeType: string; text: string } }

/** A tool's answer: content for every client, structured data for clients that read it, isError for a refusal. */
export interface ToolAnswer {
  content: Content[]
  structuredContent?: Record<string, unknown>
  isError?: boolean
}

export interface ResourceContents {
  uri: string
  mimeType: string
  text?: string
  blob?: string
}

/** A request Atlas cannot answer: a resource it does not hold, or arguments that name nothing it knows. */
export class AtlasError extends Error {
  constructor(
    readonly kind: 'not-found' | 'invalid',
    message: string,
  ) {
    super(message)
  }
}
