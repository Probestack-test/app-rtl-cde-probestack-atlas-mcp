import { prompt } from './atlas/edition.js'

/** The explain-forgesphere prompt, built by Atlas (src/atlas/prompts.ts). */
export default async function promptExplainForgesphere(args: Record<string, unknown>) {
  return prompt('explain-forgesphere', args)
}
