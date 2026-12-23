import { tool } from './atlas/edition.js'

/** The search_knowledge tool, answered by Atlas (src/atlas/tools.ts). */
export default async function searchKnowledge(args: Record<string, unknown>) {
  return tool('search_knowledge', args)
}
