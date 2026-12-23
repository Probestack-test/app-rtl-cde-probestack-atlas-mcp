import { tool } from './atlas/edition.js'

/** The list_resource_types tool, answered by Atlas (src/atlas/tools.ts). */
export default async function listResourceTypes(args: Record<string, unknown>) {
  return tool('list_resource_types', args)
}
