/** Who may read a piece of content: anyone, or only people who signed in. */
export type Level = 'public' | 'signed-in'

export const LEVELS: readonly Level[] = ['public', 'signed-in']

/** True when content of level `content` may be shown at access level `access`. */
export function allows(access: Level, content: Level): boolean {
  return access === 'signed-in' || content === 'public'
}

export interface Table {
  headers: string[]
  rows: string[][]
}

export interface TopicSection {
  heading: string
  paragraphs?: string[]
  bullets?: string[]
  steps?: string[]
  table?: Table
}

export type TopicCategory =
  | 'atlas'
  | 'company'
  | 'forgesphere'
  | 'lifecycle'
  | 'resources'
  | 'specifications'
  | 'quality'
  | 'mcp'
  | 'mcp-access'
  | 'delivery'
  | 'migration'
  | 'administration'

export interface Topic {
  id: string
  title: string
  level: Level
  category: TopicCategory
  summary: string
  sections: TopicSection[]
  related: string[]
  /** The ForgeSphere page (its documentation path) the topic is about, when there is one. */
  forgespherePath?: string
  keywords: string[]
  /** Diagrams that illustrate the topic. */
  diagrams?: string[]
}

export interface DocLink {
  label: string
  to: string
  description?: string
}

/** A ForgeSphere documentation section, reduced to its words. */
export interface DocSection {
  id: string
  title: string
  paragraphs?: string[]
  steps?: string[]
  bullets?: string[]
  table?: Table
  note?: { title: string; text: string }
  links?: DocLink[]
  /** A figure, written out as its labelled items. */
  figure?: { heading: string; items: string[] }
  variants?: { label: string; resources?: string[]; sections: DocSection[] }[]
}

export interface DocPage {
  path: string
  title: string
  description: string
  group: string
  appPath?: string
  patterns: string[]
  sections: DocSection[]
}

export interface GlossaryEntry {
  term: string
  level: Level
  definition: string
  aliases?: string[]
  related?: string[]
}

export interface FaqEntry {
  id: string
  level: Level
  question: string
  answer: string
  keywords?: string[]
  related?: string[]
}

export interface WalkthroughStep {
  title: string
  detail: string
  path?: string
}

export interface Walkthrough {
  id: string
  level: Level
  title: string
  goal: string
  keywords: string[]
  before?: string[]
  steps: WalkthroughStep[]
  outcome: string
  related?: string[]
}

export interface Recommendation {
  id: string
  level: Level
  need: string
  keywords: string[]
  use: string
  why: string
  path?: string
  topics?: string[]
  alternatives?: { when: string; use: string }[]
}

export interface Comparison {
  id: string
  level: Level
  title: string
  items: [string, string]
  aliases: [string[], string[]]
  summary: string
  rows: { aspect: string; a: string; b: string }[]
  choose: string
  related?: string[]
}

export interface Product {
  id: string
  name: string
  subtitle: string
  category: string
  level: Level
  summary: string
  problems: string[]
  keywords: string[]
  /** A topic with more about the product. */
  topic?: string
}

export interface ResourceStep {
  id: string
  title: string
  description: string
  /** Documentation path of the step's guide for this resource type. */
  path: string
}

export interface ResourceType {
  id: string
  name: string
  aliases: string[]
  summary: string
  path: string
  steps: ResourceStep[]
}

export type DiagramLayout = 'steps' | 'columns' | 'pipeline' | 'gates'

export interface DiagramSpec {
  id: string
  title: string
  level: Level
  layout: DiagramLayout
  /** Shown beside the image, and the only part a text-only client sees. */
  explanation: string
  alt: string
  /** Brand mark drawn in the corner: a product folder of the logo bundle. */
  mark?: string
  data: Record<string, unknown>
  topics?: string[]
}

export interface Diagram {
  id: string
  title: string
  level: Level
  explanation: string
  alt: string
  topics: string[]
  /** PNG, base64. */
  png: string
  width: number
  height: number
}

export interface AtlasInfo {
  name: string
  title: string
  description: string
  signInHelp: string
  publicNote: string
}

/** Everything one deployment of Atlas holds. A public pack holds only public content. */
export interface Pack {
  format: 1
  level: Level
  docsRevision: string
  atlas: AtlasInfo
  topics: Topic[]
  docs: DocPage[]
  routes: string[]
  glossary: GlossaryEntry[]
  faq: FaqEntry[]
  walkthroughs: Walkthrough[]
  recommendations: Recommendation[]
  comparisons: Comparison[]
  products: Product[]
  resourceTypes: ResourceType[]
  diagrams: Diagram[]
}
