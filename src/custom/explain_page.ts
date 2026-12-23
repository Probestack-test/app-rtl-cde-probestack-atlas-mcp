import { tool } from './atlas/edition.js'

/** The explain_page tool, answered by Atlas (src/atlas/tools.ts). */
export default async function explainPage(args: Record<string, unknown>) {
  return tool('explain_page', args)
}
