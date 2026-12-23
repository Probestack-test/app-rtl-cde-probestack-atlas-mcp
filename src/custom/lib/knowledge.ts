import { docsAddress, normalizePath, resolvePage } from './paths.js'
import { sectionText, topicText } from './render.js'
import { SearchIndex, type EntryKind, type SearchEntry, type SearchHit } from './search.js'
import { clip, closest, slug, tokens } from './text.js'
import type {
  Comparison,
  Diagram,
  DocPage,
  FaqEntry,
  GlossaryEntry,
  Pack,
  Product,
  Recommendation,
  ResourceStep,
  ResourceType,
  Topic,
  Walkthrough,
} from './types.js'

/** Step names people use, mapped to the step ids of ForgeSphere's documentation. */
const STEP_ALIASES: Record<string, string> = {
  onboard: 'onboarding',
  onboarding: 'onboarding',
  requirement: 'requirements',
  requirements: 'requirements',
  behavior: 'requirements',
  behaviour: 'requirements',
  design: 'design',
  designer: 'design',
  specification: 'design',
  spec: 'design',
  validation: 'validation',
  validate: 'validation',
  lint: 'validation',
  linting: 'validation',
  mock: 'mock',
  contract: 'contract',
  'contract-testing': 'contract',
  approval: 'contract',
  development: 'development',
  develop: 'development',
  generation: 'development',
  generate: 'development',
  deploy: 'development',
  deployment: 'development',
  testing: 'testing',
  test: 'testing',
  tests: 'testing',
  'test-cases': 'testing',
  analysis: 'analysis',
  'code-analysis': 'analysis',
  scan: 'analysis',
  review: 'review',
  'code-review': 'review',
  'merge-request': 'review',
  release: 'review',
  completion: 'completion',
  complete: 'completion',
  summary: 'completion',
  view: 'view',
  details: 'view',
  clone: 'clone',
  version: 'version',
  deployments: 'deployments',
  history: 'deployments',
  editor: 'editor',
  ide: 'editor',
  workspace: 'editor',
  activity: 'activity',
}

function stepKey(step: string): string | undefined {
  const s = slug(step).replace(/^step-?\d+-?/, '')
  if (STEP_ALIASES[s]) return STEP_ALIASES[s]
  for (const word of s.split('-')) if (STEP_ALIASES[word]) return STEP_ALIASES[word]
  return undefined
}

/** Everything one Atlas deployment knows, with its lookups. Pure: it only reads the pack it was given. */
export class Knowledge {
  readonly index: SearchIndex
  private readonly topicsById: Map<string, Topic>

  constructor(readonly pack: Pack) {
    this.topicsById = new Map(pack.topics.map((t) => [t.id, t]))
    this.index = new SearchIndex(this.entries())
  }

  get level() {
    return this.pack.level
  }

  private entries(): SearchEntry[] {
    const p = this.pack
    const out: SearchEntry[] = []
    for (const t of p.topics)
      out.push({
        kind: 'topic',
        id: t.id,
        title: t.title,
        snippet: t.summary,
        ...(t.forgespherePath ? { path: docsAddress(t.forgespherePath) } : {}),
        fields: { title: t.title, keywords: t.keywords.join(' '), summary: t.summary, body: topicText(t) },
      })
    for (const page of p.docs) {
      out.push({
        kind: 'doc',
        id: page.path,
        title: page.title,
        snippet: page.description,
        path: docsAddress(page.path),
        fields: { title: page.title, keywords: `${page.group} ${page.path.replace(/[/?=-]/g, ' ')}`, summary: page.description, body: page.sections.map(sectionText).join(' ') },
      })
      for (const s of page.sections) {
        if (s.id === 'overview' || s.id === 'related') continue
        const body = sectionText(s)
        if (body.length < 40) continue
        out.push({
          kind: 'doc',
          id: `${page.path}#${s.id}`,
          title: `${page.title}: ${s.title}`,
          snippet: clip(body, 200),
          path: `${docsAddress(page.path)}#${s.id}`,
          fields: { title: `${page.title} ${s.title}`, body },
        })
      }
    }
    for (const g of p.glossary)
      out.push({ kind: 'glossary', id: g.term, title: g.term, snippet: g.definition, fields: { title: g.term, keywords: (g.aliases ?? []).join(' '), summary: g.definition } })
    for (const f of p.faq)
      out.push({ kind: 'faq', id: f.id, title: f.question, snippet: clip(f.answer, 200), fields: { title: f.question, keywords: (f.keywords ?? []).join(' '), summary: f.answer } })
    for (const pr of p.products)
      out.push({
        kind: 'product',
        id: pr.id,
        title: `${pr.name}: ${pr.subtitle}`,
        snippet: pr.summary,
        fields: { title: `${pr.name} ${pr.subtitle}`, keywords: pr.keywords.join(' '), summary: pr.summary, body: pr.problems.join(' ') },
      })
    for (const w of p.walkthroughs)
      out.push({
        kind: 'walkthrough',
        id: w.id,
        title: w.title,
        snippet: w.goal,
        fields: { title: w.title, keywords: w.keywords.join(' '), summary: w.goal, body: w.steps.map((s) => `${s.title} ${s.detail}`).join(' ') },
      })
    for (const r of p.recommendations)
      out.push({ kind: 'recommendation', id: r.id, title: r.need, snippet: `${r.use}: ${r.why}`, fields: { title: r.need, keywords: r.keywords.join(' '), summary: `${r.use} ${r.why}` } })
    return out
  }

