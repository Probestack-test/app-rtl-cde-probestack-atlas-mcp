import { tool } from './atlas/edition.js'

/** The platform_overview tool, answered by Atlas (src/atlas/tools.ts). */
export default async function platformOverview(args: Record<string, unknown>) {
  return tool('platform_overview', args)
}
