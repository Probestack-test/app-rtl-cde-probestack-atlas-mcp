import { tool } from './atlas/edition.js'

/** The get_doc_page tool, answered by Atlas (src/atlas/tools.ts). */
export default async function getDocPage(args: Record<string, unknown>) {
  return tool('get_doc_page', args)
}
