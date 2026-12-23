import { tool } from './atlas/edition.js'

/** The get_topic tool, answered by Atlas (src/atlas/tools.ts). */
export default async function getTopic(args: Record<string, unknown>) {
  return tool('get_topic', args)
}
