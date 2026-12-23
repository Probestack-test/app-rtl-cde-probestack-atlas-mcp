import type { Asked, Knowledge } from '../lib/knowledge.js'
import { docsAddress } from '../lib/paths.js'
import { INTENT_LABEL, roleOf, type QueryPlan } from '../lib/query.js'
import { pageMarkdown, table, topicMarkdown } from '../lib/render.js'
import type { EntryKind, SearchHit } from '../lib/search.js'
import { clip, slug } from '../lib/text.js'
import { allows, type Diagram, type DocPage, type Level, type Topic } from '../lib/types.js'
import type { Content, ToolAnswer } from './content.js'

/**
 * What every tool of Atlas does. Names, titles, descriptions, input schemas and annotations are declared in the MCP
 * definition (forgesphere/atlas.mcp.yaml), which the generated server checks every call against before it gets here;
 * this module only answers. A tool of the signed-in edition is never run by a public deployment.
 */

const text = (t: string): Content => ({ type: 'text', text: t })
const ok = (parts: Content[], structured?: Record<string, unknown>): ToolAnswer => ({ content: parts, ...(structured ? { structuredContent: structured } : {}) })
const fail = (message: string): ToolAnswer => ({ content: [text(message)], isError: true })

export interface ToolRunner {
  name: string
  /** The edition a deployment must be to offer the tool. */
  level: Level
  run(args: Record<string, unknown>): ToolAnswer
}

/** A tool call to make next, as a client sends it. */
export interface NextCall {
  tool: string
  arguments: Record<string, string>
}

/** How a question was corrected, said before the answer: "Showing results for …". */
export function correctionNote(plan: QueryPlan | undefined, what = 'results'): string {
  return plan?.corrected ? `Showing ${what} for "${plan.corrected}" (you wrote "${plan.query}").\n\n` : ''
}

export function diagramContent(d: Diagram): Content[] {
  return [
    text(`## ${d.title}\n\n${d.explanation}\n\n*Image: ${d.alt}* (PNG ${d.width}×${d.height}, also readable as the resource \`atlas://diagrams/${d.id}.png\`)`),
    { type: 'image', data: d.png, mimeType: 'image/png' },
  ]
}

