import { tool } from './atlas/edition.js'

/** The list_topics tool, answered by Atlas (src/atlas/tools.ts). */
export default async function listTopics(args: Record<string, unknown>) {
  return tool('list_topics', args)
}
