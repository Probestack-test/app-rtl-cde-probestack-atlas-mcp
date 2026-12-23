/**
 * Understanding a question before it is searched: which kind of answer it asks for (its intent), which words are its
 * subject, and which words were mistyped. Plain rules over the words of the question and edit distance against the
 * words the knowledge base holds: deterministic, fast and with no dependencies.
 */
import { hasSynonym, isStopWord, term, typingDistance, words as splitWords } from './text.js'

/** The kinds of answer a question can ask for. */
export type Intent = 'who' | 'why' | 'what' | 'how' | 'compare' | 'troubleshoot' | 'where' | 'recommend'

/** Every intent, in the order that settles a tie: the more specific question wins. */
export const INTENTS: readonly Intent[] = ['troubleshoot', 'compare', 'recommend', 'who', 'why', 'where', 'how', 'what']

/** What a question of each intent asks for, in words a person reads. */
export const INTENT_LABEL: Record<Intent, string> = {
  who: 'who uses it and what each of them gets',
  why: 'why it exists and which problems it solves',
  what: 'what it is',
  how: 'how to do it, step by step',
  compare: 'how two options differ',
  troubleshoot: 'what to check when something goes wrong',
  where: 'where to find it in ForgeSphere',
  recommend: 'which option to choose',
}

/** How strongly an entry answers each intent: 2 answers it, 1 touches it. */
export type Facets = Partial<Record<Intent, 1 | 2>>

/** A phrase that shows an intent, and how much it counts. A question has an intent when its phrases count 3 or more. */
const CUES: { intent: Intent; weight: number; pattern: RegExp }[] = [
  { intent: 'compare', weight: 5, pattern: /\b(difference|differences|differ|different from|vs|versus|compare|compared|comparison|better than|same as|or should i)\b/ },
  { intent: 'compare', weight: 3, pattern: /\bwhich is better\b|\bbetter\b.*\bor\b|\bor\b.*\bbetter\b/ },
  { intent: 'troubleshoot', weight: 5, pattern: /\b[45]\d\d\b|\b(not working|doesnt work|does not work|dont work|isnt working|stopped working|unauthorized|forbidden|troubleshoot|troubleshooting)\b/ },
  { intent: 'troubleshoot', weight: 4, pattern: /\b(error|errors|fail|fails|failed|failing|failure|broken|refused|refuses|denied|rejected|crash|crashes|timeout|timed out|fix)\b/ },
  { intent: 'troubleshoot', weight: 3, pattern: /\b(cannot|cant|can not|unable|stuck|wrong|missing|not listed|not shown|disabled|lost)\b/ },
  {
    intent: 'recommend',
    weight: 4,
    pattern:
      /\b(which|what) (\w+ ){0,4}(should|shall|would|do|can) (i|we) (use|choose|pick|take|go with|start with)\b|\bshould (i|we) use\b|\b(best|recommended|suitable|right) (\w+ )?(for|way|choice|option|type)\b|\brecommend\w*\b|\bsuggest\w*\b|\bwhich (one|option|type|resource type|product|tool)\b|\b(choose|pick)\b/,
  },
  { intent: 'who', weight: 5, pattern: /\bwho\b|\bwhom\b/ },
  { intent: 'who', weight: 3, pattern: /\b(is it for|are they for|meant for|intended for|target (users|audience)|audience|personas?|customers?|users|kind of (people|teams|companies))\b/ },
  { intent: 'why', weight: 5, pattern: /\bwhy\b/ },
  {
    intent: 'why',
    weight: 3,
    pattern: /\b(benefits?|advantages?|value of|worth it|purpose|reasons?|point of|what problems?|which problems?|problems? (it|does|do|they|that|would) solve|solves?|pain points?|motivation)\b/,
  },
  { intent: 'what', weight: 3, pattern: /^(what|whats)\b|\bwhat (is|are|does|do)\b|\bwhats\b/ },
  { intent: 'what', weight: 3, pattern: /\b(explain|define|definition|meaning|mean|means|overview|introduction|intro|describe|tell me about|stand for|stands for)\b/ },
  { intent: 'how', weight: 5, pattern: /^how\b|\bhow (do|does|can|to|should|would|is|are|could|did|i|we)\b/ },
  { intent: 'how', weight: 3, pattern: /\b(steps?|step by step|set ?up|setup|configure|install|walk ?through|guide|get started|getting started|instructions?|procedure)\b/ },
  { intent: 'how', weight: 3, pattern: /^(create|build|make|add|connect|enable|set|deploy|onboard|import|generate|publish|register|give|revoke|rotate|promote|migrate|start)\b/ },
  { intent: 'where', weight: 5, pattern: /\bwhere\b/ },
  { intent: 'where', weight: 4, pattern: /\b(which page|what page|find the page|which screen|which menu|what menu|locate|location of|navigate to|link to)\b/ },
]

