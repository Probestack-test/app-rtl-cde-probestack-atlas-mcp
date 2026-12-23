import { docsAddress } from './paths.js'
import type { DocPage, DocSection, Table, Topic, TopicSection } from './types.js'

/** Markdown renderers. Plain strings in, plain strings out. */

export function table(t: Table): string {
  const esc = (s: string) => s.replace(/\|/g, '\\|')
  return [
    `| ${t.headers.map(esc).join(' | ')} |`,
    `| ${t.headers.map(() => '---').join(' | ')} |`,
    ...t.rows.map((r) => `| ${r.map(esc).join(' | ')} |`),
  ].join('\n')
}

function block(s: { paragraphs?: string[]; bullets?: string[]; steps?: string[]; table?: Table }): string[] {
  const out: string[] = []
  if (s.paragraphs) out.push(...s.paragraphs)
  if (s.steps) out.push(s.steps.map((x, i) => `${i + 1}. ${x}`).join('\n'))
  if (s.bullets) out.push(s.bullets.map((x) => `- ${x}`).join('\n'))
  if (s.table) out.push(table(s.table))
  return out
}

export function topicSection(s: TopicSection): string {
  return [`## ${s.heading}`, ...block(s)].join('\n\n')
}

export function topicMarkdown(topic: Topic, relatedTitles: { id: string; title: string }[], options: { footer?: string } = {}): string {
  const parts = [`# ${topic.title}`, topic.summary, ...topic.sections.map(topicSection)]
  if (topic.forgespherePath) parts.push(`**In ForgeSphere:** documentation at \`${docsAddress(topic.forgespherePath)}\`; the page itself opens from there with Open in platform.`)
  if (relatedTitles.length) parts.push(`**Related topics:** ${relatedTitles.map((r) => `${r.title} (\`${r.id}\`)`).join(', ')}`)
  if (options.footer) parts.push(options.footer)
  return parts.join('\n\n')
}

function docSection(s: DocSection, depth: number): string {
  const h = '#'.repeat(Math.min(depth, 6))
  const out = [`${h} ${s.title}`, ...block(s)]
  if (s.figure) out.push(`*Figure: ${s.figure.heading}*\n${s.figure.items.map((i) => `- ${i}`).join('\n')}`)
  if (s.note) out.push(`> **${s.note.title}:** ${s.note.text}`)
  if (s.links?.length) out.push(s.links.map((l) => `- ${l.label} (\`${l.to}\`)${l.description ? `: ${l.description}` : ''}`).join('\n'))
  for (const v of s.variants ?? []) {
    out.push(`${h}# ${v.label}${v.resources?.length ? ` (${v.resources.join(', ')})` : ''}`)
    out.push(...v.sections.map((c) => docSection(c, depth + 2)))
  }
  return out.join('\n\n')
}

/** A whole documentation page, or the sections named in `only`. */
export function pageMarkdown(page: DocPage, only?: string[]): string {
  const sections = only?.length ? page.sections.filter((s) => only.includes(s.id)) : page.sections
  return [
    `# ${page.title}`,
    `*ForgeSphere documentation · ${page.group} · \`${docsAddress(page.path)}\`*`,
    page.description,
    ...sections.filter((s) => !(s.id === 'overview' && s.paragraphs?.[0] === page.description && s.paragraphs.length === 1 && !s.note)).map((s) => docSection(s, 2)),
  ].join('\n\n')
}

/** All words of a documentation section, for search. */
export function sectionText(s: DocSection): string {
  return [
    ...(s.paragraphs ?? []),
    ...(s.steps ?? []),
    ...(s.bullets ?? []),
    ...(s.table?.rows.flat() ?? []),
    s.note?.text ?? '',
    ...(s.figure?.items ?? []),
    ...(s.links?.map((l) => `${l.label} ${l.description ?? ''}`) ?? []),
    ...(s.variants?.flatMap((v) => [v.label, ...v.sections.map(sectionText)]) ?? []),
  ].join(' ')
}

export function topicText(t: Topic): string {
  return t.sections
    .map((s) => [s.heading, ...(s.paragraphs ?? []), ...(s.bullets ?? []), ...(s.steps ?? []), ...(s.table?.rows.flat() ?? [])].join(' '))
    .join(' ')
}
