import { tool } from './atlas/edition.js'

/** The about_atlas tool, answered by Atlas (src/atlas/tools.ts). */
export default async function aboutAtlas(args: Record<string, unknown>) {
  return tool('about_atlas', args)
}
