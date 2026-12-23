import { prompt } from './atlas/edition.js'

/** The choose-a-resource-type prompt, built by Atlas (src/atlas/prompts.ts). */
export default async function promptChooseAResourceType(args: Record<string, unknown>) {
  return prompt('choose-a-resource-type', args)
}
