import { tokens, unique } from './text.js'

export type EntryKind = 'topic' | 'doc' | 'glossary' | 'faq' | 'product' | 'walkthrough' | 'recommendation'

export interface SearchEntry {
  kind: EntryKind
  /** The id to look the item up with: a topic id, a documentation path (with #section), a term. */
  id: string
  title: string
  snippet: string
  path?: string
  fields: { title: string; keywords?: string; summary?: string; body?: string }
}

export interface SearchHit {
  kind: EntryKind
  id: string
  title: string
  snippet: string
  path?: string
  score: number
}

const WEIGHTS = { title: 6, keywords: 4, summary: 2, body: 1 } as const
const K1 = 1.2
const B = 0.6

interface Indexed {
  entry: SearchEntry
  tf: Map<string, number>
  length: number
  titleText: string
}

/** A BM25F-style ranked index over titles, keywords, summaries and bodies. Built once per pack. */
export class SearchIndex {
  private readonly items: Indexed[]
  private readonly df = new Map<string, number>()
  private readonly avgLength: number

  constructor(entries: SearchEntry[]) {
    this.items = entries.map((entry) => {
      const tf = new Map<string, number>()
      let length = 0
      for (const field of Object.keys(WEIGHTS) as (keyof typeof WEIGHTS)[]) {
        const words = tokens(entry.fields[field] ?? '')
        for (const w of words) tf.set(w, (tf.get(w) ?? 0) + WEIGHTS[field])
        length += words.length * WEIGHTS[field]
      }
      for (const w of tf.keys()) this.df.set(w, (this.df.get(w) ?? 0) + 1)
      return { entry, tf, length, titleText: entry.fields.title.toLowerCase() }
    })
    this.avgLength = this.items.reduce((s, i) => s + i.length, 0) / Math.max(1, this.items.length)
  }

  get size(): number {
    return this.items.length
  }

  search(query: string, options: { limit?: number; kinds?: EntryKind[] } = {}): SearchHit[] {
    const words = unique(tokens(query))
    if (!words.length) return []
    const n = this.items.length
    const phrase = query.trim().toLowerCase()
    const hits: SearchHit[] = []
    for (const item of this.items) {
      if (options.kinds && !options.kinds.includes(item.entry.kind)) continue
      let score = 0
      let matched = 0
      for (const w of words) {
        const f = item.tf.get(w)
        if (!f) continue
        matched++
        const df = this.df.get(w) ?? 0
        const idf = Math.log(1 + (n - df + 0.5) / (df + 0.5))
        score += idf * ((f * (K1 + 1)) / (f + K1 * (1 - B + (B * item.length) / this.avgLength)))
      }
      if (!matched) continue
      score *= 0.5 + (0.5 * matched) / words.length
      if (phrase.length > 3 && item.titleText.includes(phrase)) score *= 1.6
      if (item.titleText === phrase) score *= 1.5
      // Curated topics explain; documentation sections go deep. Prefer the explanation when scores are close.
      if (item.entry.kind === 'topic' || item.entry.kind === 'product') score *= 1.15
      hits.push({
        kind: item.entry.kind,
        id: item.entry.id,
        title: item.entry.title,
        snippet: item.entry.snippet,
        ...(item.entry.path ? { path: item.entry.path } : {}),
        score: Math.round(score * 100) / 100,
      })
    }
    return hits.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title)).slice(0, options.limit ?? 10)
  }
}