/** Words that only say which kind of answer is wanted; they are not searched for. */
const QUESTION_ONLY = new Set(
  'about between best better choose choosing compare compared comparison could define definition describe difference differ explain meaning mean means pick please prefer recommend recommended recommendation suggest suggestion tell versus vs want whom whose would'.split(
    ' ',
  ),
)

/** Words that show an intent and also say something about the subject: searched for, at half weight. */
const CUE_CONTENT = new Set(
  'benefit benefits advantage advantages value purpose reason reasons problem problems solve solves solved user users role roles team teams customer customers audience persona personas step steps setup error errors fail fails failed failing failure broken troubleshoot troubleshooting page pages find locate'.split(
    ' ',
  ),
)

/** Words a mistyped word may be read as besides the words of the knowledge base: the words questions are made of. */
const QUESTION_VOCABULARY = new Set(
  'who why what how where which when use uses used using user users does should would could will difference between versus compare error fails failed working broken steps setup configure install create recommend choose best explain define meaning benefit benefits value purpose reason page find problem problems solve solves customers audience roles team teams'.split(
    ' ',
  ),
)

/** Words that open or carry a question; a mistyped word right after one is most likely a question word too. */
const QUESTION_CONTEXT = new Set('who why what whats how where which when will would should shall can could do does did is are was were to i we'.split(' '))

/** Words (after a correction) worth less than a word as typed. */
const CORRECTED_WEIGHT = 0.7
const CUE_WEIGHT = 0.5

export interface Correction {
  from: string
  to: string
}

/** One searched term: a word as the index holds it, and how much it counts. */
export interface QueryTerm {
  term: string
  weight: number
}

/** A question, understood. */
export interface QueryPlan {
  /** The question as asked. */
  query: string
  /** Its words, lower-cased and corrected, in order. */
  words: string[]
  /** The question with its spelling corrected, when a word was corrected. */
  corrected?: string
  corrections: Correction[]
  /** The kind of answer it asks for, when it shows one. */
  intent?: Intent
  /** Every intent it shows, strongest first. */
  intents: Intent[]
  /** What it is about, as terms the index holds. Empty for a question with no subject ("who is it for"). */
  terms: QueryTerm[]
  /** What it is about, in its own (corrected) words. */
  subject: string
}

/** The words a knowledge base holds, for reading mistyped words. */
export interface Vocabulary {
  /** True when the knowledge base holds the word, as written or as search indexes it. */
  has(word: string): boolean
  /** The words of one length that a mistyped word may be read as, with the number of entries that hold each. */
  candidates(length: number): readonly { word: string; count: number }[]
}

/** The most likely word a person meant, or nothing when the word is known or nothing is close enough. */
function correction(word: string, at: number, all: string[], vocabulary: Vocabulary): string | undefined {
  if (word.length < 3 || /\d/.test(word) || isStopWord(word) || QUESTION_VOCABULARY.has(word) || QUESTION_ONLY.has(word) || hasSynonym(word))
    return undefined
  if (vocabulary.has(word)) return undefined
  const max = word.length <= 5 ? 1 : 2
  // Right after a question word ("who will sue"), or opening the question ("hwo do i"), it is most likely a question word.
  const asked = at === 0 || all.slice(Math.max(0, at - 2), at).some((w) => QUESTION_CONTEXT.has(w))
  let best: { word: string; d: number; question: boolean; count: number } | undefined
  const consider = (candidate: string, count: number, question: boolean) => {
    if (candidate === word) return
    const d = typingDistance(word, candidate, max)
    if (d > max) return
    const preferQuestion = question && asked
    if (
      !best ||
      d < best.d ||
      (d === best.d && preferQuestion && !best.question) ||
      (d === best.d && preferQuestion === best.question && (count > best.count || (count === best.count && candidate < best.word)))
    )
      best = { word: candidate, d, question: preferQuestion, count }
  }
  for (let length = Math.max(2, word.length - max); length <= word.length + max; length++)
    for (const c of vocabulary.candidates(length)) consider(c.word, c.count, QUESTION_VOCABULARY.has(c.word))
  for (const q of QUESTION_VOCABULARY) if (Math.abs(q.length - word.length) <= max && !vocabulary.has(q)) consider(q, 0, true)
  return best?.word
}

