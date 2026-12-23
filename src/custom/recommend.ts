import { tool } from './atlas/edition.js'

/** The recommend tool, answered by Atlas (src/atlas/tools.ts). */
export default async function recommend(args: Record<string, unknown>) {
  return tool('recommend', args)
}
