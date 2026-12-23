import { prompt } from './atlas/edition.js'

/** The plan-api-onboarding prompt, built by Atlas (src/atlas/prompts.ts). */
export default async function promptPlanApiOnboarding(args: Record<string, unknown>) {
  return prompt('plan-api-onboarding', args)
}