/** The intents a question shows, strongest first; ties go to the more specific intent. */
export function intentsOf(words: string[]): Intent[] {
  const text = words.join(' ')
  const score = new Map<Intent, number>()
  for (const cue of CUES) if (cue.pattern.test(text)) score.set(cue.intent, (score.get(cue.intent) ?? 0) + cue.weight)
  // "Why does the deployment fail?" and "how do I fix a 403?" ask what to check, not why or how in general.
  if (score.has('troubleshoot') && (score.has('why') || score.has('how'))) score.set('troubleshoot', score.get('troubleshoot')! + 2)
  return INTENTS.filter((i) => (score.get(i) ?? 0) >= 3).sort((a, b) => score.get(b)! - score.get(a)! || INTENTS.indexOf(a) - INTENTS.indexOf(b))
}

/** Reads a question: corrects mistyped words, finds its intent and its subject. */
export function understand(query: string, vocabulary?: Vocabulary): QueryPlan {
  const typed = splitWords(query)
  const corrections: Correction[] = []
  const words = typed.map((w, i) => {
    const to = vocabulary ? correction(w, i, typed, vocabulary) : undefined
    if (!to) return w
    corrections.push({ from: w, to })
    return to
  })
  const intents = intentsOf(words)
  const fixed = new Set(corrections.map((c) => c.to))
  const weights = new Map<string, number>()
  const subject: string[] = []
  for (const w of words) {
    if (QUESTION_ONLY.has(w)) continue
    const t = term(w)
    if (!t) continue
    subject.push(w)
    const weight = fixed.has(w) ? CORRECTED_WEIGHT : CUE_CONTENT.has(w) ? CUE_WEIGHT : 1
    weights.set(t, Math.max(weights.get(t) ?? 0, weight))
  }
  let corrected: string | undefined
  if (corrections.length) {
    corrected = query
    for (const c of corrections) corrected = corrected.replace(new RegExp(`\\b${c.from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i'), c.to)
  }
  return {
    query,
    words,
    ...(corrected !== undefined ? { corrected } : {}),
    corrections,
    ...(intents[0] ? { intent: intents[0] } : {}),
    intents,
    terms: [...weights].map(([t, weight]) => ({ term: t, weight })),
    subject: subject.join(' '),
  }
}

/** Section headings that answer an intent, and how strongly. */
const HEADINGS: { intent: Intent; strength: 1 | 2; pattern: RegExp }[] = [
  { intent: 'who', strength: 2, pattern: /^who\b|\bwho (uses|does|may|decides|approves)\b/i },
  { intent: 'who', strength: 1, pattern: /^for (developers|architects|platform teams|security|product owners|managers)\b|\broles?\b|\busers?\b/i },
  { intent: 'why', strength: 2, pattern: /^why\b|\bwhy it exists\b|^the idea\b|^the situation\b|\bproblems?\b|\bbenefits?\b/i },
  { intent: 'what', strength: 1, pattern: /^what (it|mcp|probestack|atlas)\b|^in one sentence\b|\boverview\b|^the (three platforms|seven types|eleven steps|gateway resource types|checks|controls)\b|^modules\b|^its parts\b/i },
  {
    intent: 'how',
    strength: 2,
    pattern: /^what to do\b|^how to\b|^first steps\b|^giving\b|^creating\b|^adding\b|^connect\b|^using\b|^running\b|^deploying\b|^managing\b|^set\b|^actions\b|^the template route\b|^four ways in\b/i,
  },
  { intent: 'troubleshoot', strength: 2, pattern: /^checks\b|troubleshoot/i },
  { intent: 'troubleshoot', strength: 1, pattern: /^when it cannot\b|^reading (the|a) result\b|^good to know\b|^remember\b|^when the design changes\b/i },
  { intent: 'where', strength: 2, pattern: /^where\b|^pages\b|^inboxes\b|^views\b/i },
  { intent: 'compare', strength: 2, pattern: /^choosing\b|\bor onboarding\b|\bcompare\b/i },
  { intent: 'recommend', strength: 2, pattern: /^choosing\b|^good for\b|^where to start\b/i },
  { intent: 'how', strength: 1, pattern: /^where to start\b/i },
]

/** Documentation section ids that answer an intent. */
const DOC_SECTIONS: { intent: Intent; strength: 1 | 2; ids: string[] }[] = [
  { intent: 'how', strength: 2, ids: ['procedure', 'workflow', 'start', 'creation-mode', 'operations', 'next', 'select-spec'] },
  { intent: 'how', strength: 1, ids: ['before-you-start', 'configuration', 'delivery', 'decisions', 'review-checklist', 'checklist', 'review'] },
  { intent: 'troubleshoot', strength: 2, ids: ['checks', 'troubleshooting', 'verify', 'not-yet', 'readiness'] },
  { intent: 'where', strength: 2, ids: ['navigation', 'destination', 'catalog'] },
  { intent: 'why', strength: 1, ids: ['purpose', 'context', 'journey'] },
  { intent: 'what', strength: 1, ids: ['options', 'resource-details', 'interpretation'] },
]

/** The intents a section heading answers. */
export function headingFacets(heading: string): Facets {
  const out: Facets = {}
  for (const h of HEADINGS) if (h.pattern.test(heading) && (out[h.intent] ?? 0) < h.strength) out[h.intent] = h.strength
  return out
}

function merge(into: Facets, from: Facets): Facets {
  for (const [intent, strength] of Object.entries(from) as [Intent, 1 | 2][]) if ((into[intent] ?? 0) < strength) into[intent] = strength
  return into
}

/** What one entry of the index can answer, from its kind, id, title and the headings of its parts. */
export function facetsOf(entry: {
  kind: 'topic' | 'doc' | 'glossary' | 'faq' | 'product' | 'walkthrough' | 'recommendation'
  id: string
  title: string
  headings?: string[]
  /** Headings of the topic's sections that are steps to follow. */
  stepHeadings?: string[]
  /** For a documentation entry: the id of its section, or nothing for the whole page. */
  section?: string
  /** For a whole documentation page: the ids of its sections. */
  sections?: string[]
  forgespherePath?: string
}): Facets {
  const f: Facets = {}
  const title = entry.title
  switch (entry.kind) {
    case 'glossary':
      return { what: 2 }
    case 'walkthrough':
      return { how: 2 }
    case 'recommendation':
      return { recommend: 2 }
    case 'product':
      return { what: 2, why: 1 }
    case 'faq': {
      const q = title.toLowerCase()
      if (/^who\b/.test(q)) f.who = 2
      if (/^why\b/.test(q)) f.why = 2
      if (/^what (is|are|does|can)\b/.test(q)) f.what = 2
      if (/^how\b/.test(q)) f.how = 2
      if (/^where\b/.test(q)) f.where = 2
      if (/^(which|should)\b/.test(q)) f.recommend = 2
      if (/\b(difference|same as)\b/.test(q)) f.compare = 2
      if (/\b(refused|lost|missing|not listed|disabled|cannot|can i not|error|fails?|failed|401|403)\b/.test(q)) f.troubleshoot = 2
      return f
    }
    case 'topic': {
      const id = entry.id
      if (/-overview$/.test(id) || /^(what|about)\b/i.test(title) || /\bat a glance\b/i.test(title)) f.what = 2
      if (/-(why|problems)$/.test(id) || /^why\b/i.test(title) || /\bproblems\b.*\bsolves?\b/i.test(title)) f.why = 2
      if (/^who\b/i.test(title)) f.who = 2
      if (/^step-/.test(id) || id === 'getting-started' || /^(getting started|building|using|running|managing|setting up|from onboarding)\b/i.test(title)) f.how = 2
      if (/^compare-/.test(id)) {
        f.compare = 2
        f.recommend = 1
      }
      if (entry.forgespherePath) f.where = 1
      if (entry.stepHeadings?.length && !f.how) f.how = 1
      // A heading shows what the topic answers; the best section of it is the answer (see Knowledge.answer).
      for (const h of entry.headings ?? []) merge(f, headingFacets(h))
      return f
    }
    case 'doc': {
      if (entry.section) {
        for (const d of DOC_SECTIONS) if (d.ids.includes(entry.section) && (f[d.intent] ?? 0) < d.strength) f[d.intent] = d.strength
        if (/troubleshoot/i.test(title)) f.troubleshoot = 2
        return f
      }
      f.where = 2
      f.what = 1
      if (entry.sections?.includes('procedure')) f.how = 1
      if (entry.sections?.some((s) => s === 'checks' || s === 'troubleshooting')) f.troubleshoot = 1
      return f
    }
  }
}

/** Titles that ask the question of an intent themselves ("Who approves …?"): first among equals. */
export const TITLE_ASKS: Partial<Record<Intent, RegExp>> = { who: /^who\b/i, why: /^why\b/i, what: /^what\b/i, how: /^how\b/i, where: /^where\b/i }

/** The roles problems_solved knows, and the words people use for each. */
const ROLES: [string, RegExp][] = [
  ['developer', /\b(developers?|engineers?|programmers?|coders?)\b/],
  ['architect', /\barchitects?\b/],
  ['platform-team', /\bplatform (teams?|engineers?|engineering)\b|\bdevops\b/],
  ['security', /\bsecurity\b|\bgovernance\b|\bcompliance\b/],
  ['product-owner', /\bproduct owners?\b|\bconsumers?\b/],
  ['manager', /\bmanagers?\b|\bmanagement\b|\bleaders?\b/],
]

/** The role a question names, as problems_solved takes it. */
export function roleOf(plan: QueryPlan): string | undefined {
  const text = plan.words.join(' ')
  return ROLES.find(([, pattern]) => pattern.test(text))?.[0]
}
