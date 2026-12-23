import { prompt } from './atlas/edition.js'

/** The review-third-party-mcp-server prompt, built by Atlas (src/atlas/prompts.ts). */
export default async function promptReviewThirdPartyMcpServer(args: Record<string, unknown>) {
  return prompt('review-third-party-mcp-server', args)
}
