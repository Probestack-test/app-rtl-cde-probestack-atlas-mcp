// The one module of Atlas that knows it runs inside a server made by ForgeSphere's MCP generator. It reads the
// deployment's edition (the ATLAS_EDITION setting), loads that edition's pack and diagrams from the server's data
// files, and turns Atlas's answers into results with the code kit. The build ships it as src/custom/atlas/edition.ts;
// the handlers of the tools, prompts and resource templates call it.
import { message, promptResult, readData, readDataJson, resourceNotFound, setting, toolResult, type Content as KitContent } from '../../kit.js'
import { Knowledge } from '../lib/knowledge.js'
import type { Pack } from '../lib/types.js'
import { AtlasError } from './content.js'
import { buildPrompt } from './prompts.js'
import { readResource } from './resources.js'
import { runTool } from './tools.js'

let loaded: Knowledge | undefined

/**
 * What this deployment knows: the pack of its edition. A server is built with the data of one edition only, so a public
 * server has no signed-in pack to load, and a pack that is not the edition the setting names is refused.
 */
export function knowledge(): Knowledge {
  if (loaded) return loaded
  const edition = setting('ATLAS_EDITION')
  const pack = readDataJson<Pack>(`packs/${edition}.json`)
  if (pack.format !== 1 || pack.level !== edition) throw new Error(`The data of this server is not the ${String(edition)} edition of ProbeStack Atlas`)
  // The diagrams are data files of their own, which the server also serves as resources; the pack lists them.
  for (const diagram of pack.diagrams) diagram.png = readData(`diagrams/${diagram.id}.png`).toString('base64')
  loaded = new Knowledge(pack)
  return loaded
}

/** A tool's answer as a result: text and images, structured data, and isError for a refusal. */
export function tool(name: string, args: Record<string, unknown>) {
  const answer = runTool(knowledge(), name, args)
  return toolResult({
    content: answer.content as KitContent[],
    ...(answer.structuredContent ? { structuredContent: answer.structuredContent } : {}),
    ...(answer.isError ? { isError: true } : {}),
  })
}

/** A prompt's messages, with the topics they rely on embedded as resources. */
export function prompt(name: string, args: Record<string, unknown>) {
  const given: Record<string, string> = {}
  for (const [key, value] of Object.entries(args)) if (typeof value === 'string' && value !== '') given[key] = value
  const built = buildPrompt(knowledge(), name, given)
  return promptResult(
    built.messages.map((m) => message(m.role, m.content as KitContent)),
    built.description,
  )
}

/**
 * A topic or diagram read through a template. Every one this edition holds is also a fixed resource, which the server
 * answers first, so a template read names one this edition does not hold: it is not found, never another edition's.
 */
export function resource(uri: string) {
  try {
    const contents = readResource(knowledge(), uri)
    return [contents.blob !== undefined ? { mimeType: contents.mimeType, blob: contents.blob } : { mimeType: contents.mimeType, text: contents.text ?? '' }]
  } catch (error) {
    if (error instanceof AtlasError && error.kind === 'not-found') resourceNotFound(uri)
    throw error
  }
}
