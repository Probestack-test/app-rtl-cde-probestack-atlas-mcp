import { tool } from './atlas/edition.js'

/** The list_products tool, answered by Atlas (src/atlas/tools.ts). */
export default async function listProducts(args: Record<string, unknown>) {
  return tool('list_products', args)
}
