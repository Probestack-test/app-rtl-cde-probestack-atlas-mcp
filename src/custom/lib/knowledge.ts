import { docsAddress, normalizePath, resolvePage } from './paths.js'
import { sectionText, topicText } from './render.js'
import { facetsOf, headingFacets, roleOf, type QueryPlan } from './query.js'
import { SearchIndex, type EntryKind, type RankedHit, type SearchEntry, type SearchHit } from './search.js'
import { clip, closest, slug, tokens, words } from './text.js'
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
  TopicSection,
  Walkthrough,
} from './types.js'

/** The short answer put before the results when the best one clearly answers the question. */
export interface Answer {
  kind: EntryKind | 'comparison'
  id: string
  title: string
  text: string
}

/** A question asked of the knowledge base: how it was read, what ranked first, and the best answer when there is one. */
export interface Asked {
  plan: QueryPlan
  ranked: RankedHit[]
  hits: SearchHit[]
  answer?: Answer
  /** The comparison the question names, when it compares two things Atlas compares. */
  comparison?: { comparison: Comparison; a: string; b: string }
}

/** A topic section as plain lines, for a short answer. */
function sectionPlain(s: TopicSection): string {
  return [
    ...(s.paragraphs ?? []),
    ...(s.steps ?? []).map((x, i) => `${i + 1}. ${x}`),
    ...(s.bullets ?? []).map((x) => `- ${x}`),
    ...(s.table?.rows.map((r) => `- ${r[0]}: ${r.slice(1).join(' ')}`) ?? []),
  ].join('\n')
}

/** A section with only its rows and bullets that hold one of the terms, when some do ("who uses it for security"). */
function focus(s: TopicSection, terms: string[]): TopicSection {
  if (!terms.length) return s
  const holds = (text: string) => {
    const have = new Set(tokens(text))
    return terms.some((t) => have.has(t))
  }
  const rows = s.table?.rows.filter((r) => holds(r.join(' ')))
  const bullets = s.bullets?.filter(holds)
  if (!rows?.length && !bullets?.length) return s
  return {
    heading: s.heading,
    ...(bullets?.length ? { bullets } : {}),
    ...(rows?.length && s.table ? { table: { headers: s.table.headers, rows } } : {}),
  }
}

