import { tool } from './atlas/edition.js'

/** The troubleshoot tool, answered by Atlas (src/atlas/tools.ts). */
export default async function troubleshoot(args: Record<string, unknown>) {
  return tool('troubleshoot', args)
}
