import { tool } from './atlas/edition.js'

/** The list_diagrams tool, answered by Atlas (src/atlas/tools.ts). */
export default async function listDiagrams(args: Record<string, unknown>) {
  return tool('list_diagrams', args)
}
