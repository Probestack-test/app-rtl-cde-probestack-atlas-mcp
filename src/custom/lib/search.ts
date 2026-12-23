import { TITLE_ASKS, understand, type Facets, type Intent, type QueryPlan, type Vocabulary } from './query.js'
import { isStopWord, term, tokens, words } from './text.js'

export type EntryKind = 'topic' | 'doc' | 'glossary' | 'faq' | 'product' | 'walkthrough' | 'recommendation'

export interface SearchEntry {
  kind: EntryKind
  /** The id to look the item up with: a topic id, a documentation path (with #section), a term. */
  id: string
  title: string
  snippet: string
  path?: string
  fields: { title: string; keywords?: string; summary?: string; body?: string }
  /** The intents the entry answers (see facetsOf in query.ts). */
  facets?: Facets
}

export interface SearchHit {
  kind: EntryKind
  id: string
  title: string
  snippet: string
  path?: string
  score: number
}

/** A hit with what ranked it: how much of the question's subject it holds and how well it answers its intent. */
export interface RankedHit {
  hit: SearchHit
  entry: SearchEntry
  /** The share of the subject's weight the entry holds, 0 to 1 (1 for a question with no subject). */
  coverage: number
  /** How strongly it answers the question's intent: 0, 1 or 2. */
  facet: 0 | 1 | 2
}

const WEIGHTS = { title: 6, keywords: 4, summary: 2, body: 1 } as const
const K1 = 1.2
const B = 0.6
/** How much an entry that answers the question's intent is lifted: [touches it, answers it]. */
const PRIMARY_BOOST = [1, 1.35, 2] as const
const SECONDARY_BOOST = [1, 1.1, 1.25] as const
/** For a question with no subject ("who is it for"), the kinds to show first. */
const KIND_ORDER: EntryKind[] = ['topic', 'faq', 'product', 'glossary', 'walkthrough', 'recommendation', 'doc']

interface Indexed {
  entry: SearchEntry
  /** Its place in the pack: topics in the order their files list them, then documentation, terms, answers and the rest. */
  order: number
  tf: Map<string, number>
  length: number
  titleText: string
}

/** A BM25F-style ranked index over titles, keywords, summaries and bodies. Built once per pack. */
export class SearchIndex {
  private readonly items: Indexed[]
  private readonly df = new Map<string, number>()
  private readonly avgLength: number
  /** Every word as written in the entries (no stop words), with the number of entries holding it. */
  private readonly written = new Map<string, number>()
  private readonly byLength = new Map<number, { word: string; count: number }[]>()
  readonly vocabulary: Vocabulary

  constructor(entries: SearchEntry[]) {
    this.items = entries.map((entry, order) => {
      const tf = new Map<string, number>()
      const seen = new Set<string>()
      let length = 0
      for (const field of Object.keys(WEIGHTS) as (keyof typeof WEIGHTS)[]) {
        const text = entry.fields[field] ?? ''
        const ts = tokens(text)
        for (const w of ts) tf.set(w, (tf.get(w) ?? 0) + WEIGHTS[field])
        length += ts.length * WEIGHTS[field]
        for (const w of words(text)) if (w.length > 1 && !isStopWord(w)) seen.add(w)
      }
      for (const w of tf.keys()) this.df.set(w, (this.df.get(w) ?? 0) + 1)
      for (const w of seen) this.written.set(w, (this.written.get(w) ?? 0) + 1)
      return { entry, order, tf, length, titleText: entry.fields.title.toLowerCase() }
    })
    this.avgLength = this.items.reduce((s, i) => s + i.length, 0) / Math.max(1, this.items.length)
    for (const [word, count] of this.written) {
      if (word.length < 2 || /[^a-z-]/.test(word)) continue
      const list = this.byLength.get(word.length) ?? []
      list.push({ word, count })
      this.byLength.set(word.length, list)
    }
    this.vocabulary = {
      has: (word) => this.written.has(word) || this.df.has(term(word) ?? ''),
      candidates: (length) => this.byLength.get(length) ?? [],
    }
  }

