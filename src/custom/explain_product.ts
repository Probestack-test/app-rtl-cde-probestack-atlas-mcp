import { tool } from './atlas/edition.js'

/** The explain_product tool, answered by Atlas (src/atlas/tools.ts). */
export default async function explainProduct(args: Record<string, unknown>) {
  return tool('explain_product', args)
}
