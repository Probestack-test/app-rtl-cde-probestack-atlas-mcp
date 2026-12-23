import { prompt } from './atlas/edition.js'

/** The troubleshoot-lifecycle-step prompt, built by Atlas (src/atlas/prompts.ts). */
export default async function promptTroubleshootLifecycleStep(args: Record<string, unknown>) {
  return prompt('troubleshoot-lifecycle-step', args)
}
