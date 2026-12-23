import { prompt } from './atlas/edition.js'

/** The explain-mcp-access-to-security-reviewer prompt, built by Atlas (src/atlas/prompts.ts). */
export default async function promptExplainMcpAccessToSecurityReviewer(args: Record<string, unknown>) {
  return prompt('explain-mcp-access-to-security-reviewer', args)
}
