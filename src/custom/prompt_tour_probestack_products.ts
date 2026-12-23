import { prompt } from './atlas/edition.js'

/** The tour-probestack-products prompt, built by Atlas (src/atlas/prompts.ts). */
export default async function promptTourProbestackProducts(args: Record<string, unknown>) {
  return prompt('tour-probestack-products', args)
}
