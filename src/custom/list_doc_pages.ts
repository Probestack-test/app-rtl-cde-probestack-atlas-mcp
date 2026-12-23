import { tool } from './atlas/edition.js'

/** The list_doc_pages tool, answered by Atlas (src/atlas/tools.ts). */
export default async function listDocPages(args: Record<string, unknown>) {
  return tool('list_doc_pages', args)
}