/** Every tool of Atlas, answering from what this deployment holds. */
export function createTools(kb: Knowledge): ToolRunner[] {
  const level = kb.level
  const atlas = kb.pack.atlas
  const footer = level === 'public' ? `\n\n---\n${atlas.publicNote} ${atlas.signInHelp}` : ''
  const topicLine = (t: Topic) => `- **${t.title}** (\`${t.id}\`${t.level === 'signed-in' ? ', signed-in' : ''}): ${t.summary}`
  const relatedOf = (t: Topic) => kb.related(t.related).map((r) => ({ id: r.id, title: r.title }))
  const diagramsOf = (ids: string[] | undefined) => (ids ?? []).map((id) => kb.diagram(id)).filter((d): d is Diagram => !!d)
  const pageMissing = (path: string) => {
    const hits = kb.search(path.replace(/[/?=#-]+/g, ' '), 3, ['doc'])
    return fail(
      `ForgeSphere has no documentation page for "${path}".${hits.length ? ` Closest pages: ${hits.map((h) => `${h.title} (\`${h.path}\`)`).join('; ')}.` : ''} Use list_doc_pages to browse.`,
    )
  }

  /** True when this deployment offers the tool (a public one does not offer the signed-in tools). */
  const offered = (name: string) => {
    const t = tools.find((x) => x.name === name)
    return !!t && allows(level, t.level)
  }
  /** The call that opens a result in full. */
  const openCall = (h: SearchHit): NextCall => {
    switch (h.kind) {
      case 'topic':
        return { tool: 'get_topic', arguments: { id: h.id } }
      case 'doc':
        return { tool: 'get_doc_page', arguments: { path: h.id.split('#')[0]! } }
      case 'glossary':
        return { tool: 'glossary', arguments: { term: h.id } }
      case 'faq':
        return { tool: 'faq', arguments: { question: h.title } }
      case 'product':
        return { tool: 'explain_product', arguments: { name: h.id } }
      case 'walkthrough':
        return { tool: 'get_walkthrough', arguments: { goal: h.id } }
      case 'recommendation':
        return { tool: 'recommend', arguments: { need: h.title } }
    }
  }
  /** A product the question names by its own name, such as ForgeFuzz. */
  const productNamed = (plan: QueryPlan) => plan.words.map((w) => kb.pack.products.find((p) => p.id === slug(w) || slug(p.name) === slug(w))).find(Boolean)
  /** A resource type the question names: "mcp server", "kong", "apigee proxy". */
  const typeNamed = (plan: QueryPlan) => {
    const ws = plan.words
    const said = [...ws.slice(0, -1).map((w, i) => `${w}-${ws[i + 1]}`), ...ws]
    for (const c of said) {
      const r = kb.pack.resourceTypes.find((x) => x.id === c || x.aliases.includes(c) || slug(x.name) === c)
      if (r) return r
    }
    return undefined
  }
  /** One to three calls that go deeper into the question, for its intent; only tools this deployment offers. */
  const nextCalls = ({ plan, hits, comparison }: Asked): NextCall[] => {
    const out: NextCall[] = []
    const add = (call: NextCall | undefined) => {
      if (!call || !offered(call.tool) || out.some((c) => c.tool === call.tool && JSON.stringify(c.arguments) === JSON.stringify(call.arguments))) return
      out.push(call)
    }
    const top = hits[0]
    const question = clip(plan.corrected ?? plan.query, 300)
    const role = roleOf(plan)
    const about = ` ${plan.words.join(' ')} `
    switch (plan.intent) {
      case 'who':
        if (/ mcp access /.test(about)) add(kb.topic('mcp-access-roles') ? { tool: 'get_topic', arguments: { id: 'mcp-access-roles' } } : undefined)
        add({ tool: 'problems_solved', arguments: role ? { role } : {} })
        if (kb.topic('who-uses-probestack') && top?.id !== 'who-uses-probestack') add({ tool: 'get_topic', arguments: { id: 'who-uses-probestack' } })
        break
      case 'why': {
        const p = productNamed(plan)
        if (p && p.id !== 'forgesphere') add({ tool: 'explain_product', arguments: { name: p.name === 'ForgeShift' ? `${p.name} ${p.subtitle}` : p.name } })
        else if (/ (forgesphere|probestack) /.test(about) || role) add({ tool: 'problems_solved', arguments: role ? { role } : {} })
        break
      }
      case 'what': {
        if (top) add(openCall(top))
        const subject = / probestack /.test(about) ? 'probestack' : / forgesphere /.test(about) ? 'forgesphere' : undefined
        if (subject) add({ tool: 'platform_overview', arguments: { subject } })
        break
      }
      case 'how': {
        if (plan.subject) add({ tool: 'get_walkthrough', arguments: { goal: clip(plan.subject, 300) } })
        const r = typeNamed(plan)
        if (r) add({ tool: 'lifecycle_overview', arguments: { resourceType: r.id } })
        break
      }
      case 'compare':
        if (comparison) add({ tool: 'compare', arguments: { a: comparison.a, b: comparison.b } })
        break
      case 'troubleshoot':
        add({ tool: 'troubleshoot', arguments: { problem: question } })
        if (top?.kind === 'doc') add({ tool: 'explain_page', arguments: { path: top.id.split('#')[0]! } })
        break
      case 'where':
        if (top?.kind === 'doc') add({ tool: 'explain_page', arguments: { path: top.id.split('#')[0]! } })
        break
      case 'recommend':
        add({ tool: 'recommend', arguments: { need: question } })
        if (comparison) add({ tool: 'compare', arguments: { a: comparison.a, b: comparison.b } })
        break
    }
    for (const h of hits.slice(0, 2)) add(openCall(h))
    return out.slice(0, 3)
  }
  const callText = (c: NextCall) => `${c.tool} ${JSON.stringify(c.arguments)}`
  /** Topics to start from when nothing matched: those that answer the question's kind, or the overviews. */
  const startingTopics = (plan: QueryPlan): Topic[] => {
    const byIntent = plan.intent ? kb.index.rank({ ...plan, terms: [] }, { limit: 3, kinds: ['topic'] }).map((r) => kb.topic(r.hit.id)!) : []
    const overviews = ['probestack-overview', 'forgesphere-overview', 'getting-started', 'mcp-access-overview'].map((id) => kb.topic(id)).filter((t): t is Topic => !!t)
    return [...new Set([...byIntent, ...overviews])].slice(0, 3)
  }

  const tools: ToolRunner[] = [
    {
      name: 'about_atlas',
      level: 'public',
      run: () =>
        ok(
          [
            text(
              [
                `# ${atlas.title}`,
                atlas.description,
                `**This edition:** ${level === 'public' ? 'public. It answers overview questions without sign-in.' : 'signed-in. It holds every topic, guide and ForgeSphere documentation page.'}`,
                `It holds ${kb.pack.topics.length} topics, ${kb.pack.docs.length} ForgeSphere documentation pages, ${kb.pack.glossary.length} glossary terms, ${kb.pack.faq.length} answers, ${kb.pack.walkthroughs.length} walkthroughs and ${kb.pack.diagrams.length} diagrams.`,
                level === 'public' ? atlas.signInHelp : '',
              ]
                .filter(Boolean)
                .join('\n\n'),
            ),
          ],
          { edition: level, topics: kb.pack.topics.length, docPages: kb.pack.docs.length, diagrams: kb.pack.diagrams.length },
        ),
    },
    {
      name: 'search_knowledge',
      level: 'public',
      run: (a) => {
        const asked = kb.ask(String(a.query), (a.limit as number) ?? 8, a.kind ? [a.kind as EntryKind] : undefined)
        const { plan, hits, answer } = asked
        // How the question was read: its intent, its subject and any word read as another.
        const understood = {
          query: plan.query,
          intent: plan.intent ?? 'general',
          ...(plan.subject ? { subject: plan.subject } : {}),
          ...(plan.corrected ? { correctedQuery: plan.corrected, corrections: plan.corrections } : {}),
        }
        const read = plan.intent ? `Understood as a "${plan.intent}" question (${INTENT_LABEL[plan.intent]})${plan.subject ? `, about: ${plan.subject}` : ''}.\n\n` : ''
        if (!hits.length) {
          const start = startingTopics(plan)
          const next = start.map((t) => ({ tool: 'get_topic', arguments: { id: t.id } }))
          return ok(
            [
              text(
                `${correctionNote(plan)}Nothing matched "${a.query}".${start.length ? ` Topics to start from: ${start.map((t) => `${t.title} (\`${t.id}\`)`).join(', ')}.` : ''} Try other words, or list_topics to browse.${footer}`,
              ),
            ],
            { results: [], ...understood, ...(next.length ? { next } : {}) },
          )
        }
        const next = nextCalls(asked)
        const how: Record<EntryKind, string> = {
          topic: 'get_topic',
          doc: 'get_doc_page',
          glossary: 'glossary',
          faq: 'faq',
          product: 'explain_product',
          walkthrough: 'get_walkthrough',
          recommendation: 'recommend',
        }
        const lines = hits.map(
          (h, i) => `${i + 1}. **${h.title}** [${h.kind}] ${h.path ? `\`${h.path}\` ` : ''}\n   ${clip(h.snippet, 220)}\n   Open with ${how[h.kind]}: \`${h.kind === 'doc' ? h.id.split('#')[0] : h.id}\``,
        )
        const best = answer ? `**Best answer** (${answer.kind} \`${answer.id}\`): **${answer.title}**\n${answer.text}\n\n` : ''
        const then = next.length ? `Next: ${next.map(callText).join(' · ')}\n\n` : ''
        return ok([text(`${correctionNote(plan)}${read}${best}${then}Results for "${plan.corrected ?? a.query}":\n\n${lines.join('\n')}${footer}`)], {
          results: hits,
          ...understood,
          ...(answer ? { answer } : {}),
          ...(next.length ? { next } : {}),
        })
      },
    },
    {
      name: 'list_topics',
      level: 'public',
      run: (a) => {
        const list = kb.topics(a.category as string | undefined)
        const groups = new Map<string, Topic[]>()
        for (const t of list) groups.set(t.category, [...(groups.get(t.category) ?? []), t])
        const body = [...groups].map(([c, ts]) => `## ${c}\n${ts.map(topicLine).join('\n')}`).join('\n\n')
        return ok([text(`${body || 'No topics in that category.'}${footer}`)], { topics: list.map((t) => ({ id: t.id, title: t.title, category: t.category, level: t.level })) })
      },
    },
    {
      name: 'get_topic',
      level: 'public',
      run: (a) => {
        const t = kb.topic(String(a.id))
        if (!t) return fail(`There is no topic "${a.id}" in this edition. Closest: ${kb.suggestTopics(String(a.id)).join(', ')}.${footer}`)
        const parts: Content[] = [text(topicMarkdown(t, relatedOf(t), level === 'public' ? { footer: footer.trim() } : {}))]
        if (a.includeDiagrams) for (const d of diagramsOf(t.diagrams)) parts.push(...diagramContent(d))
        else if (t.diagrams?.length) parts.push(text(`Diagrams for this topic: ${t.diagrams.map((d) => `\`${d}\``).join(', ')} (get_diagram).`))
        return ok(parts)
      },
    },
    {
      name: 'platform_overview',
      level: 'public',
      run: (a) => {
        const id = a.subject === 'probestack' ? 'probestack-overview' : 'forgesphere-overview'
        const t = kb.topic(id)!
        const parts: Content[] = [text(topicMarkdown(t, relatedOf(t), level === 'public' ? { footer: footer.trim() } : {}))]
        if (a.includeDiagram !== false) for (const d of diagramsOf(t.diagrams).slice(0, 1)) parts.push(...diagramContent(d))
        return ok(parts)
      },
    },
    {
      name: 'list_products',
      level: 'public',
      run: () => {
        const cats = new Map<string, string[]>()
        for (const p of kb.pack.products) cats.set(p.category, [...(cats.get(p.category) ?? []), `- **${p.name}: ${p.subtitle}** (\`${p.id}\`): ${p.summary}`])
        return ok([text(`# ProbeStack products\n\n${[...cats].map(([c, l]) => `## ${c}\n${l.join('\n')}`).join('\n\n')}`)], {
          products: kb.pack.products.map((p) => ({ id: p.id, name: p.name, subtitle: p.subtitle, category: p.category })),
        })
      },
    },
    {
      name: 'explain_product',
      level: 'public',
      run: (a) => {
        const p = kb.product(String(a.name))
        if (!p) return fail(`"${a.name}" is not a ProbeStack product Atlas knows. Products: ${kb.pack.products.map((x) => x.name + (x.name === 'ForgeShift' ? ` ${x.subtitle}` : '')).join(', ')}.`)
        const t = p.topic ? kb.topic(p.topic) : undefined
        return ok([
          text(
            [`# ${p.name}: ${p.subtitle}`, `*${p.category}*`, p.summary, `## Problems it solves\n${p.problems.map((x) => `- ${x}`).join('\n')}`, t ? `More: get_topic \`${t.id}\`.` : '']
              .filter(Boolean)
              .join('\n\n'),
          ),
        ])
      },
    },
    {
      name: 'problems_solved',
      level: 'public',
      run: (a) => {
        const t = kb.topic('forgesphere-problems')!
        const role = a.role as string | undefined
        const sections = role ? t.sections.filter((s) => s.heading.toLowerCase().includes(role.replace('-', ' ')) || s.heading === 'In short') : t.sections
        return ok([text(topicMarkdown({ ...t, sections: sections.length ? sections : t.sections }, relatedOf(t), level === 'public' ? { footer: footer.trim() } : {}))])
      },
    },
    {
      name: 'list_resource_types',
      level: 'public',
      run: () =>
        ok(
          [text(`# Resource types\n\n${kb.pack.resourceTypes.map((r) => `- **${r.name}** (\`${r.id}\`, ${r.steps.length} steps): ${r.summary}`).join('\n')}`)],
          { resourceTypes: kb.pack.resourceTypes.map((r) => ({ id: r.id, name: r.name, steps: r.steps.map((s) => s.id) })) },
        ),
    },
    {
      name: 'lifecycle_overview',
      level: 'public',
      run: (a) => {
        const parts: Content[] = []
        if (a.resourceType) {
          const r = kb.resourceType(String(a.resourceType))
          if (!r) return fail(`Unknown resource type "${a.resourceType}". Types: ${kb.pack.resourceTypes.map((x) => x.id).join(', ')}.`)
          const core = r.steps.filter((s) => !['view', 'clone', 'version', 'deployments', 'editor', 'activity'].includes(s.id))
          const manage = r.steps.filter((s) => !core.includes(s))
          parts.push(
            text(
              [
                `# ${r.name} lifecycle`,
                r.summary,
                `## Steps\n${core.map((s, i) => `${i + 1}. **${s.title}** (\`${s.id}\`): ${s.description}`).join('\n')}`,
                manage.length ? `## Working with an existing ${r.name.toLowerCase()}\n${manage.map((s) => `- **${s.title}**: ${s.description}`).join('\n')}` : '',
                level === 'signed-in' ? `Details of each step: get_lifecycle_step with resourceType \`${r.id}\`.` : footer.trim(),
              ]
                .filter(Boolean)
                .join('\n\n'),
            ),
          )
        } else {
          const t = kb.topic('api-lifecycle')!
          parts.push(text(topicMarkdown(t, relatedOf(t), level === 'public' ? { footer: footer.trim() } : {})))
        }
        const d = kb.diagram(a.resourceType && kb.resourceType(String(a.resourceType))?.id === 'mcp' ? 'mcp-server-lifecycle' : 'api-lifecycle-steps')
        if (a.includeDiagram !== false && d) parts.push(...diagramContent(d))
        return ok(parts)
      },
    },
    {
      name: 'glossary',
      level: 'public',
      run: (a) => {
        const entries = kb.glossary(a.term as string | undefined)
        if (!entries.length) return fail(`"${a.term}" is not in the glossary of this edition. Try search_knowledge.${footer}`)
        if (!a.term) return ok([text(`# Glossary\n\n${entries.map((g) => `- **${g.term}**: ${g.definition}`).join('\n')}${footer}`)])
        const plan = kb.understand(String(a.term))
        const asWritten = entries.some((g) => [g.term, ...(g.aliases ?? [])].some((x) => slug(String(a.term)).includes(slug(x))))
        return ok([
          text(
            (asWritten ? '' : correctionNote(plan)) +
            entries
              .map((g) => {
                const rel = kb.related(g.related)
                return `**${g.term}**${g.aliases?.length ? ` (also: ${g.aliases.join(', ')})` : ''}: ${g.definition}${rel.length ? `\n\nRead more: ${rel.map((t) => `\`${t.id}\``).join(', ')}` : ''}`
              })
              .join('\n\n') + footer,
          ),
        ])
      },
    },
    {
      name: 'faq',
      level: 'public',
      run: (a) => {
        const list = kb.faq(a.question as string | undefined)
        if (!list.length) return ok([text(`No answer matched. Try search_knowledge.${footer}`)])
        if (!a.question) return ok([text(`# Questions\n\n${list.map((f) => `- ${f.question} (\`${f.id}\`)`).join('\n')}${footer}`)])
        return ok([text(correctionNote(kb.understand(String(a.question)), 'answers') + list.map((f) => `### ${f.question}\n${f.answer}`).join('\n\n') + footer)])
      },
    },
    {
      name: 'recommend',
      level: 'public',
      run: (a) => {
        const recs = kb.recommend(String(a.need))
        if (!recs.length) return ok([text(`No recommendation matched "${a.need}". Try search_knowledge, or describe the goal differently.${footer}`)])
        const note = correctionNote(kb.understand(String(a.need)), 'recommendations')
        const body = recs
          .map((r, i) => {
            const topics = kb.related(r.topics)
            return [
              `### ${i === 0 ? 'Best match' : 'Also consider'}: ${r.use}`,
              `*For: ${r.need}*`,
              r.why,
              r.path ? `Where: \`${docsAddress(r.path)}\`` : '',
              r.alternatives?.length ? r.alternatives.map((x) => `- If ${x.when}: ${x.use}`).join('\n') : '',
              topics.length ? `Read: ${topics.map((t) => `\`${t.id}\``).join(', ')}` : '',
            ]
              .filter(Boolean)
              .join('\n\n')
          })
          .join('\n\n')
        return ok([text(note + body + footer)], { recommendations: recs.map((r) => ({ id: r.id, use: r.use })) })
      },
    },
    {
      name: 'compare',
      level: 'public',
      run: (a) => {
        const found = kb.compare(String(a.a), String(a.b))
        if (!found)
          return fail(
            `Atlas has no comparison of "${a.a}" and "${a.b}". Comparisons: ${kb.pack.comparisons.map((c) => `${c.items[0]} / ${c.items[1]}`).join('; ')}.`,
          )
        const { comparison: c, swapped } = found
        const [x, y] = swapped ? [c.items[1], c.items[0]] : c.items
        const rows = c.rows.map((r) => (swapped ? [r.aspect, r.b, r.a] : [r.aspect, r.a, r.b]))
        return ok([text([`# ${x} or ${y}`, c.summary, table({ headers: ['', x, y], rows }), `**Choosing:** ${c.choose}`].join('\n\n') + footer)])
      },
    },
    {
      name: 'list_diagrams',
      level: 'public',
      run: () =>
        ok([text(`# Diagrams\n\n${kb.pack.diagrams.map((d) => `- **${d.title}** (\`${d.id}\`): ${clip(d.explanation, 160)}`).join('\n')}${footer}`)], {
          diagrams: kb.pack.diagrams.map((d) => ({ id: d.id, title: d.title, uri: `atlas://diagrams/${d.id}.png` })),
        }),
    },
    {
      name: 'get_diagram',
      level: 'public',
      run: (a) => {
        const d = kb.diagram(String(a.id))
        if (!d) return fail(`No diagram "${a.id}" in this edition. Diagrams: ${kb.pack.diagrams.map((x) => x.id).join(', ')}.${footer}`)
        return ok(diagramContent(d))
      },
    },
    // Signed-in tools: full documentation, step details, walkthroughs.
    {
      name: 'list_doc_pages',
      level: 'signed-in',
      run: (a) => {
        const pages = kb.pages(a.group as string | undefined)
        if (!pages.length) return fail(`No pages in group "${a.group}". Groups: ${[...new Set(kb.pack.docs.map((p) => p.group))].join(', ')}.`)
        const groups = new Map<string, DocPage[]>()
        for (const p of pages) groups.set(p.group, [...(groups.get(p.group) ?? []), p])
        return ok([text([...groups].map(([g, ps]) => `## ${g} (${ps.length})\n${ps.map((p) => `- ${p.title}: \`${p.path}\``).join('\n')}`).join('\n\n'))], {
          pages: pages.map((p) => ({ path: p.path, title: p.title, group: p.group })),
        })
      },
    },
    {
      name: 'get_doc_page',
      level: 'signed-in',
      run: (a) => {
        const page = kb.page(String(a.path))
        if (!page) return pageMissing(String(a.path))
        const only = a.sections ? String(a.sections).split(',').map((s) => s.trim()).filter(Boolean) : undefined
        const ids = page.sections.map((s) => s.id)
        return ok([text(`${pageMarkdown(page, only)}\n\n---\nSections: ${ids.join(', ')}`)], { path: page.path, title: page.title, sections: ids })
      },
    },
    {
      name: 'explain_page',
      level: 'signed-in',
      run: (a) => {
        const page = kb.page(String(a.path))
        if (!page) return pageMissing(String(a.path))
        const pick = (id: string) => page.sections.find((s) => s.id === id)
        const overview = pick('overview')
        const steps = pick('procedure')?.steps ?? page.sections.find((s) => s.steps?.length)?.steps ?? []
        const before = pick('before-you-start')?.bullets ?? []
        const checks = pick('checks')?.bullets ?? []
        const options = pick('options')?.table
        const topic = kb.topicForPath(page.path)
        return ok([
          text(
            [
              `# ${page.title}`,
              `*${page.group} · \`${docsAddress(page.path)}\`*`,
              (overview?.paragraphs ?? [page.description]).join(' '),
              before.length ? `## Before you start\n${before.map((b) => `- ${b}`).join('\n')}` : '',
              options ? `## What is on the page\n${options.rows.map((r) => `- **${r[0]}**: ${r.slice(1).join(' ')}`).join('\n')}` : '',
              steps.length ? `## How to use it\n${steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}` : '',
              checks.length ? `## Checks and troubleshooting\n${checks.map((c) => `- ${c}`).join('\n')}` : '',
              topic ? `Background: get_topic \`${topic.id}\`.` : '',
              `Full page: get_doc_page \`${page.path}\`.`,
            ]
              .filter(Boolean)
              .join('\n\n'),
          ),
        ])
      },
    },
    {
      name: 'get_lifecycle_step',
      level: 'signed-in',
      run: (a) => {
        const r = kb.resourceType(String(a.resourceType))
        if (!r) return fail(`Unknown resource type "${a.resourceType}". Types: ${kb.pack.resourceTypes.map((x) => x.id).join(', ')}.`)
        let stepText = String(a.step)
        const numbered = stepText.match(/^\s*step\s*(\d+)\s*$/i)
        if (numbered) stepText = r.steps[Number(numbered[1]) - 1]?.id ?? stepText
        const s = kb.step(r, stepText)
        if (!s) return fail(`${r.name} has no step "${a.step}". Its steps: ${r.steps.map((x, i) => `${i + 1}. ${x.title} (${x.id})`).join(', ')}.`)
        const page = kb.page(s.path)
        const index = r.steps.indexOf(s)
        const nav = [index > 0 ? `Previous: ${r.steps[index - 1]!.title}` : '', r.steps[index + 1] ? `Next: ${r.steps[index + 1]!.title}` : ''].filter(Boolean).join(' · ')
        return ok([text(`${page ? pageMarkdown(page) : `# ${s.title}\n\n${s.description}`}\n\n---\nStep ${index + 1} of ${r.steps.length} for ${r.name}. ${nav}`)], {
          resourceType: r.id,
          step: s.id,
          path: s.path,
        })
      },
    },
    {
      name: 'get_walkthrough',
      level: 'signed-in',
      run: (a) => {
        if (!a.goal) return ok([text(`# Walkthroughs\n\n${kb.pack.walkthroughs.map((w) => `- **${w.title}** (\`${w.id}\`): ${w.goal}`).join('\n')}`)])
        const w = kb.walkthrough(String(a.goal))
        if (!w) return fail(`No walkthrough matches "${a.goal}". Leave goal out to list them.`)
        return ok([
          text(
            [
              `# ${w.title}`,
              w.goal,
              w.before?.length ? `## Before you start\n${w.before.map((b) => `- ${b}`).join('\n')}` : '',
              `## Steps\n${w.steps.map((s, i) => `${i + 1}. **${s.title}**${s.path ? ` (\`${s.path}\`)` : ''}: ${s.detail}`).join('\n')}`,
              `## Result\n${w.outcome}`,
              kb.related(w.related).length ? `Read more: ${kb.related(w.related).map((t) => `\`${t.id}\``).join(', ')}` : '',
            ]
              .filter(Boolean)
              .join('\n\n'),
          ),
        ])
      },
    },
    {
      name: 'troubleshoot',
      level: 'signed-in',
      run: (a) => {
        const out: string[] = []
        const page = a.path ? kb.page(String(a.path)) : undefined
        if (page) {
          const checks = page.sections.filter((s) => s.id === 'checks' || /troubleshoot/i.test(s.title))
          if (checks.length) out.push(`## On ${page.title}\n${checks.flatMap((s) => [...(s.bullets ?? []), ...(s.table?.rows.map((r) => `${r[0]}: ${r.slice(1).join(' ')}`) ?? [])]).map((b) => `- ${b}`).join('\n')}`)
        }
        const plan = kb.understand(String(a.problem))
        const hits = kb
          .search(`${plan.corrected ?? a.problem} troubleshooting checks`, 12, ['doc', 'faq'])
          .filter((h) => h.kind === 'faq' || /#(checks|troubleshooting)/.test(h.id) || /troubleshoot|checks/i.test(h.title))
          .filter((h) => !page || !h.id.startsWith(`${page.path}#`))
          .slice(0, 5)
        for (const h of hits) {
          if (h.kind === 'faq') {
            const f = kb.pack.faq.find((x) => x.id === h.id)!
            out.push(`## ${f.question}\n${f.answer}`)
            continue
          }
          const [path, section] = h.id.split('#')
          const p = kb.page(path!)
          const s = p?.sections.find((x) => x.id === section)
          if (p && s) out.push(`## ${p.title} (\`${p.path}\`)\n${[...(s.bullets ?? []), ...(s.table?.rows.map((r) => `${r[0]}: ${r.slice(1).join(' ')}`) ?? [])].map((b) => `- ${b}`).join('\n')}`)
        }
        if (!out.length) return ok([text(`No troubleshooting advice matched "${a.problem}". Try search_knowledge with other words, or explain_page for the page you are on.`)])
        return ok([text(`${correctionNote(plan, 'checks')}# Troubleshooting: ${a.problem}\n\n${out.join('\n\n')}`)])
      },
    },
  ]
  return tools
}

/** The tools a deployment of this level offers. */
export function toolsFor(kb: Knowledge, level: Level = kb.level): ToolRunner[] {
  return createTools(kb).filter((t) => allows(level, t.level))
}

/**
 * Runs one tool for this deployment. A tool of another edition answers how to get it, so a public deployment never
 * runs a signed-in tool (and the generated server does not list it).
 */
const made = new WeakMap<Knowledge, ToolRunner[]>()

export function runTool(kb: Knowledge, name: string, args: Record<string, unknown>): ToolAnswer {
  if (!made.has(kb)) made.set(kb, createTools(kb))
  const tool = made.get(kb)!.find((t) => t.name === name)
  if (!tool) return fail(`Unknown tool: ${name}.`)
  if (!allows(kb.level, tool.level)) return fail(`${name} is part of the signed-in edition of ProbeStack Atlas. ${kb.pack.atlas.signInHelp}`)
  return tool.run(args)
}
