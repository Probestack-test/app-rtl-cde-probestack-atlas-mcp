import { tool } from './atlas/edition.js'

/** The compare tool, answered by Atlas (src/atlas/tools.ts). */
export default async function compare(args: Record<string, unknown>) {
  return tool('compare', args)
}
