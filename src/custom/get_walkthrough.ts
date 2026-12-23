import { tool } from './atlas/edition.js'

/** The get_walkthrough tool, answered by Atlas (src/atlas/tools.ts). */
export default async function getWalkthrough(args: Record<string, unknown>) {
  return tool('get_walkthrough', args)
}
