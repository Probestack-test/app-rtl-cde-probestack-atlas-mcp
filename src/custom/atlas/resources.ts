import type { Knowledge } from '../lib/knowledge.js'
import { pageMarkdown, topicMarkdown } from '../lib/render.js'
import { AtlasError, type ResourceContents } from './content.js'

/**
 * Atlas's resources: the guide, glossary and FAQ, every topic, every diagram as PNG, every walkthrough and, signed-in,
 * every ForgeSphere documentation page. The build writes each one as a file of the generated server (a resource the
 * server lists), so a deployment serves exactly what its edition holds; the two templates read topics and diagrams by
 * id at run time.
 */

export interface ResourceEntry {
  uri: string
  /** 1 to 64 letters, digits, '_' or '-', unique: what the MCP definition requires of a resource name. */
  name: string
  title: string
  description: string
  mimeType: string
}

const DOCS = 'atlas://docs'

/** A resource name from a path or id: at most 64 characters, made unique with a short checksum when cut. */
function resourceName(prefix: string, id: string): string {
  const base = `${prefix}-${id}`.replace(/[^A-Za-z0-9_-]+/g, '-').replace(/-+/g, '-').replace(/-$/, '')
  if (base.length <= 64) return base
  let hash = 0
  for (const c of id) hash = (hash * 31 + c.charCodeAt(0)) >>> 0
  return `${base.slice(0, 56).replace(/-$/, '')}-${hash.toString(36).slice(0, 7)}`
}

export function listResources(kb: Knowledge): ResourceEntry[] {
  const p = kb.pack
  const out: ResourceEntry[] = [
    { uri: 'atlas://about', name: 'about', title: 'About ProbeStack Atlas', description: 'What Atlas is and which edition this is.', mimeType: 'text/markdown' },
    { uri: 'atlas://glossary', name: 'glossary', title: 'Glossary', description: 'Every term this edition defines.', mimeType: 'text/markdown' },
    { uri: 'atlas://faq', name: 'faq', title: 'Frequently asked questions', description: 'Every question and answer this edition holds.', mimeType: 'text/markdown' },
  ]
  for (const t of p.topics) out.push({ uri: `atlas://topics/${t.id}`, name: resourceName('topic', t.id), title: t.title, description: t.summary, mimeType: 'text/markdown' })
  for (const d of p.diagrams) out.push({ uri: `atlas://diagrams/${d.id}.png`, name: resourceName('diagram', d.id), title: d.title, description: d.alt, mimeType: 'image/png' })
  for (const w of p.walkthroughs) out.push({ uri: `atlas://walkthroughs/${w.id}`, name: resourceName('walkthrough', w.id), title: w.title, description: w.goal, mimeType: 'text/markdown' })
  for (const page of p.docs)
    out.push({ uri: `${DOCS}${page.path === '/' ? '/' : page.path}`, name: resourceName('doc', page.path === '/' ? 'home' : page.path), title: page.title, description: page.description, mimeType: 'text/markdown' })
  return out
}

/** A resource's contents; anything this edition does not hold is not found. */
export function readResource(kb: Knowledge, uri: string): ResourceContents {
  const md = (text: string): ResourceContents => ({ uri, mimeType: 'text/markdown', text })
  const p = kb.pack
  if (uri === 'atlas://about') return md(`# ${p.atlas.title}\n\n${p.atlas.description}\n\nEdition: ${p.level}.${p.level === 'public' ? `\n\n${p.atlas.signInHelp}` : ''}`)
  if (uri === 'atlas://glossary') return md(`# Glossary\n\n${p.glossary.map((g) => `- **${g.term}**: ${g.definition}`).join('\n')}`)
  if (uri === 'atlas://faq') return md(`# Frequently asked questions\n\n${p.faq.map((f) => `### ${f.question}\n${f.answer}`).join('\n\n')}`)
  let m = uri.match(/^atlas:\/\/topics\/([a-z0-9-]+)$/)
  if (m) {
    const t = p.topics.find((x) => x.id === m![1])
    if (t) return md(topicMarkdown(t, kb.related(t.related).map((r) => ({ id: r.id, title: r.title }))))
  }
  m = uri.match(/^atlas:\/\/diagrams\/([a-z0-9-]+)\.png$/)
  if (m) {
    const d = p.diagrams.find((x) => x.id === m![1])
    if (d) return { uri, mimeType: 'image/png', blob: d.png }
  }
  m = uri.match(/^atlas:\/\/walkthroughs\/([a-z0-9-]+)$/)
  if (m) {
    const w = p.walkthroughs.find((x) => x.id === m![1])
    if (w) return md(`# ${w.title}\n\n${w.goal}\n\n${w.steps.map((s, i) => `${i + 1}. **${s.title}**${s.path ? ` (\`${s.path}\`)` : ''}: ${s.detail}`).join('\n')}\n\n${w.outcome}`)
  }
  if (uri.startsWith(DOCS) && p.docs.length) {
    const path = uri.slice(DOCS.length) || '/'
    const page = p.docs.find((x) => x.path === path)
    if (page) return md(pageMarkdown(page))
  }
  throw new AtlasError('not-found', `Resource not found: ${uri}`)
}

/** Values offered while a client types a template variable: the ids this edition holds. */
export function templateValues(kb: Knowledge): { topics: string[]; diagrams: string[] } {
  return { topics: kb.pack.topics.map((t) => t.id), diagrams: kb.pack.diagrams.map((d) => d.id) }
}
