import { tool } from './atlas/edition.js'

/** The lifecycle_overview tool, answered by Atlas (src/atlas/tools.ts). */
export default async function lifecycleOverview(args: Record<string, unknown>) {
  return tool('lifecycle_overview', args)
}
