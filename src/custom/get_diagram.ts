import { tool } from './atlas/edition.js'

/** The get_diagram tool, answered by Atlas (src/atlas/tools.ts). */
export default async function getDiagram(args: Record<string, unknown>) {
  return tool('get_diagram', args)
}
