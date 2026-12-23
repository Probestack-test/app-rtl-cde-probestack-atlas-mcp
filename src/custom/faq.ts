import { tool } from './atlas/edition.js'

/** The faq tool, answered by Atlas (src/atlas/tools.ts). */
export default async function faq(args: Record<string, unknown>) {
  return tool('faq', args)
}
