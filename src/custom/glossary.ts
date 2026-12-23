import { tool } from './atlas/edition.js'

/** The glossary tool, answered by Atlas (src/atlas/tools.ts). */
export default async function glossary(args: Record<string, unknown>) {
  return tool('glossary', args)
}