  search(query: string, limit = 10, kinds?: EntryKind[]): SearchHit[] {
    return this.index.search(query, { limit, ...(kinds ? { kinds } : {}) })
  }

  topic(id: string): Topic | undefined {
    return this.topicsById.get(id) ?? this.topicsById.get(slug(id))
  }

  topics(category?: string): Topic[] {
    return this.pack.topics.filter((t) => !category || t.category === category)
  }

  /** Related topics that this deployment holds; references to anything else are left out. */
  related(ids: string[] | undefined): Topic[] {
    return (ids ?? []).map((id) => this.topicsById.get(id)).filter((t): t is Topic => !!t)
  }

  suggestTopics(id: string): string[] {
    return closest(id, this.pack.topics.map((t) => t.id))
  }

  page(path: string): DocPage | undefined {
    return resolvePage(this.pack.docs, path)
  }

  pages(group?: string): DocPage[] {
    return this.pack.docs.filter((p) => !group || p.group.toLowerCase() === group.toLowerCase())
  }

  /** The curated topic about a ForgeSphere address, when there is one. */
  topicForPath(path: string): Topic | undefined {
    const { pathname } = normalizePath(path)
    return this.pack.topics.find((t) => t.forgespherePath && normalizePath(t.forgespherePath).pathname === pathname)
  }

  resourceType(name: string): ResourceType | undefined {
    const s = slug(name)
    return (
      this.pack.resourceTypes.find((r) => r.id === s || r.aliases.includes(s) || slug(r.name) === s) ??
      this.pack.resourceTypes.find((r) => r.aliases.some((a) => s.includes(a)))
    )
  }

  step(type: ResourceType, step: string): ResourceStep | undefined {
    const key = stepKey(step)
    const s = slug(step)
    return type.steps.find((x) => x.id === key) ?? type.steps.find((x) => slug(x.title) === s || slug(x.title).includes(s))
  }

  glossary(term?: string): GlossaryEntry[] {
    if (!term) return this.pack.glossary
    const s = slug(term)
    const exact = this.pack.glossary.filter((g) => slug(g.term) === s || (g.aliases ?? []).some((a) => slug(a) === s))
    if (exact.length) return exact
    const hits = this.search(term, 5, ['glossary'])
    return hits.map((h) => this.pack.glossary.find((g) => g.term === h.id)!).filter(Boolean)
  }

  faq(question?: string, limit = 5): FaqEntry[] {
    if (!question) return this.pack.faq
    return this.search(question, limit, ['faq']).map((h) => this.pack.faq.find((f) => f.id === h.id)!)
  }

  walkthrough(idOrGoal: string): Walkthrough | undefined {
    const byId = this.pack.walkthroughs.find((w) => w.id === slug(idOrGoal))
    if (byId) return byId
    const hit = this.search(idOrGoal, 1, ['walkthrough'])[0]
    return hit ? this.pack.walkthroughs.find((w) => w.id === hit.id) : undefined
  }

  recommend(goal: string, limit = 3): Recommendation[] {
    const words = new Set(tokens(goal))
    const scored = this.pack.recommendations.map((r) => {
      const keys = r.keywords.flatMap((k) => tokens(k))
      const overlap = keys.filter((k) => words.has(k)).length
      return { r, score: overlap / Math.sqrt(keys.length || 1) }
    })
    const byKeywords = scored.filter((x) => x.score > 0).sort((a, b) => b.score - a.score)
    if (byKeywords.length) return byKeywords.slice(0, limit).map((x) => x.r)
    return this.search(goal, limit, ['recommendation']).map((h) => this.pack.recommendations.find((r) => r.id === h.id)!)
  }

  compare(a: string, b: string): { comparison: Comparison; swapped: boolean } | undefined {
    const matches = (aliases: string[], name: string) => {
      const s = slug(name)
      return aliases.some((x) => slug(x) === s || s.includes(slug(x)))
    }
    for (const c of this.pack.comparisons) {
      if (matches(c.aliases[0], a) && matches(c.aliases[1], b)) return { comparison: c, swapped: false }
      if (matches(c.aliases[1], a) && matches(c.aliases[0], b)) return { comparison: c, swapped: true }
    }
    return undefined
  }

  product(name: string): Product | undefined {
    const s = slug(name)
    return (
      this.pack.products.find((p) => p.id === s || slug(p.name) === s || slug(`${p.name} ${p.subtitle}`) === s) ??
      this.pack.products.find((p) => p.keywords.some((k) => slug(k) === s)) ??
      this.pack.products.find((p) => slug(`${p.name} ${p.subtitle}`).includes(s))
    )
  }

  diagram(id: string): Diagram | undefined {
    return this.pack.diagrams.find((d) => d.id === slug(id))
  }
}