/** Shortens a multi-line answer at a line, or at a word when one line is too long. */
function clipLines(text: string, max: number): string {
  if (text.length <= max) return text
  const lines = text.split('\n')
  const kept: string[] = []
  for (const line of lines) {
    if ([...kept, line].join('\n').length > max) break
    kept.push(line)
  }
  return kept.length ? `${kept.join('\n')}\n…` : clip(text, max)
}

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
        facets: facetsOf({
          kind: 'topic',
          id: t.id,
          title: t.title,
          headings: t.sections.map((x) => x.heading),
          stepHeadings: t.sections.filter((x) => x.steps?.length).map((x) => x.heading),
          ...(t.forgespherePath ? { forgespherePath: t.forgespherePath } : {}),
        }),
      })
    for (const page of p.docs) {
      out.push({
        kind: 'doc',
        id: page.path,
        title: page.title,
        snippet: page.description,
        path: docsAddress(page.path),
        fields: { title: page.title, keywords: `${page.group} ${page.path.replace(/[/?=-]/g, ' ')}`, summary: page.description, body: page.sections.map(sectionText).join(' ') },
        facets: facetsOf({ kind: 'doc', id: page.path, title: page.title, sections: page.sections.map((x) => x.id) }),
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
          facets: facetsOf({ kind: 'doc', id: `${page.path}#${s.id}`, title: s.title, section: s.id }),
        })
      }
    }
    for (const g of p.glossary)
      out.push({ kind: 'glossary', id: g.term, title: g.term, snippet: g.definition, fields: { title: g.term, keywords: (g.aliases ?? []).join(' '), summary: g.definition }, facets: facetsOf({ kind: 'glossary', id: g.term, title: g.term }) })
    for (const f of p.faq)
      out.push({ kind: 'faq', id: f.id, title: f.question, snippet: clip(f.answer, 200), fields: { title: f.question, keywords: (f.keywords ?? []).join(' '), summary: f.answer }, facets: facetsOf({ kind: 'faq', id: f.id, title: f.question }) })
    for (const pr of p.products)
      out.push({
        kind: 'product',
        id: pr.id,
        title: `${pr.name}: ${pr.subtitle}`,
        snippet: pr.summary,
        fields: { title: `${pr.name} ${pr.subtitle}`, keywords: pr.keywords.join(' '), summary: pr.summary, body: pr.problems.join(' ') },
        facets: facetsOf({ kind: 'product', id: pr.id, title: pr.name }),
      })
    for (const w of p.walkthroughs)
      out.push({
        kind: 'walkthrough',
        id: w.id,
        title: w.title,
        snippet: w.goal,
        fields: { title: w.title, keywords: w.keywords.join(' '), summary: w.goal, body: w.steps.map((s) => `${s.title} ${s.detail}`).join(' ') },
        facets: facetsOf({ kind: 'walkthrough', id: w.id, title: w.title }),
      })
    for (const r of p.recommendations)
      out.push({ kind: 'recommendation', id: r.id, title: r.need, snippet: `${r.use}: ${r.why}`, fields: { title: r.need, keywords: r.keywords.join(' '), summary: `${r.use} ${r.why}` }, facets: facetsOf({ kind: 'recommendation', id: r.id, title: r.need }) })
    return out
  }

  search(query: string | QueryPlan, limit = 10, kinds?: EntryKind[]): SearchHit[] {
    return this.index.search(query, { limit, ...(kinds ? { kinds } : {}) })
  }

  /** A question read against what this deployment holds: its words corrected, its intent and subject found. */
  understand(query: string): QueryPlan {
    return this.index.understand(query)
  }

  /** Asks a question: the ranked results, how the question was read and, when the best result clearly answers it, the answer. */
  ask(query: string, limit = 10, kinds?: EntryKind[]): Asked {
    const plan = this.understand(query)
    const ranked = this.index.rank(plan, { limit, ...(kinds ? { kinds } : {}) })
    const comparison = plan.intent === 'compare' || plan.intent === 'recommend' ? this.comparisonIn(plan.words.join(' ')) : undefined
    const answer = this.answer(plan, ranked, comparison)
    return { plan, ranked, hits: ranked.map((r) => r.hit), ...(answer ? { answer } : {}), ...(comparison ? { comparison } : {}) }
  }

  /** The two things a question compares, when Atlas compares them; in the order the question names them. */
  comparisonIn(text: string): { comparison: Comparison; a: string; b: string } | undefined {
    const said = ` ${words(text).join(' ')} `
    const at = (aliases: string[]) => {
      let best: { alias: string; index: number } | undefined
      for (const alias of aliases) {
        const phrase = ` ${words(alias).join(' ')} `
        const index = said.indexOf(phrase)
        if (index >= 0 && (!best || alias.length > best.alias.length)) best = { alias, index }
      }
      return best
    }
    let found: { comparison: Comparison; a: string; b: string; length: number } | undefined
    for (const c of this.pack.comparisons) {
      const x = at(c.aliases[0])
      const y = at(c.aliases[1])
      if (!x || !y || x.index === y.index) continue
      const [first, second] = x.index < y.index ? [x, y] : [y, x]
      const length = x.alias.length + y.alias.length
      if (!found || length > found.length) found = { comparison: c, a: first.alias, b: second.alias, length }
    }
    return found ? { comparison: found.comparison, a: found.a, b: found.b } : undefined
  }

  /**
   * The short answer to put first, when the best result clearly answers the question: it holds most of the
   * subject and answers the question's intent. A FAQ answers with its answer, a term with its definition, a topic
   * with the section that answers the intent (or its summary), a product with its summary.
   */
  answer(plan: QueryPlan, ranked: RankedHit[], comparison?: { comparison: Comparison; a: string; b: string }): Answer | undefined {
    if (comparison) {
      const c = comparison.comparison
      return { kind: 'comparison', id: c.id, title: `${c.items[0]} or ${c.items[1]}`, text: `${c.summary} ${c.choose}` }
    }
    const top = ranked[0]
    if (!top) return undefined
    const answersIntent = !plan.intent || top.facet > 0 || top.entry.kind === 'faq' || top.entry.kind === 'glossary'
    const holdsSubject = plan.terms.length ? top.coverage >= (plan.intent ? 0.6 : 0.75) : top.facet === 2
    if (!answersIntent || !holdsSubject) return undefined
    const { kind, id } = top.entry
    const base = { kind, id, title: top.entry.title }
    switch (kind) {
      case 'faq': {
        const f = this.pack.faq.find((x) => x.id === id)
        return f ? { ...base, text: f.answer } : undefined
      }
      case 'glossary': {
        const g = this.pack.glossary.find((x) => x.term === id)
        return g ? { ...base, text: g.definition } : undefined
      }
      case 'topic': {
        const t = this.topic(id)
        if (!t) return undefined
        const found = this.sectionFor(t, plan)
        if (!found) return { ...base, text: t.summary }
        const section = focus(found.section, found.rest)
        return { ...base, text: `${section.heading}:\n${clipLines(sectionPlain(section), 1200)}` }
      }
      case 'product': {
        const p = this.pack.products.find((x) => x.id === id)
        if (!p) return undefined
        return { ...base, text: plan.intent === 'why' ? `${p.summary}\nProblems it solves:\n${p.problems.map((x) => `- ${x}`).join('\n')}` : p.summary }
      }
      case 'walkthrough': {
        const w = this.pack.walkthroughs.find((x) => x.id === id)
        return w ? { ...base, text: `${w.goal}\n${w.steps.map((s, i) => `${i + 1}. ${s.title}`).join('\n')}` } : undefined
      }
      case 'recommendation': {
        const r = this.pack.recommendations.find((x) => x.id === id)
        return r ? { ...base, text: `${r.use}. ${r.why}` } : undefined
      }
      case 'doc': {
        const [path, sectionId] = id.split('#')
        const page = this.page(path!)
        if (!page) return undefined
        const section = sectionId ? page.sections.find((x) => x.id === sectionId) : undefined
        if (section) return { ...base, text: clipLines(sectionText(section), 900) }
        const pick = plan.intent === 'how' ? 'procedure' : plan.intent === 'troubleshoot' ? 'checks' : undefined
        const part = pick ? page.sections.find((x) => x.id === pick) : undefined
        const lines = part ? [...(part.steps ?? []).map((x, i) => `${i + 1}. ${x}`), ...(part.bullets ?? []).map((x) => `- ${x}`)] : []
        return { ...base, text: [page.description, ...lines].join('\n') }
      }
    }
  }

  /**
   * The section of a topic that answers the question: the section of the role it names, or of the sections whose
   * heading answers its intent (for a how question, also those that are steps), the one that holds most of the
   * subject beyond the topic's own (its title and keywords), the strongest first. None when another section holds
   * more of that subject: the summary answers better then.
   */
  private sectionFor(t: Topic, plan: QueryPlan): { section: TopicSection; rest: string[] } | undefined {
    const intent = plan.intent
    if (!intent) return undefined
    const own = new Set(tokens(`${t.title} ${t.keywords.join(' ')}`))
    const rest = plan.terms.filter((x) => !own.has(x.term))
    const role = roleOf(plan)
    if (role && (intent === 'who' || intent === 'why')) {
      const named = t.sections.find((s) => s.heading.toLowerCase().includes(role.replace('-', ' ')))
      if (named) return { section: named, rest: [] }
    }
    const strength = (s: TopicSection) => Math.max(headingFacets(s.heading)[intent] ?? 0, intent === 'how' && s.steps?.length ? 1 : 0)
    const held = (s: TopicSection) => {
      const have = new Set(tokens(`${s.heading} ${sectionPlain(s)}`))
      return rest.reduce((sum, x) => sum + (have.has(x.term) ? x.weight : 0), 0)
    }
    let best: { s: TopicSection; held: number; strength: number } | undefined
    let most = 0
    for (const s of t.sections) {
      const h = held(s)
      most = Math.max(most, h)
      const st = strength(s)
      if (!st) continue
      if (!best || h > best.held || (h === best.held && st > best.strength)) best = { s, held: h, strength: st }
    }
    return best && best.held >= most ? { section: best.s, rest: rest.map((x) => x.term) } : undefined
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
    const named = (name: string) => {
      const s = slug(name)
      return this.pack.glossary.filter((g) => slug(g.term) === s || (g.aliases ?? []).some((a) => slug(a) === s))
    }
    // "grants", "what is a grant", "define grant", "what does quarantine mean", and the same with a typo.
    const bare = term
      .trim()
      .replace(/[?.!]+$/, '')
      .replace(/^(what\s+(is|are|does)\s+|what['’]?s\s+|define\s+|definition\s+of\s+|meaning\s+of\s+|explain\s+)/i, '')
      .replace(/^(an?|the)\s+/i, '')
      .replace(/\s+(mean|means|stand\s+for)$/i, '')
    const plan = this.understand(term)
    for (const name of [term, bare, ...(plan.corrected ? [this.understand(bare).corrected ?? bare] : [])]) {
      const exact = named(name)
      if (exact.length) return exact
    }
    const hits = this.search(plan, 5, ['glossary'])
    return hits.map((h) => this.pack.glossary.find((g) => g.term === h.id)!).filter(Boolean)
  }

  faq(question?: string, limit = 5): FaqEntry[] {
    if (!question) return this.pack.faq
    return this.search(this.understand(question), limit, ['faq']).map((h) => this.pack.faq.find((f) => f.id === h.id)!)
  }

  walkthrough(idOrGoal: string): Walkthrough | undefined {
    const byId = this.pack.walkthroughs.find((w) => w.id === slug(idOrGoal))
    if (byId) return byId
    const hit = this.search(idOrGoal, 1, ['walkthrough'])[0]
    return hit ? this.pack.walkthroughs.find((w) => w.id === hit.id) : undefined
  }

  recommend(goal: string, limit = 3): Recommendation[] {
    const plan = this.understand(goal)
    const words = new Set([...tokens(goal), ...plan.terms.map((t) => t.term)])
    const scored = this.pack.recommendations.map((r) => {
      const keys = r.keywords.flatMap((k) => tokens(k))
      const overlap = keys.filter((k) => words.has(k)).length
      return { r, score: overlap / Math.sqrt(keys.length || 1) }
    })
    const byKeywords = scored.filter((x) => x.score > 0).sort((a, b) => b.score - a.score)
    if (byKeywords.length) return byKeywords.slice(0, limit).map((x) => x.r)
    return this.search(plan, limit, ['recommendation']).map((h) => this.pack.recommendations.find((r) => r.id === h.id)!)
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
