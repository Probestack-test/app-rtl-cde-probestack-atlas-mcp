import { tool } from './atlas/edition.js'

/** The get_lifecycle_step tool, answered by Atlas (src/atlas/tools.ts). */
export default async function getLifecycleStep(args: Record<string, unknown>) {
  return tool('get_lifecycle_step', args)
}
