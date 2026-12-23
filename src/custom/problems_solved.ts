import { tool } from './atlas/edition.js'

/** The problems_solved tool, answered by Atlas (src/atlas/tools.ts). */
export default async function problemsSolved(args: Record<string, unknown>) {
  return tool('problems_solved', args)
}