  get size(): number {
    return this.items.length
  }

  /** A question read against this index's words: corrected, with its intent and subject. */
  understand(query: string): QueryPlan {
    return understand(query, this.vocabulary)
  }

  search(query: string | QueryPlan, options: { limit?: number; kinds?: EntryKind[] } = {}): SearchHit[] {
    return this.rank(typeof query === 'string' ? this.understand(query) : query, options).map((r) => r.hit)
  }

  /** The ranked entries for a question, with what ranked each. */
  rank(plan: QueryPlan, options: { limit?: number; kinds?: EntryKind[] } = {}): RankedHit[] {
    const limit = options.limit ?? 10
    const allowed = (item: Indexed) => !options.kinds || options.kinds.includes(item.entry.kind)
    if (!plan.terms.length) return plan.intent ? this.byIntent(plan.intent, allowed, limit) : []
    const n = this.items.length
    const total = plan.terms.reduce((s, t) => s + t.weight, 0)
    const phrase = (plan.corrected ?? plan.query).trim().toLowerCase()
    const out: RankedHit[] = []
    for (const item of this.items) {
      if (!allowed(item)) continue
      let score = 0
      let matched = 0
      for (const { term: w, weight } of plan.terms) {
        const f = item.tf.get(w)
        if (!f) continue
        matched += weight
        const df = this.df.get(w) ?? 0
        const idf = Math.log(1 + (n - df + 0.5) / (df + 0.5))
        score += weight * idf * ((f * (K1 + 1)) / (f + K1 * (1 - B + (B * item.length) / this.avgLength)))
      }
      if (!matched) continue
      const coverage = matched / total
      score *= 0.5 + 0.5 * coverage
      if (phrase.length > 3 && item.titleText.includes(phrase)) score *= 1.6
      if (item.titleText === phrase) score *= 1.5
      // Curated topics explain; documentation sections go deep. Prefer the explanation when scores are close.
      if (item.entry.kind === 'topic' || item.entry.kind === 'product') score *= 1.15
      // The intent decides which of the entries about the subject answers the question.
      const facets = item.entry.facets ?? {}
      const facet = plan.intent ? (facets[plan.intent] ?? 0) : 0
      score *= PRIMARY_BOOST[facet]
      for (const other of plan.intents.slice(1)) score *= SECONDARY_BOOST[facets[other] ?? 0]
      out.push({ hit: this.hit(item, score), entry: item.entry, coverage, facet })
    }
    return out.sort((a, b) => b.hit.score - a.hit.score || a.hit.title.localeCompare(b.hit.title)).slice(0, limit)
  }

  /** For a question with an intent and no subject: the entries that answer that intent, the strongest first. */
  private byIntent(intent: Intent, allowed: (item: Indexed) => boolean, limit: number): RankedHit[] {
    const asks = (item: Indexed) => (TITLE_ASKS[intent]?.test(item.entry.title) ? 0 : 1)
    return this.items
      .filter((item) => allowed(item) && (item.entry.facets?.[intent] ?? 0) > 0)
      .map((item) => ({ item, facet: item.entry.facets![intent]! }))
      .sort(
        (a, b) =>
          b.facet - a.facet ||
          asks(a.item) - asks(b.item) ||
          KIND_ORDER.indexOf(a.item.entry.kind) - KIND_ORDER.indexOf(b.item.entry.kind) ||
          a.item.order - b.item.order,
      )
      .slice(0, limit)
      .map(({ item, facet }) => ({ hit: this.hit(item, facet), entry: item.entry, coverage: 1, facet }))
  }

  private hit(item: Indexed, score: number): SearchHit {
    return {
      kind: item.entry.kind,
      id: item.entry.id,
      title: item.entry.title,
      snippet: item.entry.snippet,
      ...(item.entry.path ? { path: item.entry.path } : {}),
      score: Math.round(score * 100) / 100,
    }
  }
}
